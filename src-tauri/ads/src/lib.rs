//! A thin bridge to android/, where the Google Mobile Ads SDK lives.
#![cfg(target_os = "android")]
use serde::Deserialize;
use tauri::{plugin::{Builder, PluginHandle, TauriPlugin}, Manager, Wry};

pub struct Ads(PluginHandle<Wry>);

#[derive(Deserialize)]
struct Shown {
    earned: bool,
}

impl Ads {
    /// Shows one rewarded ad. True when the player watched enough of it to earn the reward.
    pub async fn watch(&self) -> bool {
        self.0.run_mobile_plugin_async::<Shown>("watch", ()).await.map(|s| s.earned).unwrap_or(false)
    }
}

pub fn init() -> TauriPlugin<Wry> {
    Builder::new("namlo-ads")
        .setup(|app, api| {
            app.manage(Ads(api.register_android_plugin("com.najusdigital.namlo.ads", "AdsPlugin")?));
            Ok(())
        })
        .build()
}
