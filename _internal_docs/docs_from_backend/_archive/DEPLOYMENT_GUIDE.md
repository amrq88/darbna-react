# Production Deployment Guide for Darbna

This guide will walk you through deploying the Darbna application to your DigitalOcean droplet.

## Server Information

- **Server IP**: 164.92.253.249
- **Domain**: darbnaapp.com
- **Server Type**: Ubuntu 22.04 LTS
- **Specs**: 1 vCPU, 2GB RAM, 50GB Disk

## Prerequisites

Before starting, ensure you have:
- SSH access to the server (root password provided)
- Git repository access (already configured)
- Domain DNS configured (already done)

## Deployment Steps

### Step 1: Initial Server Setup

SSH into your server:
```bash
ssh root@164.92.253.249
```

Update system packages:
```bash
apt update && apt upgrade -y
```

### Step 2: Install Required Software Stack

#### Install Nginx
```bash
apt install nginx -y
systemctl start nginx
systemctl enable nginx
```

#### Install PHP 8.1 and Required Extensions
```bash
apt install software-properties-common -y
add-apt-repository ppa:ondrej/php -y
apt update
apt install php8.1-fpm php8.1-cli php8.1-common php8.1-mysql php8.1-mbstring php8.1-xml php8.1-bcmath php8.1-curl php8.1-gd php8.1-zip php8.1-intl -y
```

#### Install MySQL
```bash
apt install mysql-server -y
systemctl start mysql
systemctl enable mysql
```

Secure MySQL installation:
```bash
mysql_secure_installation
```
Follow the prompts to set a secure root password.

Create database and user:
```bash
mysql -u root -p
```

Then run these SQL commands:
```sql
CREATE DATABASE darbna_production CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'darbna_user'@'localhost' IDENTIFIED BY 'your_strong_password_here';
GRANT ALL PRIVILEGES ON darbna_production.* TO 'darbna_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Install Composer
```bash
curl -sS https://getcomposer.org/installer | php
mv composer.phar /usr/local/bin/composer
chmod +x /usr/local/bin/composer
```

#### Install Node.js and NPM
```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
apt install nodejs -y
```

#### Install Certbot for SSL
```bash
apt install certbot python3-certbot-nginx -y
```

### Step 3: Create Deployment User

Create a non-root user for deployments:
```bash
adduser darbna
usermod -aG sudo darbna
usermod -aG www-data darbna
```

Set up SSH key for GitHub Actions deployment (you'll add the private key to GitHub Secrets later):
```bash
su - darbna
ssh-keygen -t ed25519 -C "github-actions-deploy" -f ~/.ssh/id_ed25519_deploy
cat ~/.ssh/id_ed25519_deploy.pub >> ~/.ssh/authorized_keys
exit
```

### Step 4: Deploy Application

Clone the repository:
```bash
cd /var/www
git clone https://github.com/amrq88/darbna.git darbnaapp.com
chown -R darbna:www-data /var/www/darbnaapp.com
cd darbnaapp.com
```

Copy the deployment script and make it executable:
```bash
chmod +x deploy.sh
```

Install dependencies:
```bash
composer install --no-dev --optimize-autoloader --no-interaction
npm ci --production
npm run build
```

### Step 5: Configure Environment

Copy environment file and configure:
```bash
cp .env.example .env
nano .env
```

Update the following in `.env`:
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://darbnaapp.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=darbna_production
DB_USERNAME=darbna_user
DB_PASSWORD=your_strong_password_here

SESSION_DRIVER=database
SESSION_SECURE_COOKIE=true

QUEUE_CONNECTION=database

SANCTUM_STATEFUL_DOMAINS=darbnaapp.com,www.darbnaapp.com
```

Generate application key:
```bash
php artisan key:generate
```

Run migrations:
```bash
php artisan migrate --force
php artisan db:seed --force  # Optional: if you want initial data
```

Create storage link and set permissions:
```bash
php artisan storage:link
chmod -R 775 storage bootstrap/cache
chown -R darbna:www-data storage bootstrap/cache
```

Optimize for production:
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize
```

### Step 6: Configure Nginx

Create Nginx configuration file:
```bash
nano /etc/nginx/sites-available/darbnaapp.com
```

Add the following configuration:
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name darbnaapp.com www.darbnaapp.com;
    
    # Redirect HTTP to HTTPS (will be configured after SSL)
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name darbnaapp.com www.darbnaapp.com;
    
    # SSL certificates (will be added by certbot)
    ssl_certificate /etc/letsencrypt/live/darbnaapp.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/darbnaapp.com/privkey.pem;
    
    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    
    root /var/www/darbnaapp.com/public;
    
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
    
    index index.php;
    
    charset utf-8;
    
    # Max upload size (adjust as needed)
    client_max_body_size 100M;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }
    
    error_page 404 /index.php;
    
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
    
    location ~ /\.(?!well-known).* {
        deny all;
    }
    
    # Logging
    access_log /var/log/nginx/darbnaapp.com-access.log;
    error_log /var/log/nginx/darbnaapp.com-error.log;
}
```

