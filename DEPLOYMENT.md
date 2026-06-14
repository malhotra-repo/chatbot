# 🌐 Deployment Guide

Complete guide to deploy Career Guidance Chatbot to production.

## 🔧 Pre-Deployment Checklist

- [ ] Run all tests locally
- [ ] Update environment variables
- [ ] Build frontend for production
- [ ] Verify API endpoints work
- [ ] Set up cloud database
- [ ] Update CORS settings
- [ ] Configure domain names
- [ ] Set up SSL/HTTPS
- [ ] Test entire flow end-to-end

---

## 📋 Deployment Options

### Option 1: Railway.app (Easiest)

Best for beginners. Deploy both frontend and backend with minimal setup.

#### Backend Deployment

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy Backend**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login
   railway login
   
   # Create new project
   railway init
   ```

3. **Configure Environment**
   - Set `MONGODB_URI` in Railway environment variables
   - Set `PORT=5000`

4. **Deploy**
   ```bash
   railway up
   ```

#### Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Frontend**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Configure**
   - Update `VITE_API_BASE_URL` to your Railway backend URL

---

### Option 2: Heroku (Popular)

Classic option with good free tier (limited).

#### Backend on Heroku

1. **Install Heroku CLI**
   ```bash
   # Windows
   choco install heroku-cli
   
   # Or download from heroku.com/cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create App**
   ```bash
   cd backend
   heroku create career-chatbot-api
   ```

4. **Configure Environment**
   ```bash
   heroku config:set MONGODB_URI=<your_mongodb_atlas_uri>
   heroku config:set NODE_ENV=production
   ```

5. **Add Procfile**
   ```bash
   echo "web: node server.js" > Procfile
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

#### Frontend on Netlify

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Configure**
   - Set build command: `npm run build`
   - Set publish directory: `dist`

---

### Option 3: AWS (Professional)

For production-grade deployment.

#### Backend on EC2

```bash
# 1. Launch EC2 instance (Ubuntu 20.04)
# 2. SSH into instance

# 3. Install Node.js
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Clone repository
git clone <your-repo-url>
cd career-chatbot/backend

# 5. Install dependencies
npm install

# 6. Create .env file
echo "MONGODB_URI=<atlas-uri>" > .env
echo "PORT=5000" >> .env

# 7. Install PM2 for process management
sudo npm install -g pm2

# 8. Start application
pm2 start server.js --name "career-chatbot"
pm2 startup
pm2 save

# 9. Setup nginx reverse proxy
sudo apt-get install nginx
# Configure nginx.conf to proxy to localhost:5000

# 10. Setup SSL with Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

#### Frontend on CloudFront + S3

```bash
# 1. Build frontend
cd frontend
npm run build

# 2. Upload to S3
aws s3 sync dist/ s3://your-bucket-name/

# 3. Create CloudFront distribution
# - Point to S3 bucket
# - Set cache TTL
# - Add SSL certificate
```

---

## 🗄️ Database Setup

### MongoDB Atlas (Cloud MongoDB - Recommended)

1. **Create Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up (free tier available)

2. **Create Cluster**
   - Click "Create a Deployment"
   - Select "M0 Sandbox" (free)
   - Choose region close to your servers
   - Name it "career-chatbot"

3. **Setup Security**
   - Add IP to whitelist (or allow all for testing)
   - Create database user
   - Get connection string

4. **Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/career-chatbot?retryWrites=true&w=majority
   ```

5. **Update Environment**
   ```bash
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-chatbot
   ```

### Backup Strategy

```bash
# Monthly backup
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/career-chatbot" \
  --out=/backups/career-chatbot-$(date +%Y%m%d)

# Restore if needed
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/career-chatbot" \
  /backups/career-chatbot-20240607
```

---

## 📦 Environment Variables

### Production Backend .env

```bash
# Server
PORT=5000
NODE_ENV=production

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-chatbot

# CORS
CORS_ORIGIN=https://yourdomain.com

# Logging
LOG_LEVEL=info

# Security
JWT_SECRET=your-very-long-random-secret-key
```

### Production Frontend .env

```bash
# API Configuration
VITE_API_BASE_URL=https://api.yourdomain.com/api

# App
VITE_APP_NAME=Career Guidance Chatbot
```

---

## 🔒 Security Checklist

- [ ] Use HTTPS/SSL everywhere
- [ ] Validate all inputs on backend
- [ ] Use parameterized queries (MongoDB prevents injection)
- [ ] Set secure CORS headers
- [ ] Use strong environment variable secrets
- [ ] Enable rate limiting
- [ ] Implement authentication/authorization
- [ ] Log security events
- [ ] Use strong database passwords
- [ ] Keep dependencies updated
- [ ] Use Content Security Policy (CSP) headers
- [ ] Implement DDOS protection

### Security Headers Example

```javascript
// Add to server.js
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('X-XSS-Protection', '1; mode=block')
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  next()
})
```

---

## 📊 Performance Optimization

### Frontend

```bash
# Build analysis
npm run build

# Optimize images
# Use webp format
# Compress with imagemin

# Code splitting
# React Router lazy loading
```

### Backend

```javascript
// Enable compression
import compression from 'compression'
app.use(compression())

// Connection pooling
// Already handled by Mongoose

// Caching
// Use Redis for frequently accessed data
```

### Database

```javascript
// Add indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.recommendations.createIndex({ userId: 1 })
db.feedback.createIndex({ userId: 1 })
```

---

## 🚀 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install Backend
      run: cd backend && npm install
    
    - name: Run Backend Tests
      run: cd backend && npm test
    
    - name: Install Frontend
      run: cd frontend && npm install
    
    - name: Build Frontend
      run: cd frontend && npm run build
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
        heroku_app_name: "career-chatbot-api"
        heroku_email: ${{ secrets.HEROKU_EMAIL }}
```

---

## 🔄 Monitoring & Maintenance

### Monitor Logs

```bash
# Heroku
heroku logs --tail

# Railway
railway logs

# AWS
tail -f /var/log/nodejs/career-chatbot.log
```

### Monitor Performance

```bash
# Check API response times
curl -w "@curl-format.txt" http://api.yourdomain.com/api/health

# Monitor database queries
# Use MongoDB Atlas dashboard
```

### Regular Maintenance

- [ ] Update dependencies monthly
- [ ] Review and analyze error logs
- [ ] Backup database weekly
- [ ] Check uptime/availability
- [ ] Monitor storage usage
- [ ] Review security logs

---

## 📞 Support & Troubleshooting

### Common Issues

**502 Bad Gateway**
- Backend not running
- Port mismatch
- Environment variables missing

**CORS Errors**
- Check CORS_ORIGIN setting
- Verify backend is serving requests
- Check frontend API URL

**Database Connection Timeout**
- Check MongoDB URI
- Verify IP whitelisting
- Check network connectivity

---

## 📝 Domain Setup

### Point Domain to Application

1. **Heroku**
   ```bash
   heroku domains:add yourdomain.com
   # Add CNAME: yourdomain.com -> yourdomain.herok uapp.com
   ```

2. **Vercel**
   - Add domain in Vercel dashboard
   - Follow DNS setup instructions

3. **Custom Server (AWS)**
   - Point A record to your Elastic IP
   - Or use Route53 for DNS management

---

## 🆘 Rollback Plan

```bash
# Heroku rollback
heroku releases
heroku rollback v123

# Git rollback
git revert HEAD~1
git push

# Database rollback
mongorestore --drop /backups/previous-backup
```

---

**Deployment Documentation: Complete** ✅

For more help, refer to service-specific documentation.
