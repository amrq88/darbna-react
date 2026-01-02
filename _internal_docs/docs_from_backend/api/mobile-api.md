# Mobile API Documentation

Complete API reference for mobile application development.

## Base URL

```
https://darbnaapp.com/api/v1
```

## Authentication

All protected endpoints require a Bearer token:

```
Authorization: Bearer {access_token}
```

## Authentication Endpoints

### Register User

**POST** `/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "phone_number": "+962791234567",
  "age": 30,
  "gender": "Male",
  "nationality": "Jordanian"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {...},
    "access_token": "1|xxxxxxxxxxxx"
  }
}
```

### Login

**POST** `/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Logout

**POST** `/logout`

Requires authentication.

### Get Current User

**GET** `/me`

Returns authenticated user information.

## Content Endpoints

### List Contents

**GET** `/contents`

Query parameters:
- `page` - Page number
- `per_page` - Items per page
- `category_id` - Filter by category
- `search` - Search keyword
- `lang` - Language (en/ar)

### Get Content

**GET** `/contents/{id}`

Returns detailed content information including:
- Title and description (bilingual)
- Category information
- Media files
- Thumbnail
- Analytics data

### Download Content

**GET** `/contents/{id}/download`

Increments download counter and returns file URL.

### Rate Content

**POST** `/contents/{id}/rate`

```json
{
  "rating": 5,
  "comment": "Great content!"
}
```

### Toggle Favorite

**POST** `/contents/{id}/favorite`

Adds or removes content from user favorites.

## Category Endpoints

### List Categories

**GET** `/categories`

Returns all categories with content counts.

### Get Category

**GET** `/categories/{id}`

Returns category details with associated content.

## User Profile Endpoints

### Get Profile

**GET** `/user/profile`

Returns complete user profile.

### Update Profile

**PUT** `/user/profile`

```json
{
  "name": "John Doe",
  "phone_number": "+962791234567",
  "language": "en",
  "dark_mode": true
}
```

### Change Password

**PUT** `/user/password`

```json
{
  "current_password": "oldpassword",
  "password": "newpassword",
  "password_confirmation": "newpassword"
}
```

### Get Favorites

**GET** `/user/favorites`

Returns user's favorite content list.

### Get Ratings

**GET** `/user/ratings`

Returns content rated by user.

### Get User Stats

**GET** `/user/stats`

Returns user statistics:
- Total views
- Total downloads
- Favorite count
- Ratings given

## User Settings

### Get Settings

**GET** `/user/settings`

Returns user accessibility settings:
- Language
- Dark mode
- High contrast
- Font size
- Screen reader
- Reduce motion

### Update Settings

**PUT** `/user/settings`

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

## Error Handling

All errors follow consistent format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field": ["Validation error"]
  }
}
```

## Rate Limiting

- Authentication endpoints: 5 requests/minute
- Other endpoints: 60 requests/minute

## 📚 Additional Resources

- [API Overview](overview.md)
- [REST API Reference](rest-api.md)
- [Integration Examples](examples.md)

