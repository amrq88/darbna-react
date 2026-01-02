# Internal Documentation

This folder contains internal development documentation, AI prompts, and sensitive files that should NOT be shared with clients.

## Contents

### Documentation Files
- `REACT_MIGRATION_GUIDE.md` - Contains AI prompts and migration instructions
- `API_IMPLEMENTATION_NOTES.md` - Internal implementation notes
- `API_ALIGNMENT_SUMMARY.md` - Internal API alignment documentation
- `COMPONENT_ARCHITECTURE.md` - Internal architecture documentation
- `STATE_MANAGEMENT.md` - Internal state management documentation
- `ROUTING_SETUP.md` - Internal routing documentation
- `README_SETUP.md` - Internal setup documentation
- `QUICK_MOBILE_SETUP.md` - Internal setup guide
- `docs_from_backend/` - Backend documentation including AI prompts

### Sensitive Files (in `sensitive/` folder)
- `key.properties` - Keystore configuration (contains passwords)
- `upload-keystore.jks` - Android signing keystore

### Build Artifacts
- `*.apk` - Android APK files
- `*.aab` - Android App Bundle files

## Important Notes

**DO NOT** include this folder when sharing the project with clients.

**DO NOT** commit sensitive files (keystore, passwords) to version control.

## What to Share with Client

When sharing the project with the client, include:
- Source code (`src/` directory)
- Configuration files (except sensitive ones)
- `README.md` (client-facing documentation)
- `API_DOCUMENTATION.md` (if needed)
- `BUILD_DEPLOYMENT.md` (if needed)
- `MOBILE_TESTING_GUIDE.md` (if needed)
- `package.json` and `package-lock.json`
- `tsconfig.json`
- `capacitor.config.ts`
- Android project structure (without keystore files)
- Public assets

## What to Exclude

- This entire `_internal_docs/` folder
- `node_modules/` directory
- `build/` directory
- `.env` files (if any)
- Keystore files (`*.jks`, `key.properties`)
- Build artifacts (`*.apk`, `*.aab`)
- IDE configuration files (`.idea/`, `.vscode/`, etc.)



