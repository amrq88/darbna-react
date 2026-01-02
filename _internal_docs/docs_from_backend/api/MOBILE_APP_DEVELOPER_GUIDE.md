# Mobile App Developer Guide - User-Facing API

This guide is specifically designed for mobile app developers building the **user-facing mobile application**. It covers only the endpoints and features that normal users (non-admin) need.

## 📋 Quick Reference: Files to Provide to Cursor AI

**Primary Files:**
1. **This file** (`MOBILE_APP_DEVELOPER_GUIDE.md`) - Complete user-facing API guide
2. **API_REFERENCE_FOR_AI.md** - For detailed technical reference if needed

**Optional Reference:**
3. **AI_PROMPT.md** - For understanding API patterns

---

## 🌐 API Base Information

- **Base URL**: `https://darbnaapp.com/api/v1`
- **Authentication**: Laravel Sanctum Bearer Token
- **Content-Type**: `application/json`
- **Accept**: `application/json`

---

## 🔐 Authentication Flow

### 1. Register User

**Endpoint**: `POST /api/v1/register`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "phone_number": "+962791234567",
  "age": 30,
  "date_of_birth": "1990-01-01",
  "gender": "Male",
  "nationality": "Jordanian",
  "has_disability": false,
  "disability_type": null,
  "country": "Jordan",
  "city": "Amman",
  "address": "123 Main Street",
  "employment_status": "employed",
  "education_level": "University Bachelor",
  "consent_given": true
}
```

**Required Fields:**
- `name` (string, required)
- `email` (string, required, unique)
- `password` (string, required, min 8 characters)
- `password_confirmation` (string, required, must match password)
- `phone_number` (string, required)
- `consent_given` (boolean, required, must be true)

**Optional Fields:**
- `age` (integer, 1-120)
- `date_of_birth` (date, before today)
- `gender` (string: "Male" or "Female")
- `nationality` (string: "Jordanian")
- `has_disability` (boolean)
- `disability_type` (string: "physical", "sensory", "intellectual", "mental")
- `country` (string: "Jordan")
- `city` (string: "Amman")
- `address` (string, max 500)
- `employment_status` (string: "employed", "unemployed")
- `education_level` (string: "Non-Educated", "High School", "University Bachelor", "College", "Master's Degree", "PhD", "Diploma", "Tawjihi")

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone_number": "+962791234567",
      "roles": [
        {
          "id": 2,
          "title": "User"
        }
      ]
    },
    "access_token": "1|xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "token_type": "Bearer"
  }
}
```

**Important**: Save `data.access_token` (NOT `data.token`) for authenticated requests.

---

### 2. Login

**Endpoint**: `POST /api/v1/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone_number": "+962791234567",
      "roles": [...]
    },
    "access_token": "1|xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "token_type": "Bearer"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid login credentials"
}
```

---

### 3. Get Current User

**Endpoint**: `GET /api/v1/me`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone_number": "+962791234567",
      "age": 30,
      "gender": "Male",
      "nationality": "Jordanian",
      "country": "Jordan",
      "city": "Amman",
      "roles": [...]
    }
  }
}
```

---

### 4. Logout

**Endpoint**: `POST /api/v1/logout`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Successfully logged out"
}
```

**Note**: After logout, delete the stored token from the device.

---

### 5. Refresh Token

**Endpoint**: `POST /api/v1/refresh`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "access_token": "2|yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
    "token_type": "Bearer"
  }
}
```

**Note**: The old token is invalidated. Save the new `access_token`.

---

### 6. Forgot Password

**⚠️ Note**: Currently, the forgot password functionality is only available through the web interface. For mobile apps, you may need to:
1. Open a web view to the password reset page, OR
2. Implement a custom API endpoint (not currently available)

**Web Endpoint** (if using web view):
```
POST /password/email
```

**Request:**
```json
{
  "email": "john@example.com"
}
```

---

### 7. Change Password (Authenticated)

**Endpoint**: `PUT /api/v1/user/password`

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
Accept: application/json
```

**Request:**
```json
{
  "current_password": "oldpassword123",
  "password": "newpassword123",
  "password_confirmation": "newpassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Current password is incorrect"
}
```

