# Files to Provide to Cursor AI for Mobile App Development

This document specifies exactly which files you should provide to Cursor AI when developing the mobile app.

## 🎯 Primary File (MUST PROVIDE)

### 1. MOBILE_APP_DEVELOPER_GUIDE.md
**Location**: `docs/api/MOBILE_APP_DEVELOPER_GUIDE.md`

**Why**: This is the **complete, focused guide** specifically designed for mobile app developers. It includes:
- ✅ All 23 user-facing endpoints (no admin endpoints)
- ✅ Complete request/response examples
- ✅ Authentication flow (register, login, logout, token refresh)
- ✅ Content management (list, search, filter, download)
- ✅ Categories (list, get by ID, filter content by category)
- ✅ User profile management
- ✅ Favorites (add/remove, list)
- ✅ Ratings (rate, view user ratings)
- ✅ Search functionality
- ✅ User settings
- ✅ User statistics
- ✅ Multi-language support
- ✅ Error handling
- ✅ Implementation notes and best practices
- ✅ Quick implementation checklist

**This file covers everything the mobile app needs!**

---

## 📚 Optional Reference Files (Provide if needed)

### 2. API_REFERENCE_FOR_AI.md
**Location**: `docs/api/API_REFERENCE_FOR_AI.md`

**When to provide**: If the AI needs more detailed technical information or wants to understand the complete API structure (including admin endpoints for reference).

**Contains**:
- Complete technical documentation
- All 33 endpoints (including admin)
- Detailed data models
- Advanced query parameters
- Complete validation rules

---

### 3. AI_PROMPT.md
**Location**: `docs/api/AI_PROMPT.md`

**When to provide**: If the AI needs to understand API patterns, common mistakes, or quick reference.

**Contains**:
- Concise API patterns
- Common mistakes to avoid
- Quick code examples
- Implementation notes

---

## 🚫 Files NOT Needed for Mobile App

**Do NOT provide these** (they contain admin endpoints or are outdated):
- ❌ `mobile-api.md` - May contain outdated information
- ❌ `overview.md` - Too general, not focused on mobile
- ❌ Any files in `docs/_archive/` - Old/archived documentation

---

## 📋 Recommended Approach

### Option 1: Minimal (Recommended)
**Provide only:**
1. `docs/api/MOBILE_APP_DEVELOPER_GUIDE.md`

**This is sufficient** for mobile app development as it contains everything needed.

### Option 2: Complete Reference
**Provide:**
1. `docs/api/MOBILE_APP_DEVELOPER_GUIDE.md` (primary)
2. `docs/api/API_REFERENCE_FOR_AI.md` (for detailed reference if needed)

### Option 3: Full Context
**Provide:**
1. `docs/api/MOBILE_APP_DEVELOPER_GUIDE.md` (primary)
2. `docs/api/API_REFERENCE_FOR_AI.md` (detailed reference)
3. `docs/api/AI_PROMPT.md` (patterns and best practices)

---

## 💡 How to Use

### For Cursor AI:

1. **Open a new chat or context**
2. **Provide the file(s)** using one of these methods:
   - Copy and paste the content of `MOBILE_APP_DEVELOPER_GUIDE.md`
   - Or attach the file if Cursor supports file attachments
   - Or reference the file path: `docs/api/MOBILE_APP_DEVELOPER_GUIDE.md`

3. **Add this prompt**:
   ```
   I'm developing a mobile app for normal users (not admin). 
   Please use the provided API documentation to implement:
   - Authentication (register, login, logout, forgot password, change password)
   - Content listing, search, filtering, and download
   - Categories listing and filtering
   - User profile management
   - Favorites functionality
   - Ratings functionality
   - User settings
   - User statistics
   - Multi-language support (Arabic and English)
   
   Make sure to handle all error cases, pagination, and token management properly.
   ```

---

## ✅ What's Covered in MOBILE_APP_DEVELOPER_GUIDE.md

### Authentication (7 endpoints)
- ✅ Register User
- ✅ Login
- ✅ Get Current User
- ✅ Logout
- ✅ Refresh Token
- ⚠️ Forgot Password (note: web only, needs custom solution)
- ✅ Change Password

### Content (3 endpoints)
- ✅ List All Contents (with search, filters, pagination)
- ✅ Get Content by ID
- ✅ Download Content

### Categories (3 endpoints)
- ✅ List All Categories
- ✅ Get Category by ID
- ✅ List Contents by Category

### User Profile (2 endpoints)
- ✅ Get User Profile
- ✅ Update User Profile

### Favorites (2 endpoints)
- ✅ Toggle Favorite (add/remove)
- ✅ Get User Favorites

### Ratings (2 endpoints)
- ✅ Rate Content
- ✅ Get User Ratings

### Search (1 endpoint)
- ✅ Search Content

### Settings (2 endpoints)
- ✅ Get User Settings
- ✅ Update User Settings

### Statistics (1 endpoint)
- ✅ Get User Stats

**Total: 23 user-facing endpoints** - All covered in detail!

---

## 🎯 Summary

**For mobile app development, provide:**

1. **Primary**: `docs/api/MOBILE_APP_DEVELOPER_GUIDE.md` ✅

**That's it!** This single file contains everything needed for the mobile app.

**Optional** (if more detail needed):
2. `docs/api/API_REFERENCE_FOR_AI.md` (for technical deep-dive)

---

**Last Updated**: January 2025

