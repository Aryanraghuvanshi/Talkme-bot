import React, { useState, useRef } from 'react'

const InputArea = ({ onSendMessage, isLoading, theme }) => {
  const [inputText, setInputText] = useState("")
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputText.trim() === "") return
    
    onSendMessage(inputText)
    setInputText("")
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="border-t border-gray-200 p-4 bg-white">
      <form onSubmit={handleSubmit} className="flex items-center">
        <div className="relative flex-grow">
          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            className={`w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none ${theme === 'dark'? "text-white bg-gray-600" : "text-black bg-slate-100"} `}
            rows="1"
            style={{ minHeight: '48px', maxHeight: '120px' }}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            disabled={isLoading}
            title='click to search'
            className="absolute right-4 bottom-5 bg-primary hover:bg-secondary text-white p-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </form>
      <p className="text-xs text-gray-500 mt-2 text-center">
        Powered by Google's Gemini AI • Ask me anything!
      </p>
    </div>
  )
}

export default InputArea