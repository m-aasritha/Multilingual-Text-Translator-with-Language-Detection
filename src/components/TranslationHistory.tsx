import React from 'react';
import { History, RotateCcw } from 'lucide-react';

interface HistoryItem {
  id: string;
  sourceText: string;
  detectedLanguage: string;
  timestamp: Date;
}

interface TranslationHistoryProps {
  history: HistoryItem[];
  onSelectHistoryItem: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export const TranslationHistory: React.FC<TranslationHistoryProps> = ({
  history,
  onSelectHistoryItem,
  onClearHistory,
}) => {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 text-gray-500">
          <History className="w-4 h-4" />
          <span className="text-sm">Translation history will appear here</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-blue-500" />
          <span className="text-sm font-medium text-gray-700">Recent Translations</span>
        </div>
        <button
          onClick={onClearHistory}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          title="Clear history"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {history.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectHistoryItem(item)}
            className="w-full text-left p-2 rounded-md border border-gray-100 hover:bg-blue-50 hover:border-blue-200 transition-colors group"
          >
            <div className="text-sm text-gray-800 truncate group-hover:text-blue-700">
              {item.sourceText}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {item.detectedLanguage} • {item.timestamp.toLocaleTimeString()}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};