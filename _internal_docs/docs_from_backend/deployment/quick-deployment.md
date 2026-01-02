# Quick Deployment Reference

Fast reference guide for deploying Darbna to production.

## ⚡ Quick Commands

```bash
# 1. Server setup
apt update && apt upgrade -y
apt install nginx mysql-server php8.1-fpm composer nodejs certbot supervisor -y

# 2. Database setup
mysql -u root -p
# CREATE DATABASE darbna_production;
# CREATE USER 'darbna_user'@'localhost' IDENTIFIED BY 'password';
# GRANT ALL PRIVILEGES ON darbna_production.* TO 'darbna_user'@'localhost';

# 3. Deploy app
cd /var/www
git clone https://github.com/amrq88/darbna.git darbnaapp.com
cd darbnaapp.com
composer install --no-dev --optimize-autoloader
npm ci --production && npm run build

# 4. Configure
cp .env.example .env
# Edit .env with production settings
php artisan key:generate
php artisan migrate --force
php artisan storage:link
php artisan optimize

# 5. Nginx & SSL
# Configure nginx (see nginx-config-template.conf)
certbot --nginx -d yourdomain.com

# 6. Queue workers
# Configure supervisor (see supervisor-worker.conf)
supervisorctl start darbna-worker:*
```

## 🔑 Key Environment Variables

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com
DB_DATABASE=darbna_production
SESSION_SECURE_COOKIE=true
```

## 📋 Checklist

- [ ] Server software installed
- [ ] Database created and configured
- [ ] Application deployed
- [ ] Environment configured
- [ ] Nginx configured
- [ ] SSL certificate installed
- [ ] Queue workers running
- [ ] Firewall configured
- [ ] Default password changed
- [ ] Monitoring set up

## 🚨 Common Issues

**Permission errors**: `chmod -R 775 storage bootstrap/cache`

**Queue not working**: Check supervisor status: `supervisorctl status`

**Assets not loading**: Run `npm run build` and clear cache

## 📚 Full Guide

See [Deployment Guide](deployment-guide.md) for detailed instructions.

