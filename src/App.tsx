/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  ScanSearch, 
  BarChart3, 
  Mic2, 
  Menu,
  X,
  LogOut,
  User as UserIcon,
  Settings,
  Shield,
  Sprout,
  Globe
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';

// Components
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Diagnosis from './components/Diagnosis';
import Analytics from './components/Analytics';
import VoiceUI from './components/VoiceUI';
import FarmRegistration from './components/FarmRegistration';

type AppView = 'login' | 'registration' | 'dashboard';
type ActiveScreen = 'home' | 'diagnosis' | 'analytics' | 'voice';

export default function App() {
  const [view, setView] = useState<AppView>('login');
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('home');
  const [user, setUser] = useState<any>(null);
  const [farm, setFarm] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  // Persistence check
  useEffect(() => {
    const savedUser = localStorage.getItem('agrishield_user');
    const savedFarm = localStorage.getItem('agrishield_farm');
    const savedLang = localStorage.getItem('agrishield_lang') as Language;
    
    if (savedLang) setLanguage(savedLang);
    if (savedUser && savedFarm) {
      setUser(JSON.parse(savedUser));
      setFarm(JSON.parse(savedFarm));
      setView('dashboard');
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('agrishield_lang', lang);
  };

  const handleLogin = (userData: any) => {
    setUser(userData);
    localStorage.setItem('agrishield_user', JSON.stringify(userData));
    setView('registration');
  };

  const handleFarmComplete = (farmData: any) => {
    setFarm(farmData);
    localStorage.setItem('agrishield_farm', JSON.stringify(farmData));
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('agrishield_user');
    localStorage.removeItem('agrishield_farm');
    setUser(null);
    setFarm(null);
    setView('login');
    setIsMenuOpen(false);
  };

  const navigateTo = (screen: ActiveScreen) => {
    setActiveScreen(screen);
    setIsMenuOpen(false);
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <Dashboard userName={user?.name || 'Farmer'} language={language} onNavigate={setActiveScreen} />;
      case 'diagnosis':
        return <Diagnosis language={language} />;
      case 'analytics':
        return <Analytics language={language} />;
      case 'voice':
        return <VoiceUI language={language} />;
      default:
        return <Dashboard userName={user?.name || 'Farmer'} language={language} onNavigate={setActiveScreen} />;
    }
  };

  if (view === 'login') return <Login onLogin={handleLogin} language={language} onLanguageChange={changeLanguage} />;
  if (view === 'registration') return <FarmRegistration onComplete={handleFarmComplete} language={language} />;

  return (
    <div className="min-h-screen bg-app-bg text-soil">
      {/* Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div key="side-menu-container" className="fixed inset-0 z-[100]">
            <motion.div 
              key="menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-deep-green/60 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div 
              key="menu-content"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 h-full w-80 bg-white shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-fresh-green rounded-2xl flex items-center justify-center text-white font-bold">
                    {user?.name?.[0] || 'A'}
                  </div>
                  <div>
                    <h3 className="font-bold text-deep-green">{user?.name}</h3>
                    <p className="text-xs text-soil/40">Premium Shield Active</p>
                  </div>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-soil/5 rounded-xl">
                  <X className="w-6 h-6 text-soil" />
                </button>
              </div>

              <div className="mb-8 space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-soil/30 px-4">Language Settings</p>
                <div className="flex gap-2 px-4">
                  {(['en', 'hi', 'kn'] as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => changeLanguage(lang)}
                      className={cn(
                        "flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-tighter transition-all",
                        language === lang ? "bg-deep-green text-white" : "bg-soil/5 text-soil/40"
                      )}
                    >
                      {lang === 'en' ? 'English' : lang === 'hi' ? 'हिंदी' : 'ಕನ್ನಡ'}
                    </button>
                  ))}
                </div>
              </div>

              <nav className="flex-1 space-y-2">
                {[
                  { label: t.diagnosis, icon: ScanSearch, target: 'diagnosis' },
                  { label: t.analytics, icon: BarChart3, target: 'analytics' },
                  { label: t.voice, icon: Mic2, target: 'voice' },
                  { label: 'Profile Options', icon: UserIcon, target: 'home' }
                ].map((item) => (
                  <button 
                    key={item.label} 
                    onClick={() => navigateTo(item.target as ActiveScreen)}
                    className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-fresh-green/5 text-soil font-medium transition-colors"
                  >
                    <item.icon className="w-5 h-5 opacity-60" />
                    {item.label}
                  </button>
                ))}
              </nav>

              <button 
                onClick={handleLogout}
                className="flex items-center gap-4 p-4 rounded-2xl text-alert font-bold hover:bg-alert/5 transition-colors mt-auto"
              >
                <LogOut className="w-5 h-5" />
                {t.logout}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-20 px-6 flex items-center justify-between z-[60] bg-app-bg/60 backdrop-blur-xl border-b border-white/20">
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-soil/5"
        >
          <Menu className="w-6 h-6 text-deep-green" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 leaf-gradient rounded-xl flex items-center justify-center shadow-lg shadow-deep-green/20">
            <Shield className="w-5 h-5 text-white fill-white/20" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-deep-green tracking-tight leading-none text-lg">AgriShield AI</span>
            <span className="text-[10px] font-black text-soil/30 uppercase tracking-[0.2em] leading-none mt-1">Smart Guardian</span>
          </div>
        </div>
        <div className="w-12 h-12 bg-sun/10 rounded-2xl flex items-center justify-center border border-sun/20">
           <Sprout className="w-6 h-6 text-sun" />
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-20 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-8 left-6 right-6 z-50">
        <nav className="h-24 bg-deep-green rounded-[3rem] px-4 flex items-center justify-between shadow-[0_20px_50px_rgba(6,78,59,0.3)] border-t border-white/10">
          {[
            { id: 'home', icon: Home, label: language === 'en' ? 'Home' : language === 'hi' ? 'घर' : 'ಮನೆ' },
            { id: 'diagnosis', icon: ScanSearch, label: t.diagnosis },
            { id: 'voice', icon: Mic2, label: language === 'en' ? 'Voice' : language === 'hi' ? 'आवाज़' : 'ಧ್ವನಿ' },
            { id: 'analytics', icon: BarChart3, label: language === 'en' ? 'Stats' : language === 'hi' ? 'आंकड़े' : 'ಅಂಕಿಅಂಶ' }
          ].map((tab) => {
            const isActive = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveScreen(tab.id as ActiveScreen)}
                className={cn(
                  "relative flex flex-col items-center justify-center py-2 px-6 rounded-3xl transition-all duration-500",
                  isActive ? "bg-white text-deep-green scale-105" : "text-white/40"
                )}
              >
                <div className="relative z-10">
                  <tab.icon className={cn("w-6 h-6", isActive ? "stroke-[3]" : "stroke-2")} />
                </div>
                {isActive && (
                  <motion.span 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-black uppercase tracking-widest mt-1"
                  >
                    {tab.label}
                  </motion.span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
