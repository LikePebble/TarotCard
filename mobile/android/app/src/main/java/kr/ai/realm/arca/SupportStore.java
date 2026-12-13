package kr.ai.realm.arca;

import android.app.Activity;
import android.util.Base64;
import com.android.billingclient.api.*;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.util.Collections;
import java.util.List;

final class SupportStore implements BillingClientStateListener {
    private static final String SKU = "arca_support_ad_free";
    private static final int OK = BillingClient.BillingResponseCode.OK;
    private final Activity activity;
    private final BillingClient billing;
    private final Runnable changed;
    private boolean connecting, purchasing, restoring, closed, pending, owned, checked;
    private int revision;
    private ProductDetails product;
    private ProductDetails.OneTimePurchaseOfferDetails offer;
    String message = "";

    SupportStore(Activity activity, Runnable changed) {
        this.activity = activity;
        this.changed = changed;
        billing = BillingClient.newBuilder(activity)
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .setListener((result, purchases) -> activity.runOnUiThread(() -> {
                    purchasing = false;
                    if (result.getResponseCode() == OK && purchases != null) {
                        revision++;
                        apply(purchases);
                    } else if (result.getResponseCode() == BillingClient.BillingResponseCode.USER_CANCELED) {
                        message = "결제를 취소했습니다.";
                        changed.run();
                    } else refresh(false);
                })).build();
    }

    boolean mayAdvertise() { return checked && !owned && !purchasing; }
    String price() { return offer == null ? "" : offer.getFormattedPrice(); }
    String status() {
        if (purchasing || connecting) return "busy";
        if (owned) return "owned";
        if (pending) return "pending";
        return checked && offer != null && !BuildConfig.PLAY_PUBLIC_KEY.isEmpty() ? "available" : "unavailable";
    }

    void refresh(boolean restore) {
        if (closed || purchasing) return;
        message = "";
        restoring |= restore;
        if (connecting) return;
        if (!billing.isReady()) {
            connecting = true;
            billing.startConnection(this);
        } else query();
    }

    @Override public void onBillingSetupFinished(BillingResult result) {
        activity.runOnUiThread(() -> {
            connecting = false;
            if (closed) return;
            if (result.getResponseCode() == OK) query();
            else unavailable();
        });
    }

    @Override public void onBillingServiceDisconnected() {
        activity.runOnUiThread(() -> {
            connecting = false;
            if (!closed) unavailable();
        });
    }

    private void unavailable() {
        revision++;
        checked = false;
        restoring = false;
        offer = null;
        changed.run();
    }

    private void query() {
        int token = ++revision;
        QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP).build();
        billing.queryPurchasesAsync(params, (result, purchases) -> activity.runOnUiThread(() -> {
            if (closed || token != revision) return;
            if (result.getResponseCode() != OK) { unavailable(); return; }
            offer = null;
            apply(purchases);
            if (owned || pending || !checked) return;
            QueryProductDetailsParams.Product item = QueryProductDetailsParams.Product.newBuilder()
                    .setProductId(SKU).setProductType(BillingClient.ProductType.INAPP).build();
            billing.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder()
                    .setProductList(Collections.singletonList(item)).build(), (r, details) -> activity.runOnUiThread(() -> {
                if (closed || token != revision) return;
                offer = null;
                if (r.getResponseCode() == OK) {
                    for (ProductDetails p : details.getProductDetailsList()) {
                        if (!SKU.equals(p.getProductId())) continue;
                        product = p;
                        offer = p.getOneTimePurchaseOfferDetails();
                    }
                }
                changed.run();
            }));
        }));
    }

    private void apply(List<Purchase> purchases) {
        if (closed) return;
        owned = pending = false;
        checked = true;
        for (Purchase p : purchases) {
            if (!p.getProducts().contains(SKU)) continue;
            if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                pending = true;
                continue;
            }
            if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED || !verified(p)) {
                message = "결제를 확인하지 못했습니다. 구매 복원을 이용해 주세요.";
                unavailable();
                return;
            }
            owned = true;
            if (!p.isAcknowledged()) {
                billing.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder()
                        .setPurchaseToken(p.getPurchaseToken()).build(), result -> activity.runOnUiThread(() -> {
                    if (!closed && owned && result.getResponseCode() != OK) {
                        message = "결제 확인이 지연되고 있습니다. 다시 앱을 열어 확인해 주세요.";
                        changed.run();
                    }
                }));
            }
            break;
        }
        if (owned || pending) message = "";
        else if (restoring) message = "이 계정에서 복원할 구매를 찾지 못했습니다.";
        restoring = false;
        changed.run();
    }

    private boolean verified(Purchase p) {
        if (!activity.getPackageName().equals(p.getPackageName()) || p.getPurchaseToken().isEmpty()) return false;
        try {
            PublicKey key = KeyFactory.getInstance("RSA").generatePublic(
                    new X509EncodedKeySpec(Base64.decode(BuildConfig.PLAY_PUBLIC_KEY, Base64.DEFAULT)));
            Signature signature = Signature.getInstance("SHA1withRSA");
            signature.initVerify(key);
            signature.update(p.getOriginalJson().getBytes(StandardCharsets.UTF_8));
            return signature.verify(Base64.decode(p.getSignature(), Base64.DEFAULT));
        } catch (GeneralSecurityException | IllegalArgumentException e) { return false; }
    }

    void buy() {
        if (!status().equals("available") || BuildConfig.PLAY_PUBLIC_KEY.isEmpty()) {
            changed.run();
            return;
        }
        BillingFlowParams.ProductDetailsParams.Builder params =
                BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(product);
        if (offer.getOfferToken() != null) params.setOfferToken(offer.getOfferToken());
        purchasing = true;
        revision++;
        BillingResult result = billing.launchBillingFlow(activity, BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(params.build())).build());
        if (result.getResponseCode() != OK) {
            purchasing = false;
            refresh(false);
        }
    }

    void close() { closed = true; billing.endConnection(); }
}
