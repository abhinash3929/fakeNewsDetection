
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-50/50 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            Detect Fake News <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
              Instantly & Accurately
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10">
            Harnessing the power of advanced Natural Language Processing and Machine Learning to verify information in real-time. Combat misinformation with precision.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/detect"
              className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all"
            >
              Check News Now
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"
            >
              How it works
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Feature section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "92% Accuracy",
            desc: "Powered by Gemini 3 state-of-the-art NLP models trained on verified datasets.",
            icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          },
          {
            title: "Real-time Analysis",
            desc: "Get results in milliseconds. Paste any article and get an instant credibility score.",
            icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          },
          {
            title: "Contextual Evidence",
            desc: "We don't just predict; we provide reasoning based on semantic patterns and metadata.",
            icon: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
          }
        ].map((feat, i) => (
          <div key={i} className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feat.icon} />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </section>

      {/* Trust Builder */}
      <section className="bg-slate-900 py-16 rounded-[40px] mx-4 overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
          <svg className="w-96 h-96" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" d="M44.7,-76.4C58.2,-69.2,70.1,-58,78.5,-44.6C86.9,-31.2,91.8,-15.6,90.4,-0.8C89.1,14,81.4,28,72.4,40.7C63.4,53.4,53.1,64.8,40.4,72.4C27.8,80.1,12.9,84,-1.3,86.2C-15.5,88.4,-31,88.9,-44.6,82.6C-58.1,76.3,-69.7,63.1,-77.3,48.8C-84.9,34.5,-88.5,19,-87.3,4C-86.2,-11,-80.3,-25.6,-71.4,-38.3C-62.6,-50.9,-50.8,-61.6,-37.9,-69.2C-25.1,-76.8,-11.2,-81.4,1.8,-84.6C14.8,-87.8,29.6,-89.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Designed for a Transparent Future</h2>
          <p className="text-indigo-200 text-lg mb-8 opacity-80">
            Misinformation costs economies billions and polarizes societies. Veritas provides the tools for citizens, journalists, and researchers to verify the digital landscape.
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale invert">
            {/* Mock logos */}
            <span className="text-white text-xl font-bold">NewsGuardian</span>
            <span className="text-white text-xl font-bold">TruthTrack</span>
            <span className="text-white text-xl font-bold">VeriFact</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
