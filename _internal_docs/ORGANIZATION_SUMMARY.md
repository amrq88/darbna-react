# Project Organization Summary

## Files Moved to _internal_docs/

All internal development documentation, AI prompts, and sensitive files have been moved to the `_internal_docs/` folder to keep them separate from client-facing documentation.

### Documentation Files
- `REACT_MIGRATION_GUIDE.md` - Contains AI prompts and migration instructions
- `API_IMPLEMENTATION_NOTES.md` - Internal implementation notes
- `API_ALIGNMENT_SUMMARY.md` - Internal API alignment documentation
- `COMPONENT_ARCHITECTURE.md` - Internal architecture documentation
- `STATE_MANAGEMENT.md` - Internal state management documentation
- `ROUTING_SETUP.md` - Internal routing documentation
- `README_SETUP.md` - Internal setup documentation
- `QUICK_MOBILE_SETUP.md` - Internal setup guide
- `docs_from_backend/` - Entire backend documentation folder (contains AI prompts)

### Sensitive Files (in `sensitive/` subfolder)
- `key.properties` - Keystore configuration with passwords
- `upload-keystore.jks` - Android signing keystore

### Build Artifacts
- All `.apk` files
- All `.aab` files

## Client-Facing Documentation

The following documentation files remain in the root directory for the client:

1. **README.md** - Main project documentation (client-friendly)
2. **API_DOCUMENTATION.md** - API reference documentation
3. **BUILD_DEPLOYMENT.md** - Build and deployment instructions
4. **MOBILE_TESTING_GUIDE.md** - Testing guide for mobile devices
5. **CLIENT_DELIVERY_NOTES.md** - Instructions for what to exclude when sharing

## Next Steps

1. Review `CLIENT_DELIVERY_NOTES.md` for the complete checklist
2. Compress the project excluding:
   - `_internal_docs/` folder
   - `node_modules/` folder
   - `build/` directories
   - All `.apk` and `.aab` files
   - Keystore files
3. Share the compressed project with the client

## Important Reminders

- **Never** share the `_internal_docs/` folder with clients
- **Never** commit keystore files or passwords to version control
- **Always** exclude build artifacts when sharing source code
- The client will need to generate their own keystore for Play Store releases



