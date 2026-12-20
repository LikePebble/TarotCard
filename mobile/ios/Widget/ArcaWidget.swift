import SwiftUI
import WidgetKit

struct CardEntry: TimelineEntry {
    let date: Date
    let card: Today?
}

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> CardEntry { CardEntry(date: Date(), card: nil) }

    func getSnapshot(in context: Context, completion: @escaping (CardEntry) -> Void) {
        let now = Date()
        completion(CardEntry(date: now, card: context.isPreview ? nil : Today.read(at: now)))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<CardEntry>) -> Void) {
        let now = Date()
        let midnight = Calendar.current.startOfDay(for: Calendar.current.date(byAdding: .day, value: 1, to: now)!)
        let entries = [CardEntry(date: now, card: Today.read(at: now)), CardEntry(date: midnight, card: nil)]
        completion(Timeline(entries: entries, policy: .atEnd))
    }
}

struct CardPanel: View {
    let entry: CardEntry
    private let gold = Color(red: 0.94, green: 0.8, blue: 0.52)
    private var background: some View {
        LinearGradient(colors: [Color(red: 0.19, green: 0.14, blue: 0.12),
                                Color(red: 0.07, green: 0.055, blue: 0.052)],
                       startPoint: .topLeading, endPoint: .bottomTrailing)
    }
    private var content: some View {
        let card = entry.card
        return HStack(spacing: 15) {
            if let image = card?.thumbnail.flatMap({ UIImage(data: $0) }) ?? UIImage(named: "back.jpg") {
                Image(uiImage: image).resizable().scaledToFill()
                    .frame(width: 69, height: 116).clipped()
                    .rotationEffect(.degrees(card?.reversed == true ? 180 : 0))
                    .clipShape(RoundedRectangle(cornerRadius: 7))
                    .overlay(RoundedRectangle(cornerRadius: 7).stroke(gold.opacity(0.65), lineWidth: 0.7))
                    .accessibilityHidden(true)
            }
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 5) {
                    Image(systemName: "moon.stars.fill").accessibilityHidden(true)
                    Text("오늘의 타로")
                    Spacer(minLength: 1)
                    Text(entry.date, format: .dateTime.month(.defaultDigits).day().locale(Locale(identifier: "ko_KR")))
                }.foregroundStyle(gold).font(.system(size: 12, weight: .medium)).lineLimit(1)
                Text(card?.name ?? "한 장 뽑아 볼까요?")
                    .font(.system(size: 20, weight: .semibold, design: .serif)).lineLimit(1).minimumScaleFactor(0.75)
                if let card {
                    Text(card.focus + "  /  " + (card.reversed ? "역방향" : "정방향"))
                        .font(.system(size: 11)).foregroundStyle(gold)
                    Text(card.note).font(.system(size: 13)).lineLimit(3).minimumScaleFactor(0.85)
                } else {
                    Text("마음에 걸리는 주제를 골라 보세요.").font(.system(size: 13)).lineLimit(2)
                    Label("카드 뽑기", systemImage: "arrow.right.circle.fill")
                        .font(.system(size: 14, weight: .semibold)).foregroundStyle(gold).padding(.top, 3)
                }
            }.frame(maxWidth: .infinity, alignment: .leading)
        }.foregroundStyle(Color(red: 1, green: 0.96, blue: 0.89))
         .privacySensitive(entry.card != nil)
    }

    var body: some View {
        if #available(iOS 17, *) {
            content.containerBackground(for: .widget) { background }
        } else {
            content.padding(14).frame(maxWidth: .infinity, maxHeight: .infinity).background(background)
        }
    }
}

@main
struct ArcaWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: Today.kind, provider: Provider()) { entry in
            CardPanel(entry: entry).widgetURL(URL(string: "arca-tarot://today"))
        }
        .configurationDisplayName("오늘의 타로")
        .description("카드를 뽑거나 오늘 마지막으로 뽑은 카드의 해석을 한눈에 볼 수 있어요.")
        .supportedFamilies([.systemMedium])
    }
}
