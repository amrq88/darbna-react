# Configuration Guide

Complete guide to configuring the Darbna platform for your environment.

## 📝 Environment Variables

The `.env` file contains all application configuration. Key settings:

### Application Settings

```env
APP_NAME="Darbna"
APP_ENV=local
APP_KEY=base64:...
APP_DEBUG=true
APP_URL=http://localhost:8000
```

- `APP_ENV`: Set to `production` for production
- `APP_DEBUG`: Set to `false` in production
- `APP_URL`: Your application URL

### Database Configuration

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=darbna2025
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### Mail Configuration

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="noreply@darbnaapp.com"
MAIL_FROM_NAME="${APP_NAME}"
```

### Session Configuration

```env
SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_SECURE_COOKIE=false
```

For production, set `SESSION_SECURE_COOKIE=true` when using HTTPS.

### Cache Configuration

```env
CACHE_DRIVER=file
QUEUE_CONNECTION=database
```

For production, consider using Redis:
```env
CACHE_DRIVER=redis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379
```

### Sanctum Configuration

```env
SANCTUM_STATEFUL_DOMAINS=localhost,127.0.0.1
```

For production:
```env
SANCTUM_STATEFUL_DOMAINS=darbnaapp.com,www.darbnaapp.com
```

## ⚙️ Application Configuration Files

### `config/app.php`

Main application configuration:
- Timezone
- Locale
- Service providers
- Aliases

### `config/database.php`

Database connection settings and configurations.

### `config/filesystems.php`

File storage configuration:
- Default disk
- Public disk
- Cloud storage options

### `config/auth.php`

Authentication configuration:
- Guards
- Providers
- Password reset settings

### `config/panel.php`

Admin panel configuration:
- Available languages
- Date/time formats
- UI settings

## 🔒 Security Settings

### Production Security Checklist

- [ ] `APP_DEBUG=false`
- [ ] `APP_ENV=production`
- [ ] Strong `APP_KEY` generated
- [ ] `SESSION_SECURE_COOKIE=true` (if using HTTPS)
- [ ] Strong database passwords
- [ ] Mail credentials configured
- [ ] File permissions set correctly

## 📦 Storage Configuration

### Local Storage

Default configuration uses local storage:
- Uploads: `storage/app/public`
- Backups: `storage/app/backups`
- Logs: `storage/logs`

### Cloud Storage (Optional)

To use S3 or other cloud storage, update `config/filesystems.php` and `.env`:

```env
FILESYSTEM_DISK=s3
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=your_bucket
```

## 🌐 Multi-Language Configuration

Configured in `config/panel.php`:

```php
'available_languages' => [
    'en' => 'English',
    'ar' => 'العربية',
],
```

## 📊 Queue Configuration

For background jobs, configure queue:

```env
QUEUE_CONNECTION=database
```

Or use Redis:
```env
QUEUE_CONNECTION=redis
```

## 🔍 Logging Configuration

Configured in `config/logging.php`:

- Default: `storage/logs/laravel.log`
- Log level: Set via `LOG_LEVEL` in `.env`
- Channels: single, daily, slack, etc.

## 📚 Additional Resources

- [Laravel Configuration Documentation](https://laravel.com/docs/configuration)
- [Environment Variables Best Practices](https://laravel.com/docs/configuration#environment-configuration)

