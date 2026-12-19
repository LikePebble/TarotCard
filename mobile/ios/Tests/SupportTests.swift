import XCTest
import WebKit
import StoreKitTest
@testable import Arca

final class SupportTests: XCTestCase {
    @MainActor
    func testSupportAndRefund() async throws {
        let session = try SKTestSession(configurationFileNamed: "Support")
        session.disableDialogs = true
        session.clearTransactions()
        defer { session.clearTransactions() }
        let store = SupportStore()
        store.start()
        await store.perform("status")
        _ = try XCTUnwrap(store.product, store.message)
        XCTAssertEqual(store.status, "available")
        XCTAssertEqual(store.product?.id, "arca_support_ad_free")
        XCTAssertEqual(store.product?.type, .nonConsumable)
        XCTAssertEqual(store.product?.price, Decimal(string: "0.99"))
        await store.perform("buy")
        XCTAssertEqual(store.status, "owned")
        guard store.owned == true else { return }
        let reopened = SupportStore()
        await reopened.refresh()
        XCTAssertEqual(reopened.status, "owned")
        await reopened.perform("restore")
        XCTAssertEqual(reopened.status, "owned")
        let transaction = try XCTUnwrap(session.allTransactions().first)
        try session.refundTransaction(identifier: transaction.identifier)
        // StoreKit의 거래 이력은 환불 이벤트 다음에 갱신될 수 있다.
        for _ in 0..<30 {
            await reopened.refresh()
            if reopened.owned == false { break }
            try await Task.sleep(nanoseconds: 100_000_000)
        }
        XCTAssertEqual(reopened.owned, false)
    }

    @MainActor
    func testMyPagePurchase() async throws {
        let session = try SKTestSession(configurationFileNamed: "Support")
        session.disableDialogs = true
        session.clearTransactions()
        defer { session.clearTransactions() }
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.first as? UIWindowScene)
        let reader = try XCTUnwrap(scene.windows.first(where: { $0.isKeyWindow })?.rootViewController as? Reader)
        reader.store.start()
        let web = try XCTUnwrap(reader.web)
        func capture(_ name: String) async throws {
            try await Task.sleep(nanoseconds: 550_000_000)
            let window = try XCTUnwrap(web.window)
            let image = UIGraphicsImageRenderer(bounds: window.bounds).image { _ in
                window.drawHierarchy(in: window.bounds, afterScreenUpdates: true)
            }
            let attachment = XCTAttachment(image: image, quality: .original)
            attachment.name = name
            attachment.lifetime = .keepAlways
            add(attachment)
        }
        func waitFor(_ script: String) async throws {
            for _ in 0..<80 {
                if let ok = try await web.evaluateJavaScript(script) as? Bool, ok { return }
                try await Task.sleep(nanoseconds: 100_000_000)
            }
            let text = try await web.evaluateJavaScript("document.body.innerText")
            XCTFail("화면 상태 확인 실패 \(script) \(text)")
        }
        try await waitFor("!!document.querySelector('nav a:last-child')")
        _ = try await web.evaluateJavaScript("localStorage.setItem('arca:theme:v1', 'light'); true")
        web.reload()
        try await Task.sleep(nanoseconds: 300_000_000)
        try await waitFor("document.documentElement.dataset.theme === 'dark' && document.querySelector('img[src*=concept_candles]')?.naturalWidth > 0")
        XCTAssertFalse(web.scrollView.pinchGestureRecognizer?.isEnabled == true)
        _ = try await web.evaluateJavaScript("document.querySelector('nav a:nth-child(2)').click(); true")
        try await waitFor("document.querySelector('img[src*=\"/classic/card-back.webp\"]')?.naturalWidth > 0")
        try await capture("classic-collection")
        _ = try await web.evaluateJavaScript("document.querySelector('nav a:last-child').click(); true")
        try await waitFor("document.body.innerText.includes('광고 제거하기') && document.body.innerText.includes('구매 복원')")
        try await waitFor("document.querySelector('section button.btn-gold').getBoundingClientRect().bottom < document.querySelector('nav[aria-label^=하단]').getBoundingClientRect().top")
        try await capture("ad-free-purchase")
        try await waitFor("!document.body.innerText.includes('화면 테마')")
        try await waitFor("typeof localStorage.getItem('arca:theme:v1') !== 'undefined'")
        _ = try await web.evaluateJavaScript("document.querySelector('section button.btn-gold')?.click(); true")
        try await waitFor("document.body.innerText.includes('광고가 나오지 않아요')")
        try await waitFor("!document.body.innerText.includes('광고 제거하기')")
        try await capture("ad-free-owned")
        // 구매 후 결과 화면에서 배너를 요청해도 동의 및 광고 SDK를 시작하지 않는다.
        _ = try await web.evaluateJavaScript("window.webkit.messageHandlers.arca.postMessage('banner:on'); true")
        for _ in 0..<20 {
            if reader.wantsBanner { break }
            try await Task.sleep(nanoseconds: 50_000_000)
        }
        XCTAssertTrue(reader.wantsBanner)
        XCTAssertFalse(reader.consentStarted)
        _ = try await web.evaluateJavaScript("window.webkit.messageHandlers.arca.postMessage('banner:off'); true")
    }
}
