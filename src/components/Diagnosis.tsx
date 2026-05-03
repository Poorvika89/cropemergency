import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, ShieldCheck, AlertCircle, RefreshCw, X, ChevronRight, Info, Volume2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';

interface DiagnosisProps {
  language: Language;
}

export default function Diagnosis({ language }: DiagnosisProps) {
  const [image, setImage] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const t = translations[language];

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = { en: 'en-US', hi: 'hi-IN', kn: 'kn-IN' };
    utterance.lang = langMap[language] || 'en-US';
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        startScan();
      };
      reader.readAsDataURL(file);
    }
  };

  const startScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setResult({
        issue: language === 'en' ? 'Late Blight (Fungal)' : language === 'hi' ? 'अगेती अंगमारी (कवक)' : 'ಲೇಟ್ ಬ್ಲೈಟ್ (ಶಿಲೀಂಧ್ರ)',
        severity: language === 'en' ? 'Moderate' : language === 'hi' ? 'मध्यम' : 'ಮಧ್ಯಮ',
        confidence: 94,
        steps: language === 'en' ? [
          'Isolate affected plants immediately',
          'Apply fungicide with copper base',
          'Reduce leaf moisture'
        ] : language === 'hi' ? [
          'प्रभावित पौधों को तुरंत अलग करें',
          'तांबा आधारित कवकनाशी लगाएं',
          'पत्तियों की नमी कम करें'
        ] : [
          'ಬಾಧಿತ ಸಸ್ಯಗಳನ್ನು ತಕ್ಷಣವೇ ಪ್ರತ್ಯೇಕಿಸಿ',
          'ತಾಮ್ರದ ಮೂಲದ ಶಿಲೀಂಧ್ರನಾಶಕವನ್ನು ಅನ್ವಯಿಸಿ',
          'ಎಲೆಗಳ ತೇವಾಂಶವನ್ನು ಕಡಿಮೆ ಮಾಡಿ'
        ]
      });
    }, 3000);
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="pb-32 px-6 pt-12 space-y-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-deep-green">{t.diagnosis}</h1>
        {image && (
          <button onClick={reset} className="p-2 hover:bg-soil/5 rounded-full text-soil/40">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!image ? (
          <motion.div 
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col gap-6"
          >
            <div className="relative aspect-square rounded-[4rem] bg-white border-4 border-dashed border-light-green flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:border-fresh-green transition-all shadow-xl overflow-hidden">
               {/* Background Deco */}
               <div className="absolute inset-0 bg-fresh-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
               
               <Camera className="w-20 h-20 text-fresh-green mb-6 group-hover:scale-110 transition-transform" />
               <h3 className="text-xl font-bold text-deep-green mb-2">
                 {language === 'en' ? 'Snap a Picture' : language === 'hi' ? 'एक तस्वीर खींचें' : 'ಒಂದು ಚಿತ್ರವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ'}
               </h3>
               <p className="text-soil/50 text-sm leading-relaxed max-w-[200px]">
                 {language === 'en' ? 'Focus on leaf spots or unusual patterns for best results' : 'सर्वोत्तम परिणामों के लिए पत्तों के धब्बों या असामान्य पैटर्न पर ध्यान केंद्रित करें'}
               </p>
               
               <label className="absolute inset-0 cursor-pointer">
                 <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleUpload} />
               </label>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-soil/10" />
              <span className="text-xs font-bold text-soil/30 uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-soil/10" />
            </div>

            <label className="flex items-center justify-center gap-3 py-6 glass-card rounded-3xl cursor-pointer hover:bg-white transition-all group">
              <Upload className="w-6 h-6 text-deep-green group-hover:-translate-y-1 transition-transform" />
              <span className="font-bold text-deep-green">
                {language === 'en' ? 'Upload Gallery Photo' : language === 'hi' ? 'गैलरी फोटो अपलोड करें' : 'ಗ್ಯಾಲರಿಯಿಂದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ'}
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>
          </motion.div>
        ) : (
          <motion.div 
            key="display"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="relative aspect-square rounded-[4rem] overflow-hidden organic-shadow border-4 border-white">
              <img src={image} className="w-full h-full object-cover" alt="Selected Crop" />
              
              {scanning && (
                <div className="absolute inset-0 bg-deep-green/30 backdrop-blur-sm flex flex-col items-center justify-center">
                  <div className="w-24 h-24 border-4 border-white/30 border-t-white rounded-full animate-spin mb-6" />
                  <p className="text-white font-bold tracking-widest animate-pulse uppercase text-sm">
                    {language === 'en' ? 'Analyzing Tissue...' : language === 'hi' ? 'ऊतक का विश्लेषण...' : 'ಅಂಗಾಂಶ ವಿಶ್ಲೇಷಣೆ...'}
                  </p>
                  
                  {/* Scan Line effect */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-[scan_2s_ease-in-out_infinite]" />
                </div>
              )}
            </div>

            {result && !scanning && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="glass-card rounded-[3rem] p-8 border-t-8 border-t-alert">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="flex items-center gap-2 text-alert mb-1">
                        <AlertCircle className="w-5 h-5" />
                        <span className="text-xs font-black uppercase tracking-widest">
                          {language === 'en' ? 'Diagnosis Detected' : language === 'hi' ? 'निदान का पता चला' : 'ರೋಗ ಪತ್ತೆಯಾಗಿದೆ'}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-deep-green">{result.issue}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-soil/40 uppercase font-black tracking-widest">
                        {language === 'en' ? 'Severity' : language === 'hi' ? 'गंभीरता' : 'ತೀವ್ರತೆ'}
                      </p>
                      <p className="text-warning font-bold">{result.severity}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-fresh-green/5 rounded-2xl mb-6 flex items-center gap-4">
                    <div className="h-2 flex-1 bg-soil/10 rounded-full overflow-hidden">
                      <div className="h-full bg-fresh-green" style={{ width: `${result.confidence}%` }} />
                    </div>
                    <span className="text-sm font-bold text-fresh-green">
                      {result.confidence}% {language === 'en' ? 'Confidence' : language === 'hi' ? 'आत्मविश्वास' : 'ದೃಢತೆ'}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-deep-green flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-fresh-green" /> 
                        {language === 'en' ? 'Recommended Actions' : 'अनुशंसित क्रियाएं'}
                      </p>
                      <button 
                        onClick={() => speak(`${result.issue}. ${result.steps.join('. ')}`)}
                        className={cn(
                          "p-2 rounded-xl flex items-center gap-2 transition-all",
                          isSpeaking ? "bg-alert text-white" : "bg-fresh-green/10 text-fresh-green hover:bg-fresh-green hover:text-white"
                        )}
                      >
                        <Volume2 className={cn("w-4 h-4", isSpeaking && "animate-pulse")} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                           {isSpeaking ? (language === 'en' ? 'Stop' : 'रोकें') : (language === 'en' ? 'Listen' : 'सुनें')}
                        </span>
                      </button>
                    </div>
                    {result.steps.map((step: string, i: number) => (
                      <div key={i} className="flex gap-4 items-start group">
                        <div className="w-6 h-6 rounded-lg bg-light-green/20 flex items-center justify-center text-xs font-bold text-deep-green mt-0.5 group-hover:bg-fresh-green group-hover:text-white transition-colors">
                          {i + 1}
                        </div>
                        <p className="text-soil/70 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={reset}
                  className="w-full py-5 bg-deep-green font-bold text-white rounded-[2rem] flex items-center justify-center gap-3 hover:bg-soil transition-colors shadow-lg"
                >
                  <RefreshCw className="w-5 h-5" />
                  {language === 'en' ? 'Test New Sample' : language === 'hi' ? 'नए नमूने का परीक्षण करें' : 'ಹೊಸ ಮಾದರಿಯನ್ನು ಪರೀಕ್ಷಿಸಿ'}
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}} />
    </div>
  );
}
