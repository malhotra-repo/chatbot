import express from 'express'
import Feedback from '../models/Feedback.js'

const router = express.Router()

// POST - Save feedback
router.post('/', async (req, res) => {
 try {
  const { userId, recommendationId, feedback, rating } = req.body

  if (!userId || !recommendationId || !rating) {
   return res.status(400).json({ message: 'User ID, Recommendation ID, and rating are required' })
  }

  if (rating < 1 || rating > 5) {
   return res.status(400).json({ message: 'Rating must be between 1 and 5' })
  }

  const feedbackDoc = new Feedback({
   userId,
   recommendationId,
   feedback: feedback || '',
   rating
  })

  await feedbackDoc.save()
  res.status(201).json(feedbackDoc)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

// GET - Get all feedback for user
router.get('/user/:userId', async (req, res) => {
 try {
  const feedbacks = await Feedback.find({ userId: req.params.userId })

  if (feedbacks.length === 0) {
   return res.status(404).json({ message: 'No feedback found' })
  }

  res.json(feedbacks)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

// GET - Get average rating
router.get('/stats/average', async (req, res) => {
 try {
  const result = await Feedback.aggregate([
   {
    $group: {
     _id: null,
     averageRating: { $avg: '$rating' },
     totalFeedback: { $sum: 1 }
    }
   }
  ])

  res.json(result[0] || { averageRating: 0, totalFeedback: 0 })
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

export default router
