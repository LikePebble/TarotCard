import UIKit
import WidgetKit

enum WidgetBridge {
    static func sync(_ json: String, file: URL? = Today.file) {
        guard let file else { return }
        if json == "null" {
            guard (try? FileManager.default.removeItem(at: file)) != nil else { return }
        } else {
            guard json.utf8.count < 2048,
                  var data = try? JSONDecoder().decode(Today.self, from: Data(json.utf8)),
                  data.art.range(of: #"^/(tarotdeck/[a-zA-Z0-9_-]+\.jpe?g|decks/[a-z0-9-]+/art/[a-z0-9-]+\.webp)$"#, options: .regularExpression) != nil,
                  let url = Bundle.main.resourceURL?.appendingPathComponent("web" + data.art) else { return }
            var old = Today.read(at: Date(), file: file)
            old?.thumbnail = nil
            if old == data { return }
            guard let image = UIImage(contentsOfFile: url.path),
                  let small = image.preparingThumbnail(of: CGSize(width: 300, height: 510)),
                  let bytes = small.jpegData(compressionQuality: 0.88) else { return }
            data.thumbnail = bytes
            do { try JSONEncoder().encode(data).write(to: file, options: .atomic) }
            catch { return }
        }
        if file == Today.file { WidgetCenter.shared.reloadTimelines(ofKind: Today.kind) }
    }
}
