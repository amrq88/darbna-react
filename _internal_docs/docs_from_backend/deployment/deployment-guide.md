# Deployment Guide

Complete guide for deploying the Darbna platform to a production server.

## 📋 Prerequisites

- Ubuntu 22.04 LTS server (or similar Linux distribution)
- Root or sudo access
- Domain name configured (optional but recommended)
- SSH access to server

## 🚀 Step-by-Step Deployment

### 1. Server Initial Setup

Connect to your server:

```bash
ssh root@your-server-ip
```

Update system packages:

```bash
apt update && apt upgrade -y
```

### 2. Install Required Software

#### Install Nginx and MySQL

```bash
apt install nginx mysql-server -y
```

#### Install PHP 8.1

```bash
apt install software-properties-common -y
add-apt-repository ppa:ondrej/php -y
apt update
apt install php8.1-fpm php8.1-cli php8.1-common php8.1-mysql \
    php8.1-mbstring php8.1-xml php8.1-bcmath php8.1-curl \
    php8.1-gd php8.1-zip php8.1-intl -y
```

#### Install Composer

```bash
curl -sS https://getcomposer.org/installer | php
mv composer.phar /usr/local/bin/composer
chmod +x /usr/local/bin/composer
```

#### Install Node.js

```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
apt install nodejs -y
```

#### Install Certbot (for SSL)

```bash
apt install certbot python3-certbot-nginx -y
```

#### Install Supervisor (for queue workers)

```bash
apt install supervisor -y
```

### 3. Configure MySQL

Secure MySQL installation:

```bash
mysql_secure_installation
```

Create database and user:

```bash
mysql -u root -p
```

```sql
CREATE DATABASE darbna_production CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'darbna_user'@'localhost' IDENTIFIED BY 'StrongPassword123!';
GRANT ALL PRIVILEGES ON darbna_production.* TO 'darbna_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 4. Create Deployment User

```bash
adduser darbna
usermod -aG sudo darbna
usermod -aG www-data darbna
```

Switch to deployment user:

```bash
su - darbna
```

### 5. Deploy Application

Clone repository:

```bash
cd /var/www
git clone https://github.com/amrq88/darbna.git darbnaapp.com
chown -R darbna:www-data darbnaapp.com
cd darbnaapp.com
```

Install dependencies:

```bash
composer install --no-dev --optimize-autoloader --no-interaction
npm ci --production
npm run build
```

### 6. Configure Environment

Copy environment file:

```bash
cp .env.example .env
nano .env
```

Update key values:

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://darbnaapp.com

DB_DATABASE=darbna_production
DB_USERNAME=darbna_user
DB_PASSWORD=StrongPassword123!

SESSION_SECURE_COOKIE=true
SESSION_DRIVER=database
QUEUE_CONNECTION=database

SANCTUM_STATEFUL_DOMAINS=darbnaapp.com,www.darbnaapp.com
```

Generate key and setup:

```bash
php artisan key:generate
php artisan migrate --force
php artisan storage:link
chmod -R 775 storage bootstrap/cache
chown -R darbna:www-data storage bootstrap/cache
php artisan optimize
```

### 7. Configure Nginx

Create Nginx configuration:

```bash
nano /etc/nginx/sites-available/darbnaapp.com
```

Use the template from `nginx-config-template.conf` in the repository.

Enable site:

```bash
ln -s /etc/nginx/sites-available/darbnaapp.com /etc/nginx/sites-enabled/
rm /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

### 8. Install SSL Certificate

```bash
certbot --nginx -d darbnaapp.com -d www.darbnaapp.com
certbot renew --dry-run
```

### 9. Configure Queue Workers

Copy supervisor configuration:

```bash
cp supervisor-worker.conf /etc/supervisor/conf.d/darbna-worker.conf
```

Or create manually:

```bash
nano /etc/supervisor/conf.d/darbna-worker.conf
```

```ini
[program:darbna-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/darbnaapp.com/artisan queue:work --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=darbna
numprocs=2
redirect_stderr=true
stdout_logfile=/var/www/darbnaapp.com/storage/logs/worker.log
stopwaitsecs=3600
```

Start workers:

```bash
supervisorctl reread
supervisorctl update
supervisorctl start darbna-worker:*
```

### 10. Configure Firewall

```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 'Nginx Full'
ufw enable
```

### 11. Set Up Automated Deployment (Optional)

Configure GitHub Actions or use the provided deployment script:

```bash
chmod +x deploy.sh
./deploy.sh
```

## ✅ Verification

Test your deployment:

1. Visit `https://darbnaapp.com` - Frontend should load
2. Visit `https://darbnaapp.com/admin` - Admin login should appear
3. Visit `https://darbnaapp.com/api/v1/categories` - API should respond

## 🔧 Post-Deployment Tasks

1. **Change Default Admin Password**
2. **Configure Email Settings**
3. **Set Up Monitoring** (UptimeRobot, Pingdom, etc.)
4. **Configure Automated Backups**
5. **Review Security Settings**

## 📚 Additional Resources

- [Quick Deployment](quick-deployment.md) - Fast deployment reference
- [Production Setup](production-setup.md) - Production optimizations
- [Server Configuration](server-configuration.md) - Detailed server setup
- [Troubleshooting](troubleshooting.md) - Common issues and solutions

