import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, X, Sparkles, MessageSquare, CornerDownLeft, RefreshCw } from 'lucide-react';
import { useApp } from './AppContext.jsx';

export default function AIHelper() {
  const { setViewParams } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 What's up gamer! I am your AI Gaming Assistant. Looking for epic suggestions? Just let me know what genres, modes, or specific playstyles you like (e.g., 'I like action multiplayer shooter games')!"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef(null);

  // Auto-scroll on new message
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMessage,
          history: messages.slice(-6) // Send recent message slots to retain context
        })
      });
      const data = await res.json();
      if (data.success && data.response) {
        setIsTyping(false);
        setMessages(prev => [...prev, { sender: 'bot', text: data.response }]);
      } else {
        throw new Error(data.error || "Failed payload");
      }
    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: `Sorry adventurer! I ran into an connection glitch. If you want direct suggestions, you can explore our Action catalog like **Call of Duty: Black Ops 4** or **Battlefield 5 / V** right on the main shelf!`
      }]);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
  };

  return (
    <>
      {/* Floating Sparkles Launcher Button (Only visible when chat panel is closed) */}
      {!isOpen && (
        <button
          id="ai-assistant-toggle"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 hover:scale-110 active:scale-95 text-white p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 group border-2 border-indigo-400/35"
          title="AI Game Recommendation Assistant"
        >
          <Sparkles className="w-6 h-6 animate-pulse group-hover:rotate-12 transition-transform" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] group-hover:ml-2 text-xs font-bold uppercase tracking-widest transition-all duration-300">
            AI Suggest
          </span>
        </button>
      )}

      {/* Main AI Chat Panel */}
      {isOpen && (
        <div
          id="ai-chat-panel"
          className="fixed bottom-6 right-6 z-50 w-[340px] sm:w-[380px] max-w-[calc(100vw-32px)] h-[460px] sm:h-[500px] max-h-[calc(100vh-100px)] bg-white rounded-3xl border border-indigo-500/20 shadow-2xl flex flex-col overflow-hidden animate-in fade-in-50 slide-in-from-bottom-5 duration-300"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 px-5 py-4 flex items-center justify-between text-white border-b border-indigo-500/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center">
                <Bot className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold tracking-tight">AI Game Assistant</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-405 bg-emerald-400 rounded-full animate-ping"></span>
                  <p className="text-[10px] text-indigo-200">Online & ready to seed suggestions</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 active:scale-90 transition-all cursor-pointer"
            >
              <X className="w-5 h-5 text-indigo-250 hover:text-white" />
            </button>
          </div>

          {/* Messages Grid */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 text-xs">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-xs leading-relaxed font-medium shadow-2xs whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-700 rounded-tl-none border border-neutral-100'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 max-w-[80%] items-center">
                <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-neutral-100 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Prompt Suggestions Shelf */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-slate-50 border-t border-neutral-100 overflow-x-auto whitespace-nowrap flex gap-2 no-scrollbar">
              {[
                "Suggest Action games 💣",
                "I am looking for MMO RPGs ⚔️",
                "Any cheap keys under $20? 🏷️",
                "Best campaign storylines 📖"
              ].map((sug, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSuggestionClick(sug)}
                  className="text-[10px] font-bold px-2.5 py-1.5 bg-white border border-slate-200 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 rounded-full cursor-pointer transition-all"
                >
                  {sug}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-neutral-100 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask anything about gaming..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs pl-4 pr-3 py-3 rounded-xl border border-transparent focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-hidden transition-all text-slate-800 font-semibold"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white disabled:text-slate-400 rounded-xl transition-colors cursor-pointer shadow-sm shadow-indigo-100 shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
