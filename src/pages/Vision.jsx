import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, Trash2, CheckCircle, ChevronRight, Apple, Heart, Utensils, LayoutDashboard, MessageSquare, Search, LogOut } from 'lucide-react';

const Vision = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setImage(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setIsAnalyzing(true);

    // MOCKED FOR LOCAL PREVIEW (Swap back to real AI Call later)
    setTimeout(() => {
      setResult({
        name: "Grilled Salmon with Quinoa",
        calories: 540,
        score: 92,
        macros: { protein: "42g", carbs: "38g", fat: "18g" },
        alternatives: ["Poached Sea Bass", "Lentil Power Bowl"]
      });
      setIsAnalyzing(false);
    }, 2000);

    /* Real AI Call (Uncomment when ready)
    try {
      const { httpsCallable } = await import('firebase/functions');
      const { functions } = await import('../services/firebase');
      const analyzeFoodImage = httpsCallable(functions, 'analyzeFoodImage');
      
      const res = await analyzeFoodImage({ image });
      const data = res.data;
      if (data.error) throw new Error(data.error);

      setResult({
        name: data.food || data.name || "Identified Dish",
        calories: data.calories || 0,
        score: data.health_score || data.score || 85,
        macros: { 
          protein: data.protein || data.macros?.protein || "N/A", 
          carbs: data.carbs || data.macros?.carbs || "N/A", 
          fat: data.fat || data.macros?.fat || "N/A" 
        },
        alternatives: data.alternatives || ["Greek Yogurt with nuts", "Quinoa Salad"]
      });
    } catch (error) {
      console.error("Vision Analysis Error:", error);
    } finally {
      setIsAnalyzing(false);
    }
    */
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
          <SidebarLink icon={<Camera size={22} />} label="Food Scanner" active onClick={() => navigate('/scan')} />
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
      <div className="mb-16 text-center">
        <h1 className="text-6xl font-serif font-black text-secondary mb-4">Epicurean Scan</h1>
        <p className="text-slate-500 font-medium italic">Unveil the nutritional soul of your ingredients.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Upload Column */}
        <div className="space-y-8">
          <div className={`bg-white rounded-[50px] p-2 aspect-[4/5] flex flex-col border-2 border-dashed transition-all duration-500 ${image ? 'border-primary shadow-2xl shadow-primary/10' : 'border-slate-100 hover:border-slate-300'}`}>
            {image ? (
              <div className="relative w-full h-full p-6 group">
                <img src={image} className="w-full h-full object-cover rounded-[40px]" alt="Preview" />
                <button 
                  onClick={() => {setImage(null); setResult(null);}}
                  className="absolute top-10 right-10 bg-secondary text-white p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-primary shadow-xl"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center p-12 text-center group">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-8 group-hover:bg-primary/5 group-hover:text-primary transition-all duration-500">
                  <Camera size={48} />
                </div>
                <h3 className="text-2xl font-serif font-black mb-3">Place Your Plate</h3>
                <p className="text-slate-400 mb-10 max-w-xs font-medium">Capture the colors of your meal for a gourmet analysis.</p>
                <div className="btn-outline">
                  <Upload size={20} /> Select Artwork
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
              </label>
            )}
          </div>

          {image && !result && (
            <button 
              onClick={analyzeImage}
              disabled={isAnalyzing}
              className="btn-primary w-full h-20 text-xl font-black uppercase tracking-widest"
            >
              {isAnalyzing ? (
                <><div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div> Decoding Dish...</>
              ) : (
                "Reveal Nutrition"
              )}
            </button>
          )}
        </div>

        {/* Results Column */}
        <div className="space-y-8">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div className="glass-card bg-secondary text-white border-none p-10 rounded-[60px]">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="text-accent font-black text-xs uppercase tracking-[0.2em] mb-4 block">Analysis Complete</span>
                    <h2 className="text-5xl font-serif font-black text-white">{result.name}</h2>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-accent border border-white/10 mb-2">
                       <span className="text-2xl font-serif font-black">{result.score}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mb-10">
                  <div className="bg-white/5 p-6 rounded-[30px] border border-white/5">
                     <p className="text-[10px] font-black text-white/50 mb-2 uppercase tracking-widest">Calories</p>
                     <p className="text-2xl font-serif font-black">{result.calories}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[30px] border border-white/5 text-center">
                     <p className="text-[10px] font-black text-white/50 mb-2 uppercase tracking-widest">Protein</p>
                     <p className="text-2xl font-serif font-black">{result.macros.protein}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[30px] border border-white/5 text-right">
                     <p className="text-[10px] font-black text-white/50 mb-2 uppercase tracking-widest">Fats</p>
                     <p className="text-2xl font-serif font-black">{result.macros.fat}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-[30px] border border-white/5">
                  <Heart className="text-primary shrink-0" fill="currentColor" size={24} />
                  <p className="text-sm font-medium leading-relaxed text-white/80 italic">"This selection resonates with your vitality goals."</p>
                </div>
              </div>

              <div className="glass-card p-10">
                <h3 className="text-2xl font-serif font-black mb-8 flex items-center gap-3">
                  <Apple className="text-primary" /> Healthier Alternatives
                </h3>
                <div className="space-y-4">
                  {result.alternatives.map((alt, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-[30px] group cursor-pointer hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-slate-100">
                        <span className="font-bold text-secondary text-lg group-hover:text-primary transition-colors">{alt}</span>
                        <ChevronRight size={20} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card h-full min-h-[500px] flex flex-col items-center justify-center text-center p-16 rounded-[60px] border-none bg-slate-50/50">
               <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-slate-100 mb-8 shadow-inner">
                  <Utensils size={48} />
               </div>
               <h3 className="text-3xl font-serif font-black mb-4">Awaiting Your Selection</h3>
               <p className="text-slate-400 font-medium leading-relaxed max-w-sm italic">
                Our AI Sommelier of Health is ready to decode your plate.
               </p>
            </div>
          )}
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

export default Vision;
