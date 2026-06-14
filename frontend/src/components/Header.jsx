import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
 return (
  <header className="bg-white shadow-md">
   <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
    <Link to="/" className="text-2xl font-bold text-blue-600">
     🎓 CareerGuide
    </Link>
    <div className="flex gap-6">
     <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
      Home
     </Link>
     <Link to="/chatbot" className="text-gray-700 hover:text-blue-600 font-medium">
      Start Quiz
     </Link>
     <Link to="/faq" className="text-gray-700 hover:text-blue-600 font-medium">
      FAQ
     </Link>
     <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium">
      About
     </Link>
    </div>
   </nav>
  </header>
 )
}

export default Header
