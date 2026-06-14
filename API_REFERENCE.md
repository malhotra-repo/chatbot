# 🔌 Complete API Reference

## Base URL
```
http://localhost:5000/api
```

## Response Format

All successful responses return:
```json
{
  "status": 200,
  "data": { /* response data */ }
}
```

Error responses return:
```json
{
  "status": 400,
  "message": "Error description"
}
```

---

## 📝 Endpoints

### 1. USERS ENDPOINTS

#### Create New User
**POST** `/users`

Creates a new user account or retrieves existing if email already exists.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (201 Created):**
```json
{
  "_id": "60d5ec49f1b2c72d8c8e4b1a",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-06-07T10:30:00Z",
  "updatedAt": "2024-06-07T10:30:00Z"
}
```

**Status Codes:**
- `201` - User created successfully
- `200` - User already exists (returns existing user)
- `400` - Name or email missing
- `500` - Server error

---

#### Get User by ID
**GET** `/users/:id`

Retrieves user information by user ID.

**Parameters:**
- `id` (path) - User ID (ObjectId)

**Response (200 OK):**
```json
{
  "_id": "60d5ec49f1b2c72d8c8e4b1a",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-06-07T10:30:00Z",
  "updatedAt": "2024-06-07T10:30:00Z"
}
```

**Status Codes:**
- `200` - User found
- `404` - User not found
- `500` - Server error

---

### 2. CHAT RESPONSES ENDPOINTS

#### Save Chat Responses
**POST** `/chat-responses`

Saves user's quiz responses and calculates scores.

**Request:**
```json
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

**Response (201 Created):**
```json
{
  "_id": "60d5ec49f1b2c72d8c8e4b2b",
  "userId": "60d5ec49f1b2c72d8c8e4b1a",
  "responses": {
    "1": "Mathematics & Physics",
    "2": "Building & Problem Solving",
    ...
  },
  "completedAt": "2024-06-07T10:35:00Z",
  "createdAt": "2024-06-07T10:35:00Z"
}
```

**Status Codes:**
- `201` - Responses saved successfully
- `400` - Missing userId or responses
- `500` - Server error

---

#### Get User's Chat Responses
**GET** `/chat-responses/user/:userId`

Retrieves all chat response history for a user.

**Parameters:**
- `userId` (path) - User ID (ObjectId)

**Response (200 OK):**
```json
[
  {
    "_id": "60d5ec49f1b2c72d8c8e4b2b",
    "userId": "60d5ec49f1b2c72d8c8e4b1a",
    "responses": { ... },
    "completedAt": "2024-06-07T10:35:00Z"
  },
  ...
]
```

**Status Codes:**
- `200` - Responses found
- `404` - No responses found for user
- `500` - Server error

---

### 3. RECOMMENDATIONS ENDPOINTS

#### Get User's Recommendation
**GET** `/recommendation/:userId`

Retrieves the latest recommendation for a user based on their responses.

**Parameters:**
- `userId` (path) - User ID (ObjectId)

**Response (200 OK):**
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

**Status Codes:**
- `200` - Recommendation found
- `404` - No chat responses found for user
- `500` - Server error

---

#### Get All User Recommendations
**GET** `/recommendation/user/:userId`

Retrieves all past recommendations for a user (historical data).

**Parameters:**
- `userId` (path) - User ID (ObjectId)

**Response (200 OK):**
```json
[
  {
    "_id": "60d5ec49f1b2c72d8c8e4b3c",
    "userId": "60d5ec49f1b2c72d8c8e4b1a",
    "chatResponseId": "60d5ec49f1b2c72d8c8e4b2b",
    "recommendedStream": "Science",
    "scores": { ... },
    "percentages": { ... },
    "careerOptions": [ ... ],
    "createdAt": "2024-06-07T10:35:00Z"
  },
  ...
]
```

**Status Codes:**
- `200` - Recommendations found
- `404` - No recommendations found
- `500` - Server error

---

### 4. FEEDBACK ENDPOINTS

#### Save Feedback
**POST** `/feedback`

Saves user feedback and rating for a recommendation.

**Request:**
```json
{
  "userId": "60d5ec49f1b2c72d8c8e4b1a",
  "recommendationId": "60d5ec49f1b2c72d8c8e4b3c",
  "feedback": "The recommendation was very accurate and helpful!",
  "rating": 5
}
```

**Response (201 Created):**
```json
{
  "_id": "60d5ec49f1b2c72d8c8e4b4d",
  "userId": "60d5ec49f1b2c72d8c8e4b1a",
  "recommendationId": "60d5ec49f1b2c72d8c8e4b3c",
  "feedback": "The recommendation was very accurate and helpful!",
  "rating": 5,
  "createdAt": "2024-06-07T10:40:00Z"
}
```

**Required Fields:**
- `userId` - User ID
- `recommendationId` - Recommendation ID
- `rating` - Integer between 1-5

**Optional Fields:**
- `feedback` - Text feedback (can be empty)

**Status Codes:**
- `201` - Feedback saved successfully
- `400` - Missing required fields or invalid rating
- `500` - Server error

---

#### Get User Feedback
**GET** `/feedback/user/:userId`

Retrieves all feedback given by a user.

**Parameters:**
- `userId` (path) - User ID (ObjectId)

**Response (200 OK):**
```json
[
  {
    "_id": "60d5ec49f1b2c72d8c8e4b4d",
    "userId": "60d5ec49f1b2c72d8c8e4b1a",
    "recommendationId": "60d5ec49f1b2c72d8c8e4b3c",
    "feedback": "Great recommendation!",
    "rating": 5,
    "createdAt": "2024-06-07T10:40:00Z"
  },
  ...
]
```

**Status Codes:**
- `200` - Feedback found
- `404` - No feedback found
- `500` - Server error

---

#### Get Average Rating Statistics
**GET** `/feedback/stats/average`

Retrieves overall feedback statistics.

**Response (200 OK):**
```json
{
  "averageRating": 4.5,
  "totalFeedback": 42
}
```

**Returns:**
- `averageRating` - Average rating from all feedback (1-5)
- `totalFeedback` - Total number of feedback entries

---

### 5. QUESTIONS ENDPOINTS

#### Get All Questions
**GET** `/questions`

Retrieves all 10 quiz questions with their options and scoring weights.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "question": "What's your favorite subject?",
    "options": [
      {
        "text": "Mathematics & Physics",
        "streams": {
          "Science": 3,
          "Commerce": 1
        }
      },
      {
        "text": "Biology & Chemistry",
        "streams": {
          "Science": 3,
          "Arts": 1
        }
      },
      ...
    ]
  },
  ...
]
```

