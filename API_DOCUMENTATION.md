# Complete API Documentation

## Base Configuration

**Base URL**: `https://darbnaapp.com/api/v1`

**Authentication**: Bearer Token (Laravel Sanctum)
```
Authorization: Bearer {access_token}
```

**Headers**:
```
Content-Type: application/json
Accept: application/json
Accept-Language: en|ar
X-Language: en|ar
X-Requested-With: XMLHttpRequest
```

**Response Format**:
```json
{
  "success": true|false,
  "message": "Response message",
  "data": {},
  "errors": {}
}
```

**Timeout**: 5 seconds (5000ms)

---

## 🔐 Authentication Endpoints

### 1. Register User

**POST** `/register`

**Description**: Register a new user account

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "phone_number": "+1234567890",
  "nationality": "Jordanian",
  "gender": "Male",
  "has_disability": false,
  "disability_type": null,
  "country": "Jordan",
  "address": "123 Main St",
  "city": "Amman",
  "employment_status": "employed",
  "education_level": "University Bachelor",
  "consent_given": true
}
```

**Required Fields**:
- `name` (string, max 255)
- `email` (string, email, unique)
- `password` (string, min 8, confirmed)
- `consent_given` (boolean, must be true)

**Response** (200):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone_number": "+1234567890",
      "nationality": "Jordanian",
      "gender": "Male",
      "country": "Jordan",
      "city": "Amman",
      "employment_status": "employed",
      "education_level": "University Bachelor",
      "created_at": "2025-01-01T00:00:00.000000Z",
      "updated_at": "2025-01-01T00:00:00.000000Z"
    },
    "access_token": "1|abc123...",
    "token_type": "Bearer"
  }
}
```

---

### 2. Login

**POST** `/login`

**Description**: Authenticate user and get access token

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone_number": "+1234567890",
      "nationality": "Jordanian",
      "gender": "Male",
      "country": "Jordan",
      "city": "Amman",
      "employment_status": "employed",
      "education_level": "University Bachelor",
      "created_at": "2025-01-01T00:00:00.000000Z",
      "updated_at": "2025-01-01T00:00:00.000000Z"
    },
    "access_token": "1|abc123...",
    "token_type": "Bearer"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": {}
}
```

---

### 3. Logout

**POST** `/logout`

**Description**: Logout user and invalidate token

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 4. Get Current User Profile

**GET** `/user/profile`

**Description**: Get authenticated user's profile

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone_number": "+1234567890",
    "nationality": "Jordanian",
    "gender": "Male",
    "country": "Jordan",
    "city": "Amman",
    "employment_status": "employed",
    "education_level": "University Bachelor",
    "created_at": "2025-01-01T00:00:00.000000Z",
    "updated_at": "2025-01-01T00:00:00.000000Z"
  }
}
```

---

### 5. Update User Profile

**PUT** `/user/profile`

**Description**: Update authenticated user's profile

**Headers**: `Authorization: Bearer {token}`

**Request Body**:
```json
{
  "name": "John Updated",
  "phone_number": "+9876543210",
  "city": "Irbid",
  "employment_status": "unemployed"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "name": "John Updated",
    "email": "john@example.com",
    "phone_number": "+9876543210",
    "city": "Irbid",
    "employment_status": "unemployed",
    "updated_at": "2025-01-01T12:00:00.000000Z"
  }
}
```

---

### 6. Change Password

**PUT** `/user/password`

**Description**: Change user password

**Headers**: `Authorization: Bearer {token}`

**Request Body**:
```json
{
  "current_password": "oldpassword123",
  "password": "newpassword123",
  "password_confirmation": "newpassword123"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

### 7. Refresh Token

**POST** `/refresh`

**Description**: Refresh access token

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "message": "Token refreshed",
  "data": {
    "user": {...},
    "access_token": "1|newtoken...",
    "token_type": "Bearer"
  }
}
```

---

## 📚 Content Endpoints

### 1. Get Contents (Paginated)

**GET** `/contents`

**Description**: Get paginated list of content

**Query Parameters**:
- `page` (int): Page number (default: 1)
- `limit` (int): Items per page (default: 20, max: 50)
- `category_id` (int|string): Filter by category ID
- `search` (string): Search in title/description
- `content_type` (string): Filter by type (video, audio, pdf, text, word)
- `is_featured` (boolean|int): Filter featured content (1 or true)
- `featured` (boolean|int): Alias for is_featured
- `sort` (string): Sort field (latest, oldest, rating, views, created_at)
- `order` (string): Sort order (asc, desc)
- `lang` (string): Language preference (en, ar)

