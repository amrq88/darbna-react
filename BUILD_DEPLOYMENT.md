# Build and Deployment Guide

## Development Setup

### 1. Environment Configuration

```typescript
// src/constants/config.ts
export const config = {
  apiUrl: process.env.REACT_APP_API_URL || 'https://darbnaapp.com/api/v1',
  apiTimeout: 5000,
  enableLogging: process.env.NODE_ENV === 'development',
};
```

### 2. Environment Variables

Create `.env` files:

**.env.development**
```
REACT_APP_API_URL=https://darbnaapp.com/api/v1
REACT_APP_ENABLE_LOGGING=true
```

**.env.production**
```
REACT_APP_API_URL=https://darbnaapp.com/api/v1
REACT_APP_ENABLE_LOGGING=false
```

## React Native Build

### Android Build

```bash
# Generate APK
cd android
./gradlew assembleRelease

# APK location: android/app/build/outputs/apk/release/app-release.apk

# Generate AAB (for Play Store)
./gradlew bundleRelease

# AAB location: android/app/build/outputs/bundle/release/app-release.aab
```

### iOS Build

```bash
# Open Xcode
cd ios
open DarbnaMobile.xcworkspace

# Build in Xcode:
# 1. Select "Any iOS Device" or specific device
# 2. Product > Archive
# 3. Distribute App
```

## React Web + Capacitor Build

### 1. Build React App

```bash
npm run build
# Creates build/ directory
```

### 2. Sync with Capacitor

```bash
npx cap sync
```

### 3. Build Android

```bash
cd android
./gradlew assembleRelease
```

### 4. Build iOS

```bash
npx cap open ios
# Build in Xcode
```

## Production Checklist

- [ ] Update API URL to production
- [ ] Disable logging
- [ ] Test all features
- [ ] Optimize images
- [ ] Test on real devices
- [ ] Check network security config (Android)
- [ ] Update app version
- [ ] Sign APK/AAB
- [ ] Test deep linking
- [ ] Verify authentication flow
- [ ] Test offline functionality

## Deployment Steps

1. **Build Production Bundle**
2. **Test on Devices**
3. **Sign Application**
4. **Upload to Stores** (Play Store / App Store)
5. **Monitor Analytics**
6. **Handle Updates**

