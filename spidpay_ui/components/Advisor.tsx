
import React, { useState, useRef, useEffect } from 'react';
import { getFinancialAdvice } from '../services/gemini';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

const Advisor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: "Hello Alex! I'm your SpidPay AI Advisor. I can analyze your simulated transactions, suggest savings strategies, or answer questions about your demo account. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      // Pass a simplified mock history
      const history = "User has $12,450 balance. Recent large transaction: Salary $4,500. Regular spending on Netflix, Amazon.";
      const response = await getFinancialAdvice(history, userMsg);
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble connecting to the brain center. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-250px)] flex flex-col">
       <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 mb-4 overflow-hidden flex flex-col">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
             {messages.map((msg, i) => (
               <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white' 
                      : 'bg-slate-100 text-slate-800'
                  }`}>
                    {msg.content}
                  </div>
               </div>
             ))}
             {isTyping && (
               <div className="flex justify-start">
                  <div className="bg-slate-100 p-4 rounded-3xl flex gap-1">
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
               </div>
             )}
          </div>
          
          <div className="p-4 border-t border-slate-100">
             <form onSubmit={handleSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your spending or financial goals..."
                  className="flex-1 p-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-[#FFB3C7]"
                />
                <button 
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center hover:bg-slate-800 transition-colors shadow-lg"
                >
                  <svg className="w-6 h-6 rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                </button>
             </form>
          </div>
       </div>
       <div className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest px-8">
         Note: SpidPay AI uses simulated data only. No professional advice is provided.
       </div>
    </div>
  );
};

export default Advisor;
