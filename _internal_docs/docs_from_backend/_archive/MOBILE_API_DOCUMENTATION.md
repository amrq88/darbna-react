# Darbna 2025 Mobile API Documentation

This comprehensive guide provides all the information needed to integrate with the Darbna 2025 API for mobile application development.

## Base URL
```
http://darbna.takiscode.com/api/v1
```

## Authentication

The API uses Laravel Sanctum for authentication. Include the Bearer token in the Authorization header for protected endpoints:

```
Authorization: Bearer {your_access_token}
```

## Response Format

All API responses follow a consistent JSON format:

```json
{
  "success": true|false,
  "message": "Response message",
  "data": {}, // Response data (when applicable)
  "errors": {} // Validation errors (when applicable)
}
```

## Error Codes

- `200` - Success
- `201` - Created
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Server Error

---

# Authentication Endpoints

## 1. Register User

**POST** `/register`

Register a new user account.

### Request Body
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

### Required Fields
- `name` (string, max 255)
- `email` (string, email, unique)
- `password` (string, min 8, confirmed)
- `consent_given` (boolean, must be true)

### Optional Fields
- `phone_number` (string, max 20)
- `age` (integer, 1-120)
- `date_of_birth` (date, before today)
- `nationality` (string: "Jordanian")
- `gender` (string: "Male", "Female")
- `has_disability` (boolean)
- `disability_type` (string: "physical", "sensory", "intellectual", "mental")
- `country` (string: "Jordan")
- `address` (string, max 500)
- `city` (string: "Amman")
- `employment_status` (string: "employed", "unemployed")
- `education_level` (string: "Non-Educated", "High School", "University Bachelor", "College", "Master's Degree", "PhD", "Diploma", "Tawjihi")

### Response (201)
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
      "consent_given": true,
      "created_at": "2025-01-20T10:00:00.000000Z"
    },
    "access_token": "1|abc123...",
    "token_type": "Bearer"
  }
}
```

## 2. Login

**POST** `/login`

Authenticate user and get access token.

### Request Body
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Response (200)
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

## 3. Logout

**POST** `/logout` 🔒

Logout user and revoke all tokens.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
```json
{
  "success": true,
  "message": "Successfully logged out"
}
```

## 4. Get User Profile

**GET** `/me` 🔒

Get authenticated user's profile information.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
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
    "consent_given": true,
    "created_at": "2025-01-20T10:00:00.000000Z",
    "updated_at": "2025-01-20T10:00:00.000000Z"
  }
}
```

## 5. Refresh Token

**POST** `/refresh` 🔒

Refresh the current access token.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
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

---

# User Profile Management

## 1. Get User Profile

**GET** `/user/profile` 🔒

Get detailed user profile information.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  // ... all user fields
}
```

## 2. Update Profile

**PUT** `/user/profile` 🔒

Update user profile information.

### Headers
```
Authorization: Bearer {token}
Content-Type: application/json
```

### Request Body
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "phone_number": "987654321",
  "age": 26,
  "date_of_birth": "1997-01-01",
  "nationality": "Jordanian",
  "gender": "Male",
  "has_disability": false,
  "disability_type": null,
  "country": "Jordan",
  "city": "Amman",
  "address": "456 New St",
  "employment_status": "employed",
  "education_level": "Master's Degree"
}
```

