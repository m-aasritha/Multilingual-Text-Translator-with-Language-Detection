import React, { useState } from 'react';
import { Copy, Check, Loader2 } from 'lucide-react';

interface TranslationCardProps {
  language: string;
  languageName: string;
  flag: string;
  translation: string;
  isLoading: boolean;
  onTranslate: () => void;
}

export const TranslationCard: React.FC<TranslationCardProps> = ({
  language,
  languageName,
  flag,
  translation,
  isLoading,
  onTranslate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (translation && !isLoading) {
      await navigator.clipboard.writeText(translation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{flag}</span>
          <span className="font-medium text-gray-800">{languageName}</span>
        </div>
        {translation && !isLoading && (
          <button
            onClick={handleCopy}
            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="Copy translation"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
      
      <div className="min-h-[80px] relative">
        {isLoading ? (
          <div className="flex items-center justify-center h-20">
            <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
          </div>
        ) : translation ? (
          <p className="text-gray-700 leading-relaxed">{translation}</p>
        ) : (
          <div className="flex items-center justify-center h-20">
            <button
              onClick={onTranslate}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
            >
              Translate to {languageName}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};