**Status Codes:**
- `200` - Questions retrieved successfully
- `500` - Server error

---

### 6. HEALTH CHECK ENDPOINT

#### Server Health
**GET** `/health`

Checks if the server is running.

**Response (200 OK):**
```json
{
  "status": "Server is running",
  "timestamp": "2024-06-07T10:50:00Z"
}
```

---

## 📊 Data Models

### Stream Scores Object
```javascript
{
  Science: Number,
  Commerce: Number,
  Arts: Number,
  Vocational: Number
}
```

### Percentages Object
```javascript
{
  Science: Number (0-100),
  Commerce: Number (0-100),
  Arts: Number (0-100),
  Vocational: Number (0-100)
}
```

### Career Options Array
```javascript
[
  "Career 1",
  "Career 2",
  "Career 3",
  "Career 4",
  "Career 5",
  "Career 6",
  "Career 7"
]
```

---

## 🧪 Testing with cURL

```bash
# Create user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com"}'

# Get questions
curl http://localhost:5000/api/questions

# Save responses
curl -X POST http://localhost:5000/api/chat-responses \
  -H "Content-Type: application/json" \
  -d '{"userId":"USER_ID","responses":{"1":"Option"}}'

# Get recommendation
curl http://localhost:5000/api/recommendation/USER_ID

# Save feedback
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"userId":"USER_ID","recommendationId":"REC_ID","rating":5,"feedback":"Great!"}'
```

---

## Error Codes Summary

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid data |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal error |

---

## Rate Limiting

Currently no rate limiting implemented. For production, consider adding:
- 100 requests per minute per IP
- 50 requests per minute for authenticated users

---

## Authentication

Currently no authentication required. For production, add:
- JWT token validation
- API key authentication
- OAuth integration

---

**Last Updated:** June 2024
