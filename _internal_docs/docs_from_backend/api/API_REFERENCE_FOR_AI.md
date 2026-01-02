# Darbna API Reference - Complete Technical Documentation

This document provides comprehensive technical documentation of the Darbna API for AI assistants and developers. It covers all endpoints, request/response structures, authentication, error handling, and data models.

## 📋 Table of Contents

1. [API Overview](#api-overview)
2. [Authentication](#authentication)
3. [Request/Response Format](#requestresponse-format)
4. [Data Models](#data-models)
5. [Endpoints Reference](#endpoints-reference)
6. [Error Handling](#error-handling)
7. [Query Parameters](#query-parameters)
8. [Headers](#headers)
9. [Status Codes](#status-codes)
10. [Examples](#examples)

---

## 🌐 API Overview

### Base URL
```
Production: https://darbnaapp.com/api/v1
Development: http://localhost:8000/api/v1
```

### API Type
- **RESTful API** using JSON for request/response
- **Authentication**: Laravel Sanctum (Bearer Token)
- **Content-Type**: `application/json`
- **Accept**: `application/json`

### Rate Limiting
- Authentication endpoints: 5 requests per minute
- Other endpoints: 60 requests per minute

---

## 🔐 Authentication

### Authentication Method
The API uses **Laravel Sanctum** with Bearer token authentication.

### Getting an Access Token

#### Register Endpoint
**POST** `/api/v1/register`

**Request Body:**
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
      "roles": [...]
    },
    "access_token": "1|xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "token_type": "Bearer"
  }
}
```

#### Login Endpoint
**POST** `/api/v1/login`

**Request Body:**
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
      "roles": [...]
    },
    "access_token": "1|xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "token_type": "Bearer"
  }
}
```

### Using the Token

Include the token in the Authorization header for protected endpoints:

```
Authorization: Bearer {access_token}
```

### Token Refresh
**POST** `/api/v1/refresh`

Requires authentication. Returns a new access token and invalidates the old one.

**Response:**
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

### Logout
**POST** `/api/v1/logout`

Requires authentication. Invalidates the current token.

---

## 📡 Request/Response Format

### Standard Request Format

All requests use JSON format with these headers:
```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token} (for protected endpoints)
```

### Standard Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data object
  }
}
```

### Standard Error Response

```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field_name": ["Error message for this field"]
  }
}
```

### Paginated Response

For list endpoints with pagination:

```json
{
  "data": [...],
  "current_page": 1,
  "per_page": 15,
  "total": 100,
  "last_page": 7,
  "from": 1,
  "to": 15
}
```

---

## 📊 Data Models

### User Model

```json
{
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
  "consent_given": true,
  "language": "en",
  "dark_mode": false,
  "high_contrast": false,
  "font_size": "medium",
  "screen_reader": false,
  "reduce_motion": false,
  "roles": [
    {
      "id": 2,
      "title": "User"
    }
  ],
  "created_at": "2025-01-01T00:00:00.000000Z",
  "updated_at": "2025-01-01T00:00:00.000000Z"
}
```

### Content Model

```json
{
  "id": 1,
  "title": "Content Title",
  "title_ar": "عنوان المحتوى",
  "description": "Content description",
  "description_ar": "وصف المحتوى",
  "content_text": "Full content text",
  "content_text_ar": "نص المحتوى الكامل",
  "youtube_url": "https://youtube.com/watch?v=...",
  "content_type": "PDF",
  "is_featured": true,
  "category_id": 1,
  "created_by_id": 1,
  "category": {
    "id": 1,
    "name": "Category Name",
    "name_ar": "اسم الفئة"
  },
  "created_by": {
    "id": 1,
    "name": "Admin User"
  },
  "thumbnail": {
    "url": "https://darbnaapp.com/storage/media/...",
    "thumb": "https://darbnaapp.com/storage/media/...",
    "preview": "https://darbnaapp.com/storage/media/..."
  },
  "file_upload": {
    "url": "https://darbnaapp.com/storage/media/...",
    "name": "document.pdf",
    "size": 1024000
  },
  "average_rating": 4.5,
  "total_ratings": 10,
  "total_views": 150,
  "total_downloads": 45,
  "created_at": "2025-01-01T00:00:00.000000Z",
  "updated_at": "2025-01-01T00:00:00.000000Z"
}
```

### Category Model

```json
{
  "id": 1,
  "name": "Category Name",
  "name_ar": "اسم الفئة",
  "is_featured": true,
  "category_thumbnail": {
    "url": "https://darbnaapp.com/storage/media/...",
    "thumb": "https://darbnaapp.com/storage/media/...",
    "preview": "https://darbnaapp.com/storage/media/..."
  },
  "created_at": "2025-01-01T00:00:00.000000Z",
  "updated_at": "2025-01-01T00:00:00.000000Z"
}
```

### User Settings Model

```json
{
  "language": "en",
  "dark_mode": false,
  "high_contrast": false,
  "font_size": "medium",
  "screen_reader": false,
  "reduce_motion": false
}
```

### User Stats Model

```json
{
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
```

---

## 🎯 Endpoints Reference

### Authentication Endpoints

#### 1. Register User
- **Method**: `POST`
- **URL**: `/api/v1/register`
- **Auth**: Not required
- **Rate Limit**: 5 requests/minute
- **Request Body**: See [Register Endpoint](#getting-an-access-token) above
- **Response**: 201 Created with user data and access_token

#### 2. Login
- **Method**: `POST`
- **URL**: `/api/v1/login`
- **Auth**: Not required
- **Rate Limit**: 5 requests/minute
- **Request Body**: `{ "email": "...", "password": "..." }`
- **Response**: 200 OK with user data and access_token

#### 3. Get Current User
- **Method**: `GET`
- **URL**: `/api/v1/me`
- **Auth**: Required
- **Response**: 200 OK with user data

#### 4. Logout
- **Method**: `POST`
- **URL**: `/api/v1/logout`
- **Auth**: Required
- **Response**: 200 OK with success message

#### 5. Refresh Token
- **Method**: `POST`
- **URL**: `/api/v1/refresh`
- **Auth**: Required
- **Response**: 200 OK with new access_token

### Public Content Endpoints

#### 6. List Contents
- **Method**: `GET`
- **URL**: `/api/v1/contents`
- **Auth**: Not required
- **Query Parameters**:
  - `page` (integer): Page number (default: 1)
  - `per_page` (integer): Items per page (default: 15)
  - `search` (string): Search keyword
  - `category_id` (integer): Filter by category
  - `content_type` (string): Filter by type (Text, PDF, Word, Audio, Video)
  - `featured` (integer): Filter featured (1 or 0)
  - `sort` (string): Sort by (latest, oldest, rating, views)
  - `lang` (string): Language (en, ar)
- **Response**: 200 OK with paginated content list

#### 7. Get Content by ID
- **Method**: `GET`
- **URL**: `/api/v1/contents/{id}`
- **Auth**: Not required (but tracks view if authenticated)
- **Response**: 200 OK with content details

#### 8. Download Content
- **Method**: `GET`
- **URL**: `/api/v1/contents/{id}/download`
- **Auth**: Not required (but tracks download if authenticated)
- **Response**: File download or 404 if file not found

### Category Endpoints

#### 9. List Categories
- **Method**: `GET`
- **URL**: `/api/v1/categories`
- **Auth**: Not required
- **Query Parameters**:
  - `lang` (string): Language (en, ar)
- **Response**: 200 OK with category list

#### 10. Get Category by ID
- **Method**: `GET`
- **URL**: `/api/v1/categories/{id}`
- **Auth**: Not required
- **Response**: 200 OK with category details and associated content

### Authenticated User Endpoints

#### 11. Get User Profile
- **Method**: `GET`
- **URL**: `/api/v1/user/profile`
- **Auth**: Required
- **Response**: 200 OK with complete user profile

#### 12. Update User Profile
- **Method**: `PUT`
- **URL**: `/api/v1/user/profile`
- **Auth**: Required
- **Request Body**:
```json
{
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
  "education_level": "University Bachelor"
}
```
- **Response**: 200 OK with updated user data

#### 13. Change Password
- **Method**: `PUT`
- **URL**: `/api/v1/user/password`
- **Auth**: Required
- **Request Body**:
```json
{
  "current_password": "oldpassword",
  "password": "newpassword",
  "password_confirmation": "newpassword"
}
```
- **Response**: 200 OK with success message

#### 14. Get User Favorites
- **Method**: `GET`
- **URL**: `/api/v1/user/favorites`
- **Auth**: Required
- **Query Parameters**:
  - `page` (integer): Page number
  - `per_page` (integer): Items per page
- **Response**: 200 OK with paginated favorites list

#### 15. Get User Ratings
- **Method**: `GET`
- **URL**: `/api/v1/user/ratings`
- **Auth**: Required
- **Query Parameters**:
  - `page` (integer): Page number
  - `per_page` (integer): Items per page
- **Response**: 200 OK with paginated ratings list

#### 16. Get User Stats
- **Method**: `GET`
- **URL**: `/api/v1/user/stats`
- **Auth**: Required
- **Response**: 200 OK with user statistics (see User Stats Model)

#### 17. Get User Settings
- **Method**: `GET`
- **URL**: `/api/v1/user/settings`
- **Auth**: Required
- **Response**: 200 OK with user settings (see User Settings Model)

#### 18. Update User Settings
- **Method**: `PUT`
- **URL**: `/api/v1/user/settings`
- **Auth**: Required
- **Request Body**:
```json
{
  "language": "en",
  "dark_mode": true,
  "high_contrast": false,
  "font_size": "medium",
  "screen_reader": false,
  "reduce_motion": false
}
```
- **Response**: 200 OK with updated settings

### Content Interaction Endpoints

#### 19. Rate Content
- **Method**: `POST`
- **URL**: `/api/v1/contents/{id}/rate`
- **Auth**: Required
- **Request Body**:
```json
{
  "rating": 5
}
```
- **Validation**: `rating` must be integer between 1 and 5
- **Response**: 200 OK with updated content data

#### 20. Toggle Favorite
- **Method**: `POST`
- **URL**: `/api/v1/contents/{id}/favorite`
- **Auth**: Required
- **Request Body**: None
- **Response**: 200 OK with favorite status and content data
```json
{
  "success": true,
  "message": "Content added to favorites",
  "data": {
    "is_favorited": true,
    "content": {...}
  }
}
```

### Admin API Endpoints

All admin endpoints require authentication and admin role.

#### 21. List Users (Admin)
- **Method**: `GET`
- **URL**: `/api/v1/admin/users`
- **Auth**: Required (Admin)
- **Query Parameters**: Standard pagination
- **Response**: 200 OK with paginated user list

#### 22. Get User (Admin)
- **Method**: `GET`
- **URL**: `/api/v1/admin/users/{id}`
- **Auth**: Required (Admin)
- **Response**: 200 OK with user details

#### 23. Create User (Admin)
- **Method**: `POST`
- **URL**: `/api/v1/admin/users`
- **Auth**: Required (Admin)
- **Request Body**: Same as register but without password_confirmation requirement
- **Response**: 201 Created with user data

#### 24. Update User (Admin)
- **Method**: `PUT`
- **URL**: `/api/v1/admin/users/{id}`
- **Auth**: Required (Admin)
- **Request Body**: User fields
- **Response**: 200 OK with updated user

#### 25. Delete User (Admin)
- **Method**: `DELETE`
- **URL**: `/api/v1/admin/users/{id}`
- **Auth**: Required (Admin)
- **Response**: 200 OK

#### 26. List Categories (Admin)
- **Method**: `GET`
- **URL**: `/api/v1/admin/categories`
- **Auth**: Required (Admin)
- **Response**: 200 OK with category list

#### 27. Create Category (Admin)
- **Method**: `POST`
- **URL**: `/api/v1/admin/categories`
- **Auth**: Required (Admin)
- **Request Body**:
```json
{
  "name": "Category Name",
  "name_ar": "اسم الفئة",
  "is_featured": false
}
```
- **Response**: 201 Created with category data

#### 28. Update Category (Admin)
- **Method**: `PUT`
- **URL**: `/api/v1/admin/categories/{id}`
- **Auth**: Required (Admin)
- **Response**: 200 OK with updated category

#### 29. Delete Category (Admin)
- **Method**: `DELETE`
- **URL**: `/api/v1/admin/categories/{id}`
- **Auth**: Required (Admin)
- **Response**: 200 OK

#### 30. List Contents (Admin)
- **Method**: `GET`
- **URL**: `/api/v1/admin/contents`
- **Auth**: Required (Admin)
- **Response**: 200 OK with content list

#### 31. Create Content (Admin)
- **Method**: `POST`
- **URL**: `/api/v1/admin/contents`
- **Auth**: Required (Admin)
- **Request Body**:
```json
{
  "title": "Content Title",
  "title_ar": "عنوان المحتوى",
  "description": "Description",
  "description_ar": "الوصف",
  "content_text": "Content text",
  "content_text_ar": "نص المحتوى",
  "youtube_url": null,
  "content_type": "PDF",
  "is_featured": false,
  "category_id": 1
}
```
- **Response**: 201 Created with content data

#### 32. Update Content (Admin)
- **Method**: `PUT`
- **URL**: `/api/v1/admin/contents/{id}`
- **Auth**: Required (Admin)
- **Response**: 200 OK with updated content

#### 33. Delete Content (Admin)
- **Method**: `DELETE`
- **URL**: `/api/v1/admin/contents/{id}`
- **Auth**: Required (Admin)
- **Response**: 200 OK

---

## ⚠️ Error Handling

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

### Error Response Format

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

**Authentication Error (401):**
```json
{
  "success": false,
  "message": "Invalid login credentials"
}
```

**Not Found Error (404):**
```json
{
  "success": false,
  "message": "Resource not found"
}
```

**Permission Error (403):**
```json
{
  "success": false,
  "message": "Insufficient permissions"
}
```

---

## 🔍 Query Parameters

### Pagination Parameters

- `page` (integer): Page number (default: 1)
- `per_page` (integer): Items per page (default: 15, max: 100)

### Content Filtering Parameters

- `search` (string): Search keyword (searches in title, description, content_text in both languages)
- `category_id` (integer): Filter by category ID
- `content_type` (string): Filter by type - values: `Text`, `PDF`, `Word`, `Audio`, `Video`
- `featured` (integer): Filter featured content - values: `1` (featured), `0` (not featured)
- `sort` (string): Sort order - values: `latest` (default), `oldest`, `rating`, `views`
- `lang` (string): Language preference - values: `en`, `ar`

### Language Parameters

- `lang` (query parameter): Language preference
- `Accept-Language` (header): HTTP language header - values: `en`, `ar`, `ar,en;q=0.9`
- `X-Language` (header): Custom language header - values: `en`, `ar`

---

## 📋 Headers

### Required Headers

**For all requests:**
```
Content-Type: application/json
Accept: application/json
```

**For authenticated requests:**
```
Authorization: Bearer {access_token}
```

### Optional Headers

**Language preference:**
```
Accept-Language: ar
X-Language: ar
```

---

## 📝 Field Validation Rules

### User Registration/Update

- `name`: required, string, max 255
- `email`: required, email, unique (except for own account on update)
- `password`: required (register), min 8 characters, confirmed
- `phone_number`: required (register), string, max 20
- `age`: nullable, integer, min 1, max 120
- `date_of_birth`: nullable, date, before today
- `gender`: nullable, in: `Male`, `Female`
- `nationality`: nullable, in: `Jordanian`
- `has_disability`: nullable, boolean
- `disability_type`: nullable, in: `physical`, `sensory`, `intellectual`, `mental`
- `country`: nullable, in: `Jordan`
- `city`: nullable, in: `Amman`
- `employment_status`: nullable, in: `employed`, `unemployed`
- `education_level`: nullable, in: `Non-Educated`, `High School`, `University Bachelor`, `College`, `Master's Degree`, `PhD`, `Diploma`, `Tawjihi`
- `consent_given`: required (register), boolean, must be true

### Content Rating

- `rating`: required, integer, min 1, max 5

### User Settings

- `language`: nullable, in: `en`, `ar`
- `dark_mode`: boolean
- `high_contrast`: boolean
- `font_size`: nullable, in: `small`, `medium`, `large`
- `screen_reader`: boolean
- `reduce_motion`: boolean

---

## 🌍 Multi-Language Support

### Language Selection

The API supports Arabic (`ar`) and English (`en`) languages.

**Methods to specify language:**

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

### Bilingual Fields

Content and categories have bilingual fields:
- `title` / `title_ar`
- `description` / `description_ar`
- `content_text` / `content_text_ar`
- `name` / `name_ar` (categories)

The API returns the appropriate field based on the language preference, or both if no preference is specified.

---

## 📊 Response Examples

### Successful Content List Response

```json
{
  "data": [
    {
      "id": 1,
      "title": "Training Guide",
      "title_ar": "دليل التدريب",
      "description": "Complete training guide",
      "content_type": "PDF",
      "category": {
        "id": 1,
        "name": "Education"
      },
      "average_rating": 4.5,
      "total_views": 150,
      "thumbnail": {
        "url": "https://darbnaapp.com/storage/media/..."
      }
    }
  ],
  "current_page": 1,
  "per_page": 15,
  "total": 100,
  "last_page": 7
}
```

### Successful User Profile Response

```json
{
  "success": true,
  "data": {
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
  }
}
```

### Successful Rating Response

```json
{
  "success": true,
  "message": "Content rated successfully",
  "data": {
    "id": 1,
    "title": "Content Title",
    "average_rating": 4.5,
    "total_ratings": 11
  }
}
```

---

## 🔄 Complete Request Flow Examples

### Example 1: Register and Get Content

```http
# Step 1: Register
POST /api/v1/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "phone_number": "+962791234567",
  "consent_given": true
}

# Response includes access_token

# Step 2: Get Contents (using token from step 1)
GET /api/v1/contents
Authorization: Bearer {access_token}
Accept: application/json
```

### Example 2: Search and Filter Content

```http
GET /api/v1/contents?search=training&category_id=1&content_type=PDF&sort=rating&per_page=10
Accept: application/json
Accept-Language: ar
```

### Example 3: Rate and Favorite Content

```http
# Step 1: Rate content
POST /api/v1/contents/1/rate
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "rating": 5
}

# Step 2: Add to favorites
POST /api/v1/contents/1/favorite
Authorization: Bearer {access_token}
```

### Example 4: Update User Settings

```http
PUT /api/v1/user/settings
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "language": "ar",
  "dark_mode": true,
  "font_size": "large",
  "screen_reader": true
}
```

---

## 🎯 Important Notes for AI Assistants

### Key Points to Remember

1. **Token Storage**: Always extract `access_token` from `data.access_token` (not `data.token`)

2. **Response Structure**: All successful responses have `success: true` and data in `data` field

3. **Error Structure**: Errors have `success: false` and validation errors in `errors` object

4. **Pagination**: List endpoints return paginated data with metadata (current_page, total, etc.)

5. **Language**: Use `lang` query parameter or headers for language preference

6. **Content Types**: Valid values are: `Text`, `PDF`, `Word`, `Audio`, `Video`

7. **Sort Options**: Valid values are: `latest`, `oldest`, `rating`, `views`

8. **Gender Values**: `Male`, `Female`

9. **Disability Types**: `physical`, `sensory`, `intellectual`, `mental`

10. **Rating Range**: 1-5 (integer)

11. **Font Sizes**: `small`, `medium`, `large`

12. **Languages**: `en`, `ar`

13. **Authentication**: Always include `Authorization: Bearer {token}` header for protected endpoints

14. **Rate Limiting**: Authentication endpoints are limited to 5 requests/minute

15. **File Downloads**: Download endpoint returns file directly, not JSON

---

## 📚 Additional Resources

- See [API Overview](overview.md) for general API information
- See [Mobile API](mobile-api.md) for mobile-specific documentation
- See Postman Collection: `Darbna_API_Collection.postman_collection.json`

---

**Last Updated**: January 2025  
**API Version**: 1.0  
**Base URL**: https://darbnaapp.com/api/v1

