# Darbna Deployment - Step by Step Guide

## Server Information
- **IP Address**: 164.92.253.249
- **Password**: dArbna$@2025app
- **Domain**: darbnaapp.com
- **GitHub Repository**: https://github.com/amrq88/darbna.git

## Step 1: Connect to Your Server

Open PowerShell or any SSH client and run:
```powershell
ssh root@164.92.253.249
# When prompted, enter password: dArbna$@2025app
```

## Step 2: Run Automated Setup Script

Once connected to the server, run this single command:

```bash
bash <(curl -s https://raw.githubusercontent.com/amrq88/darbna/main/server-setup.sh)
```

This script will automatically:
- ✅ Update system packages
- ✅ Install Nginx, PHP 8.1, MySQL, Composer, Node.js
- ✅ Configure database and create production database
- ✅ Clone repository from GitHub
- ✅ Install dependencies and build assets
- ✅ Run migrations
- ✅ Configure Nginx and Supervisor
- ✅ Set proper permissions

**This will take approximately 15-20 minutes to complete.**

## Step 3: Configure SSL Certificate

After the script completes, install SSL certificate:

```bash
certbot --nginx -d darbnaapp.com -d www.darbnaapp.com
```

Follow the prompts to complete SSL setup.

## Step 4: Get Deployment SSH Key for GitHub Secrets

Copy your deployment SSH private key:

```bash
su - darbna
cat ~/.ssh/id_ed25519_deploy
```

Copy the entire output (starts with `-----BEGIN OPENSSH PRIVATE KEY-----` and ends with `-----END OPENSSH PRIVATE KEY-----`)

Exit from darbna user:
```bash
exit
```

## Step 5: Configure GitHub Actions Secrets

1. Go to: https://github.com/amrq88/darbna/settings/secrets/actions

2. Click "New repository secret" and add these secrets:

   **Secret 1:**
   - Name: `DEPLOY_HOST`
   - Value: `164.92.253.249`
   
   **Secret 2:**
   - Name: `DEPLOY_USER`
   - Value: `darbna`
   
   **Secret 3:**
   - Name: `DEPLOY_KEY`
   - Value: *(paste the SSH private key from Step 4)*
   
   **Secret 4:**
   - Name: `DEPLOY_PATH`
   - Value: `/var/www/darbnaapp.com`

## Step 6: Test Your Application

Visit your deployed application:
- 🌐 **Main Site**: https://darbnaapp.com
- 🔌 **API Categories**: https://darbnaapp.com/api/v1/categories
- 🔌 **API Contents**: https://darbnaapp.com/api/v1/contents

## Database Credentials

- **Database**: `darbna_production`
- **Username**: `darbna_user`
- **Password**: `dArbnaSecure@2025`
- **Host**: `localhost`

## Troubleshooting

### Check if services are running:
```bash
systemctl status nginx
systemctl status php8.1-fpm
systemctl status mysql
supervisorctl status
```

### View application logs:
```bash
tail -f /var/www/darbnaapp.com/storage/logs/laravel.log
```

### View Nginx error logs:
```bash
tail -f /var/log/nginx/darbnaapp.com-error.log
```

### Restart services if needed:
```bash
systemctl restart nginx
systemctl restart php8.1-fpm
supervisorctl restart darbna-worker:*
```

## What Happens Next?

Once setup is complete:
1. ✅ Your application will be live at https://darbnaapp.com
2. ✅ GitHub Actions will be configured for automatic deployments
3. ✅ Future updates: Just push to main branch and GitHub Actions will automatically deploy!

## Quick Deployment Workflow

After initial setup, to deploy updates in the future:

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```
3. GitHub Actions automatically deploys to production!

## Security Notes

- Keep the server password secure
- The database password is: `dArbnaSecure@2025`
- SSL certificate will auto-renew every 90 days
- Firewall is configured to only allow necessary ports

---

**Need Help?** Check these files:
- `QUICK_START.md` - Quick commands
- `DEPLOYMENT_GUIDE.md` - Detailed documentation
- `DEPLOY_INSTRUCTIONS.md` - Alternative deployment methods


