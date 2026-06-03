import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, MessageSquareCode, Sparkles } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { 
      sender: 'ai', 
      text: 'Hello! I am your EduGuide AI Assistant. 🚀 Feel free to ask me anything about stream selections, entrance exams, or career roadmaps!' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const predefinedPrompts = [
    "What stream should I select?",
    "Suggest career roadmaps",
    "What is JEE Advanced date?",
    "How to analyze cutoffs?"
  ];

  const responseMap = {
    "what stream should i select?": "Taking our Stream Assessment Quiz is the best starting point! It analyzes your interests, quantitative scores, and personality before rendering a comprehensive Radar chart analysis outlining Science, Commerce, and Humanities percentages.",
    "suggest career roadmaps": "EduGuide features timeline roadmaps detailing Class 11/12 electives, degree levels, critical software tools, and direct internships. Popular paths include: AI & ML Engineers, Investment Bankers, and UI/UX Designers.",
    "what is jee advanced date?": "JEE Advanced is scheduled for June 8, 2026. You can track your study targets, syllabus breakdowns, and a live day countdown inside our dedicated Entrance Exams Portal!",
    "how to analyze cutoffs?": "Head over to our College Cutoffs Page! You can slide rank boundaries, select quota filters (General, OBC, SC/ST), and see 5-year trend line graphs alongside a predictive admission probability meter."
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const cleanText = text.toLowerCase().trim().replace(/[?.]/g, "");
      let aiResponse = "That is an excellent career query! I recommend exploring our interactive Student Dashboard to review customized recommendations matching your target industry, or scheduling a booking session with our experts.";

      if (responseMap[cleanText]) {
        aiResponse = responseMap[cleanText];
      } else if (cleanText.includes("counsel") || cleanText.includes("expert") || cleanText.includes("booking")) {
        aiResponse = "You can schedule direct counseling video chats in our Stream Selection panel! Our expert advisors specialize in high school navigation, career pivoting, and scholarship structures.";
      } else if (cleanText.includes("salary") || cleanText.includes("pay")) {
        aiResponse = "Each career roadmap includes a dynamic Recharts Salary Trajectory line chart showing entry, mid-tier, and principal lead salary averages over 10+ years.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Expanded Chat Window */}
      {isOpen && (
        <GlassCard 
          className="w-[360px] sm:w-[400px] h-[500px] mb-4 flex flex-col border border-brand-indigo/30 shadow-2xl animate-fade-in"
          hoverEffect={false}
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan text-white flex items-center justify-between shadow">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white animate-bounce" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm tracking-tight flex items-center gap-1">
                  EduGuide AI <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                </h3>
                <span className="text-[10px] text-cyan-200">Online & Ready to Guide</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:bg-white/10 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-brand-darker/60 flex flex-col">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'ai'
                    ? 'bg-white dark:bg-brand-slateLight text-slate-800 dark:text-slate-200 rounded-tl-none self-start border border-slate-100 dark:border-white/5'
                    : 'bg-gradient-to-r from-brand-indigo to-brand-purple text-white rounded-tr-none self-end'
                }`}
              >
                {msg.text}
              </div>
            ))}
            
            {/* Simulated Typing Indicator */}
            {isTyping && (
              <div className="bg-white dark:bg-brand-slateLight text-slate-800 dark:text-slate-200 rounded-2xl rounded-tl-none p-3 text-sm self-start flex items-center gap-1 shadow-sm border border-slate-100 dark:border-white/5">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Predefined Prompts Slider */}
          <div className="px-4 py-2 border-t border-slate-100 dark:border-white/5 bg-white dark:bg-brand-dark flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-thin">
            {predefinedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-brand-indigo/10 text-brand-indigo dark:text-brand-cyan hover:bg-brand-indigo hover:text-white dark:hover:bg-brand-cyan/20 transition-all border border-brand-indigo/10"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 border-t border-slate-100 dark:border-white/5 bg-white dark:bg-brand-dark flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-brand-slateLight/30 text-sm focus:outline-none focus:border-brand-purple dark:text-white"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-brand-indigo text-white shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </GlassCard>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-cyan text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-brand-purple/40 border border-white/20 group relative"
        aria-label="Ask Career AI"
      >
        {isOpen ? <X className="w-6 h-6 animate-spin-once" /> : <Bot className="w-6 h-6 animate-bounce" />}
        
        {/* Tooltip */}
        {!isOpen && (
          <span className="absolute right-16 bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl border border-slate-800">
            Ask Career AI ✨
          </span>
        )}
      </button>

    </div>
  );
};