Enable the site:
```bash
ln -s /etc/nginx/sites-available/darbnaapp.com /etc/nginx/sites-enabled/
rm /etc/nginx/sites-enabled/default
nginx -t
```

### Step 7: Set Up SSL Certificate

Before obtaining SSL, ensure DNS has propagated:
```bash
dig darbnaapp.com
```

Obtain SSL certificate:
```bash
certbot --nginx -d darbnaapp.com -d www.darbnaapp.com
```

Certbot will automatically update the Nginx configuration. Test auto-renewal:
```bash
certbot renew --dry-run
```

### Step 8: Configure Queue Workers

Install Supervisor:
```bash
apt install supervisor -y
```

Create supervisor configuration:
```bash
nano /etc/supervisor/conf.d/darbna-worker.conf
```

Add the following:
```ini
[program:darbna-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/darbnaapp.com/artisan queue:work database --sleep=3 --tries=3 --max-time=3600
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

Start Supervisor:
```bash
supervisorctl reread
supervisorctl update
supervisorctl start darbna-worker:*
```

### Step 9: Configure GitHub Actions

#### Add GitHub Secrets

Go to your GitHub repository settings (https://github.com/amrq88/darbna/settings/secrets/actions) and add:

1. `DEPLOY_HOST` = `164.92.253.249`
2. `DEPLOY_USER` = `darbna`
3. `DEPLOY_KEY` = (content of `/home/darbna/.ssh/id_ed25519_deploy`)
4. `DEPLOY_PATH` = `/var/www/darbnaapp.com`

To get the private key:
```bash
cat /home/darbna/.ssh/id_ed25519_deploy
```

Copy the entire output and paste it as the `DEPLOY_KEY` secret in GitHub.

### Step 10: Configure Firewall

Set up UFW firewall:
```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 'Nginx Full'
ufw enable
```

### Step 11: Set Up Automated Backups

Create backup directory:
```bash
mkdir -p /var/backups/mysql
```

Create backup script:
```bash
nano /usr/local/bin/backup-darbna-db.sh
```

Add the following:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/mysql"
DB_NAME="darbna_production"
DB_USER="darbna_user"
DB_PASS="your_password_here"

mysqldump -u $DB_USER -p$DB_PASS $DB_NAME > $BACKUP_DIR/darbna_backup_$DATE.sql
find $BACKUP_DIR -type f -mtime +7 -delete
```

Make it executable:
```bash
chmod +x /usr/local/bin/backup-darbna-db.sh
```

Add to crontab:
```bash
crontab -e
```

Add this line for daily backups at 2 AM:
```
0 2 * * * /usr/local/bin/backup-darbna-db.sh
```

### Step 12: Test Deployment

Visit your application:
- https://darbnaapp.com
- https://www.darbnaapp.com

Test API endpoints:
- https://darbnaapp.com/api/v1/categories
- https://darbnaapp.com/api/v1/contents

## Post-Deployment Checklist

- [ ] SSL certificate is valid and secure
- [ ] Application loads correctly
- [ ] All API endpoints work
- [ ] File uploads work correctly
- [ ] Database is accessible
- [ ] Queue workers are running
- [ ] Backups are configured
- [ ] Firewall is enabled
- [ ] GitHub Actions deployment works

## Troubleshooting

### Check Application Logs
```bash
tail -f /var/www/darbnaapp.com/storage/logs/laravel.log
```

### Check Nginx Logs
```bash
tail -f /var/log/nginx/darbnaapp.com-error.log
```

### Check PHP-FPM Status
```bash
systemctl status php8.1-fpm
```

### Check Queue Worker Logs
```bash
tail -f /var/www/darbnaapp.com/storage/logs/worker.log
```

### Restart Services
```bash
systemctl restart php8.1-fpm
systemctl reload nginx
supervisorctl restart darbna-worker:*
```

## Maintenance

### Regular Updates
```bash
cd /var/www/darbnaapp.com
git pull origin main
composer install --no-dev --optimize-autoloader
npm ci --production
npm run build
php artisan migrate --force
php artisan optimize
```

### Monitoring Disk Space
```bash
df -h
```

### Check System Resources
```bash
htop
```

## Security Best Practices

1. Keep all software updated regularly
2. Use strong passwords
3. Monitor logs for suspicious activity
4. Set up fail2ban for brute force protection
5. Regularly backup your database
6. Review security updates

## Support

For issues or questions:
- Check Laravel logs: `/var/www/darbnaapp.com/storage/logs/`
- Check Nginx logs: `/var/log/nginx/`
- Review application documentation in the repository

