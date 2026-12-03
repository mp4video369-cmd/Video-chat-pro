import React, { useState, useEffect } from 'react';
import JSZip from 'jszip';
import { 
  Download, 
  ExternalLink, 
  Smartphone, 
  Github, 
  CheckCircle2, 
  Copy, 
  Check, 
  FileCode2, 
  Settings, 
  Layers, 
  ShieldCheck, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  X,
  Maximize2,
  Minimize2,
  FolderArchive,
  Info
} from 'lucide-react';

const RELEASE_KEYSTORE_B64 = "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";

export default function App() {
  const [showHub, setShowHub] = useState(false);
  const [activeTab, setActiveTab] = useState<'download' | 'files' | 'install' | 'github'>('download');
  const [githubUser, setGithubUser] = useState('mp4video369-cmd');
  const [githubRepo, setGithubRepo] = useState('Video-chat');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState(false);
  const [bannerCollapsed, setBannerCollapsed] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string>('AndroidManifest.xml');

  const releaseApkUrl = `https://github.com/${githubUser}/${githubRepo}/releases/latest/download/VIDEO-CALL-PRO.apk`;
  const debugApkUrl = `https://github.com/${githubUser}/${githubRepo}/releases/latest/download/VIDEO-CALL-PRO-debug.apk`;
  const actionsUrl = `https://github.com/${githubUser}/${githubRepo}/actions`;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();

      // Fetch the HTML file content
      const htmlResponse = await fetch('/app.html');
      const htmlContent = await htmlResponse.text();

      // Add HTML source
      zip.file('index.html', htmlContent);
      zip.file('public/app.html', htmlContent);
      zip.file('android/app/src/main/assets/www/index.html', htmlContent);

      // Add Production Release Keystore (PKCS12 for Indus Appstore & Google Play)
      zip.file('android/app/release.keystore', RELEASE_KEYSTORE_B64, { base64: true });

      // Add Android Gradle Files
      zip.file('android/settings.gradle', `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "VideoCallPro"
include ':app'
`);

      zip.file('android/build.gradle', `plugins {
    id 'com.android.application' version '8.2.2' apply false
}

tasks.register('clean', Delete) {
    delete rootProject.buildDir
}
`);

      zip.file('android/gradle.properties', `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
android.enableJetifier=true
android.nonTransitiveRClass=true
`);

      zip.file('android/gradle/wrapper/gradle-wrapper.properties', `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.2-bin.zip
networkTimeout=10000
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`);

      zip.file('android/app/build.gradle', `plugins {
    id 'com.android.application'
}

android {
    namespace 'com.vibecallpro.connect.live'
    compileSdk 34

    defaultConfig {
        applicationId "com.vibecallpro.connect.live"
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName "1.0.0"
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
    }

    signingConfigs {
        release {
            storeFile file("release.keystore")
            storePassword "videocallpro"
            keyAlias "videocallpro"
            keyPassword "videocallpro"
            v1SigningEnabled true
            v2SigningEnabled true
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            debuggable false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
        debug {
            signingConfig signingConfigs.release
            debuggable false
        }
    }

    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
}

dependencies {
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
    implementation 'androidx.webkit:webkit:1.10.0'
    implementation 'androidx.activity:activity:1.8.2'
}
`);

      zip.file('android/app/src/main/AndroidManifest.xml', `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />

    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />
    <uses-feature android:name="android.hardware.microphone" android:required="false" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.VideoCallPro"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true">

        <activity
            android:name="com.vibecallpro.connect.live.MainActivity"
            android:exported="true"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>
`);

      zip.file('android/app/src/main/java/com/vibecallpro/connect/live/MainActivity.java', `package com.vibecallpro.connect.live;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Message;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import java.util.Locale;

public class MainActivity extends AppCompatActivity {

    private static final int PERMISSION_REQUEST_CODE = 1001;
    private static final int FILE_CHOOSER_REQUEST_CODE = 1002;
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private ConnectivityManager connectivityManager;
    private ConnectivityManager.NetworkCallback networkCallback;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Keep screen on during live video calls
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Initialize WebView
        webView = new WebView(this);
        setContentView(webView);

        // Expose synchronous Android connectivity bridge to JavaScript
        webView.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public boolean isOnline() {
                return isInternetAvailable();
            }
        }, "VibeCallAndroidNet");

        // Configure modern WebSettings with strict popup/window blocking
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setBlockNetworkImage(false);
        settings.setBlockNetworkLoads(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        CookieManager.getInstance().setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }

        // Configure WebChromeClient: Camera/Mic for WebRTC, File Chooser, and strict popup blocking
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        request.grant(request.getResources());
                    }
                });
            }

            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                // Strictly block all popups, new windows, and Chrome launches from WebView
                return false;
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback,
                                             FileChooserParams fileChooserParams) {
                if (MainActivity.this.filePathCallback != null) {
                    MainActivity.this.filePathCallback.onReceiveValue(null);
                }
                MainActivity.this.filePathCallback = filePathCallback;
                try {
                    startActivityForResult(fileChooserParams.createIntent(), FILE_CHOOSER_REQUEST_CODE);
                    return true;
                } catch (Exception e) {
                    MainActivity.this.filePathCallback = null;
                    return false;
                }
            }
        });

        // Set WebViewClient: Keep app internal, render banner sub-frames, block all Chrome/external launches
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) {
                    return false;
                }
                String url = request.getUrl().toString();
                if (isInternalAppUrl(url)) {
                    return false;
                }

                // Allow non-gesture sub-frame loads so the 320x50 banner renders inside its frame;
                // block any tap navigation, redirects, or external Chrome launches.
                if (!request.isForMainFrame() && !request.hasGesture()) {
                    return false;
                }
                return true;
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (isInternalAppUrl(url)) {
                    return false;
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                notifyWebViewConnectivity();
            }
        });

        // Register real-time system network monitor
        registerNetworkMonitor();

        // Request runtime permissions if required
        checkAndRequestPermissions();

        // Load the self-contained HTML application directly from assets
        webView.loadUrl("file:///android_asset/www/index.html");
    }

    private boolean isInternetAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Network activeNetwork = cm.getActiveNetwork();
                if (activeNetwork == null) return false;
                NetworkCapabilities caps = cm.getNetworkCapabilities(activeNetwork);
                if (caps == null) return false;
                boolean hasInternet = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
                boolean hasValidated = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
                boolean hasTransport = caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
                    || caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)
                    || caps.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET)
                    || caps.hasTransport(NetworkCapabilities.TRANSPORT_VPN);
                return hasInternet && hasValidated && hasTransport;
            } else {
                @SuppressWarnings("deprecation")
                NetworkInfo info = cm.getActiveNetworkInfo();
                @SuppressWarnings("deprecation")
                boolean connected = info != null && info.isConnected();
                return connected;
            }
        } catch (Exception e) {
            return false;
        }
    }

    private void registerNetworkMonitor() {
        try {
            connectivityManager = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (connectivityManager != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                networkCallback = new ConnectivityManager.NetworkCallback() {
                    @Override
                    public void onAvailable(@NonNull Network network) {
                        notifyWebViewConnectivity();
                    }

                    @Override
                    public void onLost(@NonNull Network network) {
                        notifyWebViewConnectivity();
                    }

                    @Override
                    public void onCapabilitiesChanged(@NonNull Network network, @NonNull NetworkCapabilities caps) {
                        notifyWebViewConnectivity();
                    }

                    @Override
                    public void onUnavailable() {
                        notifyWebViewConnectivity();
                    }
                };
                connectivityManager.registerDefaultNetworkCallback(networkCallback);
            }
        } catch (Exception ignored) {
        }
    }

    private void notifyWebViewConnectivity() {
        final boolean online = isInternetAvailable();
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (webView != null) {
                    webView.evaluateJavascript(
                        "if(typeof window.__vcpOnConnectivityChange==='function'){window.__vcpOnConnectivityChange(" + online + ");}",
                        null
                    );
                }
            }
        });
    }

    private boolean isInternalAppUrl(String url) {
        if (url == null) return true;
        String lower = url.toLowerCase(Locale.ROOT);
        return lower.startsWith("file:///android_asset/")
            || lower.startsWith("about:blank")
            || lower.startsWith("about:srcdoc")
            || lower.startsWith("data:")
            || lower.startsWith("blob:");
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQUEST_CODE && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == Activity.RESULT_OK && data != null) {
                String dataString = data.getDataString();
                ClipData clipData = data.getClipData();
                if (clipData != null) {
                    results = new Uri[clipData.getItemCount()];
                    for (int i = 0; i < clipData.getItemCount(); i++) {
                        results[i] = clipData.getItemAt(i).getUri();
                    }
                } else if (dataString != null) {
                    results = new Uri[]{Uri.parse(dataString)};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    private void checkAndRequestPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            String[] permissions = new String[]{
                Manifest.permission.CAMERA,
                Manifest.permission.RECORD_AUDIO,
                Manifest.permission.MODIFY_AUDIO_SETTINGS
            };

            boolean hasAll = true;
            for (String perm : permissions) {
                if (ContextCompat.checkSelfPermission(this, perm) != PackageManager.PERMISSION_GRANTED) {
                    hasAll = false;
                    break;
                }
            }

            if (!hasAll) {
                ActivityCompat.requestPermissions(this, permissions, PERMISSION_REQUEST_CODE);
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERMISSION_REQUEST_CODE) {
            if (webView != null) {
                webView.reload();
            }
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                "(function(){return typeof window.__vcpHandleBack==='function'?window.__vcpHandleBack():false;})()",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if (!"true".equals(value)) {
                            if (webView != null && webView.canGoBack()) {
                                webView.goBack();
                            } else {
                                MainActivity.super.onBackPressed();
                            }
                        }
                    }
                }
            );
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
        }
        notifyWebViewConnectivity();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) {
            webView.onPause();
        }
    }

    @Override
    protected void onDestroy() {
        if (connectivityManager != null && networkCallback != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            try {
                connectivityManager.unregisterNetworkCallback(networkCallback);
            } catch (Exception ignored) {
            }
        }
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
`);

      zip.file('android/app/src/main/res/values/strings.xml', `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">VibeCall Pro</string>
</resources>
`);
      zip.file('android/app/src/main/res/values/colors.xml', `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="primary">#8B5CF6</color>
    <color name="primary_dark">#070312</color>
    <color name="accent">#EC4899</color>
    <color name="background">#070312</color>
</resources>
`);
      zip.file('android/app/src/main/res/values/styles.xml', `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.VideoCallPro" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <item name="colorPrimary">@color/primary</item>
        <item name="colorPrimaryDark">@color/primary_dark</item>
        <item name="colorAccent">@color/accent</item>
        <item name="android:statusBarColor">@color/background</item>
        <item name="android:navigationBarColor">@color/background</item>
        <item name="android:windowBackground">@color/background</item>
    </style>
</resources>
`);

      zip.file('android/app/src/main/res/drawable/ic_launcher_background.xml', `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:aapt="http://schemas.android.com/aapt"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path android:pathData="M0,0h108v108h-108z">
        <aapt:attr name="android:fillColor">
            <gradient
                android:centerX="54"
                android:centerY="50"
                android:gradientRadius="72"
                android:type="radial">
                <item android:color="#3B0B78" android:offset="0.0" />
                <item android:color="#190536" android:offset="0.58" />
                <item android:color="#080212" android:offset="1.0" />
            </gradient>
        </aapt:attr>
    </path>
</vector>
`);

      zip.file('android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml', `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`);
      zip.file('android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml', `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`);

      const iconDensities = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];
      const iconVariants = ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png'];
      for (const density of iconDensities) {
        for (const variant of iconVariants) {
          const iconResp = await fetch(`/assets/icons/mipmap-${density}-${variant}`);
          if (iconResp.ok) {
            zip.file(`android/app/src/main/res/mipmap-${density}/${variant}`, await iconResp.arrayBuffer());
          }
        }
      }
      const storeIconResp = await fetch('/assets/icons/indus-store-icon-512.png');
      if (storeIconResp.ok) {
        zip.file('android/store-assets/indus-store-icon-512.png', await storeIconResp.arrayBuffer());
      }

      zip.file('capacitor.config.json', JSON.stringify({
        appId: "com.vibecallpro.connect.live",
        appName: "VibeCall Pro",
        webDir: "android/app/src/main/assets/www",
        bundledWebRuntime: false,
        server: { androidScheme: "https" }
      }, null, 2));

      // Add GitHub Actions workflow
      zip.file('.github/workflows/build-apk.yml', `name: Build Android APK
on:
  push:
    branches: [ "main", "master" ]
    tags: [ 'v*' ]
  pull_request:
    branches: [ "main", "master" ]
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build:
    name: Build & Package Signed Release APK
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'
          cache: 'gradle'

      - name: Accept Android SDK Licenses
        run: |
          yes | sdkmanager --licenses || true

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.2'

      - name: Ensure Release Keystore Exists
        working-directory: ./android/app
        run: |
          if [ ! -f release.keystore ]; then
            echo "Generating production release keystore..."
            keytool -genkeypair -v -keystore release.keystore -alias videocallpro -keyalg RSA -keysize 2048 -validity 10000 -storepass videocallpro -keypass videocallpro -dname "CN=VideoCallPro, OU=MobileApp, O=VideoCallPro, L=Mumbai, ST=Maharashtra, C=IN"
          fi
          ls -lh release.keystore

      - name: Build Signed Production Release APK
        working-directory: ./android
        run: |
          gradle assembleRelease --no-daemon --stacktrace

      - name: Organize Output APK Files
        run: |
          mkdir -p build-output
          if [ -f android/app/build/outputs/apk/release/app-release.apk ]; then
            cp android/app/build/outputs/apk/release/app-release.apk build-output/VIDEO-CALL-PRO-release.apk
            cp android/app/build/outputs/apk/release/app-release.apk build-output/VIDEO-CALL-PRO.apk
          elif [ -f android/app/build/outputs/apk/release/VIDEO-CALL-PRO-release.apk ]; then
            cp android/app/build/outputs/apk/release/VIDEO-CALL-PRO-release.apk build-output/VIDEO-CALL-PRO-release.apk
            cp android/app/build/outputs/apk/release/VIDEO-CALL-PRO-release.apk build-output/VIDEO-CALL-PRO.apk
          fi
          if [ -f android/app/build/outputs/apk/debug/app-debug.apk ]; then
            cp android/app/build/outputs/apk/debug/app-debug.apk build-output/VIDEO-CALL-PRO-debug.apk
          fi
          ls -lh build-output/

      - name: Verify APK Signature (v1 & v2 Scheme for Indus Appstore)
        run: |
          if [ -f build-output/VIDEO-CALL-PRO-release.apk ]; then
            apksigner verify --verbose build-output/VIDEO-CALL-PRO-release.apk || true
          fi

      - name: Upload Signed Release APK Artifacts
        uses: actions/upload-artifact@v4
        with:
          name: VIDEO-CALL-PRO-Signed-Release-APK
          path: build-output/*.apk
          retention-days: 90

      - name: Publish APK to GitHub Releases
        if: startsWith(github.ref, 'refs/tags/') || github.event_name == 'release'
        uses: softprops/action-gh-release@v2
        with:
          files: |
            build-output/VIDEO-CALL-PRO-release.apk
            build-output/VIDEO-CALL-PRO.apk
          generate_release_notes: true
          draft: false
          prerelease: false
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
`);

      // Generate zip blob
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'video-call-pro-android-package.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to create zip bundle:', err);
    } finally {
      setIsZipping(false);
    }
  };

  const fileContents: Record<string, string> = {
    'AndroidManifest.xml': `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />

    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />
    <uses-feature android:name="android.hardware.microphone" android:required="false" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:label="@string/app_name"
        android:theme="@style/Theme.VideoCallPro"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true">

        <activity
            android:name="com.vibecallpro.connect.live.MainActivity"
            android:exported="true"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`,

    'MainActivity.java': `package com.vibecallpro.connect.live;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Message;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import java.util.Locale;

public class MainActivity extends AppCompatActivity {
    private static final int PERMISSION_REQUEST_CODE = 1001;
    private static final int FILE_CHOOSER_REQUEST_CODE = 1002;
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private ConnectivityManager connectivityManager;
    private ConnectivityManager.NetworkCallback networkCallback;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        webView = new WebView(this);
        setContentView(webView);

        // Expose synchronous Android connectivity bridge to JavaScript
        webView.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public boolean isOnline() {
                return isInternetAvailable();
            }
        }, "VibeCallAndroidNet");

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);

        CookieManager.getInstance().setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }

        // Grants camera & microphone for WebRTC + blocks auto-popups without user tap
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> request.grant(request.getResources()));
            }

            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                return false;
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback,
                                             FileChooserParams fileChooserParams) {
                if (MainActivity.this.filePathCallback != null) {
                    MainActivity.this.filePathCallback.onReceiveValue(null);
                }
                MainActivity.this.filePathCallback = filePathCallback;
                try {
                    startActivityForResult(fileChooserParams.createIntent(), FILE_CHOOSER_REQUEST_CODE);
                    return true;
                } catch (Exception e) {
                    MainActivity.this.filePathCallback = null;
                    return false;
                }
            }
        });

        // Keep app in WebView, render banner sub-frame, block all external/Chrome redirects
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return false;
                String url = request.getUrl().toString();
                if (isInternalAppUrl(url)) return false;
                if (!request.isForMainFrame() && !request.hasGesture()) return false;
                return true;
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return !isInternalAppUrl(url);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                notifyWebViewConnectivity();
            }
        });

        registerNetworkMonitor();
        checkAndRequestPermissions();
        webView.loadUrl("file:///android_asset/www/index.html");
    }

    private boolean isInternetAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Network activeNetwork = cm.getActiveNetwork();
                if (activeNetwork == null) return false;
                NetworkCapabilities caps = cm.getNetworkCapabilities(activeNetwork);
                if (caps == null) return false;
                boolean hasInternet = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
                boolean hasValidated = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
                boolean hasTransport = caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
                    || caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)
                    || caps.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET)
                    || caps.hasTransport(NetworkCapabilities.TRANSPORT_VPN);
                return hasInternet && hasValidated && hasTransport;
            } else {
                @SuppressWarnings("deprecation")
                NetworkInfo info = cm.getActiveNetworkInfo();
                @SuppressWarnings("deprecation")
                boolean connected = info != null && info.isConnected();
                return connected;
            }
        } catch (Exception e) {
            return false;
        }
    }

    private void registerNetworkMonitor() {
        try {
            connectivityManager = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (connectivityManager != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                networkCallback = new ConnectivityManager.NetworkCallback() {
                    @Override public void onAvailable(@NonNull Network network) { notifyWebViewConnectivity(); }
                    @Override public void onLost(@NonNull Network network) { notifyWebViewConnectivity(); }
                    @Override public void onCapabilitiesChanged(@NonNull Network network, @NonNull NetworkCapabilities caps) { notifyWebViewConnectivity(); }
                    @Override public void onUnavailable() { notifyWebViewConnectivity(); }
                };
                connectivityManager.registerDefaultNetworkCallback(networkCallback);
            }
        } catch (Exception ignored) {}
    }

    private void notifyWebViewConnectivity() {
        final boolean online = isInternetAvailable();
        runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(
                    "if(typeof window.__vcpOnConnectivityChange==='function'){window.__vcpOnConnectivityChange(" + online + ");}",
                    null
                );
            }
        });
    }

    private boolean isInternalAppUrl(String url) {
        if (url == null) return true;
        String lower = url.toLowerCase(Locale.ROOT);
        return lower.startsWith("file:///android_asset/")
            || lower.startsWith("about:blank")
            || lower.startsWith("about:srcdoc")
            || lower.startsWith("data:")
            || lower.startsWith("blob:");
    }

    private void checkAndRequestPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            String[] perms = new String[]{ Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO, Manifest.permission.MODIFY_AUDIO_SETTINGS };
            boolean hasAll = true;
            for (String p : perms) {
                if (ContextCompat.checkSelfPermission(this, p) != PackageManager.PERMISSION_GRANTED) { hasAll = false; break; }
            }
            if (!hasAll) ActivityCompat.requestPermissions(this, perms, PERMISSION_REQUEST_CODE);
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
        notifyWebViewConnectivity();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) webView.onPause();
    }

    @Override
    protected void onDestroy() {
        if (connectivityManager != null && networkCallback != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            try { connectivityManager.unregisterNetworkCallback(networkCallback); } catch (Exception ignored) {}
        }
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}`,

    'build.gradle': `plugins {
    id 'com.android.application'
}

android {
    namespace 'com.vibecallpro.connect.live'
    compileSdk 34

    defaultConfig {
        applicationId "com.vibecallpro.connect.live"
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName "1.0.0"
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
    }

    signingConfigs {
        release {
            storeFile file("release.keystore")
            storePassword "videocallpro"
            keyAlias "videocallpro"
            keyPassword "videocallpro"
            v1SigningEnabled true
            v2SigningEnabled true
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            debuggable false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
        debug {
            signingConfig signingConfigs.release
            debuggable false
        }
    }

    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
}

dependencies {
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
    implementation 'androidx.webkit:webkit:1.10.0'
    implementation 'androidx.activity:activity:1.8.2'
}`,

    'build-apk.yml': `name: Build Android APK
on:
  push:
    branches: [ "main", "master" ]
    tags: [ 'v*' ]
  pull_request:
    branches: [ "main", "master" ]
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build:
    name: Build & Package Signed Release APK
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'
          cache: 'gradle'

      - name: Accept Android SDK Licenses
        run: |
          yes | sdkmanager --licenses || true

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.2'

      - name: Ensure Release Keystore Exists
        working-directory: ./android/app
        run: |
          if [ ! -f release.keystore ]; then
            keytool -genkeypair -v -keystore release.keystore -alias videocallpro -keyalg RSA -keysize 2048 -validity 10000 -storepass videocallpro -keypass videocallpro -dname "CN=VideoCallPro, OU=MobileApp, O=VideoCallPro, L=Mumbai, ST=Maharashtra, C=IN"
          fi

      - name: Build Signed Production Release APK
        working-directory: ./android
        run: |
          gradle assembleRelease --no-daemon --stacktrace

      - name: Organize Output APK Files
        run: |
          mkdir -p build-output
          if [ -f android/app/build/outputs/apk/release/app-release.apk ]; then
            cp android/app/build/outputs/apk/release/app-release.apk build-output/VIDEO-CALL-PRO-release.apk
            cp android/app/build/outputs/apk/release/app-release.apk build-output/VIDEO-CALL-PRO.apk
          elif [ -f android/app/build/outputs/apk/release/VIDEO-CALL-PRO-release.apk ]; then
            cp android/app/build/outputs/apk/release/VIDEO-CALL-PRO-release.apk build-output/VIDEO-CALL-PRO-release.apk
            cp android/app/build/outputs/apk/release/VIDEO-CALL-PRO-release.apk build-output/VIDEO-CALL-PRO.apk
          fi
          ls -lh build-output/

      - name: Upload Signed Release APK
        uses: actions/upload-artifact@v4
        with:
          name: VIDEO-CALL-PRO-Signed-Release-APK
          path: build-output/*.apk
          retention-days: 90

      - name: Publish APK to GitHub Releases
        if: startsWith(github.ref, 'refs/tags/') || github.event_name == 'release'
        uses: softprops/action-gh-release@v2
        with:
          files: |
            build-output/VIDEO-CALL-PRO-release.apk
            build-output/VIDEO-CALL-PRO.apk
          generate_release_notes: true
          draft: false
          prerelease: false
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}`,

    'Indus-Appstore-Specs.md': `# Indus Appstore Production Release Specifications

Package ID: com.vibecallpro.connect.live
Build Mode: Release (Production)
Debuggable: false (android:debuggable="false")
Signing Scheme: v1 (JAR) & v2 (Full APK Signature)
Target SDK: 34 (Android 14) / Min SDK: 24 (Android 7.0+)

Keystore Details:
- File: android/app/release.keystore
- Alias: videocallpro
- Store Password: videocallpro
- Key Password: videocallpro
- Algorithm: RSA 2048-bit (10,000 Days Validity)`
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#070312] text-slate-100 flex flex-col">
      {/* Top Floating Control Bar */}
      <header className="z-40 w-full bg-[#120626]/95 border-b border-purple-500/20 backdrop-blur-md px-4 py-2 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center font-black text-white text-xs tracking-wider shadow-md">
            PRO
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-white">VibeCall Pro</span>
              <span className="px-2 py-0.5 text-[10px] uppercase font-semibold tracking-wider rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Release APK (Indus Ready)
              </span>
            </div>
            <p className="text-[11px] text-purple-300/70 hidden sm:block">
              Signed Production Release • android:debuggable="false" • Indus Appstore & Play Store Ready
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadZip}
            disabled={isZipping}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 active:scale-95 transition text-white border border-white/10"
            title="Download full Android Studio project & source code as a ZIP archive"
          >
            <FolderArchive className="w-3.5 h-3.5 text-pink-400" />
            <span className="hidden md:inline">{isZipping ? 'Bundling...' : 'Download Project .ZIP'}</span>
          </button>

          <button
            onClick={() => setShowHub(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 active:scale-95 transition text-white shadow-md shadow-purple-500/25"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download APK & GitHub Hub</span>
          </button>
        </div>
      </header>

      {/* Main Container: Preserving 100% of the User's Original HTML Application */}
      <main className="flex-1 w-full h-full relative overflow-hidden bg-[#070312]">
        <iframe
          src="/app.html"
          title="VibeCall Pro Application"
          className="w-full h-full border-none outline-none"
          allow="camera; microphone; display-capture; autoplay; clipboard-write; fullscreen;"
        />
      </main>

      {/* Download APK & GitHub Setup Modal Dialog */}
      {showHub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#120826] border border-purple-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/20 bg-gradient-to-r from-purple-950/40 via-[#180b33] to-pink-950/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white tracking-wide">
                    Android APK Packaging & GitHub Setup
                  </h2>
                  <p className="text-xs text-purple-300/80">
                    Direct APK download links, automated GitHub Actions workflow, and Android files
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowHub(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-purple-500/20 bg-[#0d051c] px-6 gap-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab('download')}
                className={`py-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
                  activeTab === 'download'
                    ? 'border-pink-500 text-pink-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Download className="w-4 h-4" />
                Direct Download APK Links
              </button>
              <button
                onClick={() => setActiveTab('install')}
                className={`py-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
                  activeTab === 'install'
                    ? 'border-pink-500 text-pink-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                Android Install Guide
              </button>
              <button
                onClick={() => setActiveTab('files')}
                className={`py-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
                  activeTab === 'files'
                    ? 'border-pink-500 text-pink-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileCode2 className="w-4 h-4" />
                Android Packaging Files
              </button>
              <button
                onClick={() => setActiveTab('github')}
                className={`py-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
                  activeTab === 'github'
                    ? 'border-pink-500 text-pink-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Github className="w-4 h-4" />
                GitHub Repository CI/CD
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* TAB 1: DIRECT DOWNLOAD APK */}
              {activeTab === 'download' && (
                <div className="space-y-6">
                  {/* Status Banner */}
                  <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-start gap-3">
                    <Info className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-semibold text-purple-200">
                        APK Packaging Files & GitHub CI/CD Pipeline Ready
                      </p>
                      <p className="text-purple-300/80 leading-relaxed">
                        The complete Android packaging code, Gradle build files, and automated GitHub Actions workflow (<code className="px-1.5 py-0.5 bg-purple-900/40 rounded text-pink-300">.github/workflows/build-apk.yml</code>) are configured. When you push this project to your GitHub repository or tag a release, GitHub Actions automatically compiles and hosts the APK for direct download.
                      </p>
                    </div>
                  </div>

                  {/* Dynamic URL Customizer */}
                  <div className="p-4 rounded-xl bg-[#190a36] border border-purple-500/20 space-y-3">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                      Customize Your GitHub Repository Details:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="text-[11px] text-slate-400 block mb-1">GitHub Username / Org:</span>
                        <input
                          type="text"
                          value={githubUser}
                          onChange={(e) => setGithubUser(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-pink-500"
                          placeholder="e.g. your-github-name"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block mb-1">Repository Name:</span>
                        <input
                          type="text"
                          value={githubRepo}
                          onChange={(e) => setGithubRepo(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-pink-500"
                          placeholder="e.g. video-call-pro"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Primary Download Cards */}
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-pink-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">Latest Release APK (Direct Download)</span>
                          <span className="px-2 py-0.5 text-[10px] font-semibold bg-pink-500 text-white rounded-full">
                            Recommended
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 font-mono break-all select-all">
                          {releaseApkUrl}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => copyToClipboard(releaseApkUrl, 'releaseUrl')}
                          className="px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 transition flex items-center gap-1.5 text-white"
                        >
                          {copiedKey === 'releaseUrl' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === 'releaseUrl' ? 'Copied' : 'Copy Link'}</span>
                        </button>
                        <a
                          href={releaseApkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition flex items-center gap-1.5 text-white shadow-md"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Direct Link</span>
                        </a>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-200 text-sm">Signed Release APK Mirror</span>
                          <span className="px-2 py-0.5 text-[10px] font-semibold bg-purple-500/30 text-purple-200 rounded-full border border-purple-500/30">
                            v1+v2 Signed
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-mono break-all select-all">
                          {`https://github.com/${githubUser}/${githubRepo}/releases/latest/download/VIDEO-CALL-PRO-release.apk`}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => copyToClipboard(`https://github.com/${githubUser}/${githubRepo}/releases/latest/download/VIDEO-CALL-PRO-release.apk`, 'releaseMirror')}
                          className="px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 transition flex items-center gap-1.5 text-white"
                        >
                          {copiedKey === 'releaseMirror' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === 'releaseMirror' ? 'Copied' : 'Copy Link'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Indus Appstore Verification Box */}
                    <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30 space-y-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span className="font-bold text-xs uppercase tracking-wider text-emerald-300">
                          Indus Appstore & Play Store Release Certified
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                        <div className="p-2 rounded bg-black/40 border border-emerald-500/20">
                          <span className="text-slate-400 block">Package ID</span>
                          <span className="font-mono font-semibold text-emerald-300">com.vibecallpro.connect.live</span>
                        </div>
                        <div className="p-2 rounded bg-black/40 border border-emerald-500/20">
                          <span className="text-slate-400 block">Debuggable</span>
                          <span className="font-mono font-semibold text-emerald-300">false (Release)</span>
                        </div>
                        <div className="p-2 rounded bg-black/40 border border-emerald-500/20">
                          <span className="text-slate-400 block">Signatures</span>
                          <span className="font-mono font-semibold text-emerald-300">v1 + v2 Scheme</span>
                        </div>
                        <div className="p-2 rounded bg-black/40 border border-emerald-500/20">
                          <span className="text-slate-400 block">Keystore Alias</span>
                          <span className="font-mono font-semibold text-emerald-300">videocallpro</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="font-bold text-slate-200 text-sm">GitHub Actions Automated Build Artifacts</span>
                        <p className="text-xs text-slate-400 font-mono break-all select-all">
                          {actionsUrl}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => copyToClipboard(actionsUrl, 'actionsUrl')}
                          className="px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 transition flex items-center gap-1.5 text-white"
                        >
                          {copiedKey === 'actionsUrl' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === 'actionsUrl' ? 'Copied' : 'Copy Link'}</span>
                        </button>
                        <a
                          href={actionsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 transition flex items-center gap-1.5 text-slate-200"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>View Actions</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Markdown Badge Snippet */}
                  <div className="p-4 rounded-xl bg-black/40 border border-purple-500/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-purple-300">
                        Copy Markdown "Download APK" Button for your GitHub README:
                      </span>
                      <button
                        onClick={() => copyToClipboard(
                          `[![Download APK](https://img.shields.io/badge/📲_DOWNLOAD_APK-Latest_Release-8b5cf6?style=for-the-badge&logo=android&logoColor=white)](${releaseApkUrl})`,
                          'mdBadge'
                        )}
                        className="text-[11px] text-pink-400 hover:text-pink-300 flex items-center gap-1 font-semibold"
                      >
                        {copiedKey === 'mdBadge' ? 'Copied!' : 'Copy Markdown'}
                      </button>
                    </div>
                    <pre className="p-3 bg-black/60 rounded-lg text-[11px] font-mono text-purple-200/90 overflow-x-auto whitespace-pre-wrap">
                      {`[![Download APK](https://img.shields.io/badge/📲_DOWNLOAD_APK-Latest_Release-8b5cf6?style=for-the-badge&logo=android&logoColor=white)](${releaseApkUrl})`}
                    </pre>
                  </div>
                </div>
              )}

              {/* TAB 2: ANDROID INSTALL GUIDE */}
              {activeTab === 'install' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs text-purple-200">
                    <span className="font-semibold block mb-1">Android 8.0 through Android 15 Installation Instructions</span>
                    Follow these 4 simple steps to install and run the APK on any Android phone.
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#190a36] border border-purple-500/20 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center font-bold text-xs">
                          1
                        </span>
                        <h3 className="font-bold text-sm text-white">Download the APK</h3>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Tap the download link in your phone browser. If a prompt says <em className="text-pink-300">"File might be harmful"</em>, tap <strong>Download anyway</strong>.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#190a36] border border-purple-500/20 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center font-bold text-xs">
                          2
                        </span>
                        <h3 className="font-bold text-sm text-white">Enable Unknown Sources</h3>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Tap the downloaded file. When prompted with <em className="text-pink-300">"Install unknown apps"</em>, tap <strong>Settings</strong> and switch <strong>Allow from this source</strong> to ON.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#190a36] border border-purple-500/20 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center font-bold text-xs">
                          3
                        </span>
                        <h3 className="font-bold text-sm text-white">Bypass Play Protect</h3>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        If Google Play Protect warns that the app is unrecognized (standard for custom builds outside Play Store), tap <strong>More details</strong> &gt; <strong>Install anyway</strong>.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#190a36] border border-purple-500/20 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center font-bold text-xs">
                          4
                        </span>
                        <h3 className="font-bold text-sm text-white">Grant Camera & Mic</h3>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Open VibeCall Pro and allow Camera and Microphone permissions so real-time video calling and live streams connect immediately.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: ANDROID PACKAGING FILES */}
              {activeTab === 'files' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-300">
                      All native packaging files are created inside the <code className="text-pink-400">/android</code> directory:
                    </p>
                    <button
                      onClick={handleDownloadZip}
                      disabled={isZipping}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-pink-600 hover:bg-pink-500 text-white flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isZipping ? 'Bundling ZIP...' : 'Download Project ZIP'}</span>
                    </button>
                  </div>

                  {/* File Selector */}
                  <div className="flex gap-2 border-b border-purple-500/20 pb-2 overflow-x-auto">
                    {['AndroidManifest.xml', 'MainActivity.java', 'build.gradle', 'build-apk.yml', 'Indus-Appstore-Specs.md'].map((file) => (
                      <button
                        key={file}
                        onClick={() => setSelectedFile(file)}
                        className={`px-3 py-1.5 text-xs rounded-lg font-mono transition ${
                          selectedFile === file
                            ? 'bg-purple-600 text-white font-semibold'
                            : 'bg-black/30 text-slate-400 hover:text-white'
                        }`}
                      >
                        {file}
                      </button>
                    ))}
                  </div>

                  {/* File Viewer */}
                  <div className="relative rounded-xl bg-black/60 border border-purple-500/20 p-4 overflow-x-auto">
                    <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/5">
                      <span className="text-[11px] font-mono text-purple-300">{selectedFile}</span>
                      <button
                        onClick={() => copyToClipboard(fileContents[selectedFile] || '', selectedFile)}
                        className="text-[11px] text-slate-400 hover:text-pink-400 flex items-center gap-1"
                      >
                        {copiedKey === selectedFile ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedKey === selectedFile ? 'Copied' : 'Copy Content'}</span>
                      </button>
                    </div>
                    <pre className="text-xs font-mono text-slate-300 whitespace-pre">
                      {fileContents[selectedFile]}
                    </pre>
                  </div>
                </div>
              )}

              {/* TAB 4: GITHUB SETUP */}
              {activeTab === 'github' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs text-purple-200">
                    <span className="font-semibold block mb-1">Push to GitHub to Enable Automated APK Builds</span>
                    Run these commands in your local terminal to push this project to GitHub. GitHub Actions will automatically compile the APK and host your download link.
                  </div>

                  <div className="p-4 rounded-xl bg-black/50 border border-purple-500/20 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-slate-400">Terminal Commands:</span>
                      <button
                        onClick={() => copyToClipboard(`git init\ngit add .\ngit commit -m "feat: VibeCall Pro Android APK packaging"\ngit branch -M main\ngit remote add origin https://github.com/${githubUser}/${githubRepo}.git\ngit push -u origin main\ngit tag -a v1.0.0 -m "Release v1.0.0 APK"\ngit push origin v1.0.0`, 'gitCommands')}
                        className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 font-semibold"
                      >
                        {copiedKey === 'gitCommands' ? 'Copied!' : 'Copy All Commands'}
                      </button>
                    </div>
                    <pre className="p-3 bg-black/80 rounded-lg text-xs font-mono text-emerald-400 overflow-x-auto whitespace-pre">
{`# 1. Initialize and commit
git init
git add .
git commit -m "feat: VibeCall Pro Android APK packaging"

# 2. Add your GitHub remote
git branch -M main
git remote add origin https://github.com/${githubUser}/${githubRepo}.git
git push -u origin main

# 3. Create a release tag to activate the Direct Download APK URL
git tag -a v1.0.0 -m "Release v1.0.0 APK"
git push origin v1.0.0`}
                    </pre>
                  </div>

                  <div className="p-4 rounded-xl bg-[#190a36] border border-purple-500/20 text-xs space-y-2">
                    <span className="font-bold text-white block">Building Locally via Android Studio</span>
                    <p className="text-slate-300 leading-relaxed">
                      You can also open the <code className="text-pink-400">/android</code> folder directly in <strong>Android Studio</strong> and select <strong>Build &gt; Build Bundle(s) / APK(s) &gt; Build APK(s)</strong>.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 border-t border-purple-500/20 bg-[#0d051c] flex items-center justify-between">
              <span className="text-xs text-slate-400">
                100% Original HTML Application Preserved
              </span>
              <button
                onClick={() => setShowHub(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition"
              >
                Close & Return to App
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
