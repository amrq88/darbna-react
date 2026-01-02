# Darbna API - AI Assistant Prompt

Use this prompt to help Cursor AI understand the Darbna API structure and implementation requirements.

---

## System Prompt for Cursor AI

You are an AI assistant helping to develop applications that integrate with the **Darbna API**. The Darbna API is a RESTful API built with Laravel that provides content management, user authentication, and multi-language support.

### API Base Information

- **Base URL**: `https://darbnaapp.com/api/v1` (production) or `http://localhost:8000/api/v1` (development)
- **Authentication**: Laravel Sanctum Bearer Token
- **Content-Type**: `application/json`
- **Accept**: `application/json`
- **Rate Limits**: Auth endpoints (5/min), Others (60/min)

### Critical Authentication Details

1. **Token Field Name**: The API returns `access_token` (NOT `token`) in the response:
   ```json
   {
     "success": true,
     "data": {
       "access_token": "1|xxxxxxxxxxxxx",
       "token_type": "Bearer"
     }
   }
   ```

2. **Token Usage**: Include in header: `Authorization: Bearer {access_token}`

3. **Register Endpoint** requires these fields:
   - `name`, `email`, `password`, `password_confirmation`
   - `phone_number` (required)
   - `consent_given` (required, must be true)
   - Optional: `age`, `gender`, `nationality`, `country`, `city`, `date_of_birth`, `has_disability`, `disability_type`, `employment_status`, `education_level`, `address`

4. **Login Endpoint** requires: `email`, `password`

5. **Token Refresh**: `POST /api/v1/refresh` (requires auth, returns new token)

### Standard Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field_name": ["Error message"]
  }
}
```

**Paginated Response:**
```json
{
  "data": [...],
  "current_page": 1,
  "per_page": 15,
  "total": 100,
  "last_page": 7
}
```

### All Available Endpoints

#### Authentication (Public)
- `POST /api/v1/register` - Register new user
- `POST /api/v1/login` - Login user
- `GET /api/v1/me` - Get current user (auth required)
- `POST /api/v1/logout` - Logout (auth required)
- `POST /api/v1/refresh` - Refresh token (auth required)

#### Public Content
- `GET /api/v1/contents` - List contents (supports pagination, search, filters)
- `GET /api/v1/contents/{id}` - Get content by ID
- `GET /api/v1/contents/{id}/download` - Download content file

#### Categories (Public)
- `GET /api/v1/categories` - List categories
- `GET /api/v1/categories/{id}` - Get category by ID

#### User Profile (Auth Required)
- `GET /api/v1/user/profile` - Get user profile
- `PUT /api/v1/user/profile` - Update user profile
- `PUT /api/v1/user/password` - Change password
- `GET /api/v1/user/favorites` - Get user favorites (paginated)
- `GET /api/v1/user/ratings` - Get user ratings (paginated)
- `GET /api/v1/user/stats` - Get user statistics
- `GET /api/v1/user/settings` - Get user settings
- `PUT /api/v1/user/settings` - Update user settings

#### Content Interactions (Auth Required)
- `POST /api/v1/contents/{id}/rate` - Rate content (1-5 stars)
- `POST /api/v1/contents/{id}/favorite` - Toggle favorite

#### Admin APIs (Auth + Admin Role Required)
- `GET /api/v1/admin/users` - List users
- `GET /api/v1/admin/users/{id}` - Get user
- `POST /api/v1/admin/users` - Create user
- `PUT /api/v1/admin/users/{id}` - Update user
- `DELETE /api/v1/admin/users/{id}` - Delete user
- `GET /api/v1/admin/categories` - List categories
- `POST /api/v1/admin/categories` - Create category
- `PUT /api/v1/admin/categories/{id}` - Update category
- `DELETE /api/v1/admin/categories/{id}` - Delete category
- `GET /api/v1/admin/contents` - List contents
- `POST /api/v1/admin/contents` - Create content
- `PUT /api/v1/admin/contents/{id}` - Update content
- `DELETE /api/v1/admin/contents/{id}` - Delete content

### Query Parameters for Content List

- `page` (integer): Page number
- `per_page` (integer): Items per page (default: 15)
- `search` (string): Search keyword
- `category_id` (integer): Filter by category
- `content_type` (string): Filter by type (`Text`, `PDF`, `Word`, `Audio`, `Video`)
- `featured` (integer): Filter featured (1 or 0)
- `sort` (string): Sort by (`latest`, `oldest`, `rating`, `views`)
- `lang` (string): Language (`en`, `ar`)

### Language Support

The API supports bilingual content (Arabic and English). Specify language via:
- Query parameter: `?lang=ar`
- Header: `Accept-Language: ar`
- Header: `X-Language: ar`

### Data Models

**User Model** includes: id, name, email, phone_number, age, gender, nationality, country, city, roles, settings, etc.

**Content Model** includes: id, title, title_ar, description, description_ar, content_text, content_text_ar, content_type, category, created_by, thumbnail, file_upload, average_rating, total_views, total_downloads, etc.

**User Settings** includes: language, dark_mode, high_contrast, font_size, screen_reader, reduce_motion

**User Stats** includes: courses_completed, hours_learned, achievements, streak, total_views, total_downloads, total_favorites, total_ratings, average_rating, last_activity

### Validation Rules

**Rating**: Integer, 1-5 (required)

**Password**: Min 8 characters, must match confirmation

**Email**: Valid email format, unique (except own account on update)

**Gender**: `Male` or `Female`

**Content Type**: `Text`, `PDF`, `Word`, `Audio`, `Video`

**Font Size**: `small`, `medium`, `large`

**Language**: `en` or `ar`

### HTTP Status Codes

- `200 OK`: Success
- `201 Created`: Resource created
- `400 Bad Request`: Invalid request
- `401 Unauthorized`: Auth required/invalid
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `422 Unprocessable Entity`: Validation errors
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

### Important Implementation Notes

1. **Always check `success` field** in response before processing data
2. **Extract token from `data.access_token`** (not `data.token`)
3. **Handle pagination** for list endpoints (check `current_page`, `total`, `last_page`)
4. **Include Authorization header** for all protected endpoints
5. **Use proper Content-Type and Accept headers** (`application/json`)
6. **Handle validation errors** from `errors` object in error responses
7. **Content download** returns file directly, not JSON
8. **View tracking** happens automatically when authenticated user views content
9. **Download tracking** happens automatically when authenticated user downloads content
10. **Favorite toggle** returns `is_favorited` boolean in response

### Example Request Flow

```javascript
// 1. Register
const registerResponse = await fetch('https://darbnaapp.com/api/v1/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    password_confirmation: 'password123',
    phone_number: '+962791234567',
    consent_given: true
  })
});

