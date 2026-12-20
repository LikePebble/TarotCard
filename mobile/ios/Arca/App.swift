import UIKit
import WebKit
import UniformTypeIdentifiers
import StoreKit
import GoogleMobileAds
import UserMessagingPlatform

@main
final class App: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication, configurationForConnecting session: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let config = UISceneConfiguration(name: nil, sessionRole: session.role)
        config.delegateClass = Scene.self
        return config
    }
}

final class Scene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: scene)
        window.rootViewController = Reader()
        self.window = window
        window.makeKeyAndVisible()
        self.scene(scene, openURLContexts: options.urlContexts)
    }

    func scene(_ scene: UIScene, openURLContexts contexts: Set<UIOpenURLContext>) {
        if contexts.contains(where: { $0.url.absoluteString == "arca-tarot://today" }) {
            (window?.rootViewController as? Reader)?.openToday()
        }
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        if NSClassFromString("XCTestCase") == nil { (window?.rootViewController as? Reader)?.refreshOwnership() }
    }
}

final class Assets: NSObject, WKURLSchemeHandler {
    static let entry = URL(string: "arca://local/index.html")!
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, url.host == "local",
              let root = Bundle.main.resourceURL?.appendingPathComponent("web").resolvingSymlinksInPath() else {
            task.didFailWithError(URLError(.badURL)); return
        }
        let file = root.appendingPathComponent(url.path).resolvingSymlinksInPath()
        guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let ext = file.pathExtension
        let mime = ["html": "text/html", "js": "text/javascript", "css": "text/css", "woff2": "font/woff2", "webp": "image/webp"][ext]
            ?? UTType(filenameExtension: ext)?.preferredMIMEType ?? "application/octet-stream"
        task.didReceive(URLResponse(url: url, mimeType: mime, expectedContentLength: data.count, textEncodingName: mime.hasPrefix("text/") ? "utf-8" : nil))
        task.didReceive(data)
        task.didFinish()
    }
    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

