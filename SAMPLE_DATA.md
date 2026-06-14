# 📚 Sample Data & Database Seed

This document provides sample data for testing the Career Guidance Chatbot.

## Sample User Responses

### Science Stream Candidate

```javascript
{
  userId: "user_id_1",
  responses: {
    "1": "Mathematics & Physics",
    "2": "Building & Problem Solving",
    "3": "Analytical Thinking",
    "4": "Research or Innovation",
    "5": "Excellent with experiments",
    "6": "Discovery & Learning",
    "7": "I love experimentation",
    "8": "Conducting experiments",
    "9": "I love concepts & theories",
    "10": "Become a doctor/engineer"
  }
}
```

**Expected Result:** Science Stream (80%+)

### Commerce Stream Candidate

```javascript
{
  userId: "user_id_2",
  responses: {
    "1": "Economics & Business",
    "2": "Numbers & Analysis",
    "3": "Financial Acumen",
    "4": "Business or Entrepreneurship",
    "5": "Enjoy market/field work",
    "6": "Money & Career Growth",
    "7": "I prefer proven paths",
    "8": "Managing finances/spreadsheets",
    "9": "I focus on facts & figures",
    "10": "Run a business"
  }
}
```

**Expected Result:** Commerce Stream (70%+)

### Arts Stream Candidate

```javascript
{
  userId: "user_id_3",
  responses: {
    "1": "Languages & Social Studies",
    "2": "Reading & Writing",
    "3": "Creative Expression",
    "4": "Creative Fields",
    "5": "Better with theory",
    "6": "Making a Difference",
    "7": "I like stable careers",
    "8": "Discussing ideas & history",
    "9": "I like storytelling approach",
    "10": "Creative/Social work"
  }
}
```

**Expected Result:** Arts Stream (75%+)

### Vocational Stream Candidate

```javascript
{
  userId: "user_id_4",
  responses: {
    "1": "Practical Skills",
    "2": "Hands-on Work",
    "3": "Technical Skills",
    "4": "Skilled Trade",
    "5": "Good with tools & machines",
    "6": "Self-Employment",
    "7": "I want to start my own thing",
    "8": "Making/Building things",
    "9": "I prefer practical application",
    "10": "Skilled professional"
  }
}
```

**Expected Result:** Vocational Stream (75%+)

## MongoDB Shell Commands

```javascript
// Connect to MongoDB
mongosh

// Select database
use career-chatbot

// View all collections
show collections

// Query users
db.users.find().pretty()

// Query chat responses
db.chatresponses.find().pretty()

// Query recommendations
db.recommendations.find().pretty()

// Query feedback with ratings
db.feedbacks.aggregate([
  {
    $group: {
      _id: null,
      averageRating: { $avg: "$rating" },
      totalFeedback: { $sum: 1 },
      ratings: { $push: "$rating" }
    }
  }
]).pretty()

// Find all recommendations by stream
db.recommendations.aggregate([
  {
    $group: {
      _id: "$recommendedStream",
      count: { $sum: 1 },
      avgScores: { $avg: "$scores.Science" }
    }
  }
]).pretty()

// Delete all data (caution!)
db.users.deleteMany({})
db.chatresponses.deleteMany({})
db.recommendations.deleteMany({})
db.feedbacks.deleteMany({})
```

## Testing the API with Postman/Thunder Client

### Create User

```
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

Response:
```json
{
  "_id": "60d5ec49f1b2c72d8c8e4b1a",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-06-07T10:30:00Z",
  "updatedAt": "2024-06-07T10:30:00Z"
}
```

### Save Chat Responses

```
POST http://localhost:5000/api/chat-responses
Content-Type: application/json

{
  "userId": "60d5ec49f1b2c72d8c8e4b1a",
  "responses": {
    "1": "Mathematics & Physics",
    "2": "Building & Problem Solving",
    "3": "Analytical Thinking",
    "4": "Research or Innovation",
    "5": "Excellent with experiments",
    "6": "Discovery & Learning",
    "7": "I love experimentation",
    "8": "Conducting experiments",
    "9": "I love concepts & theories",
    "10": "Become a doctor/engineer"
  }
}
```

### Get Recommendation

```
GET http://localhost:5000/api/recommendation/60d5ec49f1b2c72d8c8e4b1a
```

Response:
```json
{
  "recommendedStream": "Science",
  "scores": {
    "Science": 25,
    "Commerce": 3,
    "Arts": 1,
    "Vocational": 3
  },
  "percentages": {
    "Science": 83,
    "Commerce": 10,
    "Arts": 3,
    "Vocational": 10
  },
  "careerOptions": [
    "Engineer",
    "Doctor",
    "Scientist",
    "Software Developer",
    "Architect",
    "Veterinarian",
    "Research Analyst"
  ]
}
```

### Save Feedback

```
POST http://localhost:5000/api/feedback
Content-Type: application/json

{
  "userId": "60d5ec49f1b2c72d8c8e4b1a",
  "recommendationId": "60d5ec49f1b2c72d8c8e4b2b",
  "feedback": "The recommendation was very accurate!",
  "rating": 5
}
```

## Quick Testing Script

Create a test file `test.js` in backend:

```javascript
import axios from 'axios'

const API = 'http://localhost:5000/api'

async function test() {
  try {
    // 1. Create user
    const userRes = await axios.post(`${API}/users`, {
      name: 'Test Student',
      email: `test${Date.now()}@example.com`
    })
    const userId = userRes.data._id
    console.log('✓ User created:', userId)

    // 2. Save responses
    const responseRes = await axios.post(`${API}/chat-responses`, {
      userId,
      responses: {
        "1": "Mathematics & Physics",
        "2": "Building & Problem Solving",
        "3": "Analytical Thinking",
        "4": "Research or Innovation",
        "5": "Excellent with experiments",
        "6": "Discovery & Learning",
        "7": "I love experimentation",
        "8": "Conducting experiments",
        "9": "I love concepts & theories",
        "10": "Become a doctor/engineer"
      }
    })
    console.log('✓ Responses saved')

    // 3. Get recommendation
    const recRes = await axios.get(`${API}/recommendation/${userId}`)
    console.log('✓ Recommendation:', recRes.data.recommendedStream)
    console.log('  Scores:', recRes.data.percentages)
  } catch (error) {
    console.error('✗ Error:', error.message)
  }
}

test()
```

Run with:
```bash
node test.js
```

---

**Use these samples to test and validate your installation!**