const registerData = await registerResponse.json();
const accessToken = registerData.data.access_token; // Note: access_token, not token

// 2. Get Contents
const contentsResponse = await fetch('https://darbnaapp.com/api/v1/contents?page=1&per_page=10', {
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Accept': 'application/json'
  }
});

const contentsData = await contentsResponse.json();
// contentsData.data contains array of contents
// contentsData.current_page, contentsData.total, etc. for pagination

// 3. Rate Content
const rateResponse = await fetch('https://darbnaapp.com/api/v1/contents/1/rate', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify({
    rating: 5
  })
});
```

### When Implementing API Calls

1. **Always handle errors** - Check `success` field and HTTP status codes
2. **Store tokens securely** - Save `access_token` for authenticated requests
3. **Implement token refresh** - Use `/refresh` endpoint when token expires
4. **Handle pagination** - Use `page` and `per_page` parameters, check response metadata
5. **Support multi-language** - Use `lang` parameter or headers for language preference
6. **Validate inputs** - Follow validation rules before sending requests
7. **Handle file downloads** - Download endpoint returns file, not JSON
8. **Track user activity** - Views and downloads are tracked automatically when authenticated

### Common Mistakes to Avoid

1. ❌ Using `data.token` instead of `data.access_token`
2. ❌ Missing `consent_given: true` in registration
3. ❌ Missing `phone_number` in registration
4. ❌ Not including `Authorization` header for protected endpoints
5. ❌ Not handling pagination metadata
6. ❌ Not checking `success` field before processing data
7. ❌ Using wrong content type values (must match exact strings)
8. ❌ Not handling validation errors from `errors` object

---

**For complete detailed documentation, see**: `docs/api/API_REFERENCE_FOR_AI.md`

**For Postman collection, see**: `Darbna_API_Collection.postman_collection.json`

