import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

// Create user session
export const createUser = async (name, email) => {
 try {
  const response = await axios.post(`${API_BASE_URL}/users`, { name, email })
  return response.data
 } catch (error) {
  console.error('Error creating user:', error)
  throw error
 }
}

// Save chat responses
export const saveChatResponses = async (userId, responses) => {
 try {
  const response = await axios.post(`${API_BASE_URL}/chat-responses`, {
   userId,
   responses
  })
  return response.data
 } catch (error) {
  console.error('Error saving responses:', error)
  throw error
 }
}

// Get recommendation
export const getRecommendation = async (userId) => {
 try {
  const response = await axios.get(`${API_BASE_URL}/recommendation/${userId}`)
  return response.data
 } catch (error) {
  console.error('Error fetching recommendation:', error)
  throw error
 }
}

// Save feedback
export const saveFeedback = async (userId, recommendationId, feedback, rating) => {
 try {
  const response = await axios.post(`${API_BASE_URL}/feedback`, {
   userId,
   recommendationId,
   feedback,
   rating
  })
  return response.data
 } catch (error) {
  console.error('Error saving feedback:', error)
  throw error
 }
}

// Get all questions
export const getQuestions = async () => {
 try {
  const response = await axios.get(`${API_BASE_URL}/questions`)
  return response.data
 } catch (error) {
  console.error('Error fetching questions:', error)
  throw error
 }
}
