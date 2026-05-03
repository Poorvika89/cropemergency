import React from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { TrendingUp, Activity, ShieldPlus, Leaf } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/lib/translations';

interface AnalyticsProps {
  language: Language;
}

const data = [
  { name: 'Mon', health: 85, risk: 20 },
  { name: 'Tue', health: 88, risk: 15 },
  { name: 'Wed', health: 70, risk: 45 },
  { name: 'Thu', health: 92, risk: 10 },
  { name: 'Fri', health: 90, risk: 12 },
  { name: 'Sat', health: 94, risk: 8 },
  { name: 'Sun', health: 96, risk: 5 },
];

export default function Analytics({ language }: AnalyticsProps) {
  const t = translations[language];

  return (
    <div className="pb-32 px-6 pt-12 space-y-8 max-w-2xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-deep-green">{t.analytics}</h1>
        <p className="text-soil/50">
          {language === 'en' ? 'Weekly health and yield trends' : language === 'hi' ? 'साप्ताहिक स्वास्थ्य और उपज रुझान' : 'ಸಾಪ್ತಾಹಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಇಳುವರಿ ಪ್ರವೃತ್ತಿಗಳು'}
        </p>
      </header>

      {/* Main Stat Ring */}
      <div className="flex justify-center py-8">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              className="text-soil/5"
            />
            <motion.circle
              cx="96"
              cy="96"
              r="80"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="12"
              strokeDasharray={502.4}
              initial={{ strokeDashoffset: 502.4 }}
              animate={{ strokeDashoffset: 502.4 * (1 - 0.94) }}
              transition={{ duration: 2, ease: "easeOut" }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4CAF50" />
                <stop offset="100%" stopColor="#1B5E20" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-black text-deep-green">94%</span>
            <span className="text-xs uppercase font-bold text-soil/40 tracking-widest">{language === 'en' ? 'Crop Safety' : 'फसल सुरक्षा'}</span>
          </div>
        </div>
      </div>

      {/* Graphs */}
      <div className="space-y-6">
        <div className="glass-card rounded-[3rem] p-8 organic-shadow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-deep-green text-lg tracking-tight">
                {language === 'en' ? 'Health Index' : 'स्वास्थ्य सूचकांक'}
              </h3>
              <p className="text-xs text-soil/40">{language === 'en' ? 'Consistency across all sectors' : 'सभी क्षेत्रों में निरंतरता'}</p>
            </div>
            <div className="p-3 bg-fresh-green/10 rounded-2xl text-fresh-green">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#A0A0A0', fontSize: 12 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '20px', 
                    border: 'none', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    padding: '10px 15px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="health" 
                  stroke="#4CAF50" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorHealth)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mini Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-6 rounded-[2.5rem]">
            <Activity className="w-6 h-6 text-warning mb-3" />
            <p className="text-2xl font-bold text-deep-green">1.2%</p>
            <p className="text-xs text-soil/40 font-bold uppercase tracking-wider">{language === 'en' ? 'Avg. Pest Risk' : 'औसत कीट जोखिम'}</p>
          </div>
          <div className="glass-card p-6 rounded-[2.5rem]">
            <ShieldPlus className="w-6 h-6 text-sky mb-3" />
            <p className="text-2xl font-bold text-deep-green">8.4k</p>
            <p className="text-xs text-soil/40 font-bold uppercase tracking-wider">{language === 'en' ? 'Saved (kg)' : 'बचाया गया (किग्रा)'}</p>
          </div>
        </div>

        {/* Insight List */}
        <div className="space-y-2">
           <p className="font-bold text-deep-green ml-2">{language === 'en' ? 'Recent Insights' : 'हालिया विचार'}</p>
           {[
             { label: language === 'en' ? 'Soil Nitrates Increased' : 'मिट्टी के नाइट्रेट बढ़े', color: 'bg-fresh-green', val: '+12%' },
             { label: language === 'en' ? 'Water Usage Optimized' : 'पानी का उपयोग अनुकूलित', color: 'bg-sky', val: '-8%' },
             { label: language === 'en' ? 'Yield Forecast Improved' : 'उपज पूर्वानुमान में सुधार', color: 'bg-sun', val: '+5%' }
           ].map((item, id) => (
             <div key={id} className="flex items-center gap-4 p-4 glass-card rounded-3xl">
               <div className={cn("w-2 h-2 rounded-full", item.color)} />
               <p className="flex-1 text-sm font-medium text-soil/70">{item.label}</p>
               <span className="text-sm font-bold text-deep-green">{item.val}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
