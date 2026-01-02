# Multi-Language API Guide

## Overview
The Darbna API now supports full multi-language functionality for Arabic and English. This includes:
- Dynamic language switching via headers
- Bilingual content search
- Localized API responses
- Complete Arabic and English translations

## Language Switching Methods

The API supports multiple ways to specify the desired language:

### 1. Accept-Language Header (Recommended)
```http
Accept-Language: ar
Accept-Language: en
Accept-Language: ar,en;q=0.9
```

### 2. X-Language Header
```http
X-Language: ar
X-Language: en
```

### 3. Query Parameter
```http
GET /api/v1/contents?lang=ar
GET /api/v1/contents?lang=en
```

## Supported Languages
- **Arabic**: `ar`
- **English**: `en` (default)

## Content Structure

All content includes both Arabic and English fields:

```json
{
  "id": 1,
  "title": "English Title",
  "title_ar": "العنوان بالعربية",
  "description": "English description",
  "description_ar": "الوصف بالعربية",
  "content_text": "English content",
  "content_text_ar": "المحتوى بالعربية",
  "category": {
    "name": "Category Name",
    "name_ar": "اسم الفئة"
  }
}
```

## Search Functionality

The search feature works across both languages regardless of the current app language:

### Search in Arabic
```http
GET /api/v1/contents?search=تعليم
Accept-Language: ar
```

### Search in English
```http
GET /api/v1/contents?search=tutorial
Accept-Language: en
```

### Multi-language Search
Search terms will match content in both Arabic and English fields:
```http
GET /api/v1/contents?search=programming
# Will find content with "programming" in English fields
# AND content with "برمجة" in Arabic fields
```

## API Endpoints with Language Support

### Content Management
- `GET /api/v1/contents` - List all contents
- `GET /api/v1/contents/{id}` - Get specific content
- `GET /api/v1/contents?search={term}` - Search contents

### Categories
- `GET /api/v1/categories` - List all categories
- `GET /api/v1/categories/{id}` - Get specific category

### User Management
- `GET /api/v1/user/favorites` - User favorites
- `GET /api/v1/user/ratings` - User ratings

## Example Requests

### Get Contents in Arabic
```bash
curl -X GET "https://darbna.takiscode.com/api/v1/contents" \
  -H "Accept: application/json" \
  -H "Accept-Language: ar"
```

### Search with Authentication in Arabic
```bash
curl -X GET "https://darbna.takiscode.com/api/v1/contents?search=تعليم" \
  -H "Accept: application/json" \
  -H "Accept-Language: ar" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get Categories in English
```bash
curl -X GET "https://darbna.takiscode.com/api/v1/categories" \
  -H "Accept: application/json" \
  -H "Accept-Language: en"
```

## Response Format

All API responses maintain the same structure but include localized messages:

```json
{
  "success": true,
  "message": "تم جلب البيانات بنجاح", // Arabic when ar locale
  "data": {
    // Content data with both language fields
  },
  "meta": {
    "pagination": {
      // Pagination info
    }
  }
}
```

## Error Messages

Error messages are also localized based on the selected language:

### Arabic Error Response
```json
{
  "success": false,
  "message": "حدث خطأ في الخادم",
  "errors": {
    "email": ["البريد الإلكتروني مطلوب"]
  }
}
```

### English Error Response
```json
{
  "success": false,
  "message": "Server error occurred",
  "errors": {
    "email": ["The email field is required"]
  }
}
```

## Best Practices

1. **Always include Accept-Language header** for consistent language experience
2. **Handle both language fields** in your client application
3. **Use appropriate RTL/LTR layout** based on the selected language
4. **Cache language preference** in your client application
5. **Fallback to English** if Arabic content is not available

## Testing with Postman

Import the provided `Darbna_API_Collection.postman_collection.json` which includes:
- Multi-language content requests
- Arabic and English search examples
- Language header configurations
- Authentication with language support

## Implementation Notes

- Language detection priority: `lang` parameter > `X-Language` header > `Accept-Language` header > default (en)
- Search functionality works across all language fields simultaneously
- All validation messages are localized
- Pagination labels are translated
- Date formats respect the selected locale

## Migration from Single Language

If you're migrating from a single-language implementation:
1. Update your client to handle both `title` and `title_ar` fields
2. Implement language switching in your UI
3. Add appropriate RTL support for Arabic
4. Update search functionality to work with both languages
5. Test all API endpoints with both language headers