---

## 📚 Content Management

### 8. List All Contents

**Endpoint**: `GET /api/v1/contents`

**Query Parameters:**
- `page` (integer): Page number (default: 1)
- `per_page` (integer): Items per page (default: 15, max: 100)
- `search` (string): Search keyword (searches in title, description, content)
- `category_id` (integer): Filter by category ID
- `content_type` (string): Filter by type - values: `Text`, `PDF`, `Word`, `Audio`, `Video`
- `featured` (integer): Filter featured content - `1` (featured), `0` (all)
- `sort` (string): Sort order - `latest` (default), `oldest`, `rating`, `views`
- `lang` (string): Language preference - `en`, `ar`

**Headers (Optional for Language):**
```
Accept-Language: ar
X-Language: ar
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "title": "Training Guide",
      "title_ar": "دليل التدريب",
      "description": "Complete training guide for beginners",
      "description_ar": "دليل تدريب كامل للمبتدئين",
      "content_type": "PDF",
      "is_featured": true,
      "category": {
        "id": 1,
        "name": "Education",
        "name_ar": "التعليم"
      },
      "thumbnail": {
        "url": "https://darbnaapp.com/storage/media/thumbnails/1.jpg",
        "thumb": "https://darbnaapp.com/storage/media/thumbnails/1_thumb.jpg",
        "preview": "https://darbnaapp.com/storage/media/thumbnails/1_preview.jpg"
      },
      "average_rating": 4.5,
      "total_ratings": 10,
      "total_views": 150,
      "total_downloads": 45,
      "created_at": "2025-01-01T00:00:00.000000Z"
    }
  ],
  "current_page": 1,
  "per_page": 15,
  "total": 100,
  "last_page": 7,
  "from": 1,
  "to": 15
}
```

**Example Requests:**
```
# Get all contents
GET /api/v1/contents

# Search for content
GET /api/v1/contents?search=training

# Filter by category
GET /api/v1/contents?category_id=1

# Filter by type
GET /api/v1/contents?content_type=PDF

# Get featured content
GET /api/v1/contents?featured=1

# Sort by rating
GET /api/v1/contents?sort=rating

# Combined filters
GET /api/v1/contents?search=resume&category_id=2&content_type=PDF&sort=rating&per_page=10

# With language preference
GET /api/v1/contents?lang=ar
```

---

### 9. Get Content by ID

**Endpoint**: `GET /api/v1/contents/{id}`

