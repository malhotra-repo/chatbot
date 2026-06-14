import React, { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import StreamCard from '../components/StreamCard'
import { saveFeedback } from '../utils/api'

function Result() {
 const location = useLocation()
 const navigate = useNavigate()
 const { userId, name, streamScores, streamCareers } = location.state || {}
 const [feedback, setFeedback] = useState('')
 const [rating, setRating] = useState(5)
 const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)
 const [loading, setLoading] = useState(false)

 if (!userId) {
  return (
   <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
    <div className="text-center">
     <h1 className="text-3xl font-bold text-gray-800 mb-4">No Results Found</h1>
     <p className="text-gray-600 mb-6">Please complete the quiz first.</p>
     <Link to="/chatbot" className="btn-primary inline-block">
      Start Quiz
     </Link>
    </div>
   </div>
  )
 }

 // Calculate percentages and sort streams
 const totalScore = Object.values(streamScores).reduce((a, b) => a + b, 0)
 const streamPercentages = Object.keys(streamScores).map(stream => ({
  stream,
  score: streamScores[stream],
  percentage: Math.round((streamScores[stream] / totalScore) * 100)
 }))

 const sortedStreams = streamPercentages.sort((a, b) => b.score - a.score)
 const recommendedStream = sortedStreams[0].stream

 const handleFeedbackSubmit = async (e) => {
  e.preventDefault()
  if (!feedback.trim()) {
   alert('Please enter your feedback')
   return
  }

  setLoading(true)
  try {
   await saveFeedback(userId, recommendedStream, feedback, rating)
   setFeedbackSubmitted(true)
   setFeedback('')
   setTimeout(() => setFeedbackSubmitted(false), 3000)
  } catch (error) {
   alert('Error saving feedback. Please try again.')
  } finally {
   setLoading(false)
  }
 }

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
   <div className="max-w-4xl mx-auto px-4">
    {/* Header */}
    <div className="text-center mb-12">
     <h1 className="text-4xl font-bold text-gray-800 mb-2">
      🎉 Results for {name}!
     </h1>
     <p className="text-xl text-gray-600">Your Perfect Stream Match</p>
    </div>

    {/* Recommended Stream */}
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-xl p-8 mb-8 text-center">
     <h2 className="text-3xl font-bold mb-4">Recommended Stream</h2>
     <div className="text-6xl mb-4">
      {recommendedStream === 'Science' && '🔬'}
      {recommendedStream === 'Commerce' && '📊'}
      {recommendedStream === 'Arts' && '📚'}
      {recommendedStream === 'Vocational' && '🛠️'}
     </div>
     <h3 className="text-4xl font-bold mb-2">{recommendedStream}</h3>
     <p className="text-lg mb-4">Your best match based on your answers!</p>
     <div className="inline-block bg-white text-blue-600 px-6 py-2 rounded-full font-bold text-2xl">
      {sortedStreams[0].percentage}%
     </div>
    </div>

    {/* All Streams Comparison */}
    <div className="mb-12">
     <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Stream Scores</h2>
     <div className="grid grid-cols-1 gap-4">
      {sortedStreams.map((item, index) => (
       <StreamCard
        key={index}
        stream={item.stream}
        careers={streamCareers[item.stream] || []}
        percentage={item.percentage}
       />
      ))}
     </div>
    </div>

    {/* Information Section */}
    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
     <h2 className="text-2xl font-bold text-gray-800 mb-6">About Your Recommended Stream</h2>
     <div className="space-y-6">
      {recommendedStream === 'Science' && (
       <>
        <p className="text-gray-700">
         <strong>Science Stream</strong> is ideal for students interested in understanding how the world works through observation, experimentation, and analysis.
        </p>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Subjects:</h3>
         <p className="text-gray-700">Physics, Chemistry, Biology, Mathematics</p>
        </div>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Best For:</h3>
         <p className="text-gray-700">Research, Innovation, Problem-solving, Hands-on experiments</p>
        </div>
       </>
      )}
      {recommendedStream === 'Commerce' && (
       <>
        <p className="text-gray-700">
         <strong>Commerce Stream</strong> is perfect for students with entrepreneurial spirit and interest in business, finance, and economics.
        </p>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Subjects:</h3>
         <p className="text-gray-700">Accounts, Economics, Business Studies, Mathematics</p>
        </div>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Best For:</h3>
         <p className="text-gray-700">Business management, Entrepreneurship, Finance, Marketing</p>
        </div>
       </>
      )}
      {recommendedStream === 'Arts' && (
       <>
        <p className="text-gray-700">
         <strong>Arts Stream</strong> is excellent for creative, communicative, and socially conscious students.
        </p>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Subjects:</h3>
         <p className="text-gray-700">History, Geography, Political Science, English, Psychology</p>
        </div>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Best For:</h3>
         <p className="text-gray-700">Creativity, Writing, Social Impact, Research, Teaching</p>
        </div>
       </>
      )}
      {recommendedStream === 'Vocational' && (
       <>
        <p className="text-gray-700">
         <strong>Vocational Stream</strong> offers hands-on skills training for students who prefer practical learning.
        </p>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Skills:</h3>
         <p className="text-gray-700">Electrical, Mechanical, Hospitality, Fashion, Beauty, Computing</p>
        </div>
        <div>
         <h3 className="font-bold text-gray-800 mb-2">Best For:</h3>
         <p className="text-gray-700">Hands-on learners, Skilled trades, Self-employment, Industry jobs</p>
        </div>
       </>
      )}
     </div>
    </div>

    {/* Feedback Section */}
    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
     <h2 className="text-2xl font-bold text-gray-800 mb-6">Share Your Feedback</h2>
     <form onSubmit={handleFeedbackSubmit} className="space-y-4">
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-2">
        How accurate is this recommendation? (1-5 stars)
       </label>
       <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
       >
        <option value="1">⭐ 1 - Not accurate</option>
        <option value="2">⭐⭐ 2 - Somewhat accurate</option>
        <option value="3">⭐⭐⭐ 3 - Moderate</option>
        <option value="4">⭐⭐⭐⭐ 4 - Very accurate</option>
        <option value="5">⭐⭐⭐⭐⭐ 5 - Perfectly accurate</option>
       </select>
      </div>
      <div>
       <label className="block text-sm font-medium text-gray-700 mb-2">
        Additional Comments (Optional)
       </label>
       <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Tell us what you think..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-24"
       ></textarea>
      </div>
      <button
       type="submit"
       disabled={loading}
       className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-shadow duration-200 disabled:opacity-50"
      >
       {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
      {feedbackSubmitted && (
       <p className="text-green-600 text-center font-semibold">✓ Thank you for your feedback!</p>
      )}
     </form>
    </div>

    {/* Action Buttons */}
    <div className="flex gap-4 justify-center">
     <Link
      to="/"
      className="bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-200"
     >
      Back to Home
     </Link>
     <Link
      to="/faq"
      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
     >
      Explore Resources
     </Link>
    </div>
   </div>
  </div>
 )
}

export default Result
