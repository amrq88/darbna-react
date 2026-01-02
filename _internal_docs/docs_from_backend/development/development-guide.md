# Development Guide

Guide for developers working on the Darbna platform.

## 🛠 Development Setup

See [Installation Guide](../getting-started/installation.md) for complete setup instructions.

## 📁 Project Structure

```
darbna2025/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/          # Admin panel controllers
│   │   │   ├── Api/V1/         # API controllers
│   │   │   └── Frontend/       # Frontend controllers
│   │   ├── Middleware/         # Custom middleware
│   │   └── Requests/           # Form request validation
│   └── Models/                 # Eloquent models
├── database/
│   ├── migrations/             # Database migrations
│   └── seeders/               # Database seeders
├── resources/
│   ├── views/                 # Blade templates
│   │   ├── admin/             # Admin panel views
│   │   ├── frontend/          # Frontend views
│   │   └── layouts/           # Layout templates
│   └── lang/                  # Language files
├── routes/
│   ├── web.php                # Web routes
│   └── api.php                # API routes
└── storage/
    ├── app/
    │   ├── backups/           # System backups
    │   └── public/            # Public files
    └── logs/                  # Application logs
```

## 🔧 Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

- Follow Laravel conventions
- Write clean, documented code
- Add tests when applicable

### 3. Test Your Changes

```bash
# Run tests
php artisan test

# Check code style
./vendor/bin/pint
```

### 4. Commit Changes

```bash
git add .
git commit -m "Add: Feature description"
```

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
```

## 📝 Coding Standards

### PHP Code Style

- Follow PSR-12 coding standards
- Use type hints where possible
- Add docblocks for methods
- Keep methods focused and small

### Blade Templates

- Use consistent indentation
- Extract reusable components
- Keep logic minimal in views
- Use meaningful variable names

### Database

- Use migrations for schema changes
- Add indexes for performance
- Use foreign keys for relationships
- Add seeders for test data

## 🧪 Testing

### Running Tests

```bash
# All tests
php artisan test

# Specific test
php artisan test --filter TestName

# With coverage
php artisan test --coverage
```

### Writing Tests

- Test critical business logic
- Test API endpoints
- Test form validation
- Test authentication

## 🔍 Debugging

### Logs

```bash
# View logs
tail -f storage/logs/laravel.log
```

### Debugging Tools

- Laravel Debugbar (development)
- Telescope (optional)
- Xdebug for IDE debugging

## 📦 Adding New Features

### 1. Create Migration

```bash
php artisan make:migration create_table_name
```

### 2. Create Model

```bash
php artisan make:model ModelName
```

### 3. Create Controller

```bash
php artisan make:controller ControllerName
```

### 4. Add Routes

Update `routes/web.php` or `routes/api.php`

### 5. Create Views

Create Blade templates in `resources/views/`

## 🔐 Security Best Practices

- Always validate user input
- Use prepared statements (Eloquent does this)
- Sanitize output in views
- Use CSRF protection
- Implement rate limiting
- Hash passwords
- Use gates/policies for authorization

## 🚀 Performance Optimization

- Use eager loading for relationships
- Cache expensive queries
- Optimize database indexes
- Use queue for heavy tasks
- Minify assets in production
- Enable OPcache

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [Features Documentation](features.md)
- [Code Structure](code-structure.md)
- [API Documentation](../api/overview.md)

