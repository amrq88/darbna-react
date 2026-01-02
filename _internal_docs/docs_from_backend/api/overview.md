# API Overview

> **For AI Assistants**: See [AI_PROMPT.md](AI_PROMPT.md) for a concise prompt to help Cursor AI understand the API structure.
> 
> **For Complete Documentation**: See [API_REFERENCE_FOR_AI.md](API_REFERENCE_FOR_AI.md) for comprehensive technical documentation.

# API Overview

Complete overview of the Darbna REST API for mobile and web integration.

## 🌐 Base URL

```
Production: https://darbnaapp.com/api/v1
Development: http://localhost:8000/api/v1
```

## 🔐 Authentication

The API uses **Laravel Sanctum** for authentication. Include the Bearer token in the Authorization header:

```
Authorization: Bearer {your_access_token}
```

### Getting an Access Token

**Register:**
```http
POST /api/v1/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Login:**
```http
POST /api/v1/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response includes `access_token`:
```json
{
  "success": true,
  "data": {
    "user": {...},
    "access_token": "1|xxxxxxxxxxxx"
  }
}
```

## 📡 Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field": ["Error message"]
  }
}
```

## 📊 HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Server Error

## 🎯 API Endpoints

### Public Endpoints
- `GET /categories` - List all categories
- `GET /categories/{id}` - Get category details
- `GET /contents` - List all content
- `GET /contents/{id}` - Get content details
- `POST /register` - Register new user
- `POST /login` - User login

### Authenticated Endpoints
- `GET /me` - Get current user
- `PUT /user/profile` - Update profile
- `GET /user/favorites` - Get user favorites
- `POST /contents/{id}/rate` - Rate content
- `POST /contents/{id}/favorite` - Toggle favorite

### Admin Endpoints
- `GET /admin/users` - List users
- `POST /admin/categories` - Create category
- `PUT /admin/contents/{id}` - Update content

## 📚 Documentation

- [Mobile API](mobile-api.md) - Complete mobile API reference
- [REST API](rest-api.md) - Detailed REST endpoint documentation
- [API Examples](examples.md) - Code examples and integration guides

## 🔒 Rate Limiting

Authentication endpoints are rate-limited:
- Register: 5 requests per minute
- Login: 5 requests per minute

## 🌍 Multi-Language Support

API supports Arabic and English. Include language header:

```
Accept-Language: ar
```

Or use query parameter:
```
?lang=ar
```

## 📝 Pagination

List endpoints support pagination:

```
GET /api/v1/contents?page=1&per_page=15
```

Response includes pagination metadata:
```json
{
  "data": [...],
  "current_page": 1,
  "per_page": 15,
  "total": 100,
  "last_page": 7
}
```

## 🔍 Filtering & Search

Content endpoints support filtering:

```
GET /api/v1/contents?category_id=1&search=keyword
```

## 📚 Additional Resources

- [Mobile API Documentation](mobile-api.md)
- [REST API Reference](rest-api.md)
- [Integration Examples](examples.md)

