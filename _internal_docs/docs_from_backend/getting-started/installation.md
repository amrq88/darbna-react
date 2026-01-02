# Installation Guide

Complete step-by-step guide to install and set up the Darbna platform on your local development environment.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **PHP**: 8.1 or higher
- **Composer**: 2.0 or higher
- **MySQL**: 8.0+ or MariaDB 10.3+
- **Node.js**: 16+ and NPM
- **Web Server**: Apache or Nginx (or use PHP's built-in server for development)

## 🚀 Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/amrq88/darbna.git
cd darbna2025
```

### 2. Install PHP Dependencies

```bash
composer install
```

This will install all required PHP packages including Laravel framework and dependencies.

### 3. Install Node.js Dependencies

```bash
npm install
```

This installs frontend dependencies for asset compilation.

### 4. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

### 5. Configure Database

Edit the `.env` file and update database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=darbna2025
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

Create the database:

```sql
CREATE DATABASE darbna2025 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 6. Run Database Migrations

```bash
php artisan migrate
```

This creates all necessary database tables.

### 7. Seed Database

```bash
php artisan db:seed
```

This creates:
- Default admin user
- Roles and permissions
- Initial data structure

### 8. Create Storage Link

```bash
php artisan storage:link
```

This creates a symbolic link from `public/storage` to `storage/app/public` for file access.

### 9. Set Permissions

```bash
chmod -R 775 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

**Note**: On Windows, you may skip the `chown` command.

### 10. Compile Frontend Assets

For development:

```bash
npm run dev
```

For production:

```bash
npm run build
```

### 11. Start Development Server

```bash
php artisan serve
```

The application will be available at `http://localhost:8000`

## 🔐 Default Admin Credentials

After seeding, you can access the admin panel:

- **URL**: `http://localhost:8000/admin`
- **Email**: `admin@admin.com`
- **Password**: `password`

**⚠️ Important**: Change the default password immediately in production!

## ✅ Verification

To verify the installation:

1. Visit `http://localhost:8000` - Should show the frontend
2. Visit `http://localhost:8000/admin` - Should show login page
3. Login with admin credentials
4. Check that all menu items are accessible

## 🎯 Next Steps

After installation:

1. **Install Demo Data**: Go to Settings → Reset & Demo → Install Demo Data
2. **Configure Email**: Update mail settings in `.env` if needed
3. **Review Configuration**: Check `config/` directory for application settings
4. **Read Documentation**: See [Development Guide](../development/development-guide.md)

## 🐛 Troubleshooting

### Common Issues

**Issue**: `composer install` fails
- **Solution**: Ensure PHP 8.1+ is installed and Composer is up to date

**Issue**: Database connection error
- **Solution**: Verify database credentials in `.env` and ensure MySQL is running

**Issue**: Storage link fails
- **Solution**: Run `php artisan storage:link` manually or create the link manually

**Issue**: Permission denied errors
- **Solution**: Ensure `storage` and `bootstrap/cache` directories are writable

**Issue**: Assets not loading
- **Solution**: Run `npm run dev` or `npm run build` to compile assets

## 📚 Additional Resources

- [Quick Start Guide](quick-start.md) - Fast setup reference
- [Configuration Guide](configuration.md) - Detailed configuration options
- [Development Guide](../development/development-guide.md) - Development workflow

