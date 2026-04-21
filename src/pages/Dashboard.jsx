import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Utensils, 
  MessageSquare, 
  Camera, 
  Droplets, 
  TrendingUp, 
  LogOut,
  Bell,
  Search,
  User,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const Dashboard = () => {
  const navigate = useNavigate();
  const [vitals, setVitals] = useState({ calories: 1840, water: 1.5, habits: [] });
  const [location, setLocation] = useState(null);

  useEffect(() => {
    // Phase 4: Context Awareness (Get Location)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  }, []);

  const chartData = [
    { name: 'Mon', kcal: 2100 },
    { name: 'Tue', kcal: 1800 },
    { name: 'Wed', kcal: 2400 },
    { name: 'Thu', kcal: 1600 },
    { name: 'Fri', kcal: 2100 },
    { name: 'Sat', kcal: 1900 },
    { name: 'Sun', kcal: vitals.calories },
  ];

  const pieData = [
    { name: 'Protein', value: 30, color: '#EB5757' },
    { name: 'Carbs', value: 50, color: '#F2C94C' },
    { name: 'Fats', value: 20, color: '#333333' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FFFDFB]">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-slate-100 px-8 py-12 flex flex-col fixed h-full">
        <div className="flex items-center gap-3 mb-16 px-2">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white rotate-12 shadow-lg shadow-primary/20">
                <Utensils size={24} />
            </div>
            <span className="text-2xl font-serif font-black tracking-tight text-secondary">
              NutriSmart<span className="text-primary">.</span>
            </span>
        </div>

        <nav className="flex-1 space-y-4">
          <SidebarLink icon={<LayoutDashboard size={22} />} label="Vitals" active onClick={() => navigate('/dashboard')} />
          <SidebarLink icon={<Utensils size={22} />} label="Meal Engine" onClick={() => navigate('/meals')} />
          <SidebarLink icon={<Camera size={22} />} label="Food Scanner" onClick={() => navigate('/scan')} />
          <SidebarLink icon={<MessageSquare size={22} />} label="Nutritionist AI" onClick={() => navigate('/chat')} />
          <SidebarLink 
            icon={<Search size={22} />} 
            label="Nearby Eats" 
            onClick={() => document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })}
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

      {/* Main Content */}
      <main className="flex-1 ml-80 p-16">
        {/* Header */}
        <header className="flex justify-between items-start mb-16">
          <div>
            <h1 className="text-5xl font-serif font-black text-secondary mb-2">
                Bonjour, Guest
            </h1>
            <p className="text-slate-500 font-medium tracking-wide italic">Your plate is your canvas. Let's make it healthy.</p>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="w-14 h-14 bg-white border border-slate-100 rounded-full flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-all shadow-sm">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-4 p-2 bg-white border border-slate-100 rounded-full pr-6 shadow-sm">
              <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-accent-700">
                <User size={20} />
              </div>
              <span className="text-sm font-black text-secondary uppercase tracking-widest">Gourmet Guest</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Stats Column */}
            <div className="lg:col-span-2 space-y-10">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <StatsCard label="Caloric Intake" value={vitals.calories} total="2,400" color="bg-primary" />
                    <StatsCard label="Hydration Level" value={vitals.water} total="3.0" unit="L" color="bg-secondary" />
                </div>

                {/* Charts Area */}
                <div className="glass-card">
                    <h3 className="text-2xl font-serif font-black mb-8">Weekly Energy Trend</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 700}} dy={10} />
                                <Tooltip 
                                    cursor={{fill: '#F8FAFC'}} 
                                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                                />
                                <Bar dataKey="kcal" fill="#EB5757" radius={[10, 10, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Context-Aware Section (Module 4) */}
                <div id="map-section" className="glass-card bg-secondary text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <Search className="text-accent" />
                            <h3 className="text-2xl font-serif font-black">Healthy Options Near You</h3>
                        </div>
                        <p className="text-white/70 mb-8 max-w-md font-medium">
                            {location ? "Found 3 organic cafes nearby in your area. Want a quick detour?" : "Grant location access to find healthy spots nearby."}
                        </p>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => window.open(`https://www.google.com/maps/search/healthy+restaurants/@${location?.lat},${location?.lng},15z`, '_blank')}
                                className="btn-primary bg-white text-secondary hover:bg-accent border-none py-3 px-6 text-sm"
                            >
                                Open Map
                            </button>
                            <button className="flex items-center gap-2 font-bold text-white/50 hover:text-white transition-colors text-sm">
                                View List <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                    <Search className="absolute -bottom-10 -right-10 text-white opacity-5" size={200} />
                </div>
            </div>

            {/* Right Column: Habits & AI Insights */}
            <div className="space-y-10">
                <div className="glass-card flex flex-col items-center text-center p-12 bg-accent/10 border-accent/20">
                    <p className="text-xs font-black uppercase tracking-widest mb-2 text-accent-700">Health Score</p>
                    <h2 className="text-8xl font-serif font-black text-secondary">94</h2>
                    <p className="text-sm font-bold text-slate-500 mt-4 leading-relaxed">
                        Top 5% in your region. <br/>You're in the elite gourmet bracket.
                    </p>
                </div>

                {/* Habit Tracker (Module 3) */}
                <div className="glass-card">
                  <h3 className="text-xl font-serif font-black mb-6">Habit Checklist</h3>
                  <div className="space-y-4">
                    <HabitItem label="Proper Hydration" done />
                    <HabitItem label="No Processed Sugar" done />
                    <HabitItem label="Fiber High Lunch" />
                    <HabitItem label="30m Morning Walk" />
                  </div>
                  <button className="w-full mt-8 py-3 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 font-bold text-sm hover:border-primary hover:text-primary transition-all">
                    + Log New Activity
                  </button>
                </div>

                {/* AI Nudge (Module 6) */}
                <div className="glass-card bg-primary text-white">
                    <Sparkles className="text-accent mb-6" size={32} />
                    <h3 className="text-2xl font-serif font-black mb-4">Smart Nudge</h3>
                    <p className="text-white/80 text-sm font-medium leading-relaxed mb-8">
                        "Your protein intake is perfect, but we see you skip breakfast often. Tomorrow, try a protein-rich Greek yogurt parfit."
                    </p>
                    <button className="w-full py-4 bg-white text-secondary font-black rounded-2xl hover:bg-accent transition-all text-sm">
                        View Meal Plan
                    </button>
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

const StatsCard = ({ label, value, total, color, unit = '' }) => (
  <div className="glass-card">
    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">{label}</p>
    <div className="mb-8">
      <h3 className="text-4xl font-serif font-black">{value} <span className="text-sm font-bold text-slate-300">/ {total} {unit}</span></h3>
    </div>
    <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
        <div className={`h-full ${color} transition-all duration-1000`} style={{ width: `${(parseFloat(value)/parseFloat(total))*100}%` }}></div>
    </div>
  </div>
);

const MacroRow = ({ label, value, color, percent }) => (
    <div>
        <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-black text-secondary/70 uppercase tracking-widest">{label}</span>
            <span className="text-sm font-black text-secondary">{value}</span>
        </div>
        <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
            <div className={`h-full ${color}`} style={{ width: `${percent}%` }}></div>
        </div>
    </div>
);

const HabitItem = ({ label, done = false }) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
    <span className={`text-sm font-medium ${done ? 'text-slate-400 line-through' : 'text-slate-600'}`}>{label}</span>
    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${done ? 'bg-primary text-white' : 'bg-white border border-slate-200'}`}>
        {done && <TrendingUp size={14} />}
    </div>
  </div>
);

export default Dashboard;
