export type Language = 'en' | 'hi' | 'kn';

export const translations = {
  en: {
    // Login
    welcome: 'Welcome',
    subtitle: 'Guardian of the Harvest',
    login_title: 'Login to AgriShield',
    phone_label: 'Phone Number',
    verify: 'Verify Identity',
    name_label: 'Full Name',
    address_label: 'Farm Address',
    
    // Dashboard
    dashboard_greeting: 'Hello',
    health_status: 'Farm status: Healthy',
    weather_title: 'Current Weather',
    advice_title: 'Smart Advisor',
    diagnosis: 'Diagnosis',
    analytics: 'Analytics',
    voice: 'Voice Assistant',
    call_expert: 'Call an Expert',
    expert_help: 'Professional Advice',
    active_shields: 'Active Shields',
    view_all: 'View All',
    logout: 'Logout',
    
    // Weather
    mostly_sunny: 'Mostly Sunny',
    feels_like: 'Feels like',
    humidity: 'Humidity',
    wind: 'Wind',
    uv_level: 'UV Level',
    
    // Voice Assistant
    voice_greeting: 'How can I help?',
    voice_subtitle: 'Ask about weather, pests, or farm advice',
    listening: 'Listening...',
    listening_in: 'Listening in English',
    voice_stop: 'Stop',
    voice_listen: 'Listen',
    
    // Diagnosis
    upload_image: 'Upload Image',
    take_photo: 'Take Photo',
    scanning: 'Scanning plant health...',
    recommended_actions: 'Recommended Actions',
    scan_health: 'AI Health Scan',
    yield_insights: 'Yield Insights',
    
    // App Shell
    home: 'Home',
    voice_bottom: 'Voice',
    stats: 'Stats',
    premium_status: 'Premium Shield Active',
    profile_options: 'Profile Options',
    lang_settings: 'Language Settings',
    
    // Analytics
    weekly_trends: 'Weekly health and yield trends',
    crop_safety: 'Crop Safety',
    health_index: 'Health Index',
    sector_consistency: 'Consistency across all sectors',
    avg_pest_risk: 'Avg. Pest Risk',
    saved_kg: 'Saved (kg)',
    recent_insights: 'Recent Insights',
    nitrates_inc: 'Soil Nitrates Increased',
    water_opt: 'Water Usage Optimized',
    yield_forecast_inc: 'Yield Forecast Improved',
    
    // Voice Suggestions
    suggest_pest: 'Pest Alert?',
    suggest_rain: 'Rain forecast?',
    suggest_nitrogen: 'Nitrogen level?',
    
    // Registration
    focus: 'Focus',
    focus_desc: 'What is the primary harvest of your field?',
    activate_shield: 'Activate Shield',
    syncing: 'Syncing AI...',
    grains: 'Wheat & Grains',
    vegetables: 'Organic Vegetables',
    fruits: 'Exotic Fruits',
    intercropping: 'Intercropping'
  },
  hi: {
    // Login
    welcome: 'स्वागत है',
    subtitle: 'फसल का रक्षक',
    login_title: 'AgriShield में लॉगिन करें',
    phone_label: 'फ़ोन नंबर',
    verify: 'पहचान सत्यापित करें',
    name_label: 'पूरा नाम',
    address_label: 'फार्म का पता',
    
    // Dashboard
    dashboard_greeting: 'नमस्ते',
    health_status: 'फार्म की स्थिति: स्वस्थ',
    weather_title: 'वर्तमान मौसम',
    advice_title: 'स्मार्ट सलाहकार',
    diagnosis: 'निदान',
    analytics: 'विश्लेषण',
    voice: 'वॉयस असिस्टेंट',
    call_expert: 'विशेषज्ञ को बुलाएं',
    expert_help: 'पेशेवर सलाह',
    active_shields: 'सक्रिय कवच',
    view_all: 'सभी देखें',
    logout: 'लॉगआउट',
    
    // Weather
    mostly_sunny: 'ज्यादातर धूप',
    feels_like: 'महसूस होता है',
    humidity: 'आर्द्रता',
    wind: 'हवा',
    uv_level: 'यूवी स्तर',
    
    // Voice Assistant
    voice_greeting: 'मैं आपकी कैसे मदद कर सकता हूँ?',
    voice_subtitle: 'मौसम, कीटों या कृषि सलाह के बारे में पूछें',
    listening: 'सुन रहा हूँ...',
    listening_in: 'हिंदी में सुन रहा हूँ',
    voice_stop: 'रोकें',
    voice_listen: 'सुनें',
    
    // Diagnosis
    upload_image: 'छवि अपलोड करें',
    take_photo: 'फोटो लें',
    scanning: 'पौधे के स्वास्थ्य की जांच हो रही है...',
    recommended_actions: 'अनुशंसित क्रियाएं',
    scan_health: 'एआई हेल्थ स्कैन',
    yield_insights: 'पैदावार अंतर्दೃष्टि',
    
    // App Shell
    home: 'घर',
    voice_bottom: 'आवाज़',
    stats: 'आंकड़े',
    premium_status: 'प्रीमियम शील्ड सक्रिय',
    profile_options: 'प्रोफ़ाइल विकल्प',
    lang_settings: 'भाषा सेटिंग',
    
    // Analytics
    weekly_trends: 'साप्ताहिक स्वास्थ्य और उपज रुझान',
    crop_safety: 'फसल सुरक्षा',
    health_index: 'स्वास्थ्य सूಚಕಾंक',
    sector_consistency: 'सभी क्षेत्रों में निरंतरता',
    avg_pest_risk: 'औसत कीट जोखिम',
    saved_kg: 'बचाया गया (किग्रा)',
    recent_insights: 'हालिया विचार',
    nitrates_inc: 'मिट्टी के नाइट्रेट बढ़े',
    water_opt: 'पानी का उपयोग अनुकूलित',
    yield_forecast_inc: 'उपज पूर्वानुमान में सुधार',
    
    // Voice Suggestions
    suggest_pest: 'कीट अलर्ट?',
    suggest_rain: 'बारिश का पूर्वानुमान?',
    suggest_nitrogen: 'नाइट्रोजन स्तर?',
    
    // Registration
    focus: 'फोकस',
    focus_desc: 'आपके क्षेत्र की मुख्य फसल क्या है?',
    activate_shield: 'कवच सक्रिय करें',
    syncing: 'एआई सिंक हो रहा है...',
    grains: 'गेहूं और अनाज',
    vegetables: 'जैविक सब्जियां',
    fruits: 'विदेशी फल',
    intercropping: 'अंतःफसल'
  },
  kn: {
    // Login
    welcome: 'ಸ್ವಾಗತ',
    subtitle: 'ಬೆಳೆಯ ರಕ್ಷಕ',
    login_title: 'AgriShield ಗೆ ಲಾಗಿನ್ ಮಾಡಿ',
    phone_label: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    verify: 'ಗುರುತನ್ನು ದೃಢೀಕರಿಸಿ',
    name_label: 'ಪೂರ್ಣ ಹೆಸರು',
    address_label: 'ಕೃಷಿ ವಿಳಾಸ',
    
    // Dashboard
    dashboard_greeting: 'ನಮಸ್ಕಾರ',
    health_status: 'ಕೃಷಿ ಸ್ಥಿತಿ: ಆರೋಗ್ಯಕರ',
    weather_title: 'ಪ್ರಸ್ತುತ ಹವಾಮಾನ',
    advice_title: 'ಸ್ಮಾರ್ಟ್ ಸಲಹೆಗಾರ',
    diagnosis: 'ರೋಗ ಪತ್ತೆ',
    analytics: 'ವಿಶ್ಲೇಷಣೆ',
    voice: 'ಧ್ವನಿ ಸಹಾಯಕ',
    call_expert: 'ತಜ್ಞರನ್ನು ಕರೆ ಮಾಡಿ',
    expert_help: 'ವೃತ್ತಿಪರ ಸಲಹೆ',
    active_shields: 'ಸಕ್ರಿಯ ರಕ್ಷಣೆ',
    view_all: 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ',
    logout: 'ಲಾಗ್ ಔಟ್',
    
    // Weather
    mostly_sunny: 'ಹೆಚ್ಚಾಗಿ ಬಿಸಿಲು',
    feels_like: 'ಅನಿಸುತ್ತದೆ',
    humidity: 'ಆರ್ದ್ರತೆ',
    wind: 'ಗಾಳಿ',
    uv_level: 'ಯುವಿ ಮಟ್ಟ',
    
    // Voice Assistant
    voice_greeting: 'ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    voice_subtitle: 'ಹವಾಮಾನ, ಕೀಟಗಳು ಅಥವಾ ಕೃಷಿ ಸಲಹೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ',
    listening: 'ಆಲಿಸಲಾಗುತ್ತಿದೆ...',
    listening_in: 'ಕನ್ನಡದಲ್ಲಿ ಆಲಿಸಲಾಗುತ್ತಿದೆ',
    voice_stop: 'ನಿಲ್ಲಿಸಿ',
    voice_listen: 'ಕೇಳಿ',
    
    // Diagnosis
    upload_image: 'ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    take_photo: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
    scanning: 'ಸಸ್ಯದ ಆರೋಗ್ಯ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    recommended_actions: 'ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮಗಳು',
    scan_health: 'AI ಆರೋಗ್ಯ ಸ್ಕ್ಯಾನ್',
    yield_insights: 'ಇಳುವರಿ ಒಳನೋಟಗಳು',
    
    // App Shell
    home: 'ಮನೆ',
    voice_bottom: 'ಧ್ವನಿ',
    stats: 'ಅಂಕಿಅಂಶ',
    premium_status: 'ಪ್ರೀಮಿಯಂ ರಕ್ಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ',
    profile_options: 'ಪ್ರೊಫೈಲ್ ಆಯ್ಕೆಗಳು',
    lang_settings: 'ಭಾಷಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    
    // Analytics
    weekly_trends: 'ಸಾಪ್ತಾಹಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಇಳುವರಿ ಪ್ರವೃತ್ತಿಗಳು',
    crop_safety: 'ಬೆಳೆ ಸುರಕ್ಷತೆ',
    health_index: 'ಆರೋಗ್ಯ ಸೂಚ್ಯಂಕ',
    sector_consistency: 'ಎಲ್ಲಾ ವಲಯಗಳಲ್ಲಿ ಸ್ಥಿರತೆ',
    avg_pest_risk: 'ಸರಾಸರಿ ಕೀಟಗಳ ಅಪಾಯ',
    saved_kg: 'ಉಳಿಸಲಾಗಿದೆ (ಕೆಜಿ)',
    recent_insights: 'ಇತ್ತೀಚಿನ ಒಳನೋಟಗಳು',
    nitrates_inc: 'ಮಣ್ಣಿನ ನೈಟ್ರೇಟ್ ಹೆಚ್ಚಳ',
    water_opt: 'ನೀರಿನ ಬಳಕೆ ಅತ್ಯುತ್ತಮವಾಗಿದೆ',
    yield_forecast_inc: 'ಇಳುವರಿ ಮುನ್ಸೂಚನೆ ಸುಧಾರಿಸಿದೆ',
    
    // Voice Suggestions
    suggest_pest: 'ಕೀಟ ಅಲರ್ಟ್?',
    suggest_rain: 'ಮಳೆ ಮುನ್ಸೂಚನೆ?',
    suggest_nitrogen: 'ಸಾರಜನಕ ಮಟ್ಟ?',
    
    // Registration
    focus: 'ಗಮನ',
    focus_desc: 'ನಿಮ್ಮ ಹೊಲದ ಪ್ರಾಥಮಿಕ ಬೆಳೆ ಯಾವುದು?',
    activate_shield: 'ಕವಚ ಸಕ್ರಿಯಗೊಳಿಸಿ',
    syncing: 'AI ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...',
    grains: 'ಗೋಧಿ ಮತ್ತು ಧಾನ್ಯಗಳು',
    vegetables: 'ಸಾವಯವ ತರಕಾರಿಗಳು',
    fruits: 'ವಿಲಕ್ಷಣ ಹಣ್ಣುಗಳು',
    intercropping: 'ಅಂತರ ಬೆಳೆ'
  }
};