**Example**:
```
GET /contents?page=1&limit=20&category_id=8&lang=en
```

**Response** (200):
```json
{
  "data": [
    {
      "id": 15,
      "title": "Leadership Skills Development",
      "title_ar": "تطوير مهارات القيادة",
      "description": "Essential skills and strategies for effective leadership.",
      "description_ar": "المهارات والاستراتيجيات الأساسية للقيادة الفعالة.",
      "content_text": "Effective leadership combines...",
      "content_text_ar": "القيادة الفعالة تجمع بين...",
      "youtube_url": "https://www.youtube.com/watch?v=llKvV8_T95M",
      "content_type": "Video",
      "is_featured": 0,
      "thumbnail": "https://darbnaapp.com/storage/25/leadership_thumbnail.jpg",
      "average_rating": 4.5,
      "total_ratings": 10,
      "total_views": 150,
      "total_downloads": 25,
      "category": {
        "id": 8,
        "name": "Personal Development",
        "name_ar": "التطوير الشخصي"
      },
      "created_by": {...},
      "is_favorited": false,
      "user_rating": null,
      "created_at": "2025-10-28T10:29:35.000000Z",
      "updated_at": "2025-10-28T10:29:35.000000Z"
    }
  ],
  "links": {
    "first": "https://darbnaapp.com/api/v1/contents?page=1",
    "last": "https://darbnaapp.com/api/v1/contents?page=5",
    "prev": null,
    "next": "https://darbnaapp.com/api/v1/contents?page=2"
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 5,
    "links": [...],
    "path": "https://darbnaapp.com/api/v1/contents",
    "per_page": 20,
    "to": 20,
    "total": 100
  }
}
```

---

### 2. Get Single Content

**GET** `/contents/{id}`

**Description**: Get detailed content by ID

**Query Parameters**:
- `lang` (string): Language preference (en, ar)

**Example**:
```
GET /contents/15?lang=en
```

**Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 15,
    "title": "Leadership Skills Development",
    "title_ar": "تطوير مهارات القيادة",
    "description": "Essential skills and strategies for effective leadership.",
    "description_ar": "المهارات والاستراتيجيات الأساسية للقيادة الفعالة.",
    "content_text": "Full content text...",
    "content_text_ar": "نص المحتوى الكامل...",
    "youtube_url": "https://www.youtube.com/watch?v=llKvV8_T95M",
    "content_type": "Video",
    "is_featured": 0,
    "file_upload": null,
    "thumbnail": "https://darbnaapp.com/storage/25/leadership_thumbnail.jpg",
    "average_rating": 4.5,
    "total_ratings": 10,
    "total_views": 150,
    "total_downloads": 25,
    "category": {...},
    "created_by": {...},
    "is_favorited": false,
    "user_rating": null,
    "created_at": "2025-10-28T10:29:35.000000Z",
    "updated_at": "2025-10-28T10:29:35.000000Z"
  }
}
```

---

### 3. Get Featured Content

**GET** `/contents?featured=1&limit=10&page=1`

**Description**: Get featured content

**Query Parameters**:
- `featured` (int): 1 for featured content
- `limit` (int): Number of items
- `page` (int): Page number

---

### 4. Get Recent Content

**GET** `/contents?limit=10&page=1&sort=created_at&order=desc`

**Description**: Get recently added content

---

### 5. Search Content

**GET** `/contents?search=leadership&limit=20&page=1`

**Description**: Search content by title/description

---

### 6. Record Content View

**POST** `/contents/{id}/view`

**Description**: Record that user viewed content

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "message": "View recorded"
}
```

---

### 7. Record Content Download

**POST** `/contents/{id}/download`

**Description**: Record that user downloaded content

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "message": "Download recorded"
}
```

---

### 8. Download Content File

**GET** `/contents/{id}/download`

**Description**: Download content file (PDF, audio, etc.)

**Headers**: `Authorization: Bearer {token}`

**Response**: File blob

---

### 9. Rate Content

**POST** `/contents/{id}/rate`

**Description**: Rate content (1-5 stars)

**Headers**: `Authorization: Bearer {token}`

**Request Body**:
```json
{
  "rating": 5,
  "review": "Excellent content!" // optional
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Rating submitted",
  "data": {
    "rating": 5,
    "average_rating": 4.6
  }
}
```

---

### 10. Toggle Favorite

**POST** `/contents/{id}/favorite`

**Description**: Add or remove content from favorites

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "message": "Favorite toggled",
  "data": {
    "is_favorited": true
  }
}
```

