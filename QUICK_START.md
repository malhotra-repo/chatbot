# 🚀 Quick Start Guide

Get the Career Guidance Chatbot running in 10 minutes!

## Prerequisites

Make sure you have installed:
- [Node.js v14+](https://nodejs.org/)
- [MongoDB Community](https://www.mongodb.com/try/download/community)
- Git

## 5-Minute Setup (Windows PowerShell)

### Step 1: Navigate to Project

```powershell
cd C:\Users\PC\OneDrive\Desktop\charvi\career-chatbot
```

### Step 2: Setup Backend

```powershell
# Go to backend folder
cd backend

# Install dependencies
npm install

# Start backend server
npm run dev
```

You should see: `✓ Server running on http://localhost:5000`

**Keep this terminal open!**

### Step 3: Setup Frontend (New Terminal)

```powershell
# Navigate to project root
cd C:\Users\PC\OneDrive\Desktop\charvi\career-chatbot

# Go to frontend folder
cd frontend

# Install dependencies
npm install

# Add Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Start frontend
npm run dev
```

You should see: `➜ Local: http://localhost:3000`

### Step 4: Start MongoDB (New Terminal)

```powershell
# If MongoDB is installed as service
mongod

# Or manually (adjust path to your MongoDB installation)
C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe --dbpath "C:\data\db"
```

You should see: `[initandlisten] waiting for connections on port 27017`

### Step 5: Open in Browser

Go to: **http://localhost:3000**

That's it! 🎉 The app is now running!

## What You Should See

1. **Home Page** - Beautiful landing page with features
2. **Start Quiz Button** - Click to begin the chatbot
3. **Chat Interface** - Answer 10 questions
4. **Results Page** - Your stream recommendation with scores
5. **Feedback Form** - Share your experience

## Testing the App

### Quick Test Flow

1. Click "Start Your Career Quiz Now" on home page
2. Enter name: `John Doe` and email: `john@example.com`
3. Answer all 10 questions (choose any options)
4. View your results
5. Leave feedback

### Test Different Scenarios

**For Science Stream:**
- Choose: Math & Physics, Building, Analytical, Research, Experiments, etc.

**For Commerce Stream:**
- Choose: Economics, Analysis, Financial Acumen, Business, etc.

**For Arts Stream:**
- Choose: Languages, Creative, Discussion, Helping, etc.

**For Vocational Stream:**
- Choose: Practical, Hands-on, Tools & Machines, Trade, etc.

## Troubleshooting

### "Cannot find module" Error

```powershell
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm node_modules -r
npm install
```

### MongoDB Won't Connect

Check if MongoDB is running:
```powershell
# Check if mongod process is running
Get-Process mongod -ErrorAction SilentlyContinue

# If not, start it manually
mongod
```

### Port Already in Use

```powershell
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000

# Kill it (replace PID)
Stop-Process -Id <PID> -Force

# Or use different port - edit backend/.env
PORT=5001
```

### CORS Error in Browser

Make sure:
1. Backend is running on http://localhost:5000
2. Frontend is running on http://localhost:3000
3. Both servers are active

## Next Steps

### Customize Questions

Edit: `frontend/src/utils/questionData.js`
- Add/remove questions
- Change scoring weights
- Modify career options

### Modify Career Paths

Edit: `backend/utils/recommendation.js`
- Add more careers
- Adjust stream descriptions
- Update percentage thresholds

### Deploy to Production

1. Build frontend: `npm run build`
2. Deploy backend to cloud (Heroku, AWS, etc.)
3. Update database to cloud MongoDB Atlas
4. Set environment variables
5. Update API endpoints in frontend

## File Locations

```
📁 c:\Users\PC\OneDrive\Desktop\charvi\career-chatbot\
  📁 frontend\
    ├─ package.json
    ├─ vite.config.js
    └─ src\
  📁 backend\
    ├─ server.js
    ├─ package.json
    └─ models\
  📄 README.md
```

## Common Commands

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Clear cache
npm cache clean --force

# Check running processes
Get-Process node
```

## API Testing

### Test Backend Health

```powershell
# Using PowerShell
Invoke-WebRequest -Uri http://localhost:5000/api/health

# Should return: {"status":"Server is running",...}
```

### Sample API Call

```powershell
# Create user
$body = @{
    name = "Test Student"
    email = "test@example.com"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:5000/api/users `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

## Performance Tips

1. **Frontend**: Build is fast with Vite (~100-200ms)
2. **Backend**: Uses async/await for non-blocking operations
3. **Database**: Indexes on frequently queried fields
4. **API**: Responses are optimized and minimal

## Need Help?

1. Check **README.md** for full documentation
2. Review **API Documentation** section
3. Check browser console for errors
4. Check terminal for backend errors
5. Verify MongoDB is running

---

**You're all set! Happy building! 🚀**
