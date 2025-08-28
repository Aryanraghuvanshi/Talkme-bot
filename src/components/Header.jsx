import React from 'react'

export default function Header({ onClearChat, theme, onToggleTheme }) {
  return (
    <header className={`flex items-center justify-between px-6 py-4 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-100'}`}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-500 text-white font-semibold">T</div>
        <div>
          <h1 className="text-lg font-semibold">TalkMe Bot</h1>
          <p className="text-sm opacity-80">AI assistant (Gemini)</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onClearChat}
          className={`px-3 py-2 rounded-md text-sm font-medium ${theme === 'dark' ? 'bg-gray-700 text-gray-100 hover:bg-gray-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
        >
          Clear Chat
        </button>

        <button
          onClick={onToggleTheme}
          aria-label="Toggle light / dark mode"
          className={`p-2 rounded-md flex items-center justify-center ${theme === 'dark' ? 'bg-yellow-400 text-gray-900' : 'bg-gray-800 text-white'}`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            // sun icon for dark -> light
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 4.5a.75.75 0 01.75-.75h.5a.75.75 0 010 1.5h-.5A.75.75 0 0110 4.5zM10 15.25a.75.75 0 01.75-.75h.5a.75.75 0 010 1.5h-.5a.75.75 0 01-.75-.75zM4.5 10a.75.75 0 01-.75-.75v-.5a.75.75 0 011.5 0v.5A.75.75 0 014.5 10zM15.25 10a.75.75 0 01-.75-.75v-.5a.75.75 0 011.5 0v.5a.75.75 0 01-.75.75zM6.22 6.22a.75.75 0 011.06 0l.35.35a.75.75 0 01-1.06 1.06l-.35-.35a.75.75 0 010-1.06zM12.37 12.37a.75.75 0 011.06 0l.35.35a.75.75 0 01-1.06 1.06l-.35-.35a.75.75 0 010-1.06zM12.37 6.22a.75.75 0 010 1.06l-.35.35a.75.75 0 11-1.06-1.06l.35-.35a.75.75 0 011.06 0zM6.22 12.37a.75.75 0 010 1.06l-.35.35a.75.75 0 11-1.06-1.06l.35-.35a.75.75 0 011.06 0zM10 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
            </svg>
          ) : (
            // moon icon for light -> dark
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M17.293 13.293a8 8 0 11-10.586-10.586 7 7 0 0010.586 10.586z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}