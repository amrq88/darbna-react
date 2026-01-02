# Client Delivery Checklist

## Files to Exclude When Sharing with Client

Before compressing the project for the client, ensure you exclude:

1. **Internal Documentation Folder**
   - `_internal_docs/` (entire folder)

2. **Build Artifacts**
   - `build/` directory
   - `android/app/build/` directory
   - `android/build/` directory
   - `android/.gradle/` directory
   - `*.apk` files
   - `*.aab` files

3. **Dependencies**
   - `node_modules/` directory

4. **Sensitive Files** (Note: Keystore files are included for client)
   - Any `.env` files (if present)

5. **IDE Files**
   - `.idea/` (IntelliJ/WebStorm)
   - `.vscode/` (VS Code)
   - `.DS_Store` (macOS)
   - `Thumbs.db` (Windows)

6. **Version Control**
   - `.git/` directory (if present)

## Files to Include

✅ Source code (`src/` directory)
✅ Configuration files:
   - `package.json`
   - `package-lock.json`
   - `tsconfig.json`
   - `capacitor.config.ts`
   - `capacitor.config.json`
✅ Documentation:
   - `README.md`
   - `API_DOCUMENTATION.md`
   - `BUILD_DEPLOYMENT.md`
   - `MOBILE_TESTING_GUIDE.md`
✅ Android project structure:
   - `android/app/src/`
   - `android/app/build.gradle`
   - `android/build.gradle`
   - `android/gradle/`
   - `android/gradlew`
   - `android/gradlew.bat`
   - `android/settings.gradle`
   - `android/gradle.properties`
   - `android/local.properties` (if needed)
   - `android/key.properties` (keystore configuration)
   - `android/upload-keystore.jks` (signing keystore)
   - `key.properties` (root level keystore config)
   - `upload-keystore.jks` (root level keystore)
✅ Public assets:
   - `public/` directory
   - `darbna.jpg` (app logo source)

## Quick Compression Command

On Windows (PowerShell):
```powershell
# Exclude internal docs and build artifacts
Compress-Archive -Path .\* -DestinationPath Darbna-Source-Code.zip -Exclude @('_internal_docs', 'node_modules', 'build', '*.apk', '*.aab', '.git', '.idea', '.vscode')
```

Or manually exclude:
- `_internal_docs/`
- `node_modules/`
- `build/`
- `android/app/build/`
- `android/build/`
- `android/.gradle/`
- All `.apk` and `.aab` files
- Keystore files

## Notes for Client

The client will need to:
1. Install Node.js and npm
2. Run `npm install` to install dependencies
3. Configure API endpoints in `src/constants/config.ts`
4. Set up Android development environment for building
5. **Keystore files are included** - The signing keystore (`upload-keystore.jks`) and configuration (`key.properties`) are provided for Play Store releases

