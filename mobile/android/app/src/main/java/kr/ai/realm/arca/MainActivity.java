package kr.ai.realm.arca;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.LinearLayout;
import android.widget.FrameLayout;
import android.os.SystemClock;
import android.window.OnBackInvokedDispatcher;
import com.google.android.gms.ads.*;
import com.google.android.ump.*;
import java.io.IOException;
import java.util.HashMap;
import org.json.JSONObject;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private LinearLayout root;
    private SupportStore store;
    private ConsentInformation consent;
    private AdView banner;
    private FrameLayout bannerSlot;
    private long nextRequest;
    private boolean canGoBack, wantsBanner, consentStarted, adsStarted;

    private boolean pendingToday, widgetReady;

    private void openToday() {
        if (!widgetReady) { pendingToday = true; return; }
        pendingToday = false;
        web.evaluateJavascript("window.dispatchEvent(new Event('arca-today'))", null);
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (TodayWidget.OPEN.equals(intent.getAction())) openToday();
    }

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        pendingToday = state == null && TodayWidget.OPEN.equals(getIntent().getAction());
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER_HORIZONTAL);
        root.setBackgroundColor(Color.rgb(20, 17, 13));
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets i = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(20, 17, 13));
        root.addView(web, new LinearLayout.LayoutParams(-1, 0, 1));
        setContentView(root);
        consent = UserMessagingPlatform.getConsentInformation(this);
        store = new SupportStore(this, this::publish);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new LocalContent());
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void postMessage(String command) {
                runOnUiThread(() -> handle(command));
            }
        }, "Arca");
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private final class LocalContent extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return true;
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String path = uri.getPath();
            if ("https".equals(uri.getScheme()) && HOST.equals(uri.getAuthority())
                    && path != null && path.startsWith("/") && !path.contains("..")
                    && path.matches("/(index[.]html|(assets|brand|hero|tarotdeck|decks)/.+)")) {
                String ext = path.substring(path.lastIndexOf('.') + 1);
                String mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                if (ext.equals("js")) mime = "text/javascript";
                if (ext.equals("woff2")) mime = "font/woff2";
                try {
                    return new WebResourceResponse(mime, null, getAssets().open(path.substring(1)));
                } catch (IOException ignored) { }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, null);
        }
    }

    // API 33 이상은 위에서 OnBackInvokedDispatcher로 처리한다.
    @android.annotation.SuppressLint("GestureBackNavigation")
    @Override public void onBackPressed() { handleBack(); }

    private void handleBack() {
        if (canGoBack) web.evaluateJavascript("window.dispatchEvent(new Event('arca-back'))", null);
        else finish();
    }

    private void handle(String command) {
        if (isDestroyed() || command == null) return;
        if (command.equals("widget:ready")) {
            widgetReady = true;
            if (pendingToday) openToday();
            return;
        }
        if (command.startsWith("widget:")) {
            TodayWidget.sync(this, command.substring(7));
            return;
        }
        switch (command) {
            case "back:on": case "back:off": canGoBack = command.endsWith(":on"); break;
            case "banner:on":
                wantsBanner = true;
                if (store.mayAdvertise() && bannerSlot == null && SystemClock.elapsedRealtime() >= nextRequest
                        && web.getWidth() >= dp(320) && web.getHeight() >= dp(480)) reserveBanner();
                renderAd();
                break;
            case "banner:pause":
                if (bannerSlot != null) bannerSlot.setVisibility(View.GONE);
                if (banner != null) banner.pause();
                break;
            case "banner:resume":
                if (bannerSlot != null) bannerSlot.setVisibility(View.VISIBLE);
                if (banner != null) banner.resume();
                renderAd();
                break;
            case "banner:off":
                wantsBanner = false;
                removeBanner();
                break;
            case "status": case "restore": store.refresh(command.equals("restore")); break;
            case "buy": store.buy(); break;
            case "privacy":
                UserMessagingPlatform.showPrivacyOptionsForm(this, error -> publish());
                break;
        }
    }

    private void publish() {
        if (isDestroyed()) return;
        boolean privacy = consent.getPrivacyOptionsRequirementStatus()
                == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
        HashMap<String, Object> data = new HashMap<>();
        data.put("status", store.status());
        data.put("price", store.price());
        data.put("message", store.message);
        data.put("privacy", privacy);
        String json = new JSONObject(data).toString();
        web.evaluateJavascript("window.dispatchEvent(new CustomEvent('arca-store',{detail:" + json + "}))", null);
        renderAd();
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void reserveBanner() {
        FrameLayout slot = new FrameLayout(this);
        bannerSlot = slot;
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(dp(320), dp(50));
        params.bottomMargin = dp(16);
        root.addView(slot, 0, params);
        slot.postDelayed(() -> {
            if (slot == bannerSlot && (banner == null || banner.getVisibility() != View.VISIBLE)) removeBanner();
        }, 8000);
    }

    private void removeBanner() {
        if (bannerSlot != null) root.removeView(bannerSlot);
        bannerSlot = null;
        if (banner != null) banner.destroy();
        banner = null;
    }

    private void renderAd() {
        if (isDestroyed()) return;
        if (!wantsBanner || !store.mayAdvertise()) { removeBanner(); return; }
        if (bannerSlot == null || bannerSlot.getVisibility() != View.VISIBLE || banner != null) return;
        if (!consentStarted) {
            consentStarted = true;
            consent.requestConsentInfoUpdate(this, new ConsentRequestParameters.Builder().build(), () -> {
                if (isDestroyed() || bannerSlot == null || !bannerSlot.isShown() || !store.mayAdvertise()) {
                    consentStarted = false;
                    return;
                }
                UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, error -> startAds());
            }, error -> startAds());
            return;
        }
        if (!adsStarted || !consent.canRequestAds()) return;
        AdView current = new AdView(this);
        banner = current;
        current.setVisibility(View.INVISIBLE);
        current.setAdListener(new AdListener() {
            @Override public void onAdLoaded() {
                if (current == banner) current.setVisibility(View.VISIBLE);
            }
            @Override public void onAdFailedToLoad(LoadAdError error) {
                if (current == banner) removeBanner();
            }
        });
        current.setAdSize(AdSize.BANNER);
        current.setAdUnitId(BuildConfig.BANNER_ID);
        bannerSlot.addView(current);
        nextRequest = SystemClock.elapsedRealtime() + 60_000;
        current.loadAd(new AdRequest.Builder().build());
    }

    private void startAds() {
        if (isDestroyed()) return;
        if (!store.mayAdvertise() || bannerSlot == null || !consent.canRequestAds()) {
            consentStarted = false;
            removeBanner();
            return;
        }
        // AdMob 단독 사용. 중개 어댑터의 완료 콜백을 기다리지 않고 첫 배너를 요청한다.
        MobileAds.initialize(this);
        adsStarted = true;
        publish();
    }

    @Override protected void onResume() {
        super.onResume();
        store.refresh(false);
        if (banner != null && bannerSlot.isShown()) banner.resume();
    }

    @Override protected void onPause() {
        if (banner != null) banner.pause();
        super.onPause();
    }

    @Override protected void onDestroy() {
        store.close();
        removeBanner();
        root.removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
