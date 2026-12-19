import XCTest
@testable import Arca

final class WidgetTests: XCTestCase {
    @MainActor
    func testSharedThumbnailAndNextDay() throws {
        let group = try XCTUnwrap(Today.file).deletingLastPathComponent()
        let file = group.appendingPathComponent("test-\(UUID().uuidString).json")
        defer { try? FileManager.default.removeItem(at: file) }
        let now = Date()
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = .current
        formatter.dateFormat = "yyyy-MM-dd"
        let nextDay = try XCTUnwrap(Calendar.current.date(byAdding: .day, value: 1, to: now))
        let artwork = ["/tarotdeck/thefool.jpeg", "/decks/k-pop-museverse/art/the-fool.webp",
                       "/decks/chuchu-tarot-v1/art/the-fool.webp", "/decks/wolha-biwon/art/the-fool.webp"]
        for art in artwork {
            let card = Today(day: formatter.string(from: now), name: "바보", focus: "사랑",
                             note: "하던 일부터 정리해 보세요.", reversed: true, art: art)
            let message = String(decoding: try JSONEncoder().encode(card), as: UTF8.self)
            WidgetBridge.sync(message, file: file)
            var saved = try XCTUnwrap(Today.read(at: now, file: file), art)
            let thumb = try XCTUnwrap(UIImage(data: try XCTUnwrap(saved.thumbnail)))
            XCTAssertLessThanOrEqual(thumb.size.width, 300)
            saved.thumbnail = nil
            XCTAssertEqual(saved, card)
            XCTAssertNil(Today.read(at: nextDay, file: file))
        }
        WidgetBridge.sync("null", file: file)
        XCTAssertFalse(FileManager.default.fileExists(atPath: file.path))
    }
}
