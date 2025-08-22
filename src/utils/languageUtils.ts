export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const supportedLanguages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
];

// Simulate language detection with pattern matching
export const detectLanguage = (text: string) => {
  if (!text.trim()) return [];

  const patterns = [
    { code: 'en', patterns: ['the', 'and', 'is', 'in', 'to', 'of', 'a', 'that', 'it', 'with'] },
    { code: 'es', patterns: ['el', 'la', 'de', 'que', 'y', 'es', 'en', 'un', 'se', 'no'] },
    { code: 'fr', patterns: ['le', 'de', 'et', 'à', 'un', 'il', 'être', 'et', 'en', 'avoir'] },
    { code: 'de', patterns: ['der', 'die', 'und', 'in', 'den', 'von', 'zu', 'das', 'mit', 'sich'] },
    { code: 'it', patterns: ['il', 'di', 'che', 'e', 'la', 'per', 'un', 'in', 'è', 'con'] },
    { code: 'pt', patterns: ['o', 'de', 'e', 'a', 'que', 'do', 'da', 'em', 'um', 'para'] },
    { code: 'ru', patterns: ['в', 'и', 'не', 'на', 'с', 'что', 'он', 'это', 'как', 'по'] },
    { code: 'zh', patterns: ['的', '了', '是', '我', '你', '他', '她', '在', '有', '这'] },
    { code: 'ja', patterns: ['の', 'に', 'は', 'を', 'た', 'が', 'で', 'て', 'と', 'し'] },
    { code: 'ar', patterns: ['في', 'من', 'على', 'إلى', 'عن', 'مع', 'هذا', 'هذه', 'التي', 'الذي'] },
  ];

  const lowerText = text.toLowerCase();
  const words = lowerText.split(/\s+/);
  
  const scores = patterns.map(({ code, patterns: langPatterns }) => {
    const matches = words.filter(word => langPatterns.includes(word)).length;
    const score = matches / words.length;
    
    const language = supportedLanguages.find(l => l.code === code);
    return {
      language: code,
      languageName: language?.name || code,
      flag: language?.flag || '🌐',
      confidence: Math.min(score * 3, 1), // Boost confidence for demo
    };
  }).filter(result => result.confidence > 0);

  // Add some randomness for demo purposes
  if (scores.length === 0) {
    const randomLang = supportedLanguages[Math.floor(Math.random() * 3)]; // Bias towards common languages
    scores.push({
      language: randomLang.code,
      languageName: randomLang.name,
      flag: randomLang.flag,
      confidence: 0.6 + Math.random() * 0.3,
    });
  }

  return scores.sort((a, b) => b.confidence - a.confidence).slice(0, 3);
};

