import express from 'express'
import Recommendation from '../models/Recommendation.js'
import ChatResponse from '../models/ChatResponse.js'
import { calculateRecommendation } from '../utils/recommendation.js'

const router = express.Router()

// POST - Create recommendation
router.post('/', async (req, res) => {
 try {
  const { userId, chatResponseId } = req.body

  if (!userId || !chatResponseId) {
   return res.status(400).json({ message: 'User ID and Chat Response ID are required' })
  }

  const chatResponse = await ChatResponse.findById(chatResponseId)
  if (!chatResponse) {
   return res.status(404).json({ message: 'Chat response not found' })
  }

  const recommendationData = calculateRecommendation(chatResponse.scores)

  const recommendation = new Recommendation({
   userId,
   chatResponseId,
   recommendedStream: recommendationData.recommendedStream,
   scores: recommendationData.scores,
   percentages: recommendationData.percentages,
   careerOptions: recommendationData.careerOptions
  })

  await recommendation.save()
  res.status(201).json(recommendation)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

// GET - Get recommendation by user ID
router.get('/:userId', async (req, res) => {
 try {
  // Get latest chat response for user
  const chatResponse = await ChatResponse.findOne({ userId: req.params.userId })
   .sort({ createdAt: -1 })

  if (!chatResponse) {
   return res.status(404).json({ message: 'No chat responses found for user' })
  }

  // Calculate and return recommendation
  const recommendationData = calculateRecommendation(chatResponse.scores)

  res.json(recommendationData)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

// GET - Get all recommendations by user
router.get('/user/:userId', async (req, res) => {
 try {
  const recommendations = await Recommendation.find({ userId: req.params.userId })

  if (recommendations.length === 0) {
   return res.status(404).json({ message: 'No recommendations found' })
  }

  res.json(recommendations)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

export default router