### Response (200)
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "name": "John Updated",
    "email": "john.updated@example.com",
    // ... updated user fields
  }
}
```

## 3. Change Password

**PUT** `/user/password` 🔒

Change user password.

### Headers
```
Authorization: Bearer {token}
Content-Type: application/json
```

### Request Body
```json
{
  "current_password": "oldpassword123",
  "password": "newpassword123",
  "password_confirmation": "newpassword123"
}
```

### Response (200)
```json
{
  "message": "Password changed successfully"
}
```

## 4. Get User Favorites

**GET** `/user/favorites` 🔒

Get user's favorite content with pagination.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
```json
{
  "current_page": 1,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "content_id": 5,
      "created_at": "2025-01-20T10:00:00.000000Z",
      "content": {
        "id": 5,
        "title": "Sample Content",
        "description": "Content description",
        "category": {
          "id": 1,
          "name": "Category Name"
        }
      }
    }
  ],
  "per_page": 15,
  "total": 25
}
```

## 5. Get User Ratings

**GET** `/user/ratings` 🔒

Get user's content ratings with pagination.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
```json
{
  "current_page": 1,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "content_id": 5,
      "rating": 5,
      "review": "Great content!",
      "created_at": "2025-01-20T10:00:00.000000Z",
      "content": {
        "id": 5,
        "title": "Sample Content",
        "category": {
          "id": 1,
          "name": "Category Name"
        }
      }
    }
  ],
  "per_page": 15,
  "total": 10
}
```

---

# Content Management

## 1. Get Contents

**GET** `/contents`

Get paginated list of contents with filtering and sorting options.

### Query Parameters
- `search` (string) - Search in title and description
- `category_id` (integer) - Filter by category ID
- `content_type` (string) - Filter by content type
- `featured` (boolean) - Show only featured content
- `sort` (string) - Sort by: `latest` (default), `oldest`, `rating`, `views`
- `per_page` (integer) - Items per page (default: 15)
- `page` (integer) - Page number

### Example Request
```
GET /contents?search=tutorial&category_id=1&sort=rating&per_page=10&page=1
```

### Response (200)
```json
{
  "current_page": 1,
  "data": [
    {
      "id": 1,
      "title": "Sample Content",
      "description": "Content description",
      "content_type": "video",
      "is_featured": true,
      "thumbnail": "http://darbna.takiscode.com/storage/1/content_thumbnail.jpg",
      "created_at": "2025-01-20T10:00:00.000000Z",
      "category": {
        "id": 1,
        "name": "Technology",
        "description": "Tech content",
        "category_thumbnail": "http://darbna.takiscode.com/storage/1/category_thumbnail.jpg"
      },
      "created_by": {
        "id": 1,
        "name": "Admin User"
      }
    }
  ],
  "per_page": 10,
  "total": 50,
  "last_page": 5
}
```

## 2. Get Content Details

**GET** `/contents/{id}`

Get detailed information about a specific content item.

### Response (200)
```json
{
  "id": 1,
  "title": "Sample Content",
  "description": "Detailed content description",
  "content_type": "video",
  "is_featured": true,
  "file_upload": "path/to/file.pdf",
  "thumbnail": "http://darbna.takiscode.com/storage/1/content_thumbnail.jpg",
  "created_at": "2025-01-20T10:00:00.000000Z",
  "category": {
    "id": 1,
    "name": "Technology",
    "description": "Tech content",
    "category_thumbnail": "http://darbna.takiscode.com/storage/1/category_thumbnail.jpg"
  },
  "created_by": {
    "id": 1,
    "name": "Admin User"
  },
  "ratings": [
    {
      "id": 1,
      "rating": 5,
      "review": "Excellent content!",
      "user": {
        "id": 2,
        "name": "User Name"
      }
    }
  ],
  "is_favorited": true,
  "user_rating": 5
}
```

## 3. Download Content

**GET** `/contents/{id}/download`

Download content file. This endpoint tracks the download and returns the file.

### Response
Returns the file for download with appropriate headers.

## 4. Rate Content

**POST** `/contents/{id}/rate` 🔒

Rate and review content.

### Headers
```
Authorization: Bearer {token}
Content-Type: application/json
```

### Request Body
```json
{
  "rating": 5,
  "review": "This content is excellent!"
}
```

### Validation
- `rating` (required, integer, 1-5)
- `review` (optional, string, max 1000)

### Response (200)
```json
{
  "message": "Rating saved successfully",
  "rating": {
    "id": 1,
    "user_id": 1,
    "content_id": 1,
    "rating": 5,
    "review": "This content is excellent!",
    "created_at": "2025-01-20T10:00:00.000000Z"
  },
  "average_rating": 4.5
}
```

## 5. Toggle Favorite

**POST** `/contents/{id}/favorite` 🔒

Add or remove content from user's favorites.

### Headers
```
Authorization: Bearer {token}
```

### Response (200)
```json
{
  "message": "Added to favorites",
  "is_favorited": true
}
```

---

# Categories

## 1. Get Categories

**GET** `/categories`

Get all categories with content count.

### Response (200)
```json
[
  {
    "id": 1,
    "name": "Technology",
    "description": "Technology related content",
    "category_thumbnail": "http://darbna.takiscode.com/storage/1/category_thumbnail.jpg",
    "contents_count": 25,
    "created_at": "2025-01-20T10:00:00.000000Z"
  },
  {
    "id": 2,
    "name": "Education",
    "description": "Educational content",
    "category_thumbnail": "http://darbna.takiscode.com/storage/2/category_thumbnail.jpg",
    "contents_count": 15,
    "created_at": "2025-01-20T10:00:00.000000Z"
  }
]
```

## 2. Get Category Details

**GET** `/categories/{id}`

Get category details with its contents.

### Response (200)
```json
{
  "id": 1,
  "name": "Technology",
  "description": "Technology related content",
  "category_thumbnail": "http://darbna.takiscode.com/storage/1/category_thumbnail.jpg",
  "created_at": "2025-01-20T10:00:00.000000Z",
  "contents": [
    {
      "id": 1,
      "title": "Sample Content",
      "description": "Content description",
      "content_type": "video",
      "is_featured": true,
      "created_at": "2025-01-20T10:00:00.000000Z"
    }
  ]
}
```

---

# Mobile App Integration Examples

## Authentication Flow

### 1. User Registration
```javascript
// Register new user
const registerUser = async (userData) => {
  try {
    const response = await fetch('http://darbna.takiscode.com/api/v1/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    const result = await response.json();
    
    if (result.success) {
      // Store token securely
      await AsyncStorage.setItem('access_token', result.data.access_token);
      return result.data.user;
    } else {
      throw new Error(result.message);
    }
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};
```

### 2. User Login
```javascript
// Login user
const loginUser = async (email, password) => {
  try {
    const response = await fetch('http://darbna.takiscode.com/api/v1/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });
    
    const result = await response.json();
    
    if (result.success) {
      await AsyncStorage.setItem('access_token', result.data.access_token);
      return result.data.user;
    } else {
      throw new Error(result.message);
    }
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};
```

### 3. Authenticated Requests
```javascript
// Helper function for authenticated requests
const authenticatedFetch = async (url, options = {}) => {
  const token = await AsyncStorage.getItem('access_token');
  
  return fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });
};

// Get user profile
const getUserProfile = async () => {
  try {
    const response = await authenticatedFetch('http://darbna.takiscode.com/api/v1/me');
    const result = await response.json();
    
    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.message);
    }
  } catch (error) {
    console.error('Failed to get profile:', error);
    throw error;
  }
};
```

## Content Management

### 1. Load Content List
```javascript
// Load content with filters
const loadContent = async (filters = {}) => {
  try {
    const queryParams = new URLSearchParams(filters).toString();
    const url = `http://darbna.takiscode.com/api/v1/contents${queryParams ? '?' + queryParams : ''}`;
    
    const response = await fetch(url);
    const result = await response.json();
    
    return result;
  } catch (error) {
    console.error('Failed to load content:', error);
    throw error;
  }
};

