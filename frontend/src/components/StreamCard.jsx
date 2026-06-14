import React from 'react'

function StreamCard({ stream, careers, percentage }) {
 const streamIcons = {
  Science: '🔬',
  Commerce: '📊',
  Arts: '📚',
  Vocational: '🛠️'
 }

 return (
  <div className="bg-white rounded-lg shadow-lg p-6 mb-4">
   <div className="flex items-center mb-4">
    <span className="text-4xl mr-4">{streamIcons[stream]}</span>
    <h3 className="text-2xl font-bold text-gray-800">{stream}</h3>
   </div>
   <p className="text-gray-600 mb-4">Match Score: <span className="text-2xl font-bold text-blue-600">{percentage}%</span></p>
   <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
    <div
     className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
     style={{ width: `${percentage}%` }}
    ></div>
   </div>
   <div>
    <p className="font-semibold text-gray-800 mb-2">Career Options:</p>
    <ul className="list-disc list-inside">
     {careers.map((career, index) => (
      <li key={index} className="text-gray-700">
       {career}
      </li>
     ))}
    </ul>
   </div>
  </div>
 )
}

export default StreamCard
