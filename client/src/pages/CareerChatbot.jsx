import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, MessageSquare, ArrowRight, Menu, X, ChevronRight } from 'lucide-react';

const predefinedQuestions = [
  "What are the courses available after the step of my current education?",
  "Which course suits my goal after the step of my current education?",
  "What exams should I prepare for the specific course?",
  "Which field has more career opportunities regarding my goal?",
  "Can you suggest some top colleges for my chosen course?",
  "What skills are required for my desired career path?",
  "How can I improve my chances of getting into a good college?",
  "What are the latest trends in the job market for my field of interest?"
];

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { 
      sender: "bot", 
      text: "Hello! I'm your AI Career Guide. Tell me about your educational background and your dream career, or pick a question from the left to get started!" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Mobile toggle
  
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

const sendMessage = async (textOverride = null) => {
  const textToSend = textOverride || input;
  if (!textToSend.trim()) return;

  // Add User Message
  const newMessage = { sender: "user", text: textToSend };
  setMessages((prev) => [...prev, newMessage]);
  setInput("");
  setIsTyping(true);

  try {
    // CALL BACKEND → GROQ API
    const res = await fetch("http://localhost:4000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: textToSend })
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: data.reply }
    ]);

  } catch (err) {
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "Error: Unable to reach the AI server." }
    ]);
  }

  setIsTyping(false);
};


  return (
    <div className="flex h-screen bg-slate-950 text-gray-100 font-sans overflow-hidden relative">

      {/* --- MOBILE SIDEBAR TOGGLE --- */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden absolute top-4 left-4 z-50 p-2 bg-slate-800 rounded-lg text-white"
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* --- LEFT SIDEBAR (Questions) --- */}
      <div className={`
        fixed md:relative z-40 h-full w-72 bg-slate-900/95 backdrop-blur-xl border-r border-white/5 transition-transform duration-300 ease-in-out flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-80'}
      `}>
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles size={18} className="text-white" />
          </div>
          <h2 className="font-bold text-lg tracking-wide">Career<span className="text-blue-400">AI</span></h2>
        </div>

        {/* Questions List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Suggested Questions</h3>
          {predefinedQuestions.map((q, index) => (
            <button
              key={index}
              onClick={() => {
                sendMessage(q);
                if(window.innerWidth < 768) setIsSidebarOpen(false); // Close on mobile after click
              }}
              className="w-full text-left p-3 rounded-xl text-sm text-slate-300 hover:bg-white/5 hover:text-blue-300 transition-all duration-200 group border border-transparent hover:border-white/5 flex items-start gap-3"
            >
              <MessageSquare size={16} className="mt-0.5 shrink-0 opacity-50 group-hover:opacity-100 group-hover:text-blue-400 transition-opacity" />
              <span className="line-clamp-2">{q}</span>
            </button>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5 bg-slate-900/50">
          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200 flex gap-2">
            <Bot size={16} className="shrink-0" />
            <p>AI can make mistakes. Verify important career details.</p>
          </div>
        </div>
      </div>

      {/* --- MAIN CHAT AREA --- */}
      <div className="flex-1 flex flex-col relative bg-gradient-to-b from-slate-950 to-slate-900">
        
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-center md:justify-between px-6 bg-slate-950/50 backdrop-blur-md z-10">
          <div className="hidden md:block"></div> {/* Spacer */}
          <h1 className="font-semibold text-slate-200 flex items-center gap-2">
            <Bot size={20} className="text-blue-500" />
            Guidance Assistant
          </h1>
          <div className="w-6"></div> {/* Spacer */}
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar scroll-smooth">
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex gap-4 max-w-4xl mx-auto ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {/* Bot Avatar */}
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20 mt-1">
                  <Bot size={18} className="text-white" />
                </div>
              )}

              {/* Message Bubble */}
              <div className={`
                relative px-6 py-4 rounded-2xl text-sm md:text-base leading-relaxed shadow-md max-w-[85%] md:max-w-[75%]
                ${msg.sender === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-sm' 
                  : 'bg-slate-800/80 border border-white/5 text-slate-200 rounded-tl-sm'
                }
              `}>
                <div
                  className="whitespace-pre-line"
                  dangerouslySetInnerHTML={{
                    __html: msg.text.replace(/\n/g, "<br>")
                  }}
                />
              </div>


              {/* User Avatar */}
              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0 border border-white/10 mt-1">
                  <User size={18} className="text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-4 max-w-4xl mx-auto justify-start">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mt-1">
                <Bot size={18} className="text-white" />
              </div>
              <div className="bg-slate-800/80 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
          
          {/* Invisible element to scroll to */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-slate-950 border-t border-white/5">
          <div className="max-w-4xl mx-auto relative">
            <input
              type="text"
              className="w-full bg-slate-900/50 border border-white/10 text-white rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 placeholder-slate-500 transition-all shadow-lg"
              placeholder="Ask about your career path..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              className={`
                absolute right-2 top-2 p-2 rounded-full transition-all duration-200
                ${input.trim() && !isTyping 
                  ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/30' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
              `}
            >
              <ArrowRight size={20} />
            </button>
          </div>
          <p className="text-center text-xs text-slate-600 mt-3">
            Powered by Groq API • AI Career Guidance System
          </p>
        </div>

      </div>
    </div>
  );
}