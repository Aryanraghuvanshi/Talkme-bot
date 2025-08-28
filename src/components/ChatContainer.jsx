import React, { useEffect, useRef } from 'react'
import Message from './Message'

const ChatContainer = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="chat-container overflow-y-auto p-4 md:p-6">
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}
      
      {isLoading && (
        <div className="flex mb-4 justify-start">
          <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center mr-2">
            <i className="fas fa-robot"></i>
          </div>
          <div className="bg-gray-100 text-gray-800 rounded-2xl p-4">
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  )
}

export default ChatContainer