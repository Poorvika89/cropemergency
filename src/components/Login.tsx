import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowRight, Shield, MessageSquare, MapPin, User, CheckCircle2, Sprout, X, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';

interface LoginProps {
  onLogin: (userData: any) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function Login({ onLogin, language, onLanguageChange }: LoginProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    code: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [showCodeAlert, setShowCodeAlert] = useState(false);

  const t = translations[language];

  const handleNext = () => {
    if (step === 1) {
      setLoading(true);
      // Simulate sending SMS
      setTimeout(() => {
        const newCode = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedCode(newCode);
        setShowCodeAlert(true);
        setStep(2);
        setLoading(false);
      }, 1000);
    } else if (step === 2) {
      // In demo mode, we accept either the generated code or '1234'
      if (formData.code === generatedCode || formData.code === '1234') {
        setStep(3);
        setShowCodeAlert(false);
      } else {
        alert(language === 'en' ? `Invalid code. Please use ${generatedCode} or 1234` : `अमान्य कोड। कृपया ${generatedCode} या 1234 का उपयोग करें`);
      }
    } else if (step === 3) {
      setLoading(true);
      setTimeout(() => {
        onLogin(formData);
        setLoading(false);
      }, 1500);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-deep-green overflow-hidden">
      {/* Simulation Notification */}
      <AnimatePresence>
        {showCodeAlert && (
          <motion.div 
            key="simulation-alert"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-5 shadow-2xl border-2 border-fresh-green/30 flex items-center gap-4">
              <div className="w-12 h-12 bg-fresh-green/10 rounded-2xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-fresh-green" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-soil/40">SIMULATED SMS</p>
                <p className="font-bold text-deep-green tracking-tight">AgriShield Code: <span className="text-fresh-green font-black text-xl ml-1">{generatedCode}</span></p>
              </div>
              <button onClick={() => setShowCodeAlert(false)} className="text-soil/20 hover:text-soil/40">
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Language Switcher Overlay */}
      <div className="fixed top-8 right-8 z-[60] flex gap-2">
        {(['en', 'hi', 'kn'] as Language[]).map((lang) => (
          <button
            key={lang}
            onClick={() => onLanguageChange(lang)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all",
              language === lang 
                ? "bg-sun text-white shadow-lg" 
                : "bg-white/10 text-white/60 hover:bg-white/20 backdrop-blur-md"
            )}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Cinematic Background */}
      <div 
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2670&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep-green/90 via-deep-green/40 to-deep-green/95 z-10" />

      {/* Decorative floating particles */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-fresh-green/20 blur-[100px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-sun/10 blur-[120px] rounded-full animate-pulse delay-1000" />

      <div className="relative z-20 w-full max-w-md">
        {/* Branding */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-12"
        >
          <div className="w-24 h-24 bg-white/10 backdrop-blur-2xl rounded-[3rem] flex items-center justify-center border border-white/30 shadow-2xl mb-6 group">
            <div className="relative transform group-hover:scale-110 transition-transform duration-500">
              <Shield className="w-12 h-12 text-sun fill-sun/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Sprout className="w-6 h-6 text-fresh-green animate-bounce" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-lg">AgriShield AI</h1>
          <p className="text-light-green font-semibold tracking-widest uppercase text-xs mt-2 opacity-80 underline decoration-sun/40 decoration-2 underline-offset-8">{t.subtitle}</p>
        </motion.div>

        <motion.div 
          layout
          className="glass-card rounded-[3.5rem] p-10 organic-shadow overflow-hidden border-t-8 border-t-sun"
        >
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-deep-green mb-2">{t.welcome}</h2>
                  <p className="text-soil/50 font-medium">{t.login_title}</p>
                </div>
                
                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-deep-green opacity-40" />
                    <input 
                      type="text"
                      placeholder={t.name_label}
                      className="w-full pl-14 pr-4 py-5 bg-fresh-green/5 border-2 border-transparent rounded-[2rem] focus:border-fresh-green focus:bg-white transition-all placeholder:text-soil/30 font-medium"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-deep-green opacity-40" />
                    <input 
                      type="tel"
                      placeholder={t.phone_label}
                      className="w-full pl-14 pr-4 py-5 bg-fresh-green/5 border-2 border-transparent rounded-[2rem] focus:border-fresh-green focus:bg-white transition-all placeholder:text-soil/30 font-medium"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  onClick={handleNext}
                  disabled={!formData.name || !formData.phone}
                  className="w-full py-5 bg-fresh-green hover:bg-deep-green text-white font-black text-lg rounded-[2rem] shadow-[0_15px_30px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-3 group disabled:opacity-50 disabled:shadow-none"
                >
                  {t.verify}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-sun/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MessageSquare className="w-8 h-8 text-sun" />
                  </div>
                  <h2 className="text-3xl font-bold text-deep-green mb-2">{language === 'en' ? 'Check SMS' : language === 'hi' ? 'एसएमएस जांचें' : 'SMS ಪರಿಶೀಲಿಸಿ'}</h2>
                  <p className="text-soil/50 font-medium">{language === 'en' ? 'Entering secure code sent to' : language === 'hi' ? 'भेजे गए सुरक्षित कोड दर्ज करना' : 'ಕಳುಹಿಸಲಾದ ಕೋಡ್ ಅನ್ನು ನಮೂದಿಸುವುದು'} <b>{formData.phone}</b></p>
                </div>
                
                <div className="flex justify-center gap-3">
                  <input 
                    type="text"
                    maxLength={4}
                    placeholder="0000"
                    className="w-full py-6 bg-fresh-green/5 border-b-4 border-fresh-green/30 rounded-2xl focus:border-fresh-green transition-all placeholder:text-soil/10 text-center text-4xl tracking-[0.4em] font-black text-deep-green"
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    autoFocus
                  />
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={handleNext}
                    disabled={formData.code.length < 4}
                    className="w-full py-5 bg-fresh-green hover:bg-deep-green text-white font-black text-lg rounded-[2rem] shadow-lg transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
                  >
                    {language === 'en' ? 'Confirm Code' : language === 'hi' ? 'कोड की पुष्टि करें' : 'ಕೋಡ್ ದೃಢೀಕರಿಸಿ'}
                    <CheckCircle2 className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full text-sm text-fresh-green font-bold uppercase tracking-widest hover:text-deep-green transition-colors"
                  >
                    {language === 'en' ? 'Resend' : language === 'hi' ? 'पुन: भेजें' : 'ಮತ್ತೆ ಕಳುಹಿಸಿ'}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-deep-green mb-2">{language === 'en' ? 'Farm Location' : language === 'hi' ? 'फार्म का स्थान' : 'ಕೃಷಿ ಪ್ರದೇಶ'}</h2>
                  <p className="text-soil/50 font-medium">{language === 'en' ? 'Pinpoint your sector for hyper-local cloud tracking' : language === 'hi' ? 'हाइपर-लोकल क्लाउड ट्रैकिंग के लिए अपना क्षेत्र निर्धारित करें' : 'ನಿಮ್ಮ ಪ್ರದೇಶದ ನಿಖರ ಸ್ಥಳವನ್ನು ಗುರುತಿಸಿ'}</p>
                </div>
                
                <div className="relative group">
                  <MapPin className="absolute left-5 top-5 w-6 h-6 text-deep-green opacity-40 group-focus-within:text-fresh-green group-focus-within:opacity-100 transition-all" />
                  <textarea 
                    placeholder={t.address_label}
                    rows={4}
                    className="w-full pl-14 pr-6 py-6 bg-fresh-green/5 border-none rounded-[2.5rem] focus:ring-4 focus:ring-fresh-green/20 focus:bg-white transition-all placeholder:text-soil/20 resize-none font-medium"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <button 
                  onClick={handleNext}
                  disabled={loading || !formData.address}
                  className="w-full py-6 bg-sun hover:bg-deep-green text-white font-black text-xl rounded-[2.5rem] shadow-[0_20px_40px_rgba(245,158,11,0.25)] transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {language === 'en' ? 'Secure My Farm' : language === 'hi' ? 'मेरे फार्म को सुरक्षित करें' : 'ನನ್ನ ಕೃಷಿಯನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ'}
                      <Shield className="w-6 h-6 fill-white/20" />
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Minimal Footer */}
        <div className="flex justify-center mt-10 gap-6 opacity-60">
           <div className="h-1 bg-white/20 w-12 rounded-full" />
           <div className="h-1 bg-white w-12 rounded-full" />
           <div className="h-1 bg-white/20 w-12 rounded-full" />
        </div>
      </div>
    </div>
  );
}
