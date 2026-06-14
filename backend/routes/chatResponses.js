import express from 'express'
import ChatResponse from '../models/ChatResponse.js'
import Recommendation from '../models/Recommendation.js'
import { calculateRecommendation } from '../utils/recommendation.js'

const router = express.Router()

// POST - Save chat responses
router.post('/', async (req, res) => {
 try {
  const { userId, responses } = req.body

  if (!userId || !responses) {
   return res.status(400).json({ message: 'User ID and responses are required' })
  }

  const chatResponse = new ChatResponse({
   userId,
   responses
  })

  await chatResponse.save()
  res.status(201).json(chatResponse)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

// GET - Get responses by user ID
router.get('/user/:userId', async (req, res) => {
 try {
  const chatResponses = await ChatResponse.find({ userId: req.params.userId })

  if (chatResponses.length === 0) {
   return res.status(404).json({ message: 'No responses found' })
  }

  res.json(chatResponses)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

export default router
