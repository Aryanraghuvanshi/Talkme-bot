import { useState, useEffect } from 'react'
import Header from './components/Header'
import ChatContainer from './components/ChatContainer'
import InputArea from './components/InputArea'


// Function to interact with Google's Gemini API
const callGeminiAPI = async (prompt) => {
  try {
    // Using Google's Generative AI JavaScript SDK
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    
    // Initialize the Google Generative AI instance with API key from environment
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
    
    // Get the generative model (using Gemini Pro for text)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    
    // Generate content from the prompt
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Return the generated text
    return response.text();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get response from Gemini API. Please check your API key.");
  }
};

function App() {
  // State for theme (light / dark)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('tm_theme')
    if (saved) return saved
    // respect system preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    localStorage.setItem('tm_theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))

  // State for managing chat messages
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hi there! I'm TalkMe Bot, your personal AI assistant powered by Google's Gemini. How can I help you today?", 
      sender: "bot",
      timestamp: new Date()
    }
  ])
  
  // State for loading indicator
  const [isLoading, setIsLoading] = useState(false);

  // Function to handle sending messages
  const handleSendMessage = async (inputText) => {
    if (inputText.trim() === "" || isLoading) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: "user",
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    // Get bot response from Gemini API
    try {
      const response = await callGeminiAPI(inputText);
      
      const botMessage = {
        id: messages.length + 2,
        text: response,
        sender: "bot",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);
      
      const errorMessage = {
        id: messages.length + 2,
        text: error.message || "Sorry, I'm having trouble connecting to the Gemini API. Please check your API key.",
        sender: "bot",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to clear chat history
  const clearChat = () => {
    setMessages([
      { 
        id: 1, 
        text: "Hi there! I'm TalkMe Bot, your personal AI assistant powered by Google's Gemini. How can I help you today?", 
        sender: "bot",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className={`min-h-screen py-8 px-4 theme-transition ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-900'}`}>
      <div className={`max-w-4xl mx-auto rounded-2xl shadow-lg overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <Header onClearChat={clearChat} theme={theme} onToggleTheme={toggleTheme} />
        <ChatContainer messages={messages} isLoading={isLoading} theme={theme} />
        <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} theme={theme}  />
      </div>
    </div>
  )
}

export default App