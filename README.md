# 🎓 Career Guidance Chatbot Web App

A full-stack web application designed to help Class 10 students choose the right stream (Science, Commerce, Arts, Vocational) through an interactive chatbot interface powered by AI.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running Locally](#running-locally)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Features Explained](#features-explained)

## ✨ Features

### Frontend
- ✅ Interactive Chatbot Q&A interface with real-time chat bubbles
- ✅ Mobile-responsive design using Tailwind CSS
- ✅ 10 personalized questions about interests and strengths
- ✅ Dynamic scoring system with real-time progress tracking
- ✅ Beautiful result page with stream recommendations
- ✅ Career options for each recommended stream
- ✅ User feedback collection system
- ✅ FAQ, Resources, and About pages
- ✅ Home page with feature overview

### Backend
- ✅ RESTful API built with Node.js + Express
- ✅ MongoDB integration for data persistence
- ✅ User management system
- ✅ Smart recommendation algorithm
- ✅ Feedback and rating collection
- ✅ CORS enabled for frontend communication

### Database
- ✅ MongoDB with 4 collections (Users, ChatResponses, Recommendations, Feedback)
- ✅ Proper schema validation and relationships
- ✅ Indexed queries for optimal performance

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variable management

## 📁 Project Structure

```
career-chatbot/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ChatBubble.jsx
│   │   │   ├── OptionButton.jsx
│   │   │   └── StreamCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   ├── Result.jsx
│   │   │   ├── FAQ.jsx
│   │   │   └── About.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── questionData.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .gitignore
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── ChatResponse.js
│   │   ├── Recommendation.js
│   │   └── Feedback.js
│   ├── routes/
│   │   ├── users.js
│   │   ├── chatResponses.js
│   │   ├── recommendations.js
│   │   ├── feedback.js
│   │   └── questions.js
│   ├── utils/
│   │   └── recommendation.js
│   ├── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB** - [Community Edition](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
cd path/to/your/workspace
# Repository is already created in: c:\Users\PC\OneDrive\Desktop\charvi\career-chatbot
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd career-chatbot/backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env with your MongoDB connection string
# For local MongoDB: MONGODB_URI=mongodb://localhost:27017/career-chatbot
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

## 🏃 Running Locally

### Method 1: Run Both Servers (Recommended)

#### Terminal 1 - Start MongoDB

```bash
# For Windows (if MongoDB is installed as a service)
mongod

# Or if using MongoDB in a specific directory
mongod --dbpath "C:\path\to\mongodb\data"
```

#### Terminal 2 - Start Backend Server

```bash
cd career-chatbot/backend
npm run dev
# Server will start at http://localhost:5000
```

#### Terminal 3 - Start Frontend Server

```bash
cd career-chatbot/frontend
npm run dev
# Frontend will start at http://localhost:3000
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. **Users**
- **POST** `/users` - Create new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com"
  }
  ```
  Response: User object with `_id`

- **GET** `/users/:id` - Get user by ID

#### 2. **Chat Responses**
- **POST** `/chat-responses` - Save quiz responses
  ```json
  {
    "userId": "USER_ID",
    "responses": {
      "1": "Mathematics & Physics",
      "2": "Building & Problem Solving",
      ...
    }
  }
  ```

- **GET** `/chat-responses/user/:userId` - Get all responses for user

#### 3. **Recommendations**
- **GET** `/recommendation/:userId` - Get latest recommendation
  ```json
  {
    "recommendedStream": "Science",
    "scores": {
      "Science": 25,
      "Commerce": 10,
      "Arts": 8,
      "Vocational": 7
    },
    "percentages": {
      "Science": 50,
      "Commerce": 20,
      "Arts": 16,
      "Vocational": 14
    },
    "careerOptions": ["Engineer", "Doctor", ...]
  }
  ```

#### 4. **Feedback**
- **POST** `/feedback` - Save user feedback
  ```json
  {
    "userId": "USER_ID",
    "recommendationId": "RECOMMENDATION_ID",
    "feedback": "Great recommendation!",
    "rating": 5
  }
  ```

- **GET** `/feedback/user/:userId` - Get all feedback from user
- **GET** `/feedback/stats/average` - Get average rating statistics

#### 5. **Questions**
- **GET** `/questions` - Get all 10 questions with options

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  createdAt: Date,
  updatedAt: Date
}
```

