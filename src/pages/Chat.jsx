import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Sparkles, Plus, LayoutDashboard, Utensils, Camera, MessageSquare, Search, LogOut } from 'lucide-react';

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to the NutriSmart Atelier. How can I refine your palate today?", isAi: true }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, isAi: false };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // MOCKED FOR LOCAL PREVIEW (Swap back to real AI Call later)
    setTimeout(() => {
      const aiMsg = { 
        id: Date.now() + 1, 
        text: "An exquisite request. To harmonize your nutrition today, I would recommend a light sea bass with charred asparagus. Shall I provide the recipe?", 
        isAi: true 
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-[#FFFDFB]">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-slate-100 px-8 py-12 flex flex-col fixed h-full shadow-sm">
        <div className="flex items-center gap-3 mb-16 px-2">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white rotate-12 shadow-lg shadow-primary/20">
                <Utensils size={24} />
            </div>
            <span className="text-2xl font-serif font-black tracking-tight text-secondary">
              NutriSmart<span className="text-primary">.</span>
            </span>
        </div>

        <nav className="flex-1 space-y-4">
          <SidebarLink icon={<LayoutDashboard size={22} />} label="Vitals" onClick={() => navigate('/dashboard')} />
          <SidebarLink icon={<Utensils size={22} />} label="Meal Engine" onClick={() => navigate('/meals')} />
          <SidebarLink icon={<Camera size={22} />} label="Food Scanner" onClick={() => navigate('/scan')} />
          <SidebarLink icon={<MessageSquare size={22} />} label="Nutritionist AI" active onClick={() => navigate('/chat')} />
          <SidebarLink 
            icon={<Search size={22} />} 
            label="Nearby Eats" 
            onClick={() => navigate('/dashboard')}
          />
        </nav>

        <div className="pt-10 border-t border-slate-100">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-4 px-4 py-3 rounded-2xl w-full text-slate-400 hover:text-primary transition-all font-bold"
          >
            <LogOut size={20} />
            <span>Leave Session</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-80 p-16">
        <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-120px)]">
      <div className="flex items-center gap-6 mb-12">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary rotate-12 shadow-inner">
          <Sparkles size={28} />
        </div>
        <div>
          <h1 className="text-4xl font-serif font-black text-secondary">The Nutritionist</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Gourmet AI Companion</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 bg-white border border-slate-100 rounded-[40px] overflow-hidden mb-10 shadow-xl shadow-slate-100/50 flex flex-col p-8 space-y-8">
        <div className="flex-1 overflow-y-auto space-y-8 pr-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.isAi ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`flex gap-4 max-w-[75%] ${msg.isAi ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ${
                    msg.isAi ? 'bg-secondary text-white' : 'bg-primary text-white'
                  }`}>
                    {msg.isAi ? <Sparkles size={18} /> : <User size={18} />}
                  </div>
                  <div className={`p-6 rounded-[30px] font-medium leading-relaxed ${
                    msg.isAi 
                      ? 'bg-slate-50 text-secondary rounded-tl-none border border-slate-100' 
                      : 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20'
                  }`}>
                    <p className="text-sm md:text-base">{msg.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isTyping && (
            <div className="flex justify-start">
               <div className="bg-slate-50 p-6 rounded-[30px] rounded-tl-none border border-slate-100 flex gap-2">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border border-slate-100 rounded-full p-3 flex items-center gap-2 shadow-2xl shadow-slate-200/50">
           <button className="text-slate-300 hover:text-primary p-4 transition-colors"><Plus size={24} /></button>
           <input 
             type="text" 
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === 'Enter' && handleSend()}
             placeholder="Discuss your nutrition with AI..."
             className="flex-1 bg-transparent border-none outline-none py-4 text-secondary font-bold placeholder:text-slate-300 tracking-wide"
           />
           <button 
             onClick={handleSend}
             className="bg-secondary text-white w-14 h-14 rounded-full flex items-center justify-center hover:bg-primary transition-all disabled:opacity-50 shadow-lg"
             disabled={!input.trim()}
           >
             <Send size={22} />
           </button>
      </div>
      </div>
      </main>
    </div>
  );
};

const SidebarLink = ({ icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-6 py-4 rounded-full transition-all duration-300 font-bold w-full ${
    active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-primary hover:bg-primary/5'
  }`}>
    {icon}
    <span className="uppercase tracking-widest text-[10px]">{label}</span>
  </button>
);

export default Chat;
