import { Language } from './translations';

let voices: SpeechSynthesisVoice[] = [];

// Ensure voices are loaded
const loadVoices = (): Promise<SpeechSynthesisVoice[]> => {
  return new Promise((resolve) => {
    let v = window.speechSynthesis.getVoices();
    if (v.length > 0) {
      voices = v;
      resolve(v);
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        voices = window.speechSynthesis.getVoices();
        resolve(voices);
      };
    }
  });
};

// Initial load
loadVoices();

export const getVoiceForLanguage = async (language: Language): Promise<SpeechSynthesisVoice | null> => {
  if (voices.length === 0) {
    await loadVoices();
  }

  const langMap = { en: 'en-US', hi: 'hi-IN', kn: 'kn-IN' };
  const targetLang = langMap[language];

  // 1. Try exact match (e.g., 'hi-IN')
  let voice = voices.find(v => v.lang.toLowerCase() === targetLang.toLowerCase() || v.lang.toLowerCase().replace('_', '-') === targetLang.toLowerCase());
  
  // 2. Try matching just the language code (e.g., 'hi')
  if (!voice) {
    const langCode = targetLang.split('-')[0];
    voice = voices.find(v => v.lang.toLowerCase().startsWith(langCode));
  }

  // 3. Fallback to searching by name (some browsers have descriptive names like "Google Hindi")
  if (!voice) {
    const searchTerms = {
      hi: ['hindi', 'india', 'hi'],
      kn: ['kannada', 'india', 'kn'],
      en: ['english', 'google', 'en']
    };
    const terms = searchTerms[language];
    voice = voices.find(v => 
      terms.some(term => v.name.toLowerCase().includes(term))
    );
  }

  return voice || null;
};

export const speakText = async (
  text: string, 
  language: Language, 
  onStart?: () => void, 
  onEnd?: () => void,
  onError?: () => void
) => {
  if (!('speechSynthesis' in window)) {
    console.error('Speech synthesis not supported');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Create utterance
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set language preference
  const langMap = { en: 'en-US', hi: 'hi-IN', kn: 'kn-IN' };
  utterance.lang = langMap[language];
  
  // Select best voice asynchronously
  const voice = await getVoiceForLanguage(language);
  if (voice) {
    utterance.voice = voice;
  }

  // Adjust properties for better clarity
  utterance.pitch = 1.05; // Slightly higher for female-sounding AI
  utterance.rate = 0.95;   // Slightly slower for comprehension

  // Callbacks
  utterance.onstart = onStart || null;
  utterance.onend = onEnd || null;
  utterance.onerror = (e) => {
    console.error('Speech error:', e);
    if (onError) onError();
  };

  // Speak
  window.speechSynthesis.speak(utterance);
};
