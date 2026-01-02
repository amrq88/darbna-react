# Quick Start Guide

Fast reference guide for getting the Darbna platform up and running quickly.

## ⚡ Quick Setup (5 minutes)

```bash
# 1. Clone and enter directory
git clone https://github.com/amrq88/darbna.git
cd darbna2025

# 2. Install dependencies
composer install
npm install

# 3. Setup environment
cp .env.example .env
php artisan key:generate

# 4. Configure database in .env file
# DB_DATABASE=darbna2025
# DB_USERNAME=your_username
# DB_PASSWORD=your_password

# 5. Setup database
php artisan migrate
php artisan db:seed

# 6. Link storage
php artisan storage:link

# 7. Compile assets
npm run dev

# 8. Start server
php artisan serve
```

## 🎯 Access Points

- **Frontend**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin
- **API**: http://localhost:8000/api/v1

## 🔑 Default Login

- **Email**: admin@admin.com
- **Password**: password

## 📦 Install Demo Data

1. Login to admin panel
2. Go to **Settings → Reset & Demo**
3. Click **Install Demo Data**

## 🚀 Common Commands

```bash
# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Optimize
php artisan optimize

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed
```

## 📚 Next Steps

- See [Installation Guide](installation.md) for detailed setup
- Check [API Documentation](../api/overview.md) for API usage
- Read [Development Guide](../development/development-guide.md) for development workflow

