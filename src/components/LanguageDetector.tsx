import React from 'react';
import { Globe, Zap } from 'lucide-react';

interface LanguageDetection {
  language: string;
  languageName: string;
  confidence: number;
  flag: string;
}

interface LanguageDetectorProps {
  detectedLanguages: LanguageDetection[];
  isDetecting: boolean;
}

export const LanguageDetector: React.FC<LanguageDetectorProps> = ({
  detectedLanguages,
  isDetecting,
}) => {
  if (isDetecting) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-blue-500 animate-pulse" />
          <span className="text-sm font-medium text-gray-700">Detecting Language...</span>
        </div>
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded-md"></div>
        </div>
      </div>
    );
  }

  if (detectedLanguages.length === 0) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 text-gray-500">
          <Globe className="w-4 h-4" />
          <span className="text-sm">Type text to detect language</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-3">
        <Globe className="w-4 h-4 text-blue-500" />
        <span className="text-sm font-medium text-gray-700">Language Detection</span>
      </div>
      <div className="space-y-2">
        {detectedLanguages.map((lang, index) => (
          <div key={lang.language} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">{lang.flag}</span>
              <span className="text-sm font-medium text-gray-800">{lang.languageName}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    index === 0 ? 'bg-green-500' : 'bg-blue-400'
                  }`}
                  style={{ width: `${lang.confidence * 100}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-600">{Math.round(lang.confidence * 100)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};