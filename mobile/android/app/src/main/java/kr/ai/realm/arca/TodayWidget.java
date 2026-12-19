package kr.ai.realm.arca;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.widget.RemoteViews;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDate;
import java.time.ZoneId;
import org.json.JSONException;
import org.json.JSONObject;

public final class TodayWidget extends AppWidgetProvider {
    static final String OPEN = "kr.ai.realm.arca.TODAY";
    private static final String MIDNIGHT = "kr.ai.realm.arca.MIDNIGHT";

    static void sync(Context context, String json) {
        if (json.length() > 2048) return;
        SharedPreferences prefs = context.getSharedPreferences("widget", Context.MODE_PRIVATE);
        if (json.equals(prefs.getString("today", "null"))) return;
        prefs.edit().putString("today", json).apply();
        render(context);
    }

    private static PendingIntent reset(Context context) {
        return PendingIntent.getBroadcast(context, 0, new Intent(context, TodayWidget.class).setAction(MIDNIGHT),
                PendingIntent.FLAG_IMMUTABLE);
    }

    private static Bitmap image(Context context, String path, boolean reversed) throws IOException {
        if (!path.matches("/(tarotdeck/[a-zA-Z0-9_-]+[.]jpe?g|decks/[a-z0-9-]+/art/[a-z0-9-]+[.]webp)")) return null;
        try (InputStream stream = context.getAssets().open(path.substring(1))) {
            Bitmap src = BitmapFactory.decodeStream(stream);
            if (src == null) return null;
            Matrix transform = new Matrix();
            float scale = Math.min(1f, 240f / src.getWidth());
            transform.setScale(scale, scale);
            if (reversed) transform.postRotate(180);
            return Bitmap.createBitmap(src, 0, 0, src.getWidth(), src.getHeight(), transform, true);
        }
    }

    private static void render(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, TodayWidget.class));
        if (ids.length == 0) return;
        LocalDate now = LocalDate.now();
        RemoteViews view = new RemoteViews(context.getPackageName(), R.layout.today_widget);
        view.setTextViewText(R.id.day, "☾  오늘의 타로     " + now.getMonthValue() + "월 " + now.getDayOfMonth() + "일");
        view.setImageViewResource(R.id.art, R.drawable.cover);
        view.setTextViewText(R.id.name, "한 장 뽑아 볼까요?");
        view.setTextViewText(R.id.focus, "마음에 걸리는 주제를 골라 보세요.");
        view.setTextViewText(R.id.note, "카드 뽑기  →");
        view.setContentDescription(R.id.note, "카드 뽑기");
        String json = context.getSharedPreferences("widget", Context.MODE_PRIVATE).getString("today", "null");
        try {
            JSONObject data = new JSONObject("null".equals(json) ? "{}" : json);
            if (now.toString().equals(data.optString("day"))) {
                boolean reversed = data.getBoolean("reversed");
                Bitmap art = image(context, data.getString("art"), reversed);
                if (art != null) view.setImageViewBitmap(R.id.art, art);
                view.setTextViewText(R.id.name, data.getString("name"));
                view.setTextViewText(R.id.focus, data.getString("focus") + (reversed ? "  /  역방향" : "  /  정방향"));
                // 한글 단어 중간에서 줄이 바뀌지 않도록 화면에만 연결 문자를 넣습니다.
                String note = data.getString("note").replaceAll("(?<=[가-힣])(?=[가-힣])", "\u2060");
                view.setTextViewText(R.id.note, note);
                view.setContentDescription(R.id.note, data.getString("note"));
            }
        } catch (JSONException | IOException ignored) {
            // 저장한 그림이나 해석을 읽을 수 없으면 앱에서 다시 확인할 수 있게 합니다.
        }
        Intent open = new Intent(context, MainActivity.class).setAction(OPEN)
                .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        view.setOnClickPendingIntent(R.id.today, PendingIntent.getActivity(context, 0, open, PendingIntent.FLAG_IMMUTABLE));
        manager.updateAppWidget(ids, view);
        long midnight = now.plusDays(1).atStartOfDay(ZoneId.systemDefault()).toInstant().toEpochMilli();
        context.getSystemService(AlarmManager.class).setAndAllowWhileIdle(AlarmManager.RTC, midnight, reset(context));
    }

    @Override public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (MIDNIGHT.equals(action) || Intent.ACTION_DATE_CHANGED.equals(action) ||
                Intent.ACTION_TIME_CHANGED.equals(action) || Intent.ACTION_TIMEZONE_CHANGED.equals(action)) {
            render(context);
        } else super.onReceive(context, intent);
    }
    @Override public void onUpdate(Context context, AppWidgetManager manager, int[] ids) { render(context); }
    @Override public void onDisabled(Context context) {
        context.getSystemService(AlarmManager.class).cancel(reset(context));
    }
}
