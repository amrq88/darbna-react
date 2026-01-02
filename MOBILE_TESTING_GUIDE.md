# Mobile Testing Guide - Darbna App

This guide explains how to test the Darbna React app on iPhone and Android devices, and how to generate APK files for client testing.

## 📱 Prerequisites

### For Android Testing:
- **Android Studio** (latest version) - [Download here](https://developer.android.com/studio)
- **Java JDK 11 or higher** (usually included with Android Studio)
- **Android SDK** (installed via Android Studio)

### For iOS Testing (requires macOS):
- **macOS** (required - iOS development only works on Mac)
- **Xcode** (latest version) - [Download from App Store](https://apps.apple.com/us/app/xcode/id497799835)
- **CocoaPods** (for iOS dependencies) - Install via: `sudo gem install cocoapods`

---

## 🚀 Quick Start

### 1. Build the React App
```bash
npm run build
```

### 2. Sync with Capacitor
```bash
npm run cap:sync
```
This command builds the app and syncs it with native platforms.

---

## 🤖 Android Testing & APK Generation

### Option 1: Test on Android Emulator

1. **Open Android Studio**
2. **Start an Android Virtual Device (AVD)**:
   - Tools → Device Manager
   - Create a new device or use an existing one
   - Click the Play button to start the emulator

3. **Open the Android project in Android Studio**:
   ```bash
   npm run cap:open:android
   ```
   Or manually: Open `android` folder in Android Studio

4. **Run the app**:
   - Click the green "Run" button in Android Studio
   - Select your emulator or connected device
   - The app will build and install automatically

### Option 2: Test on Physical Android Device

1. **Enable Developer Options on your Android phone**:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings → Developer Options
   - Enable "USB Debugging"

2. **Connect your phone via USB** to your computer

3. **Open the project**:
   ```bash
   npm run cap:open:android
   ```

4. **Run the app** from Android Studio (your device should appear in the device list)

### Generate APK for Client Testing

#### Debug APK (for testing):
```bash
npm run android:build:debug
```
The APK will be located at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

#### Release APK (for distribution):
```bash
npm run android:build
```
The APK will be located at:
```
android/app/build/outputs/apk/release/app-release.apk
```

**Note**: The release APK needs to be signed. For testing purposes, you can use the debug APK or create a keystore for signing.

#### Sign the Release APK (Optional):

1. **Create a keystore** (first time only):
   ```bash
   keytool -genkey -v -keystore darbna-release-key.keystore -alias darbna -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Create `android/app/keystore.properties`**:
   ```properties
   storePassword=your_store_password
   keyPassword=your_key_password
   keyAlias=darbna
   storeFile=../darbna-release-key.keystore
   ```

3. **Update `android/app/build.gradle`** to use the keystore (add before `android` block):
   ```gradle
   def keystorePropertiesFile = rootProject.file("keystore.properties")
   def keystoreProperties = new Properties()
   if (keystorePropertiesFile.exists()) {
       keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
   }
   ```

4. **Add signing config** in `android/app/build.gradle`:
   ```gradle
   android {
       ...
       signingConfigs {
           release {
               if (keystorePropertiesFile.exists()) {
                   keyAlias keystoreProperties['keyAlias']
                   keyPassword keystoreProperties['keyPassword']
                   storeFile file(keystoreProperties['storeFile'])
                   storePassword keystoreProperties['storePassword']
               }
           }
       }
       buildTypes {
           release {
               signingConfig signingConfigs.release
               ...
           }
       }
   }
   ```

5. **Build signed APK**:
   ```bash
   npm run android:build
   ```

### Share APK with Client

1. **Upload the APK** to a file sharing service (Google Drive, Dropbox, etc.)
2. **Send the link** to your client
3. **Client instructions**:
   - Download the APK on their Android device
   - Go to Settings → Security → Enable "Install from Unknown Sources"
   - Open the downloaded APK file
   - Tap "Install"

---

## 🍎 iOS Testing (macOS Required)

### Option 1: Test on iOS Simulator (No Developer Account Needed)

1. **Open Xcode**:
   ```bash
   npm run cap:open:ios
   ```
   Or manually: Open `ios/App/App.xcworkspace` in Xcode

2. **Select a Simulator**:
   - Click the device selector at the top
   - Choose an iPhone simulator (e.g., iPhone 14 Pro)

3. **Run the app**:
   - Click the Play button or press `Cmd + R`
   - The app will build and launch in the simulator

### Option 2: Test on Physical iPhone (Free Apple ID - No Paid Developer Account)

You can test on your iPhone using a **free Apple ID** (no paid developer account needed):

1. **Connect your iPhone** via USB to your Mac

2. **Trust the computer** on your iPhone when prompted

3. **Open Xcode**:
   ```bash
   npm run cap:open:ios
   ```

4. **Select your iPhone** as the target device (in the device selector)

5. **Configure Signing**:
   - Select the project in Xcode
   - Go to "Signing & Capabilities" tab
   - Check "Automatically manage signing"
   - Select your **Team** (your free Apple ID)
   - Xcode will create a free provisioning profile

6. **Run the app**:
   - Click the Play button
   - On your iPhone: Settings → General → VPN & Device Management
   - Trust your developer certificate
   - The app will install and run

**Note**: Apps installed this way expire after **7 days** and need to be reinstalled.

### Option 3: TestFlight (Free Apple ID - 90 Days)

For longer testing periods (90 days), use TestFlight with a free Apple ID:

1. **Build for TestFlight**:
   - In Xcode: Product → Archive
   - Wait for the archive to complete
   - Click "Distribute App"
   - Choose "App Store Connect"
   - Follow the wizard to upload

2. **Set up App Store Connect** (free):
   - Go to [App Store Connect](https://appstoreconnect.apple.com)
   - Sign in with your Apple ID
   - Create a new app (if needed)
   - Add internal testers (yourself and clients)

3. **Invite testers**:
   - They'll receive an email invitation
   - They need to install the TestFlight app
   - They can install your app for 90 days

### Generate IPA for Distribution (Requires Paid Developer Account)

If you have a paid Apple Developer account ($99/year):

1. **Archive the app** in Xcode:
   - Product → Archive
   - Wait for completion

2. **Distribute**:
   - Click "Distribute App"
   - Choose distribution method (App Store, Ad Hoc, Enterprise)
   - Follow the wizard

---

## 🔄 Development Workflow

### After Making Changes to React Code:

1. **Rebuild the app**:
   ```bash
   npm run build
   ```

2. **Sync with native platforms**:
   ```bash
   npm run cap:sync
   ```
   Or use the shortcut:
   ```bash
   npm run cap:sync
   ```

3. **Run on device/emulator**:
   - Android: Use Android Studio or `npm run cap:open:android`
   - iOS: Use Xcode or `npm run cap:open:ios`

### Hot Reload (Web Only)

For faster development, you can run the web version:
```bash
npm start
```
This runs on `http://localhost:3000` and supports hot reload.

**Note**: Native features (camera, file system, etc.) only work in the native app, not in the web browser.

---

## 📝 Available NPM Scripts

```bash
# Build React app
npm run build

# Sync with Capacitor (builds + syncs)
npm run cap:sync

# Copy web assets only
npm run cap:copy

# Open iOS project in Xcode
npm run cap:open:ios

# Open Android project in Android Studio
npm run cap:open:android

# Build Android APK (Release)
npm run android:build

# Build Android APK (Debug)
npm run android:build:debug

# Build iOS (syncs first)
npm run ios:build
```

---

## 🐛 Troubleshooting

### Android Issues:

**"Gradle sync failed"**:
- Open Android Studio
- File → Sync Project with Gradle Files
- Or: `cd android && ./gradlew clean`

**"SDK not found"**:
- Open Android Studio
- Tools → SDK Manager
- Install required SDK platforms and tools

**"Build failed"**:
- Clean the project: `cd android && ./gradlew clean`
- Delete `android/.gradle` folder
- Rebuild: `npm run android:build`

### iOS Issues:

**"CocoaPods not found"**:
```bash
sudo gem install cocoapods
cd ios/App
pod install
```

**"Signing error"**:
- In Xcode: Select project → Signing & Capabilities
- Check "Automatically manage signing"
- Select your Team (Apple ID)

**"Build failed"**:
- Clean build folder: Product → Clean Build Folder (Shift + Cmd + K)
- Delete Derived Data: Xcode → Preferences → Locations → Derived Data → Delete

### General Issues:

**"Capacitor not found"**:
```bash
npm install --legacy-peer-deps
```

**"Build directory not found"**:
```bash
npm run build
npm run cap:sync
```

---

## 📦 File Locations

### Android:
- **APK (Debug)**: `android/app/build/outputs/apk/debug/app-debug.apk`
- **APK (Release)**: `android/app/build/outputs/apk/release/app-release.apk`
- **Project**: `android/` folder

### iOS:
- **Project**: `ios/App/App.xcworkspace`
- **Archive**: Xcode → Window → Organizer

---

## ✅ Testing Checklist

Before sending to client:

- [ ] App builds successfully
- [ ] All screens load correctly
- [ ] Authentication works (login/register)
- [ ] Content displays properly
- [ ] Categories work
- [ ] Favorites functionality works
- [ ] Profile page works
- [ ] Dark mode works
- [ ] RTL (Arabic) layout works
- [ ] Font size changes work
- [ ] High contrast mode works
- [ ] Screen reader works (if applicable)
- [ ] YouTube videos play
- [ ] File downloads work
- [ ] Offline functionality works (if implemented)
- [ ] No console errors
- [ ] App doesn't crash on startup

---

## 🎯 Next Steps

1. **Test on real devices** (both Android and iOS if possible)
2. **Generate APK/IPA** for client testing
3. **Collect feedback** and iterate
4. **Prepare for App Store/Play Store** submission (when ready)

---

## 📚 Additional Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)
- [iOS Developer Guide](https://developer.apple.com/documentation/)
- [React Native vs Capacitor](https://capacitorjs.com/docs/guides/react)

---

**Need Help?** Check the Capacitor docs or open an issue in the project repository.

