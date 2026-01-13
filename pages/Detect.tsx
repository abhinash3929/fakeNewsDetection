
import React, { useState } from 'react';
import NewsForm from '../components/NewsForm';
import ResultCard from '../components/ResultCard';
import { detectNews } from '../services/newsService';
import { PredictionResult } from '../types';

const Detect: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async (content: string) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const prediction = await detectNews(content);
      setResult(prediction);
    } catch (err: any) {
      setError(err.message || "Failed to analyze the news. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">News Content Analysis</h2>
        <p className="text-slate-600">
          Paste the full text of a news article or a specific claim to begin the neural verification process.
        </p>
      </div>

      <div className="glass p-8 rounded-[32px] shadow-2xl relative">
        <NewsForm onAnalyze={handleAnalysis} isLoading={loading} />

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        {result && <ResultCard result={result} />}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
          <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Best Practices
          </h4>
          <ul className="text-sm text-slate-600 space-y-2">
            <li>• Use at least 200 words for better accuracy.</li>
            <li>• Include the headline if possible.</li>
            <li>• Avoid copy-pasting code or purely creative writing.</li>
          </ul>
        </div>
        <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
          <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04zM12 10a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            Privacy Focus
          </h4>
          <p className="text-sm text-slate-600">
            All content analyzed is encrypted in transit and not stored on our permanent servers. Your analysis history is strictly local.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Detect;