**Note**: If user is authenticated, this automatically tracks a view.

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Training Guide",
  "title_ar": "دليل التدريب",
  "description": "Complete training guide",
  "description_ar": "دليل تدريب كامل",
  "content_text": "Full content text here...",
  "content_text_ar": "نص المحتوى الكامل هنا...",
  "youtube_url": "https://youtube.com/watch?v=...",
  "content_type": "PDF",
  "is_featured": true,
  "category": {
    "id": 1,
    "name": "Education",
    "name_ar": "التعليم"
  },
  "created_by": {
    "id": 1,
    "name": "Admin User"
  },
  "thumbnail": {
    "url": "https://darbnaapp.com/storage/media/thumbnails/1.jpg",
    "thumb": "https://darbnaapp.com/storage/media/thumbnails/1_thumb.jpg",
    "preview": "https://darbnaapp.com/storage/media/thumbnails/1_preview.jpg"
  },
  "file_upload": {
    "url": "https://darbnaapp.com/storage/media/files/document.pdf",
    "name": "document.pdf",
    "size": 1024000
  },
  "average_rating": 4.5,
  "total_ratings": 10,
  "total_views": 151,
  "total_downloads": 45,
  "created_at": "2025-01-01T00:00:00.000000Z",
  "updated_at": "2025-01-01T00:00:00.000000Z"
}
```

---

### 10. Download Content

**Endpoint**: `GET /api/v1/contents/{id}/download`

**Note**: If user is authenticated, this automatically tracks a download.

**Response**: 
- **200 OK**: File download (binary, not JSON)
- **404 Not Found**: If file doesn't exist

**Headers to include:**
```
Authorization: Bearer {access_token}  (optional, but recommended for tracking)
Accept: */*
```

**Usage**: Handle as file download, not JSON response.

---

## 📁 Categories

### 11. List All Categories

**Endpoint**: `GET /api/v1/categories`

**Query Parameters:**
- `lang` (string): Language preference - `en`, `ar`

**Headers (Optional for Language):**
```
Accept-Language: ar
X-Language: ar
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Education",
    "name_ar": "التعليم",
    "is_featured": true,
    "category_thumbnail": {
      "url": "https://darbnaapp.com/storage/media/categories/1.jpg",
      "thumb": "https://darbnaapp.com/storage/media/categories/1_thumb.jpg",
      "preview": "https://darbnaapp.com/storage/media/categories/1_preview.jpg"
    },
    "created_at": "2025-01-01T00:00:00.000000Z"
  },
  {
    "id": 2,
    "name": "Training",
    "name_ar": "التدريب",
    "is_featured": false,
    "category_thumbnail": null,
    "created_at": "2025-01-01T00:00:00.000000Z"
  }
]
```

---

### 12. Get Category by ID

**Endpoint**: `GET /api/v1/categories/{id}`

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Education",
  "name_ar": "التعليم",
  "is_featured": true,
  "category_thumbnail": {
    "url": "https://darbnaapp.com/storage/media/categories/1.jpg",
    "thumb": "https://darbnaapp.com/storage/media/categories/1_thumb.jpg",
    "preview": "https://darbnaapp.com/storage/media/categories/1_preview.jpg"
  },
  "created_at": "2025-01-01T00:00:00.000000Z"
}
```

---

### 13. List Contents by Category

**Endpoint**: `GET /api/v1/contents?category_id={category_id}`

**Example:**
```
GET /api/v1/contents?category_id=1&page=1&per_page=15
```

**Response**: Same format as "List All Contents" (endpoint #8), but filtered by category.

---

## 👤 User Profile Management

### 14. Get User Profile

**Endpoint**: `GET /api/v1/user/profile`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone_number": "+962791234567",
    "age": 30,
    "date_of_birth": "1990-01-01",
    "gender": "Male",
    "nationality": "Jordanian",
    "has_disability": false,
    "disability_type": null,
    "country": "Jordan",
    "city": "Amman",
    "address": "123 Main Street",
    "employment_status": "employed",
    "education_level": "University Bachelor",
    "roles": [
      {
        "id": 2,
        "title": "User"
      }
    ],
    "created_at": "2025-01-01T00:00:00.000000Z",
    "updated_at": "2025-01-01T00:00:00.000000Z"
  }
}
```

---

### 15. Update User Profile

**Endpoint**: `PUT /api/v1/user/profile`

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
Accept: application/json
```

**Request:**
```json
{
  "name": "John Doe Updated",
  "email": "john.updated@example.com",
  "phone_number": "+962791234567",
  "age": 31,
  "date_of_birth": "1990-01-01",
  "gender": "Male",
  "nationality": "Jordanian",
  "has_disability": false,
  "disability_type": null,
  "country": "Jordan",
  "city": "Amman",
  "address": "456 New Street",
  "employment_status": "employed",
  "education_level": "Master's Degree"
}
```

**Validation Rules:**
- `name`: required, string, max 255
- `email`: required, email, unique (except for own account)
- `phone_number`: nullable, string, max 20
- `age`: nullable, integer, min 1, max 120
- `date_of_birth`: nullable, date, before today
- `gender`: nullable, in: `Male`, `Female`
- `nationality`: nullable, string
- `has_disability`: boolean
- `disability_type`: nullable, in: `physical`, `sensory`, `intellectual`, `mental`
- `country`: nullable, string
- `city`: nullable, string
- `address`: nullable, string, max 500
- `employment_status`: nullable, in: `employed`, `unemployed`
- `education_level`: nullable, in: `Non-Educated`, `High School`, `University Bachelor`, `College`, `Master's Degree`, `PhD`, `Diploma`, `Tawjihi`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "name": "John Doe Updated",
    "email": "john.updated@example.com",
    ...
  }
}
```

**Error Response (422 Validation Error):**
```json
{
  "success": false,
  "message": "Validation errors",
  "errors": {
    "email": ["The email has already been taken."],
    "age": ["The age must be between 1 and 120."]
  }
}
```

---

## ⭐ Favorites

### 16. Toggle Favorite (Add/Remove)

**Endpoint**: `POST /api/v1/contents/{id}/favorite`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Request Body**: None (empty body)

**Response (200 OK) - When Adding:**
```json
{
  "success": true,
  "message": "Content added to favorites",
  "data": {
    "is_favorited": true,
    "content": {
      "id": 1,
      "title": "Training Guide",
      ...
    }
  }
}
```

**Response (200 OK) - When Removing:**
```json
{
  "success": true,
  "message": "Content removed from favorites",
  "data": {
    "is_favorited": false,
    "content": {
      "id": 1,
      "title": "Training Guide",
      ...
    }
  }
}
```

**Note**: This is a toggle endpoint. If content is already favorited, it removes it. If not favorited, it adds it.

---

### 17. Get User Favorites

**Endpoint**: `GET /api/v1/user/favorites`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Query Parameters:**
- `page` (integer): Page number (default: 1)
- `per_page` (integer): Items per page (default: 15)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": 1,
        "content": {
          "id": 1,
          "title": "Training Guide",
          "title_ar": "دليل التدريب",
          "description": "Complete training guide",
          "content_type": "PDF",
          "category": {
            "id": 1,
            "name": "Education",
            "name_ar": "التعليم"
          },
          "thumbnail": {...},
          "average_rating": 4.5,
          "total_views": 150
        },
        "created_at": "2025-01-01T00:00:00.000000Z"
      }
    ],
    "current_page": 1,
    "per_page": 15,
    "total": 5,
    "last_page": 1
  }
}
```

---

## ⭐ Ratings

### 18. Rate Content

**Endpoint**: `POST /api/v1/contents/{id}/rate`

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
Accept: application/json
```

**Request:**
```json
{
  "rating": 5
}
```

**Validation:**
- `rating`: required, integer, min 1, max 5

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Content rated successfully",
  "data": {
    "id": 1,
    "title": "Training Guide",
    "average_rating": 4.6,
    "total_ratings": 11,
    ...
  }
}
```

**Note**: If user has already rated this content, the rating is updated.

---

### 19. Get User Ratings

**Endpoint**: `GET /api/v1/user/ratings`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Query Parameters:**
- `page` (integer): Page number (default: 1)
- `per_page` (integer): Items per page (default: 15)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": 1,
        "rating": 5,
        "content": {
          "id": 1,
          "title": "Training Guide",
          "title_ar": "دليل التدريب",
          "content_type": "PDF",
          "category": {...},
          "thumbnail": {...}
        },
        "created_at": "2025-01-01T00:00:00.000000Z"
      }
    ],
    "current_page": 1,
    "per_page": 15,
    "total": 10,
    "last_page": 1
  }
}
```

---

## 🔍 Search

### 20. Search Content

**Endpoint**: `GET /api/v1/contents?search={keyword}`

**Query Parameters:**
- `search` (string): Search keyword (required)
- `page` (integer): Page number
- `per_page` (integer): Items per page
- `category_id` (integer): Filter by category (optional)
- `content_type` (string): Filter by type (optional)
- `sort` (string): Sort order (optional)
- `lang` (string): Language preference (optional)

**Example:**
```
GET /api/v1/contents?search=training&page=1&per_page=10
```

**Response**: Same format as "List All Contents" (endpoint #8), but filtered by search keyword.

**Note**: Search works in both English and Arabic fields (title, description, content_text).

---

## ⚙️ User Settings

### 21. Get User Settings

**Endpoint**: `GET /api/v1/user/settings`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "language": "en",
    "dark_mode": false,
    "high_contrast": false,
    "font_size": "medium",
    "screen_reader": false,
    "reduce_motion": false
  }
}
```

---

### 22. Update User Settings

**Endpoint**: `PUT /api/v1/user/settings`

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
Accept: application/json
```

**Request:**
```json
{
  "language": "ar",
  "dark_mode": true,
  "high_contrast": false,
  "font_size": "large",
  "screen_reader": true,
  "reduce_motion": false
}
```

**Validation Rules:**
- `language`: nullable, in: `en`, `ar`
- `dark_mode`: boolean
- `high_contrast`: boolean
- `font_size`: nullable, in: `small`, `medium`, `large`
- `screen_reader`: boolean
- `reduce_motion`: boolean

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Settings updated successfully",
  "data": {
    "language": "ar",
    "dark_mode": true,
    "high_contrast": false,
    "font_size": "large",
    "screen_reader": true,
    "reduce_motion": false
  }
}
```

---

## 📊 User Statistics

### 23. Get User Stats

**Endpoint**: `GET /api/v1/user/stats`

**Headers:**
```
Authorization: Bearer {access_token}
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "courses_completed": 5,
    "hours_learned": 12.5,
    "achievements": 3,
    "streak": 7,
    "total_views": 25,
    "total_downloads": 10,
    "total_favorites": 8,
    "total_ratings": 12,
    "average_rating": 4.2,
    "last_activity": "2025-01-15T10:30:00.000000Z"
  }
}
```

**Field Descriptions:**
- `courses_completed`: Number of content items rated 4 or higher
- `hours_learned`: Estimated hours (30 minutes per view)
- `achievements`: Number of milestones reached
- `streak`: Consecutive days with activity
- `total_views`: Total content views
- `total_downloads`: Total content downloads
- `total_favorites`: Total favorited items
- `total_ratings`: Total ratings given
- `average_rating`: Average rating given by user
- `last_activity`: Last activity timestamp

---

## 🌍 Multi-Language Support

The API supports **Arabic** (`ar`) and **English** (`en`) languages.

### Methods to Specify Language:

1. **Query Parameter:**
   ```
   GET /api/v1/contents?lang=ar
   ```

2. **Accept-Language Header:**
   ```
   Accept-Language: ar
   ```

3. **X-Language Header:**
   ```
   X-Language: ar
   ```

### Bilingual Fields:

Content and categories have bilingual fields:
- `title` / `title_ar`
- `description` / `description_ar`
- `content_text` / `content_text_ar`
- `name` / `name_ar` (categories)

The API returns the appropriate field based on language preference, or both if no preference is specified.

---

## ⚠️ Error Handling

### Standard Error Response Format

```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field_name": ["Error message for this field"]
  }
}
```

### HTTP Status Codes

- **200 OK**: Successful request
- **201 Created**: Resource created successfully
- **400 Bad Request**: Invalid request
- **401 Unauthorized**: Authentication required or invalid token
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **422 Unprocessable Entity**: Validation errors
- **429 Too Many Requests**: Rate limit exceeded
- **500 Internal Server Error**: Server error

### Common Error Scenarios

**Invalid Credentials (401):**
```json
{
  "success": false,
  "message": "Invalid login credentials"
}
```

**Validation Error (422):**
```json
{
  "success": false,
  "message": "Validation errors",
  "errors": {
    "email": ["The email has already been taken."],
    "password": ["The password must be at least 8 characters."]
  }
}
```

**Not Found (404):**
```json
{
  "success": false,
  "message": "Resource not found"
}
```

**Unauthorized (401):**
```json
{
  "message": "Unauthenticated."
}
```

---

## 📝 Important Implementation Notes

### 1. Token Management
- **Save token securely** after login/register
- **Include token in header**: `Authorization: Bearer {access_token}`
- **Token field name**: Use `data.access_token` (NOT `data.token`)
- **Refresh token** when it expires using `/api/v1/refresh`
- **Delete token** on logout

### 2. Pagination
- Always check pagination metadata: `current_page`, `total`, `last_page`, `per_page`
- Use `page` and `per_page` query parameters for pagination
- Default `per_page` is 15, maximum is 100

### 3. Response Structure
- **Always check `success` field** before processing data
- **Data is in `data` field** for successful responses
- **Errors are in `errors` object** for validation errors

### 4. File Downloads
- Download endpoint returns **file directly** (binary), not JSON
- Handle as file download, not JSON response
- Include `Authorization` header for tracking (optional but recommended)

### 5. Automatic Tracking
- **Views**: Automatically tracked when authenticated user views content
- **Downloads**: Automatically tracked when authenticated user downloads content
- No need to call separate tracking endpoints

### 6. Favorite Toggle
- This is a **toggle endpoint** - same endpoint adds or removes favorite
- Check `is_favorited` in response to know current state

### 7. Rating
- Rating is **1-5** (integer)
- If user already rated, rating is **updated** (not duplicated)

### 8. Language Support
- Use `lang` query parameter or headers for language preference
- Content returns bilingual fields - use appropriate field based on user's language setting

---

## 🚫 Endpoints NOT Available for Mobile Users

The following endpoints are **admin-only** and should NOT be used in the mobile app:

- ❌ `POST /api/v1/admin/users` - Create user (admin)
- ❌ `PUT /api/v1/admin/users/{id}` - Update user (admin)
- ❌ `DELETE /api/v1/admin/users/{id}` - Delete user (admin)
- ❌ `POST /api/v1/admin/categories` - Create category (admin)
- ❌ `PUT /api/v1/admin/categories/{id}` - Update category (admin)
- ❌ `DELETE /api/v1/admin/categories/{id}` - Delete category (admin)
- ❌ `POST /api/v1/admin/contents` - Create content (admin)
- ❌ `PUT /api/v1/admin/contents/{id}` - Update content (admin)
- ❌ `DELETE /api/v1/admin/contents/{id}` - Delete content (admin)

---

## 📚 Complete Endpoint Summary

### Authentication (5 endpoints)
1. ✅ Register User
2. ✅ Login
3. ✅ Get Current User
4. ✅ Logout
5. ✅ Refresh Token
6. ⚠️ Forgot Password (web only, see note)
7. ✅ Change Password

### Content (3 endpoints)
8. ✅ List All Contents (with filters, search, pagination)
9. ✅ Get Content by ID
10. ✅ Download Content

### Categories (2 endpoints)
11. ✅ List All Categories
12. ✅ Get Category by ID
13. ✅ List Contents by Category (uses endpoint #8 with category_id filter)

### User Profile (2 endpoints)
14. ✅ Get User Profile
15. ✅ Update User Profile

### Favorites (2 endpoints)
16. ✅ Toggle Favorite
17. ✅ Get User Favorites

### Ratings (2 endpoints)
18. ✅ Rate Content
19. ✅ Get User Ratings

### Search (1 endpoint)
20. ✅ Search Content (uses endpoint #8 with search parameter)

### Settings (2 endpoints)
21. ✅ Get User Settings
22. ✅ Update User Settings

### Statistics (1 endpoint)
23. ✅ Get User Stats

**Total: 23 user-facing endpoints**

---

## 🎯 Quick Implementation Checklist

- [ ] Implement authentication (register, login, logout, token refresh)
- [ ] Store and manage access tokens securely
- [ ] Implement forgot password (web view or custom solution)
- [ ] Implement content listing with pagination
- [ ] Implement content search functionality
- [ ] Implement category listing
- [ ] Implement content filtering by category
- [ ] Implement content detail view
- [ ] Implement content download
- [ ] Implement user profile view and edit
- [ ] Implement password change
- [ ] Implement favorites (add/remove, list)
- [ ] Implement ratings (rate, view user ratings)
- [ ] Implement user settings (get, update)
- [ ] Implement user statistics
- [ ] Implement multi-language support
- [ ] Handle error responses properly
- [ ] Implement proper pagination
- [ ] Handle file downloads correctly

---

## 📖 Additional Resources

- **Complete API Reference**: See `docs/api/API_REFERENCE_FOR_AI.md` for detailed technical documentation
- **AI Prompt**: See `docs/api/AI_PROMPT.md` for API patterns and common mistakes
- **Postman Collection**: See `Darbna_API_Collection.postman_collection.json` for API testing

---

**Last Updated**: January 2025  
**API Version**: 1.0  
**Base URL**: https://darbnaapp.com/api/v1

