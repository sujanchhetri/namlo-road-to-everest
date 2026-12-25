#[tauri::command]
fn quit(app: tauri::AppHandle) {
    app.exit(0);
}

// Ads are only in the Google Play bundle, which is built with the ads feature. Everywhere else these two say no.
#[tauri::command]
fn has_ads() -> bool {
    cfg!(all(feature = "ads", target_os = "android"))
}

#[tauri::command]
async fn watch_ad(app: tauri::AppHandle) -> bool {
    #[cfg(all(feature = "ads", target_os = "android"))]
    return tauri::Manager::state::<namlo_ads::Ads>(&app).watch().await;
    #[cfg(not(all(feature = "ads", target_os = "android")))]
    {
        let _ = app;
        false
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    #[cfg(all(feature = "ads", target_os = "android"))]
    let builder = builder.plugin(namlo_ads::init());
    builder
        .invoke_handler(tauri::generate_handler![quit, has_ads, watch_ad])
        .run(tauri::generate_context!())
        .expect("error while running Namlo");
}
