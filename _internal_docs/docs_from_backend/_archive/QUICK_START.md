# Quick Start Guide for Production Deployment

This guide provides a quick reference for deploying Darbna to your DigitalOcean droplet.

## Server Details

- **IP**: 164.92.253.249
- **Domain**: darbnaapp.com
- **OS**: Ubuntu 22.04 LTS
- **Password**: dArbna$@2025app

## Step-by-Step Deployment

### 1. Connect to Server

```bash
ssh root@164.92.253.249
# Password: dArbna$@2025app
```

### 2. Initial Setup (Run These Commands)

```bash
# Update system
apt update && apt upgrade -y

# Install software stack
apt install nginx mysql-server -y
apt install software-properties-common -y
add-apt-repository ppa:ondrej/php -y
apt update
apt install php8.1-fpm php8.1-cli php8.1-common php8.1-mysql php8.1-mbstring php8.1-xml php8.1-bcmath php8.1-curl php8.1-gd php8.1-zip php8.1-intl -y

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

### 3. Secure MySQL

```bash
mysql_secure_installation
# Follow prompts to set strong password

# Create database and user
mysql -u root -p
```

Run these SQL commands:
```sql
CREATE DATABASE darbna_production CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'darbna_user'@'localhost' IDENTIFIED BY 'CreateStrongPassword123!';
GRANT ALL PRIVILEGES ON darbna_production.* TO 'darbna_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 4. Create Deployment User

```bash
adduser darbna
# Set password when prompted
usermod -aG sudo darbna
usermod -aG www-data darbna

# Switch to darbna user
su - darbna

# Generate SSH key for deployment
ssh-keygen -t ed25519 -C "github-actions-deploy" -f ~/.ssh/id_ed25519_deploy -N ""
cat ~/.ssh/id_ed25519_deploy.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/id_ed25519_deploy

# Copy the private key (you'll need this for GitHub Secrets)
cat ~/.ssh/id_ed25519_deploy

exit
```

### 5. Deploy Application

```bash
cd /var/www
git clone https://github.com/amrq88/darbna.git darbnaapp.com
chown -R darbna:www-data darbnaapp.com
cd darbnaapp.com

# Copy deployment script
chmod +x deploy.sh

# Install dependencies
composer install --no-dev --optimize-autoloader --no-interaction
npm ci --production
npm run build
```

### 6. Configure Environment

```bash
cp .env.example .env
nano .env
```

Update these key values:
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://darbnaapp.com
DB_DATABASE=darbna_production
DB_USERNAME=darbna_user
DB_PASSWORD=CreateStrongPassword123!
SESSION_SECURE_COOKIE=true
SESSION_DRIVER=database
QUEUE_CONNECTION=database
SANCTUM_STATEFUL_DOMAINS=darbnaapp.com,www.darbnaapp.com
```

Generate key and run migrations:
```bash
php artisan key:generate
php artisan migrate --force
php artisan storage:link
chmod -R 775 storage bootstrap/cache
chown -R darbna:www-data storage bootstrap/cache
php artisan optimize
```

### 7. Configure Nginx

```bash
# Copy template from the repository or create manually
# See nginx-config-template.conf for reference

# Enable site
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

### 9. Set Up Queue Workers

```bash
# Copy supervisor-worker.conf to
cp /var/www/darbnaapp.com/supervisor-worker.conf /etc/supervisor/conf.d/darbna-worker.conf
# Or create manually using the template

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

### 11. Set Up GitHub Actions

1. Go to: https://github.com/amrq88/darbna/settings/secrets/actions
2. Add these secrets:
   - `DEPLOY_HOST` = `164.92.253.249`
   - `DEPLOY_USER` = `darbna`
   - `DEPLOY_PATH` = `/var/www/darbnaapp.com`
   - `DEPLOY_KEY` = (paste the private key from step 4)

### 12. Test Your Deployment

Visit:
- https://darbnaapp.com
- https://www.darbnaapp.com
- https://darbnaapp.com/api/v1/categories

## Troubleshooting

### View Logs
```bash
# Application logs
tail -f /var/www/darbnaapp.com/storage/logs/laravel.log

# Nginx logs
tail -f /var/log/nginx/darbnaapp.com-error.log

# Worker logs
tail -f /var/www/darbnaapp.com/storage/logs/worker.log
```

### Common Commands

```bash
# Restart services
systemctl restart php8.1-fpm
systemctl reload nginx
supervisorctl restart darbna-worker:*

# Clear caches
cd /var/www/darbnaapp.com
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Optimize
php artisan optimize
```

## Next Steps

After deployment is complete:
1. Test all functionality
2. Monitor logs for any errors
3. Set up monitoring (UptimeRobot, Pingdom, etc.)
4. Configure automated backups
5. Review security settings

## Support

For detailed instructions, see `DEPLOYMENT_GUIDE.md`

