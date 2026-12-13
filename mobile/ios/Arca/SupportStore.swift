import StoreKit

@MainActor
final class SupportStore {
    private let sku = "arca_support_ad_free"
    private(set) var product: Product?
    private(set) var owned: Bool?
    private(set) var busy = false
    private(set) var message = ""
    private var pending = false
    private var revision = 0
    private var updates: Task<Void, Never>?
    deinit { updates?.cancel() }
    var changed: (() -> Void)?

    var status: String {
        if busy { return "busy" }
        if owned == true { return "owned" }
        if pending { return "pending" }
        return owned == false && product != nil ? "available" : "unavailable"
    }

    func start() {
        guard updates == nil else { return }
        updates = Task { [weak self] in
            for await result in Transaction.updates {
                guard let self else { break }
                guard case .verified(let transaction) = result, transaction.productID == self.sku else { continue }
                self.revision += 1
                self.pending = false
                self.owned = transaction.revocationDate == nil
                self.changed?()
                await transaction.finish()
            }
        }
    }

    func refresh() async {
        revision += 1
        let token = revision
        let result = await Transaction.latest(for: sku)
        guard token == revision else { return }
        switch result {
        case .verified(let tx): owned = tx.revocationDate == nil && tx.productID == sku
        case .unverified: owned = nil
        case nil: owned = false
        }
        changed?()
    }

    func perform(_ command: String) async {
        guard !busy else { changed?(); return }
        busy = true
        message = ""
        defer { busy = false; changed?() }
        do {
            if command == "restore" { try await AppStore.sync() }
            await refresh()
            guard owned == false else { return }
            if command == "restore" { message = "이 계정에서 복원할 구매를 찾지 못했습니다." }
            if command != "buy" {
                product = try await Product.products(for: [sku]).first { $0.id == sku && $0.type == .nonConsumable }
                return
            }
            guard let product, !pending else { return }
            switch try await product.purchase() {
            case .success(.verified(let tx)) where tx.productID == sku && tx.revocationDate == nil:
                revision += 1
                owned = true
                pending = false
                changed?()
                await tx.finish()
            case .userCancelled: message = "결제를 취소했습니다."
            case .pending: pending = true
            default: message = "결제를 확인하지 못했습니다. 구매 복원을 이용해 주세요."
            }
        } catch {
            message = "스토어와 연결하지 못했습니다. 잠시 후 다시 시도해 주세요."
        }
    }
}
