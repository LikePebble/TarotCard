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
        XCTAssertEqual(store.product?.price, Decimal(string: "0.99"))
        await store.perform("buy")
        XCTAssertEqual(store.status, "owned")
        guard store.owned == true else { return }
        let reopened = SupportStore()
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
        func waitFor(_ script: String) async throws {
            for _ in 0..<80 {
                if let ok = try await web.evaluateJavaScript(script) as? Bool, ok { return }
                try await Task.sleep(nanoseconds: 100_000_000)
            }
            let text = try await web.evaluateJavaScript("document.body.innerText")
            XCTFail("화면 상태 확인 실패 \(script) \(text)")
        }
        try await waitFor("!!document.querySelector('nav a:last-child')")
        _ = try await web.evaluateJavaScript("document.querySelector('nav a:last-child').click(); true")
        try await waitFor("document.body.innerText.includes('후원하고 광고 제거')")
        try await waitFor("typeof localStorage.getItem('arca:theme:v1') !== 'undefined'")
        _ = try await web.evaluateJavaScript("document.querySelector('section button.btn-gold')?.click(); true")
        try await waitFor("document.body.innerText.includes('광고가 제거되었습니다')")
        try await waitFor("!document.body.innerText.includes('후원하고 광고 제거')")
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
