import React from 'react'

function OptionButton({ option, onClick }) {
 return (
  <button
   onClick={() => onClick(option)}
   className="w-full mb-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium"
  >
   {option}
  </button>
 )
}

export default OptionButton