---

### 11. Get User Favorites

**GET** `/user/favorites?limit=20&page=1`

**Description**: Get user's favorite content

**Headers**: `Authorization: Bearer {token}`

**Response**: Same format as `/contents` paginated response

---

### 12. Get Content History

**GET** `/history?limit=20&page=1`

**Description**: Get user's content viewing history

**Headers**: `Authorization: Bearer {token}`

**Response**: Same format as `/contents` paginated response

---

## 📁 Category Endpoints

### 1. Get All Categories

**GET** `/categories`

**Description**: Get all categories

**Query Parameters**:
- `lang` (string): Language preference (en, ar)
- `featured` (int): Filter featured categories (1)
- `limit` (int): Limit results

**Response** (200):
```json
{
  "data": [
    {
      "id": 8,
      "name": "Personal Development",
      "name_ar": "التطوير الشخصي",
      "description": "Personal growth and development",
      "description_ar": "النمو والتطوير الشخصي",
      "category_thumbnail": "https://darbnaapp.com/storage/8/category_8_thumbnail.svg",
      "contents_count": 25,
      "is_featured": 0,
      "created_at": "2025-10-28T10:29:34.000000Z",
      "updated_at": "2025-10-28T10:29:34.000000Z"
    }
  ]
}
```

---

### 2. Get Single Category

**GET** `/categories/{id}`

**Description**: Get category by ID

**Query Parameters**:
- `lang` (string): Language preference (en, ar)

**Response** (200):
```json
{
  "data": {
    "id": 8,
    "name": "Personal Development",
    "name_ar": "التطوير الشخصي",
    "description": "Personal growth and development",
    "description_ar": "النمو والتطوير الشخصي",
    "category_thumbnail": "https://darbnaapp.com/storage/8/category_8_thumbnail.svg",
    "contents_count": 25,
    "is_featured": 0,
    "created_at": "2025-10-28T10:29:34.000000Z",
    "updated_at": "2025-10-28T10:29:34.000000Z"
  }
}
```

---

### 3. Get Category with Content

**GET** `/categories/{id}/with-content?limit=20`

**Description**: Get category with its content

**Query Parameters**:
- `limit` (int): Number of content items

**Response** (200):
```json
{
  "data": {
    "id": 8,
    "name": "Personal Development",
    "name_ar": "التطوير الشخصي",
    "contents": [
      {
        "id": 15,
        "title": "Leadership Skills Development",
        ...
      }
    ],
    "created_at": "2025-10-28T10:29:34.000000Z",
    "updated_at": "2025-10-28T10:29:34.000000Z"
  }
}
```

---

### 4. Get Featured Categories

**GET** `/categories?featured=1&limit=6`

**Description**: Get featured categories

---

### 5. Search Categories

**GET** `/categories/search?q=development`

**Description**: Search categories by name

---

## 👤 User Endpoints

### 1. Get User Statistics

**GET** `/user/stats`

**Description**: Get user statistics (views, downloads, favorites, ratings)

**Headers**: `Authorization: Bearer {token}`

**Response** (200):
```json
{
  "success": true,
  "data": {
    "total_views": 150,
    "total_downloads": 25,
    "total_favorites": 10,
    "total_ratings": 5
  }
}
```

---

### 2. Get User Ratings

**GET** `/user/ratings?limit=20&page=1`

**Description**: Get user's content ratings

**Headers**: `Authorization: Bearer {token}`

---

## 🔄 Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Unauthenticated"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Forbidden"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 422 Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["The email has already been taken."],
    "password": ["The password must be at least 8 characters."]
  }
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 📝 Notes

1. **Language Support**: Always include `Accept-Language` and `X-Language` headers
2. **Pagination**: Use `page` and `limit` parameters for paginated endpoints
3. **Authentication**: Include `Authorization: Bearer {token}` header for protected endpoints
4. **Timeout**: All requests should timeout after 5 seconds
5. **CORS**: API supports CORS from mobile apps
6. **Content Types**: Supported types are: video, audio, pdf, text, word
7. **File Uploads**: Content files are served from `/storage/` path
8. **YouTube URLs**: Stored in `youtube_url` field, extract video ID for embedding

