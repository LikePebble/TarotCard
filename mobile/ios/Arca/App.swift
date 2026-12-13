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
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        if NSClassFromString("XCTestCase") == nil { (window?.rootViewController as? Reader)?.refreshOwnership() }
    }
}

final class Assets: NSObject, WKURLSchemeHandler {
    static let entry = URL(string: "arca://local/index.html")!
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, url.host == "local",
              let root = Bundle.main.resourceURL?.appendingPathComponent("web") else {
            task.didFailWithError(URLError(.badURL)); return
        }
        let file = root.appendingPathComponent(url.path).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let ext = file.pathExtension
        let mime = ["js": "text/javascript", "css": "text/css", "woff2": "font/woff2", "webp": "image/webp"][ext]
            ?? UTType(filenameExtension: ext)?.preferredMIMEType ?? "application/octet-stream"
        task.didReceive(URLResponse(url: url, mimeType: mime, expectedContentLength: data.count, textEncodingName: nil))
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
    private let stack = UIStackView()
    private var banner: BannerView?
    private var bannerSlot: UIView?
    private var nextRequest: TimeInterval = 0
    private(set) var wantsBanner = false
    private(set) var consentStarted = false
    private var adsReady = false

    override func viewDidLoad() {
        super.viewDidLoad()
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(Assets(), forURLScheme: "arca")
        config.userContentController.add(Bridge(self), name: "arca")
        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.scrollView.contentInsetAdjustmentBehavior = .never
        view.backgroundColor = UIColor(red: 0.97, green: 0.95, blue: 0.91, alpha: 1)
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
        web.load(URLRequest(url: Assets.entry))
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

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        wantsBanner = false
        renderAd()
        webView.reload()
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url == Assets.entry,
              let command = message.body as? String else { return }
        switch command {
        case "theme:dark", "theme:light":
            let light = command == "theme:light"
            overrideUserInterfaceStyle = light ? .light : .dark
            view.backgroundColor = light ? UIColor(red: 0.97, green: 0.95, blue: 0.91, alpha: 1)
                                         : UIColor(red: 0.08, green: 0.07, blue: 0.05, alpha: 1)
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
                } catch { publish("광고 설정을 열 수 없습니다.") }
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
                    guard ConsentInformation.shared.canRequestAds else {
                        self.removeBanner()
                        self.consentStarted = false
                        return
                    }
                    await MobileAds.shared.start()
                    self.adsReady = true
                    self.publish()
                }
            }
        }
        guard adsReady, ConsentInformation.shared.canRequestAds,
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
