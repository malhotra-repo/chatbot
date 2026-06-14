# 🔧 Environment Configuration

## Backend Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/career-chatbot

# Optional: For MongoDB Atlas (cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-chatbot

# Optional: CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Optional: Logging
LOG_LEVEL=debug
```

## Frontend Environment Variables

If needed, create `.env` in frontend folder:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# App Configuration
VITE_APP_NAME=Career Guidance Chatbot
VITE_APP_VERSION=1.0.0
```

## MongoDB Setup Options

### Option 1: Local MongoDB (Default)

```bash
# Install MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# Start MongoDB
mongod

# Default connection string
mongodb://localhost:27017/career-chatbot
```

### Option 2: MongoDB Atlas (Cloud - Recommended for Production)

1. Create account at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string from dashboard
4. Update `.env`:

```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-chatbot?retryWrites=true&w=majority
```

## Development vs Production

### Development (.env.example defaults)
```bash
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/career-chatbot
```

### Production (deployment)
```bash
NODE_ENV=production
PORT=5000
MONGODB_URI=<Your MongoDB Atlas URI>
CORS_ORIGIN=<Your frontend domain>
```

## Docker Setup (Optional)

If you want to run MongoDB in Docker:

```bash
# Pull MongoDB image
docker pull mongo

# Run MongoDB container
docker run -d -p 27017:27017 --name career-mongodb mongo

# Connection string
MONGODB_URI=mongodb://localhost:27017/career-chatbot
```

---

**Update these values according to your setup!**
