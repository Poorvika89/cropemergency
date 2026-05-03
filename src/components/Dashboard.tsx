import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CloudSun, 
  Droplets, 
  Wind, 
  AlertTriangle, 
  ChevronRight, 
  Sprout, 
  Zap, 
  Bell,
  ThermometerSun,
  Shield,
  ScanSearch,
  BarChart3,
  Volume2,
  Phone,
  UserCheck
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';
import { speakText } from '@/src/lib/speech';

interface DashboardProps {
  userName: string;
  language: Language;
  onNavigate: (screen: string) => void;
}

export default function Dashboard({ userName, language, onNavigate }: DashboardProps) {
  const t = translations[language];
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    // Pre-load voices
    window.speechSynthesis.getVoices();
    const handleVoicesChanged = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
  }, []);
  
  const experts = [
    { 
      name: language === 'en' ? 'Dr. Ramesh Kumar' : language === 'hi' ? 'डॉ. रमेश कुमार' : 'ಡಾ. ರಮೇಶ್ ಕುಮಾರ್', 
      phone: '7975871103', 
      specialty: language === 'en' ? 'Soil Science' : language === 'hi' ? 'मिट्टी विज्ञान' : 'ಮಣ್ಣಿನ ವಿಜ್ಞಾನ' 
    },
    { 
      name: language === 'en' ? 'Smt. Kavitha S.' : language === 'hi' ? 'श्रीमती कविता एस.' : 'ಶ್ರೀಮತಿ ಕವಿತಾ ಎಸ್.', 
      phone: '8050299434', 
      specialty: language === 'en' ? 'Pest Management' : language === 'hi' ? 'कीट प्रबंधन' : 'ಕೀಟ ನಿರ್ವಹಣೆ' 
    },
    { 
      name: language === 'en' ? 'Shri. Manjunath' : language === 'hi' ? 'श्री मंजुनाथ' : 'ಶ್ರೀ ಮಂಜುನಾಥ್', 
      phone: '8971727697', 
      specialty: language === 'en' ? 'Irrigation' : language === 'hi' ? 'सिंचाई' : 'ನೀರಾವರಿ' 
    },
  ];
  
  const adviceText = language === 'en' 
    ? "Increased humidity detected. Monitor Sectors 3-B for blight risks over the next 12 hours."
    : language === 'hi'
    ? "आर्द्रता में वृद्धि का पता चला। अगले 12 घंटों में ब्लाइट जोखिमों के लिए सेक्टर 3-बी की निगरानी करें।"
    : "ಹೆಚ್ಚಿದ ಆರ್ದ್ರತೆ ಪತ್ತೆಯಾಗಿದೆ. ಮುಂದಿನ 12 ಗಂಟೆಗಳಲ್ಲಿ ಬ್ಲೈಟ್ ಅಪಾಯಗಳಿಗಾಗಿ ಸೆಕ್ಟರ್ 3-ಬಿ ಅನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.";

  const speak = (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    speakText(
      text,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      () => setIsSpeaking(false)
    );
  };
  
  const alerts = [
    { 
      id: 1, 
      type: language === 'en' ? 'Danger' : language === 'hi' ? 'खतरा' : 'ಅಪಾಯ', 
      message: language === 'en' ? 'Heavy Rain Expected in 4h' : language === 'hi' ? '4 घंटे में भारी बारिश की उम्मीद' : '4 ಗಂಟೆಗಳಲ್ಲಿ ಭಾರೀ ಮಳೆಯ ನಿರೀಕ್ಷೆಯಿದೆ', 
      icon: Droplets 
    },
    { 
      id: 2, 
      type: language === 'en' ? 'Warning' : language === 'hi' ? 'चेतावनी' : 'ಎಚ್ಚರಿಕೆ', 
      message: language === 'en' ? 'Unusual humidity levels in Sector 4' : language === 'hi' ? 'सेक्टर 4 में असामान्य आर्द्रता स्तर' : 'ವಲಯ 4 ರಲ್ಲಿ ಅಸಾಮಾನ್ಯ ಆರ್ದ್ರತೆಯ ಮಟ್ಟಗಳು', 
      icon: AlertTriangle 
    }
  ];

  return (
    <div className="relative min-h-screen pb-32">
       {/* Top Decorative Header Image */}
       <div className="absolute top-0 left-0 right-0 h-64 overflow-hidden z-0">
         <img 
           src="https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?q=80&w=2602&auto=format&fit=crop" 
           className="w-full h-full object-cover opacity-20 contrast-125 saturate-150"
           alt="Field background"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-app-bg/0 via-app-bg/80 to-app-bg" />
       </div>

       <div className="relative z-10 px-6 pt-12 space-y-8 max-w-2xl mx-auto">
         {/* Header */}
         <div className="flex items-center justify-between">
           <div>
             <h1 className="text-3xl font-black text-deep-green tracking-tight">{t.dashboard_greeting}, {userName.split(' ')[0]} 🌱</h1>
             <p className="text-soil/60 font-bold flex items-center gap-2">
               <Shield className="w-4 h-4 text-fresh-green fill-fresh-green/20" />
               <span className="text-fresh-green">{t.health_status}</span>
             </p>
           </div>
           <button className="relative w-14 h-14 glass-card rounded-2xl shadow-lg flex items-center justify-center border-white/60 group hover:scale-110 transition-transform">
             <Bell className="w-6 h-6 text-deep-green group-hover:animate-swing" />
             <span className="absolute top-3 right-3 w-3 h-3 bg-alert border-2 border-white rounded-full ring-4 ring-alert/20" />
           </button>
         </div>

         {/* Weather Card */}
         <motion.div 
           whileHover={{ y: -8, scale: 1.02 }}
           className="leaf-gradient rounded-[3.5rem] p-10 text-white organic-shadow relative overflow-hidden group"
         >
           <div className="absolute top-0 right-0 w-64 h-64 bg-sun/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px] group-hover:scale-125 transition-transform duration-1000" />
           <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-sky/30 rounded-full blur-3xl" />
           
           <div className="relative z-10">
             <div className="flex justify-between items-center mb-8">
               <div className="flex items-center gap-4">
                 <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md">
                   <CloudSun className="w-12 h-12 text-sun drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                 </div>
                 <div>
                   <p className="text-white/80 font-bold uppercase tracking-[0.2em] text-[10px]">{t.weather_title}</p>
                   <p className="text-2xl font-black">{t.mostly_sunny}</p>
                 </div>
               </div>
               <div className="text-right">
                 <span className="text-6xl font-black tracking-tighter">28°</span>
                 <p className="text-xs font-bold text-white/60">{t.feels_like} 31°</p>
               </div>
             </div>
             
             <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
               <div className="text-center group/item cursor-pointer">
                 <Droplets className="w-6 h-6 mx-auto mb-2 text-sky group-hover/item:scale-125 transition-transform" />
                 <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{t.humidity}</p>
                 <p className="text-lg font-black">64%</p>
               </div>
               <div className="text-center group/item cursor-pointer">
                 <Wind className="w-6 h-6 mx-auto mb-2 text-white/80 group-hover/item:scale-125 transition-transform" />
                 <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{t.wind}</p>
                 <p className="text-lg font-black">12 <small className="text-[10px] opacity-40">km/h</small></p>
               </div>
               <div className="text-center group/item cursor-pointer">
                 <Zap className="w-6 h-6 mx-auto mb-2 text-sun group-hover/item:scale-125 transition-transform" />
                 <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{t.uv_level}</p>
                 <p className="text-lg font-black">4.2 <small className="text-[10px] opacity-40">Med</small></p>
               </div>
             </div>
           </div>
         </motion.div>

         {/* Today's Advice */}
         <div className="glass-card rounded-[3rem] p-8 relative overflow-hidden group">
           <div className="absolute top-0 left-0 w-2 h-full bg-fresh-green group-hover:w-full transition-all duration-700 opacity-5 group-hover:opacity-10" />
           <div className="relative z-10">
             <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-fresh-green/10 rounded-xl">
                   <Sprout className="w-5 h-5 text-fresh-green" />
                 </div>
                 <h3 className="font-black text-deep-green uppercase tracking-[0.15em] text-xs">{t.advice_title}</h3>
               </div>
               <button 
                 onClick={() => speak(adviceText)}
                 className={cn(
                   "p-2 rounded-xl transition-all flex items-center gap-2",
                   isSpeaking ? "bg-alert text-white" : "bg-fresh-green/10 text-fresh-green hover:bg-fresh-green hover:text-white"
                 )}
               >
                 <Volume2 className={cn("w-4 h-4", isSpeaking && "animate-pulse")} />
                 <span className="text-[10px] font-black uppercase tracking-widest text-white font-black">
                   {isSpeaking ? t.voice_stop : t.voice_listen}
                 </span>
               </button>
             </div>
             <p className="text-soil/80 leading-relaxed text-lg font-medium italic">
               "{adviceText}"
             </p>
           </div>
         </div>

         {/* Alerts */}
         <div className="space-y-4">
           <div className="flex items-center justify-between px-2">
             <h3 className="text-2xl font-black text-deep-green tracking-tight">{t.active_shields}</h3>
             <button className="text-xs font-black text-fresh-green uppercase tracking-widest hover:underline px-3 py-1 bg-white rounded-full">
               {t.view_all}
             </button>
           </div>
           
           {alerts.map((alert) => (
             <motion.div 
               key={alert.id}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               whileHover={{ x: 5 }}
               className={cn(
                 "flex items-center gap-5 p-6 rounded-[2.5rem] border-2 transition-all cursor-pointer relative group/card",
                 alert.type === 'danger' 
                   ? "bg-alert/5 border-alert/20 text-alert shadow-[0_10px_20px_rgba(239,68,68,0.05)]" 
                   : "bg-warning/5 border-warning/20 text-warning shadow-[0_10px_20px_rgba(249,115,22,0.05)]"
               )}
             >
               <div className={cn(
                 "p-4 rounded-3xl shrink-0",
                 alert.type === 'danger' ? "bg-alert/10" : "bg-warning/10"
               )}>
                 <alert.icon className="w-7 h-7" />
               </div>
               <div className="flex-1">
                 <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">{alert.type}</p>
                 <p className="font-bold text-lg leading-tight">{alert.message}</p>
               </div>
               <button 
                 onClick={(e) => {
                   e.stopPropagation();
                   speak(alert.message);
                 }}
                 className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity hover:bg-white"
               >
                 <Volume2 className="w-5 h-5" />
               </button>
             </motion.div>
           ))}
         </div>

         {/* Feature Grid */}
         <div className="grid grid-cols-2 gap-6">
           <button 
             onClick={() => onNavigate('diagnosis')}
             className="glass-card p-8 rounded-[3rem] text-left group relative overflow-hidden"
           >
             <div className="absolute top-0 right-0 w-24 h-24 bg-fresh-green/5 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform" />
             <div className="w-14 h-14 bg-fresh-green/10 rounded-2xl flex items-center justify-center mb-6 text-fresh-green group-hover:rotate-12 transition-transform">
               <ScanSearch className="w-7 h-7" />
             </div>
             <p className="text-xl font-black text-deep-green tracking-tight">{t.diagnosis}</p>
             <p className="text-xs text-soil/50 font-bold uppercase tracking-widest mt-1">{t.scan_health}</p>
           </button>
           <button 
             onClick={() => onNavigate('analytics')}
             className="glass-card p-8 rounded-[3rem] text-left group relative overflow-hidden"
           >
             <div className="absolute top-0 right-0 w-24 h-24 bg-sky/5 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform" />
             <div className="w-14 h-14 bg-sky/10 rounded-2xl flex items-center justify-center mb-6 text-sky group-hover:rotate-12 transition-transform">
               <BarChart3 className="w-7 h-7" />
             </div>
             <p className="text-xl font-black text-deep-green tracking-tight">{t.analytics}</p>
             <p className="text-xs text-soil/50 font-bold uppercase tracking-widest mt-1">{t.yield_insights}</p>
           </button>
         </div>

         {/* Call an Expert Section */}
         <div className="space-y-6">
           <div className="flex items-center justify-between px-2">
             <h3 className="text-2xl font-black text-deep-green tracking-tight">{t.call_expert}</h3>
             <div className="flex items-center gap-2 px-3 py-1 bg-fresh-green/10 rounded-full">
               <div className="w-2 h-2 bg-fresh-green rounded-full animate-pulse" />
               <span className="text-[10px] font-black text-fresh-green uppercase tracking-widest">{t.expert_help}</span>
             </div>
           </div>

           <div className="space-y-4">
             {experts.map((expert, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 className="glass-card p-6 rounded-[2.5rem] flex items-center justify-between group hover:border-fresh-green/30 transition-all"
               >
                 <div className="flex items-center gap-5">
                   <div className="w-14 h-14 bg-deep-green/5 rounded-2xl flex items-center justify-center text-deep-green group-hover:bg-fresh-green group-hover:text-white transition-all">
                     <UserCheck className="w-7 h-7" />
                   </div>
                   <div>
                     <h4 className="font-black text-deep-green text-lg leading-tight">{expert.name}</h4>
                     <p className="text-xs font-bold text-soil/50 uppercase tracking-widest mt-1">{expert.specialty}</p>
                   </div>
                 </div>
                 <a 
                   href={`tel:${expert.phone}`}
                   className="w-14 h-14 bg-fresh-green text-white rounded-2xl flex items-center justify-center shadow-lg shadow-fresh-green/20 hover:scale-110 active:scale-95 transition-all"
                 >
                   <Phone className="w-6 h-6" />
                 </a>
               </motion.div>
             ))}
           </div>
         </div>
       </div>
       
       <style dangerouslySetInnerHTML={{ __html: `
         @keyframes swing {
           0% { transform: rotate(0deg); }
           20% { transform: rotate(15deg); }
           40% { transform: rotate(-15deg); }
           60% { transform: rotate(10deg); }
           80% { transform: rotate(-10deg); }
           100% { transform: rotate(0deg); }
         }
         .animate-swing {
           animation: swing 0.8s ease-in-out;
         }
       `}} />
    </div>
  );
}
