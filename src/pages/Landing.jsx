import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap, Brain, Sparkles, Utensils, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#FFFDFB]">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white rotate-12 shadow-lg shadow-primary/30">
              <Utensils size={24} />
            </div>
            <span className="text-2xl font-serif font-black tracking-tight text-secondary">
              NutriSmart<span className="text-primary">.</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <Link to="/#process" className="text-sm font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors">Process</Link>
            <Link to="/dashboard" className="btn-primary py-3 px-8 text-sm text-white">Enter Atelier</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-700 px-4 py-2 rounded-full mb-8">
                <Sparkles size={16} className="text-primary" />
                <span className="text-xs font-black uppercase tracking-widest">AI-Powered Nutrition</span>
            </div>
            <h1 className="text-7xl lg:text-8xl font-serif font-black leading-none text-secondary mb-8">
              Savor Every <span className="italic text-primary">Bite</span>, Track Every <span className="italic text-primary">Goal</span>
            </h1>
            <p className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
              Elevate your eating habits with artificial intelligence. Snap a photo, get insights, and nourish your body like a gourmet chef.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/dashboard" className="btn-primary text-lg px-12 group">
                Cook Your Future <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-3 p-4 font-bold text-secondary hover:text-primary transition-colors"
              >
                <div className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center">
                    <CheckCircle2 size={20} />
                </div>
                View Demo
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* The Generated Image */}
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl shadow-slate-200">
                <img 
                    src="/gourmet_healthy_dish_1776766542567.png" 
                    alt="Gourmet Dish" 
                    className="w-full aspect-[4/5] object-cover"
                />
            </div>
            
            {/* Floating Stats */}
            <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-10 -right-10 z-20 glass-card p-6 bg-white/95 border-none"
            >
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nutrients</p>
                        <p className="text-xl font-serif font-black">98% Clean</p>
                    </div>
                </div>
            </motion.div>

            <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-6 -left-10 z-20 glass-card p-6 bg-white/95 border-none"
            >
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200"></div>)}
                    </div>
                    <div>
                        <p className="text-xs font-bold font-serif">12k+ Foodies Joined</p>
                    </div>
                </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={<Brain className="text-primary" />}
              title="Smart Coaching"
              description="Our AI understands your unique metabolism and suggests meals that keep you energized."
            />
            <FeatureCard 
              icon={<Zap className="text-primary" />}
              title="Instant Vision"
              description="Snap a photo on your phone. Get a complete caloric and macro breakdown in 2 seconds."
            />
            <FeatureCard 
              icon={<Sparkles className="text-primary" />}
              title="Health Scoring"
              description="A Gamified approach to nutrition. Watch your score rise as you make better choices."
            />
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="group text-center flex flex-col items-center">
    <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-8 border border-slate-100 group-hover:scale-110 group-hover:bg-primary/5 transition-all duration-500 text-slate-400 group-hover:text-primary">
      {icon}
    </div>
    <h3 className="text-2xl font-serif font-black mb-4">{title}</h3>
    <p className="text-slate-500 leading-relaxed font-medium">{description}</p>
  </div>
);

export default Landing;
