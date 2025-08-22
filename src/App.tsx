import React, { useState, useEffect, useCallback } from 'react';
import { Languages, Globe2, BookOpen } from 'lucide-react';
import { LanguageDetector } from './components/LanguageDetector';
import { TranslationCard } from './components/TranslationCard';
import { TranslationHistory } from './components/TranslationHistory';
import { detectLanguage, translateText, supportedLanguages } from './utils/languageUtils';

interface Translation {
  language: string;
  text: string;
  isLoading: boolean;
}

interface HistoryItem {
  id: string;
  sourceText: string;
  detectedLanguage: string;
  timestamp: Date;
}

function App() {
  const [sourceText, setSourceText] = useState('');
  const [detectedLanguages, setDetectedLanguages] = useState<any[]>([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const [translations, setTranslations] = useState<Record<string, Translation>>({});
  const [selectedTargetLanguages, setSelectedTargetLanguages] = useState(['es', 'fr', 'de']);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Debounced language detection
  useEffect(() => {
    if (!sourceText.trim()) {
      setDetectedLanguages([]);
      return;
    }

    setIsDetecting(true);
    const timer = setTimeout(() => {
      const detected = detectLanguage(sourceText);
      setDetectedLanguages(detected);
      setIsDetecting(false);
      
      // Add to history
      if (detected.length > 0) {
        const newHistoryItem: HistoryItem = {
          id: Date.now().toString(),
          sourceText: sourceText.slice(0, 50) + (sourceText.length > 50 ? '...' : ''),
          detectedLanguage: detected[0].languageName,
          timestamp: new Date(),
        };
        setHistory(prev => [newHistoryItem, ...prev.slice(0, 9)]);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [sourceText]);

  const handleTranslate = useCallback(async (targetLanguage: string) => {
    if (!sourceText.trim()) return;

    setTranslations(prev => ({
      ...prev,
      [targetLanguage]: { language: targetLanguage, text: '', isLoading: true }
    }));

    try {
      const translatedText = await translateText(sourceText, targetLanguage);
      setTranslations(prev => ({
        ...prev,
        [targetLanguage]: { language: targetLanguage, text: translatedText, isLoading: false }
      }));
    } catch (error) {
      setTranslations(prev => ({
        ...prev,
        [targetLanguage]: { language: targetLanguage, text: 'Translation failed', isLoading: false }
      }));
    }
  }, [sourceText]);

  const handleLanguageToggle = (languageCode: string) => {
    setSelectedTargetLanguages(prev => {
      if (prev.includes(languageCode)) {
        return prev.filter(code => code !== languageCode);
      } else {
        return [...prev, languageCode];
      }
    });
  };

  const handleHistorySelect = (item: HistoryItem) => {
    const fullText = history.find(h => h.id === item.id)?.sourceText || item.sourceText;
    setSourceText(fullText);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  // Auto-translate when source text changes and we have detected language
  useEffect(() => {
    if (sourceText.trim() && detectedLanguages.length > 0) {
      selectedTargetLanguages.forEach(lang => {
        if (detectedLanguages[0].language !== lang) {
          handleTranslate(lang);
        }
      });
    }
  }, [sourceText, detectedLanguages, selectedTargetLanguages, handleTranslate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Languages className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Multilingual Translator</h1>
                
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <BookOpen className="w-4 h-4" />
              <span>Educational Tool</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Input and Detection */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Globe2 className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-semibold text-gray-800">Source Text</h2>
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Type or paste text in any language..."
                className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700 leading-relaxed"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
              />
              <div className="mt-2 text-xs text-gray-500">
                {sourceText.length} characters
              </div>
            </div>

            <LanguageDetector
              detectedLanguages={detectedLanguages}
              isDetecting={isDetecting}
            />

            <TranslationHistory
              history={history}
              onSelectHistoryItem={handleHistorySelect}
              onClearHistory={handleClearHistory}
            />
          </div>

          {/* Right Panel - Translations */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Target Languages</h2>
              <div className="grid grid-cols-2 gap-2">
                {supportedLanguages.slice(0, 12).map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageToggle(lang.code)}
                    className={`flex items-center gap-2 p-2 rounded-md text-sm transition-all ${
                      selectedTargetLanguages.includes(lang.code)
                        ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                        : 'bg-gray-50 text-gray-700 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-800">Translations</h2>
              {selectedTargetLanguages.map((langCode) => {
                const language = supportedLanguages.find(l => l.code === langCode);
                const translation = translations[langCode];
                
                if (!language) return null;

                return (
                  <TranslationCard
                    key={langCode}
                    language={langCode}
                    languageName={language.name}
                    flag={language.flag}
                    translation={translation?.text || ''}
                    isLoading={translation?.isLoading || false}
                    onTranslate={() => handleTranslate(langCode)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;