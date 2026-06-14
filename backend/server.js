import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

// Load environment variables
dotenv.config()

// Import routes
import userRoutes from './routes/users.js'
import chatResponseRoutes from './routes/chatResponses.js'
import recommendationRoutes from './routes/recommendations.js'
import feedbackRoutes from './routes/feedback.js'
import questionRoutes from './routes/questions.js'

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Database Connection
const connectDB = async () => {
 try {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/career-chatbot'

  await mongoose.connect(mongoUri, {
   useNewUrlParser: true,
   useUnifiedTopology: true
  })

  console.log('✓ MongoDB connected successfully')
 } catch (error) {
  console.error('✗ MongoDB connection error:', error.message)
  process.exit(1)
 }
}

connectDB()

// Routes
app.use('/api/users', userRoutes)
app.use('/api/chat-responses', chatResponseRoutes)
app.use('/api/recommendation', recommendationRoutes)
app.use('/api/feedback', feedbackRoutes)
app.use('/api/questions', questionRoutes)

// Health check endpoint
app.get('/api/health', (req, res) => {
 res.json({ status: 'Server is running', timestamp: new Date() })
})

// 404 handler
app.use((req, res) => {
 res.status(404).json({ message: 'Route not found' })
})

// Error handler
app.use((err, req, res, next) => {
 console.error(err.stack)
 res.status(500).json({ message: 'Internal server error', error: err.message })
})

// Start server
app.listen(PORT, () => {
 console.log(`✓ Server running on http://localhost:${PORT}`)
 console.log(`✓ API available at http://localhost:${PORT}/api`)
})
