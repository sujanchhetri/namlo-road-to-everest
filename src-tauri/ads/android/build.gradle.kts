// The IDs from AdMob. They are public. With NAMLO_TEST_ADS=true the bundle shows Google's test ads, which are safe to tap and never pay.
val testAds = System.getenv("NAMLO_TEST_ADS") == "true"
val admobApp = "ca-app-pub-8791656041929131~3827839298"
val admobRewarded = if (testAds) "ca-app-pub-3940256099942544/5224354917" else "ca-app-pub-8791656041929131/4947505968"

plugins {
    id("com.android.library")
}

android {
    namespace = "com.najusdigital.namlo.ads"
    compileSdk = 36

    defaultConfig {
        minSdk = 24
        consumerProguardFiles("consumer-rules.pro")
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
