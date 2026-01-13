
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">V</span>
              </div>
              <span className="text-lg font-bold text-slate-800">Veritas Fake News Detection</span>
            </div>
            <p className="text-slate-500 text-sm">Empowering truth in the digital age.</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-slate-600 text-sm">
              &copy; {new Date().getFullYear()} Senior Frontend Engineer | Developed for Placement Demo
            </p>
            <div className="mt-2 flex justify-center md:justify-end gap-4 text-slate-400">
              <a href="#" className="hover:text-indigo-600 transition-colors text-xs uppercase tracking-widest font-semibold">GitHub</a>
              <a href="#" className="hover:text-indigo-600 transition-colors text-xs uppercase tracking-widest font-semibold">Privacy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors text-xs uppercase tracking-widest font-semibold">Docs</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
