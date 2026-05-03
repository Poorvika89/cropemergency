import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, X, MessageCircle, Bot, Globe, AudioLines } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';

interface VoiceUIProps {
  language: Language;
}

export default function VoiceUI({ language }: VoiceUIProps) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const t = translations[language];

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    // Stop any current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Language mapping
    const langMap = { en: 'en-US', hi: 'hi-IN', kn: 'kn-IN' };
    utterance.lang = langMap[language] || 'en-US';
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    window.speechSynthesis.cancel();
    setListening(true);
    setResponse(null);
    setTranscript('');
    
    // Simulate speech to text
    setTimeout(() => {
      const demoTranscript = language === 'en' 
        ? "How much fertilizer should I use for my corn field in Sector 2?"
        : language === 'hi'
        ? "सेक्टर 2 में मेरे मक्का के खेत के लिए मुझे कितनी खाद का उपयोग करना चाहिए?"
        : "ಸೆಕ್ಟರ್ 2 ರಲ್ಲಿ ನನ್ನ ಜೋಳದ ಹೊಲಕ್ಕೆ ನಾನು ಎಷ್ಟು ಗೊಬ್ಬರವನ್ನು ಬಳಸಬೇಕು?";
      
      setTranscript(demoTranscript);
      stopListening();
    }, 3000);
  };

  const stopListening = () => {
    setListening(false);
    // Simulate AI response
    setTimeout(() => {
      const demoResponse = language === 'en'
        ? "Based on current soil moisture and the 48-hour forecast, we recommend applying 15% less nitrogen than usual to prevent runoff."
        : language === 'hi'
        ? "वर्तमान मिट्टी की नमी और 48 घंटे के पूर्वानुमान के आधार पर, हम बहाव को रोकने के लिए सामान्य से 15% कम नाइट्रोजन लगाने की सलाह देते हैं।"
        : "ಪ್ರಸ್ತುತ ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು 48-ಗಂಟೆಗಳ ಮುನ್ಸೂಚನೆಯ ಆಧಾರದ ಮೇಲೆ, ಹರಿವನ್ನು ತಡೆಗಟ್ಟಲು ನಾವು ಸಾಮಾನ್ಯಕ್ಕಿಂತ 15% ಕಡಿಮೆ ಸಾರಜನಕವನ್ನು ಬಳಸಲು ಶಿಫಾರಸು ಮಾಡುತ್ತೇವೆ.";
      setResponse(demoResponse);
      speak(demoResponse);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-app-bg">
      <div className="w-full max-w-lg space-y-12 flex flex-col items-center">
        
        <header className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-fresh-green/10 text-fresh-green rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Bot className="w-4 h-4" /> AI Assistant Available
            </div>
            <h1 className="text-3xl font-bold text-deep-green">
              {language === 'en' ? 'How can I help?' : language === 'hi' ? 'मैं आपकी कैसे मदद कर सकता हू?' : 'ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?'}
            </h1>
            <p className="text-soil/40">
              {language === 'en' ? 'Ask about weather, pests, or farm advice' : language === 'hi' ? 'मौसम, कीटों या कृषि सलाह के बारे में पूछें' : 'ಹವಾಮಾನ, ಕೀಟಗಳು ಅಥವಾ ಕೃಷಿ ಸಲಹೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ'}
            </p>
        </header>

        {/* Interaction Area */}
        <div className="relative w-full aspect-square max-w-[280px] flex items-center justify-center">
          
          <AnimatePresence>
            {listening && (
              <motion.div
                key="listening-rings"
                className="absolute inset-0"
              >
                <motion.div 
                  key="ring-1"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full border-2 border-fresh-green/30"
                />
                <motion.div 
                  key="ring-2"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.4, opacity: 1 }}
                  exit={{ scale: 1.8, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut", delay: 0.5 }}
                  className="absolute inset-0 rounded-full border border-fresh-green/20"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={listening ? stopListening : startListening}
            className={cn(
              "relative z-10 w-48 h-48 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500",
              listening ? "bg-alert scale-90" : "bg-fresh-green hover:bg-deep-green"
            )}
          >
            {listening ? (
              <div className="flex gap-1.5 h-12 items-center">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i} 
                    className="w-1.5 bg-white rounded-full voice-wave"
                    style={{ animationDelay: `${i * 0.1}s`, height: '100%' }}
                  />
                ))}
              </div>
            ) : (
              <Mic className="w-16 h-16 text-white" />
            )}
          </button>
        </div>

        {/* Transcript / Response Display */}
        <div className="w-full space-y-6">
          <AnimatePresence mode="wait">
            {transcript && (
              <motion.div 
                key="transcript-box"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-4"
              >
                <div className="p-3 bg-soil/5 rounded-2xl rounded-tl-none flex-1">
                  <p className="text-sm font-medium text-soil/70 italic text-right">"{transcript}"</p>
                </div>
              </motion.div>
            )}
            
            {response && (
              <motion.div 
                key="response-box"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-deep-green rounded-xl flex items-center justify-center text-white shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="p-5 glass-card rounded-[2rem] rounded-tl-none shadow-lg border-l-4 border-l-fresh-green flex-1 relative overflow-hidden">
                  {isSpeaking && (
                    <div className="absolute top-0 left-0 w-full h-1 flex gap-1 px-1">
                      {[...Array(20)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [4, 12, 4] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                          className="flex-1 bg-fresh-green/40 self-start"
                        />
                      ))}
                    </div>
                  )}
                  <p className="text-sm leading-relaxed text-deep-green font-medium">
                    {response}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Suggestion Chips */}
        {!listening && !response && (
          <div className="flex flex-wrap justify-center gap-2">
            {[
              language === 'en' ? "Pest Alert?" : language === 'hi' ? "कीट अलर्ट?" : "ಕೀಟ ಅಲರ್ಟ್?",
              language === 'en' ? "Rain forecast?" : language === 'hi' ? "बारिश का पूर्वानुमान?" : "ಮಳೆ ಮುನ್ಸೂಚನೆ?",
              language === 'en' ? "Nitrogen level?" : language === 'hi' ? "नाइट्रोजन स्तर?" : "ಸಾರಜನಕ ಮಟ್ಟ?"
            ].map((chip) => (
              <button 
                key={chip}
                className="px-4 py-2 bg-white rounded-full text-xs font-bold text-soil/60 border border-soil/5 hover:border-fresh-green transition-colors"
                onClick={() => {
                   setTranscript(chip);
                   stopListening();
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="fixed bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] font-black text-soil/30 uppercase tracking-[0.2em] bg-white/50 backdrop-blur px-4 py-2 rounded-full border border-white">
        {language === 'en' ? 'Listening in English' : language === 'hi' ? 'हिंदी में सुन रहा हूँ' : 'ಕನ್ನಡದಲ್ಲಿ ಆಲಿಸಲಾಗುತ್ತಿದೆ'}
      </div>
    </div>
  );
}
