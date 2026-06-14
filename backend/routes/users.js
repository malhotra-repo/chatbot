import express from 'express'
import User from '../models/User.js'

const router = express.Router()

// POST - Create new user
router.post('/', async (req, res) => {
 try {
  const { name, email } = req.body

  if (!name || !email) {
   return res.status(400).json({ message: 'Name and email are required' })
  }

  // Check if user already exists
  let user = await User.findOne({ email })

  if (user) {
   return res.json(user)
  }

  // Create new user
  user = new User({
   name,
   email
  })

  await user.save()
  res.status(201).json(user)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

// GET - Get user by ID
router.get('/:id', async (req, res) => {
 try {
  const user = await User.findById(req.params.id)

  if (!user) {
   return res.status(404).json({ message: 'User not found' })
  }

  res.json(user)
 } catch (error) {
  res.status(500).json({ message: error.message })
 }
})

export default router
