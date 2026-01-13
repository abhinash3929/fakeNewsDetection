
import React, { useState } from 'react';

interface NewsFormProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const NewsForm: React.FC<NewsFormProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const MAX_CHARS = 5000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste news article, headline, or claim here..."
          className="w-full h-64 p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none shadow-sm"
          maxLength={MAX_CHARS}
          disabled={isLoading}
        />
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <span className={`text-xs font-medium ${text.length > MAX_CHARS * 0.9 ? 'text-red-500' : 'text-slate-400'}`}>
            {text.length} / {MAX_CHARS}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || text.trim().length === 0}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
          isLoading || text.trim().length === 0
            ? 'bg-slate-300 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing Metadata...
          </>
        ) : (
          <>
            Analyze News Content
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
};

export default NewsForm;
