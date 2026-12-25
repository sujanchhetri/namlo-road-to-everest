package com.najusdigital.namlo.ads;

import android.app.Activity;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.webkit.WebView;
import androidx.annotation.NonNull;
import app.tauri.annotation.Command;
import app.tauri.annotation.TauriPlugin;
import app.tauri.plugin.Invoke;
import app.tauri.plugin.JSObject;
import app.tauri.plugin.Plugin;
import com.google.ads.mediation.admob.AdMobAdapter;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AgeRestrictedTreatment;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

/** One rewarded ad at a time, only when the player asks for it. Every player gets ads that are fit for children. */
@TauriPlugin
public class AdsPlugin extends Plugin {
    private static final long PATIENCE = 8000;   // milliseconds to look for an ad before saying that there is none
    private final Activity activity;
    private final Handler clock = new Handler(Looper.getMainLooper());
    private RewardedAd ad;
    private Invoke waiting;          // the player has asked, and no answer has been sent yet
    private boolean loading, ready, earned, showing;

    public AdsPlugin(@NonNull Activity activity) {
        super(activity);
        this.activity = activity;
    }

    @Override
    public void load(@NonNull WebView webView) {
        super.load(webView);
        new Thread(() -> {
            MobileAds.setRequestConfiguration(new RequestConfiguration.Builder()
                .setAgeRestrictedTreatment(AgeRestrictedTreatment.CHILD)
                .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G)
                .build());
            MobileAds.initialize(activity, status -> activity.runOnUiThread(() -> { ready = true; fetch(); }));
        }).start();
    }

    @Command
    public void watch(@NonNull Invoke invoke) {
        activity.runOnUiThread(() -> {
            if (waiting != null) { answer(invoke, false); return; }
            waiting = invoke;
            earned = false;
            if (ad != null) { show(); return; }
            clock.postDelayed(() -> { if (waiting == invoke && !showing) finish(); }, PATIENCE);   // one that comes later is kept for next time
            if (ready) fetch();
        });
    }

    private void fetch() {           // all of this runs on the main thread
        if (loading || ad != null) return;
        loading = true;
        Bundle plain = new Bundle();
        plain.putString("npa", "1"); // not personalised
        AdRequest request = new AdRequest.Builder().addNetworkExtrasBundle(AdMobAdapter.class, plain).build();
        RewardedAd.load(activity, BuildConfig.REWARDED, request, new RewardedAdLoadCallback() {
            @Override
            public void onAdLoaded(@NonNull RewardedAd loaded) {
                loading = false;
                ad = loaded;
                if (waiting != null) show();
            }

            @Override
            public void onAdFailedToLoad(@NonNull LoadAdError error) {
                loading = false;
                finish();
            }
        });
    }

    private void show() {
        RewardedAd now = ad;
        ad = null;
        showing = true;
        now.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                finish();
                fetch();             // have the next one ready
            }

            @Override
            public void onAdFailedToShowFullScreenContent(@NonNull AdError error) {
                earned = false;      // often it was simply too old
                finish();
                fetch();
            }
        });
        now.show(activity, reward -> earned = true);
    }

    private void finish() {
        showing = false;
        if (waiting == null) return;
        answer(waiting, earned);
        waiting = null;
    }

    private static void answer(Invoke invoke, boolean earned) {
        JSObject out = new JSObject();
        out.put("earned", earned);
        invoke.resolve(out);
    }
}
