# Android APK build

This repository builds an Android debug APK automatically with GitHub Actions.

1. Open the repository's **Actions** tab.
2. Select **Build Android APK**.
3. Tap **Run workflow** and confirm.
4. When the run is green, open it and download the **seba-android-apk** artifact ZIP.
5. Extract the ZIP and install `app-debug.apk` on an Android phone. Allow installation from that source if Android asks.

This is an Android debug APK, not a Play Store-signed release. iPhone cannot install APK files.