@MainActor
final class Reader: UIViewController, WKNavigationDelegate, WKScriptMessageHandler {
    let store = SupportStore()
    private(set) var web: WKWebView!
    // WKUserContentController는 핸들러를 강하게 보유한다.
    private final class Bridge: NSObject, WKScriptMessageHandler {
        weak var owner: Reader?
        init(_ owner: Reader) { self.owner = owner }
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            owner?.userContentController(controller, didReceive: message)
        }
    }
    private var pendingToday = false
    private var widgetReady = false
    func openToday() {
        if !widgetReady { pendingToday = true; return }
        pendingToday = false
        web.evaluateJavaScript("window.dispatchEvent(new Event('arca-today'))")
    }

    private let stack = UIStackView()
    private var banner: BannerView?
    private var bannerSlot: UIView?
    private var nextRequest: TimeInterval = 0
    private(set) var wantsBanner = false
    private(set) var consentStarted = false
    private var adsStarted = false

    override func viewDidLoad() {
        super.viewDidLoad()
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(Assets(), forURLScheme: "arca")
        config.userContentController.add(Bridge(self), name: "arca")
        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.pinchGestureRecognizer?.isEnabled = false
        let ink = UIColor(red: 20/255, green: 17/255, blue: 13/255, alpha: 1)
        view.backgroundColor = ink
        web.isOpaque = false
        web.backgroundColor = ink
        web.scrollView.backgroundColor = ink
        web.underPageBackgroundColor = ink
        stack.axis = .vertical
        stack.translatesAutoresizingMaskIntoConstraints = false
        stack.addArrangedSubview(web)
        view.addSubview(stack)
        let guide = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            stack.topAnchor.constraint(equalTo: guide.topAnchor),
            stack.bottomAnchor.constraint(equalTo: guide.bottomAnchor),
            stack.leadingAnchor.constraint(equalTo: guide.leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: guide.trailingAnchor)
        ])
        retry.setTitle("화면을 불러오지 못했어요. 다시 시도", for: .normal)
        retry.tintColor = .systemYellow
        retry.translatesAutoresizingMaskIntoConstraints = false
        retry.addTarget(self, action: #selector(loadHome), for: .touchUpInside)
        view.addSubview(retry)
        NSLayoutConstraint.activate([
            retry.centerXAnchor.constraint(equalTo: guide.centerXAnchor),
            retry.centerYAnchor.constraint(equalTo: guide.centerYAnchor),
            retry.heightAnchor.constraint(greaterThanOrEqualToConstant: 48)
        ])
        loadHome()
        store.changed = { [weak self] in self?.publish() }
        if NSClassFromString("XCTestCase") == nil { store.start() }
    }

    // 시작과 포그라운드 복귀 때만 갱신한다. 구매·복원 중의 조회를 덮어쓰지 않는다.
    func refreshOwnership() {
        Task { if !store.busy { await store.refresh() } }
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url == Assets.entry && action.targetFrame?.isMainFrame == true ? .allow : .cancel)
    }

    private let retry = UIButton(type: .system)
    private var startupCheck: Task<Void, Never>?

    @objc private func loadHome() {
        widgetReady = false
        retry.isHidden = true
        startupCheck?.cancel()
        web.load(URLRequest(url: Assets.entry))
        startupCheck = Task { [weak self] in
            for _ in 0..<30 {
                do { try await Task.sleep(nanoseconds: 300_000_000) } catch { return }
                guard let self else { return }
                let ready = try? await web.evaluateJavaScript("!!document.querySelector('#root > *')")
                if Task.isCancelled || ready as? Bool == true { return }
            }
            self?.retry.isHidden = false
        }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        wantsBanner = false
        renderAd()
        loadHome()
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url == Assets.entry,
              let command = message.body as? String else { return }
        if command == "widget:ready" {
            widgetReady = true
            // 늦게 열린 화면 위에 다시 시도 버튼이 남지 않게 한다.
            startupCheck?.cancel()
            retry.isHidden = true
            if pendingToday { openToday() }
            return
        }
        if command.hasPrefix("widget:") {
            WidgetBridge.sync(String(command.dropFirst(7)))
            return
        }
        switch command {
        case "banner:on":
            wantsBanner = true
            if store.owned == false, !store.busy, bannerSlot == nil,
               ProcessInfo.processInfo.systemUptime >= nextRequest,
               stack.bounds.width >= 320, stack.bounds.height >= 480 {
                reserveBanner()
            }
            renderAd()
        case "banner:pause":
            bannerSlot?.isHidden = true
        case "banner:resume":
            bannerSlot?.isHidden = false
            renderAd()
        case "banner:off":
            wantsBanner = false
            removeBanner()
        case "privacy":
            Task {
                do {
                    try await ConsentForm.presentPrivacyOptionsForm(from: self)
                    publish()
                } catch { publish("광고 설정을 열 수 없어요.") }
            }
        case "buy", "restore", "status":
            Task { await store.perform(command) }
        default: break
        }
    }

    private func publish(_ message: String? = nil) {
        renderAd()
        let payload: [String: Any] = [
            "status": store.status, "price": store.product?.displayPrice ?? "",
            "message": message ?? store.message,
            "privacy": ConsentInformation.shared.privacyOptionsRequirementStatus == .required
        ]
        web.callAsyncJavaScript("window.dispatchEvent(new CustomEvent('arca-store', {detail: offer}))",
                                arguments: ["offer": payload], in: nil, in: .page, completionHandler: nil)
    }

    // 광고 응답이 뒤로가기 버튼을 밀지 않도록 결과 진입 시 공간을 먼저 잡는다.
    private func reserveBanner() {
        let slot = UIView()
        let height = slot.heightAnchor.constraint(equalToConstant: 66)
        height.priority = .defaultHigh // 입력·확대 시 스택이 높이를 0으로 접는다.
        height.isActive = true
        stack.insertArrangedSubview(slot, at: 0)
        bannerSlot = slot
        DispatchQueue.main.asyncAfter(deadline: .now() + 8) { [weak self, weak slot] in
            guard let self, let slot, self.bannerSlot === slot, self.banner?.isHidden != false else { return }
            self.removeBanner()
        }
    }

    private func removeBanner() {
        banner?.delegate = nil
        bannerSlot?.removeFromSuperview()
        bannerSlot = nil
        banner = nil
    }

    private func renderAd() {
        guard wantsBanner, store.owned == false, !store.busy else { removeBanner(); return }
        guard let slot = bannerSlot, !slot.isHidden, banner == nil else { return }
        if !consentStarted {
            consentStarted = true
            ConsentInformation.shared.requestConsentInfoUpdate(with: RequestParameters()) { [weak self] error in
                Task { @MainActor in
                    guard let self else { return }
                    guard self.bannerSlot?.isHidden == false && self.store.owned == false else {
                        self.consentStarted = false
                        return
                    }
                    if error == nil {
                        try? await ConsentForm.loadAndPresentIfRequired(from: self)
                    }
                    guard self.store.owned == false, !self.store.busy, self.bannerSlot != nil,
                          ConsentInformation.shared.canRequestAds else {
                        self.removeBanner()
                        self.consentStarted = false
                        return
                    }
                    // AdMob 단독 사용. 중개 어댑터의 완료 콜백을 기다리면 첫 배너가 시간 초과될 수 있다.
                    MobileAds.shared.start(completionHandler: nil)
                    self.adsStarted = true
                    self.publish()
                }
            }
        }
        guard adsStarted, ConsentInformation.shared.canRequestAds,
              let id = Bundle.main.object(forInfoDictionaryKey: "ArcaBannerID") as? String else { return }
        let ad = BannerView(adSize: AdSizeBanner)
        ad.isHidden = true
        ad.adUnitID = id
        ad.rootViewController = self
        ad.delegate = self
        slot.addSubview(ad)
        ad.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            ad.centerXAnchor.constraint(equalTo: slot.centerXAnchor),
            ad.topAnchor.constraint(equalTo: slot.topAnchor)
        ])
        banner = ad
        nextRequest = ProcessInfo.processInfo.systemUptime + 60
        ad.load(Request())
    }
}

extension Reader: BannerViewDelegate {
    func bannerViewDidReceiveAd(_ bannerView: BannerView) {
        if bannerView === banner { bannerView.isHidden = false }
    }

    func bannerView(_ bannerView: BannerView, didFailToReceiveAdWithError error: Error) {
        if bannerView === banner { removeBanner() }
    }
}
