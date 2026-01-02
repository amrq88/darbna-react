# API Implementation Notes - Mobile App

## Key Differences from Initial Implementation

### 1. Pagination
- **Use**: `per_page` (not `limit`)
- **Response**: Simple structure with `current_page`, `per_page`, `total`, `last_page`, `from`, `to`
- **No**: `links` and `meta` objects

### 2. Response Structures

#### Content List Response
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

#### Categories Response
- Simple array: `[{...}, {...}]`
- NOT wrapped in `{data: [...]}`

#### Content Detail Response
- Direct object, not wrapped in `{success: true, data: {...}}`
- Thumbnail is object: `{url, thumb, preview}`
- File upload is object: `{url, name, size}`

### 3. Authentication
- Token field: `data.access_token` (NOT `data.token`)
- Get current user: `/me` endpoint available
- User profile: `/user/profile` also available

### 4. Missing Endpoints to Add
- `GET /user/settings` - Get user settings
- `PUT /user/settings` - Update user settings
- `GET /user/stats` - Get user statistics (enhanced structure)

### 5. Favorites Response Structure
```json
{
  "success": true,
  "data": {
    "data": [...],
    "current_page": 1,
    "per_page": 15,
    "total": 5,
    "last_page": 1
  }
}
```

### 6. Rating
- Only requires `rating` field (1-5 integer)
- No `review` field needed

### 7. Content Types
- Values: `Text`, `PDF`, `Word`, `Audio`, `Video` (exact case)

### 8. Automatic Tracking
- Views: Automatically tracked when authenticated user views content
- Downloads: Automatically tracked when authenticated user downloads content
- No need for separate `/view` or `/download` tracking endpoints

