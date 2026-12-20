import Foundation

struct Today: Codable, Equatable {
    let day: String
    let name: String
    let focus: String
    let note: String
    let reversed: Bool
    let art: String
    var thumbnail: Data?

    static let kind = "ArcaToday"
    static var file: URL? {
        guard let group = Bundle.main.object(forInfoDictionaryKey: "ArcaGroup") as? String else { return nil }
        return FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group)?
            .appendingPathComponent("today.json")
    }

    static func read(at now: Date, file: URL? = Today.file) -> Today? {
        guard let file, let bytes = try? Data(contentsOf: file),
              let value = try? JSONDecoder().decode(Today.self, from: bytes) else { return nil }
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = .current
        let local = calendar.dateComponents([.year, .month, .day], from: now)
        let day = String(format: "%04d-%02d-%02d", local.year!, local.month!, local.day!)
        return value.day == day ? value : nil
    }
}
