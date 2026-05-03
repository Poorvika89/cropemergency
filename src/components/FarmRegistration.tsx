import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sprout, 
  Map, 
  Layers, 
  CheckCircle, 
  ArrowRight, 
  ChevronLeft,
  CircleDashed,
  Leaf,
  Zap
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';

interface FarmRegistrationProps {
  onComplete: (farmData: any) => void;
  language: Language;
}

export default function FarmRegistration({ onComplete, language }: FarmRegistrationProps) {
  const t = translations[language];
  const [farmData, setFarmData] = useState({
    name: 'My Shield',
    size: '1.0',
    type: 'Crop',
    mainProduct: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleNext = () => {
    setSubmitting(true);
    setTimeout(() => {
      onComplete(farmData);
      setSubmitting(false);
    }, 1500);
  };

  const cropOptions = [
    { id: 'grains', label: t.grains, icon: Sprout },
    { id: 'veg', label: t.vegetables, icon: Leaf },
    { id: 'fruit', label: t.fruits, icon: Zap },
    { id: 'tea', label: t.intercropping, icon: Layers }
  ];

  return (
    <div className="min-h-screen bg-app-bg relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-deep-green/10 to-transparent z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-fresh-green/5 blur-[120px] rounded-full z-0" />

      <div className="relative z-10 max-w-md mx-auto pt-12 pb-32 px-6">
        
        <AnimatePresence mode="wait">
          <motion.div
            key="step"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-10"
          >
            <div>
              <h1 className="text-5xl font-black text-deep-green mb-4 leading-none tracking-tighter">{t.focus}</h1>
              <p className="text-soil/50 font-bold max-w-[240px]">{t.focus_desc}</p>
            </div>

            <div className="space-y-4">
               {cropOptions.map((prod) => (
                 <button 
                  key={prod.id}
                  onClick={() => setFarmData({...farmData, mainProduct: prod.id})}
                  className={cn(
                    "w-full p-8 rounded-[3rem] border-2 text-left transition-all duration-500 flex items-center justify-between group",
                    farmData.mainProduct === prod.id 
                      ? "bg-deep-green text-white border-deep-green shadow-2xl" 
                      : "bg-white border-transparent text-soil/60 hover:border-fresh-green/20 shadow-sm"
                  )}
                 >
                   <div className="flex items-center gap-5">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                        farmData.mainProduct === prod.id ? "bg-fresh-green/20" : "bg-app-bg"
                      )}>
                         <prod.icon className={cn("w-6 h-6", farmData.mainProduct === prod.id ? "text-fresh-green scale-110" : "text-soil/40 opacity-50")} />
                      </div>
                      <span className="font-black text-lg tracking-tight">{prod.label}</span>
                   </div>
                   {farmData.mainProduct === prod.id && (
                     <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                       <CheckCircle className="w-8 h-8 text-fresh-green" />
                     </motion.div>
                   )}
                 </button>
               ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Global Nav Bar */}
        <div className="fixed bottom-12 left-6 right-6 max-w-md mx-auto flex gap-4">
          <button 
            onClick={handleNext}
            disabled={submitting || !farmData.mainProduct}
            className={cn(
              "flex-1 h-24 rounded-[3rem] flex items-center justify-center text-white font-black text-2xl gap-3 transition-all organic-shadow disabled:opacity-20 translate-z-0 group bg-sun shadow-[0_20px_40px_rgba(245,158,11,0.3)]"
            )}
          >
            {submitting ? (
              <div className="flex items-center gap-4">
                 <CircleDashed className="w-8 h-8 animate-spin" />
                 <span className="text-lg opacity-80">{t.syncing}</span>
              </div>
            ) : (
              <>
                <span>{t.activate_shield}</span>
                <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
