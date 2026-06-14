import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatBubble from '../components/ChatBubble'
import OptionButton from '../components/OptionButton'
import { QUESTIONS, STREAM_CAREERS } from '../utils/questionData'
import { createUser, saveChatResponses, getRecommendation } from '../utils/api'

function Chatbot() {
 const navigate = useNavigate()
 const [step, setStep] = useState(0) // 0: name, 1-10: questions
 const [name, setName] = useState('')
 const [email, setEmail] = useState('')
 const [userId, setUserId] = useState(null)
 const [messages, setMessages] = useState([])
 const [responses, setResponses] = useState({})
 const [streamScores, setStreamScores] = useState({
  Science: 0,
  Commerce: 0,
  Arts: 0,
  Vocational: 0
 })
 const [loading, setLoading] = useState(false)
 const messagesEndRef = useRef(null)

 const scrollToBottom = () => {
  messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
 }

 useEffect(() => {
  scrollToBottom()
 }, [messages])

 useEffect(() => {
  // Initial greeting
  setMessages([
   {
    text: '👋 Hi! I\'m your Career Guide Bot. I\'ll help you find the perfect stream for your Class 10 board exams. Let\'s start!',
    isUser: false
   },
   {
    text: 'What\'s your name?',
    isUser: false
   }
  ])
 }, [])

 const handleNameSubmit = async (e) => {
  e.preventDefault()
  if (!name.trim() || !email.trim()) {
   alert('Please enter both name and email')
   return
  }

  setMessages(prev => [...prev, { text: `My name is ${name}`, isUser: true }])
  setLoading(true)

  try {
   const user = await createUser(name, email)
   setUserId(user._id)
   setMessages(prev => [
    ...prev,
    { text: `Nice to meet you, ${name}! 😊`, isUser: false },
    { text: 'I have 10 questions to understand your interests and strengths. Let\'s begin!', isUser: false }
   ])
   setStep(1)
  } catch (error) {
   alert('Error starting quiz. Please try again.')
  } finally {
   setLoading(false)
  }
 }

 const handleOptionClick = (selectedOption) => {
  const currentQuestion = QUESTIONS[step - 1]

  // Add user message
  setMessages(prev => [...prev, { text: selectedOption, isUser: true }])

  // Find the selected option details
  const selectedOptionObj = currentQuestion.options.find(opt => opt.text === selectedOption)

  // Update responses
  setResponses(prev => ({
   ...prev,
   [currentQuestion.id]: selectedOption
  }))

  // Update stream scores
  if (selectedOptionObj) {
   setStreamScores(prev => {
    const updated = { ...prev }
    Object.keys(selectedOptionObj.streams).forEach(stream => {
     updated[stream] += selectedOptionObj.streams[stream]
    })
    return updated
   })
  }

  // Add bot response and next question or finish
  if (step < QUESTIONS.length) {
   setTimeout(() => {
    const nextQuestion = QUESTIONS[step]
    setMessages(prev => [
     ...prev,
     { text: `Great choice! 👍`, isUser: false },
     { text: nextQuestion.question, isUser: false }
    ])
    setStep(step + 1)
   }, 500)
  } else {
   // Quiz finished
   setTimeout(() => {
    finishQuiz()
   }, 500)
  }
 }

 const finishQuiz = async () => {
  setLoading(true)
  try {
   // Save responses
   await saveChatResponses(userId, responses)

   // Get recommendation
   const recommendation = await getRecommendation(userId)

   // Navigate to result page with data
   navigate('/result', {
    state: {
     userId,
     name,
     streamScores,
     streamCareers: STREAM_CAREERS,
     recommendation
    }
   })
  } catch (error) {
   alert('Error processing results. Please try again.')
   setLoading(false)
  }
 }

 const progressPercentage = (step / QUESTIONS.length) * 100

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
   <div className="max-w-2xl mx-auto px-4">
    {/* Progress Bar */}
    <div className="mb-6">
     <div className="flex justify-between items-center mb-2">
      <span className="text-sm font-semibold text-gray-700">
       {step === 0 ? 'Getting Started' : `Question ${step} of ${QUESTIONS.length}`}
      </span>
      <span className="text-sm font-semibold text-gray-700">{Math.round(progressPercentage)}%</span>
     </div>
     <div className="w-full bg-gray-300 rounded-full h-2">
      <div
       className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
       style={{ width: `${progressPercentage}%` }}
      ></div>
     </div>
    </div>

    {/* Chat Container */}
    <div className="bg-white rounded-lg shadow-xl p-6 h-96 overflow-y-auto mb-6">
     {messages.map((msg, index) => (
      <ChatBubble key={index} message={msg.text} isUser={msg.isUser} />
     ))}
     <div ref={messagesEndRef} />
    </div>

    {/* Input Area */}
    <div className="bg-white rounded-lg shadow-lg p-6">
     {step === 0 ? (
      <form onSubmit={handleNameSubmit} className="space-y-4">
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
         Your Name
        </label>
        <input
         type="text"
         value={name}
         onChange={(e) => setName(e.target.value)}
         placeholder="Enter your name"
         className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
         disabled={loading}
        />
       </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
         Your Email
        </label>
        <input
         type="email"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
         placeholder="Enter your email"
         className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
         disabled={loading}
        />
       </div>
       <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-shadow duration-200 disabled:opacity-50"
       >
        {loading ? 'Starting...' : 'Start Quiz'}
       </button>
      </form>
     ) : (
      <div className="space-y-3">
       {QUESTIONS[step - 1]?.options.map((option, index) => (
        <OptionButton
         key={index}
         option={option.text}
         onClick={handleOptionClick}
        />
       ))}
      </div>
     )}
    </div>
   </div>
  </div>
 )
}

export default Chatbot
