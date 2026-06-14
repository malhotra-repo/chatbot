import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
 return (
  <div className="min-h-[calc(100vh-200px)] bg-gradient-to-br from-blue-50 to-indigo-100">
   <div className="max-w-6xl mx-auto px-4 py-16">
    <div className="text-center mb-12">
     <h1 className="text-5xl font-bold text-gray-800 mb-4">
      🎓 Career Guidance Chatbot
     </h1>
     <p className="text-xl text-gray-600 mb-8">
      Confused about which stream to choose after Class 10?<br />
      Let our AI guide you to the perfect path!
     </p>
     <Link
      to="/chatbot"
      className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:shadow-lg transition-shadow duration-300"
     >
      Start Your Career Quiz Now →
     </Link>
    </div>

    <div className="grid md:grid-cols-4 gap-6 my-12">
     <div className="bg-white rounded-lg shadow-lg p-6 text-center">
      <div className="text-4xl mb-4">❓</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">10 Questions</h3>
      <p className="text-gray-600">Simple questions about your interests and strengths</p>
     </div>
     <div className="bg-white rounded-lg shadow-lg p-6 text-center">
      <div className="text-4xl mb-4">🤖</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">AI Analysis</h3>
      <p className="text-gray-600">Smart algorithm analyzes your answers in real-time</p>
     </div>
     <div className="bg-white rounded-lg shadow-lg p-6 text-center">
      <div className="text-4xl mb-4">📊</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">Clear Results</h3>
      <p className="text-gray-600">Get matched with perfect stream and career options</p>
     </div>
     <div className="bg-white rounded-lg shadow-lg p-6 text-center">
      <div className="text-4xl mb-4">⚡</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">Instant</h3>
      <p className="text-gray-600">Results in just 5 minutes!</p>
     </div>
    </div>

    <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
     <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
     <div className="grid md:grid-cols-3 gap-8">
      <div className="text-center">
       <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
        1
       </div>
       <h3 className="font-bold text-gray-800 mb-2">Enter Your Details</h3>
       <p className="text-gray-600">Tell us your name and email</p>
      </div>
      <div className="text-center">
       <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
        2
       </div>
       <h3 className="font-bold text-gray-800 mb-2">Answer Questions</h3>
       <p className="text-gray-600">Complete 10 simple questions</p>
      </div>
      <div className="text-center">
       <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
        3
       </div>
       <h3 className="font-bold text-gray-800 mb-2">Get Results</h3>
       <p className="text-gray-600">See your stream recommendation!</p>
      </div>
     </div>
    </div>

    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg p-8 text-white text-center">
     <h2 className="text-3xl font-bold mb-4">Ready to find your ideal stream?</h2>
     <p className="text-lg mb-6">Join thousands of students who have found their perfect career path</p>
     <Link
      to="/chatbot"
      className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
     >
      Start Quiz Now
     </Link>
    </div>
   </div>
  </div>
 )
}

export default Home
