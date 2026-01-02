# Quick Deploy Instructions

## Manual Server Deployment Steps

Since automated SSH deployment requires additional setup, please follow these steps to deploy your application to the DigitalOcean droplet.

### Option 1: Automated Setup (Recommended)

Connect to your server and run this single command:

```bash
ssh root@164.92.253.249
# Password: dArbna$@2025app

# Run this command to download and execute the setup script
bash <(curl -s https://raw.githubusercontent.com/amrq88/darbna/main/server-setup.sh)
```

### Option 2: Manual Step-by-Step

If the automated script doesn't work, follow these steps:

#### Step 1: Connect to Server
```bash
ssh root@164.92.253.249
# Password: dArbna$@2025app
```

#### Step 2: Update System
```bash
apt update && apt upgrade -y
```

#### Step 3: Install Software Stack
```bash
# Install Nginx
apt install nginx -y

# Add PHP repository
add-apt-repository ppa:ondrej/php -y
apt update

# Install PHP 8.1
apt install php8.1-fpm php8.1-cli php8.1-common php8.1-mysql php8.1-mbstring php8.1-xml php8.1-bcmath php8.1-curl php8.1-gd php8.1-zip php8.1-intl -y

# Install MySQL
apt install mysql-server -y
systemctl start mysql
systemctl enable mysql

# Install Composer
curl -sS https://getcomposer.org/installer | php
mv composer.phar /usr/local/bin/composer
chmod +x /usr/local/bin/composer

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
apt install nodejs -y

# Install Certbot
apt install certbot python3-certbot-nginx -y

# Install Supervisor
apt install supervisor -y
```

#### Step 4: Secure MySQL and Create Database
```bash
# Secure MySQL
mysql_secure_installation

# Create database
mysql -u root -p
```

Run these SQL commands:
```sql
CREATE DATABASE darbna_production CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'darbna_user'@'localhost' IDENTIFIED BY 'YourStrongPassword123!';
GRANT ALL PRIVILEGES ON darbna_production.* TO 'darbna_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Step 5: Create Deployment User
```bash
useradd -m -s /bin/bash darbna
usermod -aG sudo darbna
usermod -aG www-data darbna

# Generate SSH key for GitHub Actions
su - darbna
ssh-keygen -t ed25519 -C "github-actions-deploy" -f ~/.ssh/id_ed25519_deploy -N ""
cat ~/.ssh/id_ed25519_deploy.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys

# Display the private key (you'll need this for GitHub Secrets)
cat ~/.ssh/id_ed25519_deploy
exit
```

#### Step 6: Deploy Application
```bash
cd /var/www
git clone https://github.com/amrq88/darbna.git darbnaapp.com
cd darbnaapp.com

# Copy and configure environment
cp .env.example .env
nano .env
```

Update these values in .env:
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://darbnaapp.com
DB_DATABASE=darbna_production
DB_USERNAME=darbna_user
DB_PASSWORD=YourStrongPassword123!
SESSION_DRIVER=database
QUEUE_CONNECTION=database
SESSION_SECURE_COOKIE=true
SANCTUM_STATEFUL_DOMAINS=darbnaapp.com,www.darbnaapp.com
```

Continue setup:
```bash
# Install dependencies
composer install --no-dev --optimize-autoloader --no-interaction
npm ci --production
npm run build

# Generate key and run migrations
php artisan key:generate
php artisan migrate --force

# Create storage link
php artisan storage:link

# Set permissions
chmod -R 775 storage bootstrap/cache
chown -R darbna:www-data storage bootstrap/cache

# Optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize

# Fix ownership
chown -R darbna:www-data /var/www/darbnaapp.com
```

#### Step 7: Configure Nginx
```bash
cp nginx-config-template.conf /etc/nginx/sites-available/darbnaapp.com
ln -s /etc/nginx/sites-available/darbnaapp.com /etc/nginx/sites-enabled/
rm /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

#### Step 8: Install SSL Certificate
```bash
certbot --nginx -d darbnaapp.com -d www.darbnaapp.com
```

#### Step 9: Configure Queue Workers
```bash
cp supervisor-worker.conf /etc/supervisor/conf.d/darbna-worker.conf
supervisorctl reread
supervisorctl update
supervisorctl start darbna-worker:*
```

#### Step 10: Configure Firewall
```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 'Nginx Full'
ufw enable
```

### Step 11: Configure GitHub Actions

1. Go to: https://github.com/amrq88/darbna/settings/secrets/actions/new

2. Add these secrets:
   - **Name**: `DEPLOY_HOST`
     **Value**: `164.92.253.249`
   
   - **Name**: `DEPLOY_USER`
     **Value**: `darbna`
   
   - **Name**: `DEPLOY_KEY`
     **Value**: (The content of the SSH private key from Step 5)
   
   - **Name**: `DEPLOY_PATH`
     **Value**: `/var/www/darbnaapp.com`

### Step 12: Test Your Application

Visit:
- https://darbnaapp.com
- https://darbnaapp.com/api/v1/categories

## Troubleshooting

### Check Logs
```bash
# Application logs
tail -f /var/www/darbnaapp.com/storage/logs/laravel.log

# Nginx logs
tail -f /var/log/nginx/darbnaapp.com-error.log

# Worker logs
tail -f /var/www/darbnaapp.com/storage/logs/worker.log
```

### Restart Services
```bash
systemctl restart php8.1-fpm
systemctl reload nginx
supervisorctl restart darbna-worker:*
```

### Common Issues

**SSL Certificate Issues:**
- Wait for DNS to propagate (can take up to 48 hours)
- Make sure domain is pointing to the server IP

**Permission Issues:**
```bash
chown -R darbna:www-data /var/www/darbnaapp.com
chmod -R 775 /var/www/darbnaapp.com/storage
```

**Database Connection Issues:**
- Check credentials in .env file
- Verify MySQL is running: `systemctl status mysql`
- Test connection: `mysql -u darbna_user -p darbna_production`

## Need Help?

Refer to the detailed guides:
- `QUICK_START.md` - Quick commands
- `DEPLOYMENT_GUIDE.md` - Comprehensive guide
- `PRODUCTION_READY_SUMMARY.md` - Summary of what's been done