// Simulate translation (in production, you'd use a real API)
export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
  try {
    // Use MyMemory Translation API (free, no API key required)
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLanguage}`
    );
    
    if (!response.ok) {
      throw new Error('Translation API request failed');
    }
    
    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData?.translatedText) {
      return data.responseData.translatedText;
    } else {
      throw new Error('Translation not available');
    }
  } catch (error) {
    console.error('Translation error:', error);
    
    // Fallback to LibreTranslate API (also free)
    try {
      const response = await fetch('https://libretranslate.de/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          q: text,
          source: 'en',
          target: targetLanguage,
          format: 'text'
        })
      });
      
      if (!response.ok) {
        throw new Error('LibreTranslate API request failed');
      }
      
      const data = await response.json();
      return data.translatedText || `Translation unavailable for ${targetLanguage}`;
    } catch (fallbackError) {
      console.error('Fallback translation error:', fallbackError);
      
      // Final fallback - basic word substitution for common words
      const basicTranslations: Record<string, Record<string, string>> = {
        'hello': { es: 'hola', fr: 'bonjour', de: 'hallo', it: 'ciao', pt: 'olá', ru: 'привет', ja: 'こんにちは', ko: '안녕', zh: '你好', ar: 'مرحبا', hi: 'नमस्ते' },
        'world': { es: 'mundo', fr: 'monde', de: 'welt', it: 'mondo', pt: 'mundo', ru: 'мир', ja: '世界', ko: '세계', zh: '世界', ar: 'عالم', hi: 'दुनिया' },
        'good': { es: 'bueno', fr: 'bon', de: 'gut', it: 'buono', pt: 'bom', ru: 'хорошо', ja: '良い', ko: '좋은', zh: '好', ar: 'جيد', hi: 'अच्छा' },
        'morning': { es: 'mañana', fr: 'matin', de: 'morgen', it: 'mattina', pt: 'manhã', ru: 'утро', ja: '朝', ko: '아침', zh: '早晨', ar: 'صباح', hi: 'सुबह' },
        'thank': { es: 'gracias', fr: 'merci', de: 'danke', it: 'grazie', pt: 'obrigado', ru: 'спасибо', ja: 'ありがとう', ko: '감사', zh: '谢谢', ar: 'شكرا', hi: 'धन्यवाद' },
        'you': { es: 'tú', fr: 'vous', de: 'du', it: 'tu', pt: 'você', ru: 'ты', ja: 'あなた', ko: '당신', zh: '你', ar: 'أنت', hi: 'आप' },
        'love': { es: 'amor', fr: 'amour', de: 'liebe', it: 'amore', pt: 'amor', ru: 'любовь', ja: '愛', ko: '사랑', zh: '爱', ar: 'حب', hi: 'प्रेम' },
        'happy': { es: 'feliz', fr: 'heureux', de: 'glücklich', it: 'felice', pt: 'feliz', ru: 'счастливый', ja: '幸せ', ko: '행복한', zh: '快乐', ar: 'سعيد', hi: 'खुश' },
        'today': { es: 'hoy', fr: 'aujourd\'hui', de: 'heute', it: 'oggi', pt: 'hoje', ru: 'сегодня', ja: '今日', ko: '오늘', zh: '今天', ar: 'اليوم', hi: 'आज' },
        'beautiful': { es: 'hermoso', fr: 'beau', de: 'schön', it: 'bello', pt: 'bonito', ru: 'красивый', ja: '美しい', ko: '아름다운', zh: '美丽', ar: 'جميل', hi: 'सुंदर' },
        'water': { es: 'agua', fr: 'eau', de: 'wasser', it: 'acqua', pt: 'água', ru: 'вода', ja: '水', ko: '물', zh: '水', ar: 'ماء', hi: 'पानी' },
        'food': { es: 'comida', fr: 'nourriture', de: 'essen', it: 'cibo', pt: 'comida', ru: 'еда', ja: '食べ物', ko: '음식', zh: '食物', ar: 'طعام', hi: 'भोजन' },
        'house': { es: 'casa', fr: 'maison', de: 'haus', it: 'casa', pt: 'casa', ru: 'дом', ja: '家', ko: '집', zh: '房子', ar: 'منزل', hi: 'घर' },
        'family': { es: 'familia', fr: 'famille', de: 'familie', it: 'famiglia', pt: 'família', ru: 'семья', ja: '家族', ko: '가족', zh: '家庭', ar: 'عائلة', hi: 'परिवार' },
        'friend': { es: 'amigo', fr: 'ami', de: 'freund', it: 'amico', pt: 'amigo', ru: 'друг', ja: '友達', ko: '친구', zh: '朋友', ar: 'صديق', hi: 'दोस्त' },
        'time': { es: 'tiempo', fr: 'temps', de: 'zeit', it: 'tempo', pt: 'tempo', ru: 'время', ja: '時間', ko: '시간', zh: '时间', ar: 'وقت', hi: 'समय' },
        'yes': { es: 'sí', fr: 'oui', de: 'ja', it: 'sì', pt: 'sim', ru: 'да', ja: 'はい', ko: '네', zh: '是的', ar: 'نعم', hi: 'हाँ' },
        'no': { es: 'no', fr: 'non', de: 'nein', it: 'no', pt: 'não', ru: 'нет', ja: 'いいえ', ko: '아니요', zh: '不', ar: 'لا', hi: 'नहीं' },
        'please': { es: 'por favor', fr: 's\'il vous plaît', de: 'bitte', it: 'per favore', pt: 'por favor', ru: 'пожалуйста', ja: 'お願いします', ko: '제발', zh: '请', ar: 'من فضلك', hi: 'कृपया' },
        'sorry': { es: 'lo siento', fr: 'désolé', de: 'entschuldigung', it: 'scusa', pt: 'desculpa', ru: 'извините', ja: 'すみません', ko: '미안해요', zh: '对不起', ar: 'آسف', hi: 'माफ़ करना' }
      };
      
      // Try basic word-by-word translation as final fallback
      const words = text.toLowerCase().split(/\s+/);
      const translatedWords = words.map(word => {
        const cleanWord = word.replace(/[^\w]/g, '');
        return basicTranslations[cleanWord]?.[targetLanguage] || word;
      });
      
      const result = translatedWords.join(' ');
      return result !== text.toLowerCase() ? result : `[${targetLanguage.toUpperCase()}] ${text}`;
    }
  }
};