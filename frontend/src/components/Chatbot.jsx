import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I am your Workforce AI assistant. How can I help you find a job today?", isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, isBot: false }]);
    setInput('');
    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "I'm looking for the best jobs matching your request. One moment please...", isBot: true }]);
    }, 1000);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-24 bg-primary-500 text-white p-4 rounded-full shadow-2xl z-40 md:bottom-6 hover:scale-110 transition-transform"
      >
        <MessageSquare size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col md:inset-auto md:right-6 md:bottom-24 md:w-96 md:h-[500px] md:rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="bg-primary-600 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2 font-bold">
                <Sparkles size={20} />
                <span>Workforce AI</span>
              </div>
              <button onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-slate-900">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    msg.isBot
                      ? 'bg-white/10 text-white self-start'
                      : 'bg-primary-500 text-white self-end'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-800 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none"
              />
              <button
                onClick={handleSend}
                className="bg-primary-500 p-3 rounded-xl text-white"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
