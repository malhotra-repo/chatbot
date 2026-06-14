import React from 'react'

function ChatBubble({ message, isUser }) {
 return (
  <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fadeIn`}>
   <div
    className={`max-w-xs px-4 py-2 rounded-lg ${isUser
      ? 'bg-blue-600 text-white rounded-br-none'
      : 'bg-gray-200 text-gray-800 rounded-bl-none'
     }`}
   >
    <p className="text-sm">{message}</p>
   </div>
  </div>
 )
}

export default ChatBubble
