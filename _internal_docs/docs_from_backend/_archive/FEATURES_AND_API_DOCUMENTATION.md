# Darbna Platform - Complete Features & API Documentation

## 📋 Table of Contents

1. [System Overview](#system-overview)
2. [Core Features](#core-features)
3. [Admin Panel Features](#admin-panel-features)
4. [API Documentation](#api-documentation)
5. [Database Schema](#database-schema)
6. [Security Features](#security-features)
7. [Accessibility Features](#accessibility-features)
8. [Multi-Language Support](#multi-language-support)

---

## 🌟 System Overview

Darbna is a comprehensive Laravel-based accessible content platform designed to support people with disabilities through inclusive digital content delivery. The system provides content management, user analytics, and accessibility features in both Arabic and English.

### Key Statistics
- **Framework**: Laravel 10+
- **PHP Version**: 8.1+
- **Database**: MySQL 8.0+
- **Frontend**: Blade Templates + Bootstrap 5
- **API Type**: RESTful with JSON responses
- **Authentication**: Laravel Sanctum

---

## 🚀 Core Features

### 1. User Management System

#### User Registration & Authentication
- **Comprehensive Registration Form**
  - Personal information (name, email, phone, age, gender, nationality)
  - Disability-specific fields (disability type, assistive technologies)
  - Location data (country, city, address)
  - Professional information (employment status, education level)
  - GDPR consent management

- **Authentication Features**
  - Email/password login
  - Password reset functionality
  - Session management
  - Remember me functionality
  - Account verification

#### User Profile Management
- **Profile Editing**: Users can update all personal information
- **Privacy Settings**: Control data visibility and usage
- **Consent Management**: GDPR-compliant consent tracking
- **Profile Validation**: Comprehensive form validation

#### Role-Based Access Control
- **Admin Role**: Full system access and management
- **User Role**: Content access and interaction
- **Permission System**: Granular permission control
- **Role Assignment**: Dynamic role management

### 2. Content Management System

#### Content Types & Upload
- **Supported Formats**:
  - Text content (rich text editor)
  - PDF documents
  - Word documents (.doc, .docx)
  - Audio files (MP3, WAV, etc.)
  - Video files (MP4, AVI, etc.)
  - YouTube video integration

- **Content Features**:
  - Bilingual support (Arabic/English)
  - Rich metadata (title, description, tags)
  - Category assignment
  - Thumbnail support (automatic generation)
  - File size validation (up to 100MB)
  - Content status (draft, published, archived)

#### Content Organization
- **Category System**:
  - Hierarchical category structure
  - Category thumbnails (SVG support)
  - Bilingual category names
  - Content count per category

- **Content Discovery**:
  - Advanced search functionality
  - Category-based filtering
  - Featured content highlighting
  - Related content suggestions
  - Content tagging system

### 3. Analytics & Tracking System

#### Content Analytics
- **View Tracking**:
  - Individual content view counts
  - User-specific view history
  - Anonymous view tracking
  - Timestamp recording
  - IP address logging
  - User agent tracking

- **Download Analytics**:
  - Download count per content
  - User download history
  - Download timestamp tracking
  - File access analytics

- **Rating System**:
  - 5-star rating system
  - User review comments
  - Rating distribution analysis
  - Average rating calculation
  - Rating history tracking

#### User Interaction Features
- **Favorites/Bookmarks**:
  - User content bookmarking
  - Favorites management
  - Quick access to saved content

- **User Engagement Metrics**:
  - Content interaction patterns
  - User behavior analysis
  - Engagement time tracking

### 4. Demo Data Management

#### ContentAnalyticsSeeder Features
- **Realistic Demo Data Generation**:
  - 10-100 views per content item
  - 5-50 downloads per content (natural distribution)
  - 3-20 ratings per content with weighted scoring
  - Review comments based on rating scores
  - Mix of registered and anonymous interactions
  - Realistic timestamps over past 30 days

---

## 🔧 Admin Panel Features

### 1. Dashboard
- **Real-time Statistics**:
  - Total users, content, categories
  - Views, downloads, ratings overview
  - Recent activity feed
  - Quick action buttons

- **Analytics Charts**:
  - Monthly view trends
  - Content performance metrics
  - User engagement patterns
  - Interactive Chart.js visualizations

### 2. User Management
- **User Listing**:
  - Paginated user list
  - Advanced filtering options
  - Search functionality
  - Bulk operations

- **User Operations**:
  - View user profiles
  - Edit user information
  - Role assignment
  - Account status management

### 3. Content Management
- **Content CRUD Operations**:
  - Create, read, update, delete content
  - Bulk content operations
  - Content approval workflow
  - File upload management

- **Content Analytics**:
  - Individual content performance
  - View/download statistics
  - Rating analysis
  - Content engagement metrics

### 4. Category Management
- **Category Operations**:
  - Create and edit categories
  - Bilingual category support
  - Thumbnail management
  - Category hierarchy

### 5. Settings & Demo Data Management

#### Admin Settings Page (`/admin/settings`)
- **Demo Data Installation**:
  - One-click demo data installation
  - Installs categories with thumbnails
  - Creates sample content (videos, PDFs, text, audio)
  - Generates realistic analytics data
  - Smart validation prevents duplicates

- **System Reset Functionality**:
  - Complete demo data removal
  - Clears all content, categories, analytics
  - Media file cleanup from storage
  - Safe database operations with foreign key handling
  - Preserves essential system data (users, roles, permissions)

- **System Status Display**:
  - Current data statistics
  - Demo data presence indicator
  - Quick system overview
  - Real-time data counts

### 6. Role & Permission Management
- **Role Management**:
  - Create and edit roles
  - Permission assignment
  - Role hierarchy

- **Permission System**:
  - Granular permission control
  - Feature-based permissions
  - Access control management

---

## 🔌 API Documentation

### Authentication Endpoints

#### POST `/api/login`
**Description**: User authentication

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "user@example.com"
    },
    "token": "1|abc123..."
  }
}
```

#### POST `/api/register`
**Description**: User registration

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password",
  "password_confirmation": "password",
  "phone_number": "+1234567890",
  "nationality": "US",
  "gender": "male",
  "disability_type": "visual",
  "country": "United States",
  "city": "New York",
  "employment_status": "employed",
  "education_level": "bachelor",
  "consent_given": true
}
```

#### POST `/api/logout`
**Description**: User logout (requires authentication)

### Content Endpoints

#### GET `/api/contents`
**Description**: Get paginated content list

**Query Parameters**:
- `page` (int): Page number
- `per_page` (int): Items per page (max 50)
- `category_id` (int): Filter by category
- `search` (string): Search in title/description
- `content_type` (string): Filter by content type
- `is_featured` (boolean): Filter featured content
- `lang` (string): Language preference (en/ar)

**Response**:
```json
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "title": "Sample Content",
        "title_ar": "محتوى عينة",
        "description": "Content description",
        "content_type": "video",
        "youtube_url": "https://youtube.com/watch?v=abc",
        "is_featured": true,
        "category": {
          "id": 1,
          "name": "Education",
          "name_ar": "التعليم"
        },
        "thumbnail_url": "https://example.com/thumb.jpg",
        "created_at": "2025-01-01T00:00:00Z",
        "stats": {
          "views_count": 150,
          "downloads_count": 45,
          "average_rating": 4.5,
          "ratings_count": 20
        }
      }
    ],
    "total": 100,
    "per_page": 15,
    "last_page": 7
  }
}
```

#### GET `/api/contents/{id}`
**Description**: Get single content details

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Sample Content",
    "title_ar": "محتوى عينة",
    "description": "Detailed description",
    "description_ar": "وصف مفصل",
    "content_text": "Full content text",
    "content_text_ar": "النص الكامل للمحتوى",
    "content_type": "video",
    "youtube_url": "https://youtube.com/watch?v=abc",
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
    "media": [
      {
        "id": 1,
        "name": "content-file",
        "file_name": "document.pdf",
        "mime_type": "application/pdf",
        "size": 1024000,
        "url": "https://example.com/storage/document.pdf"
      }
    ],
    "stats": {
      "views_count": 150,
      "downloads_count": 45,
      "average_rating": 4.5,
      "ratings_count": 20
    },
    "user_interactions": {
      "has_viewed": true,
      "has_downloaded": false,
      "user_rating": 5,
      "is_favorite": true
    }
  }
}
```

#### POST `/api/contents/{id}/view`
**Description**: Record content view (requires authentication)

#### POST `/api/contents/{id}/download`
**Description**: Record content download (requires authentication)

#### POST `/api/contents/{id}/rate`
**Description**: Rate content (requires authentication)

**Request Body**:
```json
{
  "rating": 5,
  "review": "Excellent content!"
}
```

### Category Endpoints

#### GET `/api/categories`
**Description**: Get all categories

**Query Parameters**:
- `lang` (string): Language preference (en/ar)

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Education",
      "name_ar": "التعليم",
      "contents_count": 25,
      "thumbnail_url": "https://example.com/category-thumb.svg"
    }
  ]
}
```

### User Profile Endpoints

#### GET `/api/user/profile`
**Description**: Get user profile (requires authentication)

#### PUT `/api/user/profile`
**Description**: Update user profile (requires authentication)

**Request Body**:
```json
{
  "name": "Updated Name",
  "phone_number": "+1234567890",
  "nationality": "US",
  "gender": "male",
  "disability_type": "visual",
  "country": "United States",
  "city": "New York",
  "employment_status": "employed",
  "education_level": "bachelor"
}
```

### Favorites Endpoints

#### GET `/api/user/favorites`
**Description**: Get user favorites (requires authentication)

#### POST `/api/user/favorites/{content_id}`
**Description**: Add content to favorites (requires authentication)

#### DELETE `/api/user/favorites/{content_id}`
**Description**: Remove content from favorites (requires authentication)

### Search Endpoints

#### GET `/api/search`
**Description**: Search content

**Query Parameters**:
- `q` (string): Search query
- `category_id` (int): Filter by category
- `content_type` (string): Filter by content type
- `lang` (string): Language preference
- `page` (int): Page number
- `per_page` (int): Items per page

---

## 🗄️ Database Schema

### Core Tables

#### `users`
- `id` (Primary Key)
- `name`, `email`, `password`
- `phone_number`, `nationality`, `gender`
- `disability_type`, `country`, `city`, `address`
- `employment_status`, `education_level`
- `age`, `date_of_birth`, `has_disability`
- `consent_given`, `email_verified_at`
- `created_at`, `updated_at`, `deleted_at`

#### `contents`
- `id` (Primary Key)
- `title`, `title_ar`
- `description`, `description_ar`
- `content_text`, `content_text_ar`
- `youtube_url`, `content_type`
- `is_featured`, `thumbnail`
- `category_id` (Foreign Key)
- `created_by_id` (Foreign Key)
- `created_at`, `updated_at`, `deleted_at`

#### `categories`
- `id` (Primary Key)
- `name`, `name_ar`
- `created_at`, `updated_at`, `deleted_at`

### Analytics Tables

#### `content_views`
- `id` (Primary Key)
- `content_id` (Foreign Key)
- `user_id` (Foreign Key, nullable)
- `ip_address`, `user_agent`
- `viewed_at`, `created_at`, `updated_at`

#### `content_downloads`
- `id` (Primary Key)
- `content_id` (Foreign Key)
- `user_id` (Foreign Key, nullable)
- `ip_address`, `user_agent`
- `downloaded_at`, `created_at`, `updated_at`

#### `content_ratings`
- `id` (Primary Key)
- `content_id` (Foreign Key)
- `user_id` (Foreign Key)
- `rating` (1-5)
- `review` (text, nullable)
- `created_at`, `updated_at`, `deleted_at`
- Unique constraint: `(content_id, user_id)`

#### `user_favorites`
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `content_id` (Foreign Key)
- `created_at`, `updated_at`, `deleted_at`
- Unique constraint: `(user_id, content_id)`

### System Tables

#### `roles`
- `id` (Primary Key)
- `title`
- `created_at`, `updated_at`, `deleted_at`

#### `permissions`
- `id` (Primary Key)
- `title`
- `created_at`, `updated_at`, `deleted_at`

#### `media`
- Laravel Media Library table for file management
- Supports polymorphic relationships
- Handles file conversions and thumbnails

---

## 🔒 Security Features

### Authentication & Authorization
- **Laravel Sanctum**: Token-based API authentication
- **Password Hashing**: Bcrypt password encryption
- **CSRF Protection**: Laravel CSRF token validation
- **Rate Limiting**: API request rate limiting
- **Role-Based Access Control**: Granular permission system

### Input Validation
- **Form Request Validation**: Comprehensive input validation
- **File Upload Security**: File type and size validation
- **SQL Injection Prevention**: Eloquent ORM usage
- **XSS Protection**: Input sanitization

### Data Protection
- **GDPR Compliance**: Consent management system
- **Data Encryption**: Sensitive data encryption
- **Secure File Storage**: Protected file access
- **Privacy Controls**: User data visibility settings

---

## ♿ Accessibility Features

### WCAG 2.1 AA Compliance
- **Screen Reader Support**: Semantic HTML structure
- **Keyboard Navigation**: Full keyboard accessibility
- **Alt Text Support**: Image alternative text
- **High Contrast**: Accessible color schemes
- **Text Scaling**: Responsive text sizing

### Assistive Technology Support
- **ARIA Labels**: Comprehensive ARIA implementation
- **Focus Management**: Logical focus order
- **Skip Links**: Content navigation shortcuts
- **Error Announcements**: Accessible error messaging

---

## 🌐 Multi-Language Support

### Interface Languages
- **English**: Complete English language files
- **Arabic**: Complete Arabic language files
- **RTL Support**: Right-to-left layout for Arabic
- **Dynamic Switching**: Runtime language switching

### Content Languages
- **Bilingual Content**: Arabic and English content fields
- **Language-Specific Display**: Content in user's preferred language
- **Fallback System**: Graceful language fallbacks

### API Language Support
- **Language Parameter**: `lang` parameter in API requests
- **Localized Responses**: Content in requested language
- **Header Detection**: Accept-Language header support

---

## 📊 Performance & Optimization

### Database Optimization
- **Eager Loading**: Optimized database queries
- **Indexing**: Strategic database indexes
- **Query Optimization**: Efficient data retrieval
- **Caching**: Redis-ready caching system

### File Management
- **Laravel Media Library**: Efficient file handling
- **Image Optimization**: Automatic image compression
- **CDN Ready**: Cloud storage integration
- **Lazy Loading**: Optimized content loading

### API Performance
- **Pagination**: Efficient data pagination
- **Response Caching**: API response caching
- **Compression**: Response compression
- **Rate Limiting**: Performance protection

---

## 🧪 Testing & Quality Assurance

### Test Coverage
- **Feature Tests**: Complete feature testing
- **API Tests**: Comprehensive API endpoint testing
- **Browser Tests**: Laravel Dusk implementation
- **Unit Tests**: Core functionality testing

### Code Quality
- **PSR Standards**: PSR-4 autoloading, PSR-12 coding style
- **Laravel Best Practices**: Framework conventions
- **Code Documentation**: Comprehensive inline documentation
- **Version Control**: Git with semantic versioning

---

## 🚀 Deployment & Maintenance

### System Requirements
- **PHP**: 8.1 or higher
- **MySQL**: 8.0+ or MariaDB 10.3+
- **Composer**: 2.0+
- **Node.js**: 16+ (for asset compilation)
- **Web Server**: Apache/Nginx

### Production Features
- **Environment Configuration**: Secure environment management
- **Error Handling**: Comprehensive error logging
- **Monitoring**: Application performance monitoring
- **Backup System**: Database and file backup strategies

---

*This documentation covers all features and APIs available in the Darbna platform. For specific implementation details or additional support, please refer to the codebase or contact the development team.*