import React from 'react'
import { Link } from 'react-router-dom'

function About() {
 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
   <div className="max-w-4xl mx-auto px-4">
    <div className="text-center mb-12">
     <h1 className="text-4xl font-bold text-gray-800 mb-4">
      About Career Guidance Chatbot
     </h1>
     <p className="text-xl text-gray-600">Helping students make informed decisions about their future</p>
    </div>

    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
     <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
     <p className="text-gray-700 text-lg leading-relaxed">
      Career Guidance Chatbot is dedicated to helping Class 10 students navigate one of the most important decisions
      of their academic life. We understand the confusion and pressure students face when choosing between Science,
      Commerce, Arts, and Vocational streams. Our AI-powered tool provides personalized guidance based on individual
      interests, strengths, and career aspirations.
     </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8 mb-8">
     <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Why We Started</h2>
      <p className="text-gray-700">
       Many students struggle with stream selection without proper guidance. We created this chatbot to provide
       accurate, unbiased recommendations based on educational research and career counseling principles.
      </p>
     </div>

     <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🤝 Our Approach</h2>
      <p className="text-gray-700">
       We combine AI analysis with educational expertise to understand your unique profile. Our algorithm
       considers your interests, strengths, academic performance, and career goals to provide personalized
       recommendations.
      </p>
     </div>
    </div>

    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
     <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
     <div className="space-y-6">
      <div className="flex gap-4">
       <div className="flex-shrink-0">
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
         1
        </div>
       </div>
       <div>
        <h3 className="font-bold text-gray-800 mb-2">Data Collection</h3>
        <p className="text-gray-700">
         We gather information about your interests, hobbies, favorite subjects, and strengths through 10
         carefully designed questions.
        </p>
       </div>
      </div>

      <div className="flex gap-4">
       <div className="flex-shrink-0">
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
         2
        </div>
       </div>
       <div>
        <h3 className="font-bold text-gray-800 mb-2">Intelligent Analysis</h3>
        <p className="text-gray-700">
         Our algorithm analyzes your responses in real-time, scoring each answer to determine your alignment
         with different streams.
        </p>
       </div>
      </div>

      <div className="flex gap-4">
       <div className="flex-shrink-0">
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
         3
        </div>
       </div>
       <div>
        <h3 className="font-bold text-gray-800 mb-2">Personalized Results</h3>
        <p className="text-gray-700">
         We provide detailed results showing your match percentage for each stream, along with career options
         and next steps.
        </p>
       </div>
      </div>

      <div className="flex gap-4">
       <div className="flex-shrink-0">
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
         4
        </div>
       </div>
       <div>
        <h3 className="font-bold text-gray-800 mb-2">Continuous Learning</h3>
        <p className="text-gray-700">
         Your feedback helps us improve our recommendations and make the tool better for future students.
        </p>
       </div>
      </div>
     </div>
    </div>

    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
     <h2 className="text-3xl font-bold text-gray-800 mb-6">The Four Streams</h2>
     <div className="grid md:grid-cols-2 gap-6">
      <div>
       <h3 className="text-2xl font-bold text-gray-800 mb-3">🔬 Science</h3>
       <p className="text-gray-700 mb-4">
        For students interested in exploration, innovation, and understanding natural phenomena. Leads to careers
        in engineering, medicine, research, and technology.
       </p>
       <p className="text-sm text-gray-600">
        <strong>Subjects:</strong> Physics, Chemistry, Biology, Mathematics
       </p>
      </div>

      <div>
       <h3 className="text-2xl font-bold text-gray-800 mb-3">📊 Commerce</h3>
       <p className="text-gray-700 mb-4">
        For entrepreneurial and business-minded students. Leads to careers in finance, business management, and
        entrepreneurship.
       </p>
       <p className="text-sm text-gray-600">
        <strong>Subjects:</strong> Economics, Business Studies, Accounts, Mathematics
       </p>
      </div>

      <div>
       <h3 className="text-2xl font-bold text-gray-800 mb-3">📚 Arts</h3>
       <p className="text-gray-700 mb-4">
        For creative and socially conscious students. Leads to careers in teaching, law, media, government, and
        humanities.
       </p>
       <p className="text-sm text-gray-600">
        <strong>Subjects:</strong> History, Geography, Political Science, English, Psychology
       </p>
      </div>

      <div>
       <h3 className="text-2xl font-bold text-gray-800 mb-3">🛠️ Vocational</h3>
       <p className="text-gray-700 mb-4">
        For hands-on learners. Leads to careers in skilled trades, small businesses, and specialized industries.
       </p>
       <p className="text-sm text-gray-600">
        <strong>Skills:</strong> Electrical, Mechanical, Hospitality, Fashion, Beauty, IT
       </p>
      </div>
     </div>
    </div>

    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg p-8 text-center">
     <h2 className="text-3xl font-bold mb-4">Ready to Discover Your Perfect Stream?</h2>
     <p className="text-lg mb-6">Join thousands of students making informed career decisions</p>
     <Link
      to="/chatbot"
      className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
     >
      Start Your Quiz Today
     </Link>
    </div>

    <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
     <h2 className="text-2xl font-bold text-gray-800 mb-6">Disclaimer</h2>
     <p className="text-gray-700 mb-4">
      This tool is designed to provide guidance and recommendations based on your responses. However, it should not be
      considered as professional career counseling. We recommend:
     </p>
     <ul className="list-disc list-inside space-y-2 text-gray-700">
      <li>Discussing results with your parents and teachers</li>
      <li>Consulting with your school's career counselor</li>
      <li>Considering your actual academic performance and interests</li>
      <li>Researching different career options thoroughly</li>
      <li>Making your final decision after careful consideration</li>
     </ul>
    </div>
   </div>
  </div>
 )
}

export default About
