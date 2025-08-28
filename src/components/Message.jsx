import React from 'react'

const Message = ({ message }) => {
  return (
    <div className={`message-animation flex mb-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
      {message.sender === 'bot' && (
        <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center mr-2 flex-shrink-0">
          <i className="fas fa-robot"></i>
        </div>
      )}
      <div className={`max-w-[75%] rounded-2xl p-4 ${message.sender === 'user' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800'}`}>
        <p className="whitespace-pre-wrap">{message.text}</p>
        <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-indigo-100' : 'text-gray-500'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
      {message.sender === 'user' && (
        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center ml-2 flex-shrink-0">
          <i className="fas fa-user"></i>
        </div>
      )}
    </div>
  )
}

export default Message