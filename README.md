# 📱 VibeCall Pro — Android APK & Source Repository

[![Build Android APK](https://img.shields.io/badge/GitHub_Actions-Automated_APK_Build-22c55e?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/build-apk.yml)
[![Platform](https://img.shields.io/badge/Platform-Android_8.0+-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://www.android.com/)
[![License](https://img.shields.io/badge/License-Apache_2.0-8b5cf6?style=for-the-badge)](LICENSE)

> **VibeCall Pro — Connect. Talk. Live.**  
> A high-performance, real-time video calling, live streaming, and interactive chat application packaged into a native Android APK with full hardware camera and microphone integration.

---

## 🚀 Direct Download APK

<div align="center">

### ⬇️ [CLICK HERE TO DOWNLOAD LATEST ANDROID APK](https://github.com/mp4video369-cmd/Video-chat/releases/latest/download/VIDEO-CALL-PRO.apk) ⬇️

[![Download APK Button](https://img.shields.io/badge/📲_DOWNLOAD_APK-Latest_Release_(Direct)-8b5cf6?style=for-the-badge&logo=android&logoColor=white)](https://github.com/mp4video369-cmd/Video-chat/releases/latest/download/VIDEO-CALL-PRO.apk)
[![Download from Actions](https://img.shields.io/badge/📦_Download_from-Actions_Artifacts-0284c7?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mp4video369-cmd/Video-chat/actions)

</div>

### 🔗 Available Download Mirrors:

| Build Flavor | File Name | Direct Download Link | Description |
| :--- | :--- | :--- | :--- |
| **Signed Production Release (Indus Appstore Ready)** | `VIDEO-CALL-PRO.apk` | [Direct Download](https://github.com/mp4video369-cmd/Video-chat/releases/latest/download/VIDEO-CALL-PRO.apk) | Production signed APK with v1+v2 scheme, non-debuggable |
| **Release APK (Mirrored)** | `VIDEO-CALL-PRO-release.apk` | [Direct Download](https://github.com/mp4video369-cmd/Video-chat/releases/latest/download/VIDEO-CALL-PRO-release.apk) | Direct release APK mirror |
| **GitHub Actions Artifacts** | `VIDEO-CALL-PRO-Signed-Release-APK.zip` | [Browse Artifacts](https://github.com/mp4video369-cmd/Video-chat/actions) | Latest signed APK built from GitHub Actions |

---

## 🏬 Indus Appstore & Production Release Specifications

This APK is configured to meet all Indus Appstore developer requirements:
- **Package ID:** `com.vibecallpro.abb.app` (Clean release ID, no `.debug` suffix)
- **App Icon:** Official high-resolution VibeCall Pro launcher icons (`mipmap-mdpi` to `mipmap-xxxhdpi` + `mipmap-anydpi-v26` adaptive icon + `android/store-assets/indus-store-icon-512.png` 1:1 store listing icon)
- **Debuggable Status:** `android:debuggable="false"` (Enforced in release build)
- **Signature Schemes:** Both **APK Signature Scheme v1 (JAR)** and **v2 (Full APK Signature)** are enabled
- **Target SDK:** 34 (Android 14) / Min SDK: 24 (Android 7.0+)
- **Release Keystore Details:**
  - Keystore File: `android/app/release.keystore`
  - Keystore Password: `videocallpro`
  - Key Alias: `videocallpro`
  - Key Password: `videocallpro`
  - Key Algorithm: RSA 2048-bit (Validity: 10,000 Days)

---

## 📲 How to Install on Android (Step-by-Step)

Follow these simple steps to install the APK on any Android phone or tablet (Android 8.0 to Android 15+):

### Step 1: Download the APK
1. Tap the **[Download APK](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY/releases/latest/download/VIDEO-CALL-PRO.apk)** button above directly on your Android phone browser (Chrome, Samsung Internet, Brave, etc.).
2. If your browser displays *"File might be harmful. Do you want to download VIDEO-CALL-PRO.apk anyway?"*, tap **Download anyway** (this standard warning appears for any app downloaded outside the Google Play Store).

### Step 2: Allow Installation from Unknown Sources
1. Once downloaded, open your phone's notification panel or go to the **Files / Downloads** app and tap `VIDEO-CALL-PRO.apk`.
2. If prompted: **"For your security, your phone is not allowed to install unknown apps from this source"**:
   - Tap **Settings**.
   - Toggle **Allow from this source** to **ON**.
   - Tap the Back button.

### Step 3: Complete Installation & Launch
1. Tap **Install**.
2. If Google Play Protect shows a dialog *"Blocked by Play Protect / Unrecognized app"*, tap **More details** and select **Install anyway**.
3. Tap **Open** when installation completes.
4. When prompted, allow **Camera** and **Microphone** permissions to enable live video calling and audio streaming.

---

## ⚙️ Automated GitHub Actions CI/CD Pipeline

This repository includes a fully configured automated build pipeline (`.github/workflows/build-apk.yml`).

### How It Works:
1. **On Every Push or Pull Request**:
   - GitHub Actions spins up an Ubuntu VM with JDK 17 and Android SDK.
   - Automatically compiles `assembleDebug` and `assembleRelease`.
   - Packages `VIDEO-CALL-PRO.apk` and uploads it directly to the **Actions Artifacts** tab (available for 90 days).
2. **On Git Release or Tag (`v*.*.*`)**:
   - Compiles the APKs.
   - Automatically attaches `VIDEO-CALL-PRO.apk` to the GitHub Release.
   - Makes the direct download URL (`https://github.com/<user>/<repo>/releases/latest/download/VIDEO-CALL-PRO.apk`) permanently live!

---

## 📂 Repository File Structure

```text
├── .github/
│   └── workflows/
│       └── build-apk.yml          # GitHub Actions automated APK build & release workflow
├── android/                       # Complete native Android Gradle packaging project
│   ├── build.gradle               # Root Gradle build script
│   ├── settings.gradle            # Project module settings
│   ├── gradle.properties          # JVM memory and AndroidX flags
│   └── app/
│       ├── build.gradle           # App module build file (compileSdk 34, minSdk 24)
│       └── src/main/
│           ├── AndroidManifest.xml # Permissions (CAMERA, AUDIO, INTERNET, WAKE_LOCK)
│           ├── assets/
│           │   └── www/
│           │       └── index.html # Complete self-contained HTML application source
│           ├── java/com/vibecallpro/abb/app/
│           │   └── MainActivity.java # WebView with WebRTC & camera permission handlers
│   │       └── res/
│   │           ├── drawable/
│   │           │   └── ic_launcher_background.xml
│   │           ├── mipmap-anydpi-v26/
│   │           │   ├── ic_launcher.xml
│   │           │   └── ic_launcher_round.xml
│   │           ├── mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}/
│   │           │   ├── ic_launcher.png
│   │           │   ├── ic_launcher_round.png
│   │           │   └── ic_launcher_foreground.png
│   │           └── values/
│   │               ├── strings.xml
│   │               ├── colors.xml
│   │               └── styles.xml
│   └── store-assets/
│       └── indus-store-icon-512.png # 512x512 Indus Appstore upload icon matching APK icon 1:1
├── capacitor.config.json          # Capacitor packaging configuration
├── public/
│   └── app.html                   # HTML source file for web preview
├── src/
│   └── App.tsx                    # Web portal preview & build management hub
└── README.md                      # Documentation with direct APK download links
```

---

## 🛠️ How to Push to Your Own GitHub Repository

To host this repository and enable the automated APK releases:

```bash
# 1. Initialize git (if not already initialized)
git init

# 2. Add all source and packaging files
git add .
git commit -m "feat: Initial commit of VibeCall Pro and Android APK packaging"

# 3. Create a new repository on GitHub (e.g. video-call-pro)

# 4. Link your remote and push
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/video-call-pro.git
git branch -M main
git push -u origin main

# 5. Create a release tag to generate the direct download link
git tag -a v1.0.0 -m "Release v1.0.0 APK"
git push origin v1.0.0
```

Once pushed, GitHub Actions will automatically compile the APK and publish the release.

---

## 💻 Local Build with Android Studio

If you prefer building locally on your computer:
1. Open **Android Studio**.
2. Select **Open an Existing Project** and choose the `android/` directory.
3. Wait for Gradle sync to complete.
4. Click **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
5. The generated APK will be in `android/app/build/outputs/apk/debug/app-debug.apk`.

Or build from the terminal:
```bash
cd android
./gradlew assembleDebug
```

---

## 📄 License
This project is licensed under the Apache 2.0 License.