// Usage
const content = await loadContent({
  search: 'tutorial',
  category_id: 1,
  sort: 'rating',
  per_page: 10
});
```

### 2. Rate Content
```javascript
// Rate content
const rateContent = async (contentId, rating, review = '') => {
  try {
    const response = await authenticatedFetch(
      `http://darbna.takiscode.com/api/v1/contents/${contentId}/rate`,
      {
        method: 'POST',
        body: JSON.stringify({ rating, review })
      }
    );
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Failed to rate content:', error);
    throw error;
  }
};
```

### 3. Toggle Favorite
```javascript
// Toggle favorite status
const toggleFavorite = async (contentId) => {
  try {
    const response = await authenticatedFetch(
      `http://darbna.takiscode.com/api/v1/contents/${contentId}/favorite`,
      { method: 'POST' }
    );
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Failed to toggle favorite:', error);
    throw error;
  }
};
```

## Error Handling

```javascript
// Global error handler
const handleApiError = (error, response) => {
  if (response?.status === 401) {
    // Token expired or invalid
    AsyncStorage.removeItem('access_token');
    // Redirect to login
    navigation.navigate('Login');
  } else if (response?.status === 422) {
    // Validation errors
    const errors = error.errors;
    // Display validation errors to user
  } else if (response?.status === 403) {
    // Forbidden - user doesn't have permission
    Alert.alert('Access Denied', 'You don\'t have permission to perform this action.');
  } else {
    // General error
    Alert.alert('Error', error.message || 'Something went wrong.');
  }
};
```

## Best Practices

### 1. Token Management
- Store tokens securely using AsyncStorage or Keychain
- Implement automatic token refresh
- Handle token expiration gracefully

### 2. Offline Support
- Cache frequently accessed data
- Implement offline-first approach for content viewing
- Queue actions when offline and sync when online

### 3. Performance
- Implement pagination for content lists
- Use image caching for content thumbnails
- Implement pull-to-refresh functionality

### 4. User Experience
- Show loading states during API calls
- Implement proper error messages
- Use optimistic updates for favorites and ratings

### 5. Security
- Always use HTTPS in production
- Validate all user inputs
- Implement proper session management

---

## Rate Limiting

The API implements rate limiting of 60 requests per minute per user/IP address. When rate limit is exceeded, you'll receive a `429 Too Many Requests` response.

## Support

For technical support or questions about the API, please contact the development team.

---

*Last updated: January 2025*