### ChatResponses Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  responses: {
    "1": "answer",
    "2": "answer",
    ...
  },
  scores: {
    Science: Number,
    Commerce: Number,
    Arts: Number,
    Vocational: Number
  },
  completedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Recommendations Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  chatResponseId: ObjectId (ref: ChatResponse),
  recommendedStream: String (enum: Science/Commerce/Arts/Vocational),
  scores: {
    Science: Number,
    Commerce: Number,
    Arts: Number,
    Vocational: Number
  },
  percentages: {
    Science: Number,
    Commerce: Number,
    Arts: Number,
    Vocational: Number
  },
  careerOptions: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  recommendationId: ObjectId (ref: Recommendation),
  recommendedStream: String,
  feedback: String,
  rating: Number (1-5),
  createdAt: Date,
  updatedAt: Date
}
```

## 🧠 Features Explained

### Scoring Algorithm

Each answer contributes points to different streams:

```javascript
// Example: "Mathematics & Physics" answer
{
  text: "Mathematics & Physics",
  streams: { 
    Science: 3,      // Highest match
    Commerce: 1      // Secondary match
  }
}
```

The algorithm:
1. Collects all responses
2. Sums up points for each stream
3. Calculates percentage: (stream_score / total_score) * 100
4. Recommends stream with highest percentage
5. Displays all streams with their percentages

### Stream Recommendations

- **Science**: Engineering, Medicine, Research
- **Commerce**: Business, Finance, Entrepreneurship
- **Arts**: Teaching, Law, Government, Media
- **Vocational**: Skilled trades, Self-employment

### Question Categories

1. **Favorite Subject** - Subject preferences
2. **Hobbies** - Interest areas
3. **Strengths** - Natural abilities
4. **Career Vision** - Future goals
5. **Practical Skills** - Hands-on ability
6. **Motivations** - What attracts them
7. **Risk Tolerance** - Comfort level
8. **Activities** - Preferred tasks
9. **Study Style** - Learning preference
10. **Ultimate Goal** - Long-term aspiration

## 💡 Customization

### Add More Questions

Edit `/frontend/src/utils/questionData.js`:
```javascript
{
  id: 11,
  question: "Your new question?",
  options: [
    { text: "Option 1", streams: { Science: 3, Commerce: 1 } },
    // ... more options
  ]
}
```

### Modify Career Options

Edit `/backend/utils/recommendation.js`:
```javascript
export const STREAM_CAREERS = {
  Science: ["Your", "Career", "Options"],
  // ... other streams
}
```

### Adjust Scoring

Modify stream point values in question options to weight certain streams more heavily.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB service is running: `mongod`
- Check `MONGODB_URI` in `.env` file
- Verify MongoDB is listening on port 27017

### Port Already in Use
```bash
# Kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use a different port in .env
PORT=5001
```

### CORS Errors
- Ensure backend is running on port 5000
- Check proxy setting in `vite.config.js`
- Verify CORS middleware in `server.js`

### Module Not Found
```bash
# Reinstall dependencies
npm install

# Clear cache
npm cache clean --force
```

## 📱 Mobile Responsiveness

The app is fully responsive with:
- Mobile-first design approach
- Tailwind CSS breakpoints (sm, md, lg, xl)
- Touch-friendly buttons and inputs
- Optimized chat interface for small screens

## 🔐 Security Considerations

For production deployment:
- Use environment variables for sensitive data
- Implement authentication/authorization
- Add input validation and sanitization
- Enable HTTPS
- Use connection pooling for MongoDB
- Implement rate limiting
- Add CSRF protection

## 📝 Sample Data

After starting the app, test with:

**User:**
- Name: John Doe
- Email: john@example.com

**Sample Responses:**
Answers that lead to Science: 
- Mathematics & Physics
- Building & Problem Solving
- Analytical Thinking
- Research or Innovation
- Excellent with experiments

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions, please refer to the FAQ page in the application or contact your instructor.

---

**Built with ❤️ for Class 10 Career Guidance**

*Last Updated: June 2024*
