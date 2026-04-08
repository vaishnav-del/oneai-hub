import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User, Loader2 } from 'lucide-react';

const ChatAI = () => {
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hello! I am your AI assistant. How can I help you today?' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Get active user from local storage
  const user = JSON.parse(localStorage.getItem('oneai_user'));

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/chat', { 
        text: userMessage,
        user_id: user?.id // PASS USER ID
      });
      setMessages((prev) => [...prev, { role: 'bot', text: response.data.result }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Error connecting to the AI brain.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <header className="mb-6">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Bot className="text-blue-500" size={32} />
          Chat Assistant
        </h2>
        <p className="text-gray-400 mt-1">Hello {user?.username || 'Guest'}! Chat naturally with the AI.</p>
      </header>

      <div className="flex-1 bg-card border border-gray-800 rounded-2xl flex flex-col overflow-hidden shadow-xl">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-blue-500/20 text-blue-400'}`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`px-5 py-3 rounded-2xl max-w-[80%] whitespace-pre-wrap ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-gray-800 text-gray-200 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-blue-500/20 text-blue-400">
                <Bot size={20} />
              </div>
              <div className="px-5 py-3 rounded-2xl bg-gray-800 text-gray-200 rounded-tl-none flex items-center gap-2">
                <Loader2 className="animate-spin text-blue-500" size={16} /> Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-gray-900/50 border-t border-gray-800">
          <form onSubmit={handleSend} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-gray-800 border-none outline-none text-white px-5 py-4 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:text-gray-500"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center disabled:opacity-50 transition-colors shadow-lg shadow-blue-500/20"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatAI;