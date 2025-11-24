import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot } from 'lucide-react';
import { streamGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm NeonGuide. Planning a trip to Kraków? Ask me about the weather, top sights, or your train amenities!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for API
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Create a placeholder for the model response
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      const stream = streamGeminiResponse(userMessage.text, history);
      
      let fullResponse = '';
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = fullResponse;
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-neon-400 rounded-full shadow-[0_0_20px_rgba(204,255,0,0.4)] flex items-center justify-center text-black z-50 hover:scale-110 transition-transform animate-bounce-slow"
        >
          <Sparkles size={24} fill="black" />
        </button>
      )}

      {/* Chat Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" onClick={() => setIsOpen(false)}></div>
          
          <div className="bg-dark-900 w-full sm:w-[400px] h-[80vh] sm:h-[600px] sm:rounded-3xl rounded-t-3xl flex flex-col shadow-2xl pointer-events-auto relative border border-zinc-800 overflow-hidden">
            
            {/* Header */}
            <div className="p-4 bg-dark-800 border-b border-zinc-700 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neon-400 rounded-full flex items-center justify-center">
                   <Bot size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="font-bold text-white">NeonGuide</h3>
                  <p className="text-xs text-neon-400">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-dark-700 rounded-full text-zinc-400">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-900">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-zinc-800 text-white rounded-br-none' 
                      : 'bg-neon-400 text-black rounded-bl-none font-medium'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="bg-dark-800 px-4 py-2 rounded-full flex gap-1">
                      <div className="w-2 h-2 bg-neon-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-neon-400 rounded-full animate-bounce delay-75"></div>
                      <div className="w-2 h-2 bg-neon-400 rounded-full animate-bounce delay-150"></div>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-dark-800 border-t border-zinc-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about your trip..."
                  className="flex-1 bg-dark-900 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-400 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-neon-400 text-black p-3 rounded-xl hover:bg-neon-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;