# Authentication API Documentation

This document describes the authentication endpoints for the Darbna 2025 application.

## Base URL
http://darbna.takiscode.com/api/v1

## Authentication Endpoints

### 1. Register User
**POST** `/register`

Register a new user account.

#### Request Body
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "phone_number": "123456789",
    "age": 25,
    "date_of_birth": "1998-01-01",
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

#### Required Fields
- `name` (string, max 255)
- `email` (string, email, unique)
- `password` (string, min 8, confirmed)
- `consent_given` (boolean, must be true)

#### Optional Fields
- `phone_number` (string, max 20)
- `age` (integer, 1-120)
- `date_of_birth` (date, before today)
- `nationality` (string, from predefined list)
- `gender` (string: Male, Female)
- `has_disability` (boolean)
- `disability_type` (string: physical, sensory, intellectual, mental)
- `country` (string, from predefined list)
- `address` (string, max 500)
- `city` (string, from predefined list)
- `employment_status` (string: employed, unemployed)
- `education_level` (string, from predefined list)

#### Response (201 Created)
```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe",
            "email": "john@example.com",
            "phone_number": "123456789",
            "age": 25,
            "date_of_birth": "01-01-1998",
            "nationality": "Jordanian",
            "gender": "Male",
            "has_disability": false,
            "disability_type": null,
            "country": "Jordan",
            "address": "123 Main St",
            "city": "Amman",
            "employment_status": "employed",
            "education_level": "University Bachelor",
            "consent_given": true,
            "created_at": "2025-01-15T10:00:00.000000Z"
        },
        "access_token": "1|abc123...",
        "token_type": "Bearer"
    }
}
```

### 2. Login User
**POST** `/login`

Authenticate a user and get access token.

#### Request Body
```json
{
    "email": "john@example.com",
    "password": "password123"
}
```

#### Response (200 OK)
```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe",
            "email": "john@example.com",
            // ... other user fields
        },
        "access_token": "1|abc123...",
        "token_type": "Bearer"
    }
}
```

#### Error Response (401 Unauthorized)
```json
{
    "success": false,
    "message": "Invalid login credentials"
}
```

### 3. Get User Profile
**GET** `/me`

Get the authenticated user's profile information.

#### Headers
Authorization: Bearer {access_token}

#### Response (200 OK)
```json
{
    "success": true,
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe",
            "email": "john@example.com",
            // ... all user fields
            "created_at": "2025-01-15T10:00:00.000000Z",
            "updated_at": "2025-01-15T10:00:00.000000Z"
        }
    }
}
```

### 4. Logout User
**POST** `/logout`

Logout the authenticated user and invalidate the current token.

#### Headers
Authorization: Bearer {access_token}

#### Response (200 OK)
```json
{
    "success": true,
    "message": "Logout successful"
}
```

### 5. Refresh Token
**POST** `/refresh`

Refresh the user's access token.

#### Headers
Authorization: Bearer {access_token}

#### Response (200 OK)
```json
{
    "success": true,
    "message": "Token refreshed successfully",
    "data": {
        "access_token": "2|xyz789...",
        "token_type": "Bearer"
    }
}
```

## Error Responses

### Validation Error (422 Unprocessable Entity)
```json
{
    "success": false,
    "message": "Validation errors",
    "errors": {
        "email": ["The email field is required."],
        "password": ["The password field is required."]
    }
}
```

### Unauthorized (401)
```json
{
    "success": false,
    "message": "Unauthenticated."
}
```

### Server Error (500)
```json
{
    "success": false,
    "message": "Registration failed",
    "error": "Error details..."
}
```

## Usage Examples

### Using cURL

#### Register
```bash
curl -X POST http://darbna.takiscode.com/api/v1/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "consent_given": true
  }'
```

#### Login
```bash
curl -X POST http://darbna.takiscode.com/api/v1/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get Profile
```bash
curl -X GET http://darbna.takiscode.com/api/v1/me \
  -H "Authorization: Bearer 1|abc123..."
```

#### Logout
```bash
curl -X POST http://darbna.takiscode.com/api/v1/logout \
  -H "Authorization: Bearer 1|abc123..."
```

## Notes

1. All API responses follow a consistent format with `success`, `message`, and `data` fields.
2. The access token should be included in the `Authorization` header as `Bearer {token}` for protected endpoints.
3. Tokens are managed by Laravel Sanctum and are stored in the `personal_access_tokens` table.
4. The `consent_given` field is required and must be `true` for registration to comply with data protection regulations.
5. Date fields should be in `Y-m-d` format (e.g., "1998-01-01").
6. All select field values must match the predefined options in the User model constants.
# Register a new user
curl -X POST http://darbna.takiscode.com/api/v1/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "consent_given": true
  }'

# Login
curl -X POST http://darbna.takiscode.com/api/v1/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'