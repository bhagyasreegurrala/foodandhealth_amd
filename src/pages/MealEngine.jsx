import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Zap, Sparkles, ChevronRight, ArrowRight, Brain, Clock, DollarSign, List, LayoutDashboard, Camera, MessageSquare, Search, LogOut } from 'lucide-react';

const MealEngine = () => {
    const navigate = useNavigate();
    const [goal, setGoal] = useState('Weight Loss');
    const [time, setTime] = useState('Lunch');
    const [budget, setBudget] = useState('Economy');
    const [isGenerating, setIsGenerating] = useState(false);
    const [recommendation, setRecommendation] = useState(null);

    const generateMeal = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setRecommendation({
                title: "Zesty Quinoa & Roasted Salmon Atelier",
                why: "This meal correlates with your Weight Loss goal by providing high-thermogenic protein and slow-release complex carbohydrates. It keeps your insulin stable while providing the essential Omega-3s for muscle recovery.",
                ingredients: ["3oz Atlantic Salmon", "1/2 cup Quinoa", "Fresh Spinach", "Lemon Zest", "1 tsp Olive Oil"],
                alternatives: "Replace Salmon with Firm Tofu for a plant-based economy version.",
                time: "15 mins",
                budget: "$8.50"
            });
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="flex min-h-screen bg-[#FFFDFB]">
            {/* Sidebar */}
            <aside className="w-80 bg-white border-r border-slate-100 px-8 py-12 flex flex-col fixed h-full shadow-sm">
                <div className="flex items-center gap-3 mb-16 px-2">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white rotate-12 shadow-lg shadow-primary/30">
                        <Utensils size={24} />
                    </div>
                    <span className="text-2xl font-serif font-black tracking-tight text-secondary">
                    NutriSmart<span className="text-primary">.</span>
                    </span>
                </div>

                <nav className="flex-1 space-y-4">
                    <SidebarLink icon={<LayoutDashboard size={22} />} label="Vitals" onClick={() => navigate('/dashboard')} />
                    <SidebarLink icon={<Utensils size={22} />} label="Meal Engine" active onClick={() => navigate('/meals')} />
                    <SidebarLink icon={<Camera size={22} />} label="Food Scanner" onClick={() => navigate('/scan')} />
                    <SidebarLink icon={<MessageSquare size={22} />} label="Nutritionist AI" onClick={() => navigate('/chat')} />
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
                <div className="max-w-5xl mx-auto">
                    <div className="mb-16">
                        <h1 className="text-6xl font-serif font-black text-secondary mb-4">Gourmet Engine</h1>
                        <p className="text-slate-500 font-medium italic tracking-wide">Design your nutrition. High-performance fuel for your lifestyle.</p>
                    </div>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Configuration Panel */}
                <div className="lg:col-span-1 space-y-10">
                    <ConfigGroup label="Primary Objective" value={goal} set={setGoal} options={['Weight Loss', 'Muscle Gain', 'Maintenance']} />
                    <ConfigGroup label="Time of Day" value={time} set={setTime} options={['Breakfast', 'Lunch', 'Dinner']} />
                    <ConfigGroup label="Budget Strategy" value={budget} set={setBudget} options={['Economy', 'Standard', 'Premium']} />
                    
                    <button 
                        onClick={generateMeal}
                        className="btn-primary w-full h-20 text-lg shadow-2xl shadow-primary/30"
                        disabled={isGenerating}
                    >
                        {isGenerating ? "Cooking..." : "Generate Concept"}
                    </button>
                </div>

                {/* Output Panel */}
                <div className="lg:col-span-2">
                    <AnimatePresence mode="wait">
                        {recommendation ? (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-10"
                            >
                                <div className="glass-card bg-secondary text-white border-none p-12 rounded-[60px]">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Zap className="text-accent" />
                                        <span className="text-xs font-black uppercase tracking-widest text-white/50">Optimal Selection</span>
                                    </div>
                                    <h2 className="text-5xl font-serif font-black mb-8 leading-tight">{recommendation.title}</h2>
                                    
                                    <div className="grid grid-cols-2 gap-6 mb-10">
                                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl">
                                            <Clock className="text-accent" size={20} />
                                            <span className="font-bold text-sm tracking-wide">{recommendation.time}</span>
                                        </div>
                                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl">
                                            <DollarSign className="text-accent" size={20} />
                                            <span className="font-bold text-sm tracking-wide">{recommendation.budget} (Est.)</span>
                                        </div>
                                    </div>

                                    <div className="p-8 bg-white/5 rounded-[40px] border border-white/5">
                                        <div className="flex items-center gap-3 mb-4">
                                            <Brain className="text-primary" />
                                            <h4 className="text-sm font-black uppercase tracking-widest text-primary">The Logic</h4>
                                        </div>
                                        <p className="text-white/80 font-medium leading-relaxed italic">
                                            "{recommendation.why}"
                                        </p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="glass-card">
                                        <h3 className="text-2xl font-serif font-black mb-6">Ingredients</h3>
                                        <ul className="space-y-4">
                                            {recommendation.ingredients.map((ing, i) => (
                                                <li key={i} className="flex items-center gap-3 font-bold text-secondary">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                                    {ing}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="glass-card bg-accent/20 border-accent/30">
                                        <h3 className="text-2xl font-serif font-black mb-4">Smart Swap</h3>
                                        <p className="text-secondary/70 font-medium leading-relaxed mb-6">
                                            {recommendation.alternatives}
                                        </p>
                                        <div className="flex items-center gap-2 text-primary font-bold">
                                            <Sparkles size={18} />
                                            <span>Healthy Alternative Logged</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="glass-card h-full min-h-[500px] flex flex-col items-center justify-center text-center p-16 rounded-[60px] bg-slate-50 border-none">
                                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-slate-100 mb-8">
                                    <Utensils size={40} />
                                </div>
                                <h3 className="text-3xl font-serif font-black mb-4">Awaiting Parameters</h3>
                                <p className="text-slate-400 font-medium italic max-w-sm">
                                    Configure your goals and constraints on the left to see your personalized gourmet menu.
                                </p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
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

const ConfigGroup = ({ label, value, set, options }) => (
    <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">{label}</p>
        <div className="space-y-3">
            {options.map(opt => (
                <button 
                    key={opt}
                    onClick={() => set(opt)}
                    className={`w-full p-5 rounded-3xl text-left font-bold transition-all flex items-center justify-between border-2 ${
                        value === opt ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 hover:border-slate-200 text-slate-400'
                    }`}
                >
                    {opt}
                    {value === opt && <div className="w-2 h-2 rounded-full bg-primary"></div>}
                </button>
            ))}
        </div>
    </div>
);

export default MealEngine;
