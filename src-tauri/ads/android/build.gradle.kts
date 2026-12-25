// The two IDs from AdMob. They are public. These are Google's test ones, which always show test ads and never pay.
val admobApp = "ca-app-pub-3940256099942544~3347511713"
val admobRewarded = "ca-app-pub-3940256099942544/5224354917"

plugins {
    id("com.android.library")
}

android {
    namespace = "com.najusdigital.namlo.ads"
    compileSdk = 36

    defaultConfig {
        minSdk = 24
        manifestPlaceholders["admobApp"] = admobApp
        buildConfigField("String", "REWARDED", "\"$admobRewarded\"")
    }
    buildFeatures {
        buildConfig = true
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_1_8
        targetCompatibility = JavaVersion.VERSION_1_8
    }
}

dependencies {
    implementation("com.google.android.gms:play-services-ads:25.4.0")
    implementation(project(":tauri-android"))
}
