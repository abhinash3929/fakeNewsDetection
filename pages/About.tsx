
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">The Battle for Truth</h2>
        <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">What is Fake News?</h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            Fake news is false or misleading information presented as news. It often has the aim of damaging the reputation of a person or entity, or making money through advertising revenue.
          </p>
          <p className="text-slate-600 leading-relaxed">
            While "fake news" is an old phenomenon, the internet has allowed it to spread globally at unprecedented speed, creating an environment where truth is often buried under sensationalism.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-indigo-50">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Why Detection Matters?</h3>
          <ul className="space-y-4">
            {[
              "Protects Democratic Processes",
              "Prevents Public Panic and Polarization",
              "Ensures High-Quality Public Discourse",
              "Protects Corporate & Personal Reputations"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700">
                <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section>
        <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">How Veritas Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              name: "Feature Extraction",
              desc: "Our engine breaks down the text into linguistic markers, checking for syntax complexity and emotional tone."
            },
            {
              step: "02",
              name: "NLP + ML Analysis",
              desc: "We utilize advanced transformer models (Gemini 3 Flash) to identify patterns commonly found in fabricated content."
            },
            {
              step: "03",
              name: "Fact Correlation",
              desc: "The content is cross-referenced with established knowledge graphs to determine the likelihood of veracity."
            }
          ].map((item, i) => (
            <div key={i} className="relative p-8 bg-slate-50 rounded-3xl group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-indigo-100">
              <span className="text-6xl font-black text-indigo-100 absolute -top-4 -left-2 z-0 group-hover:text-indigo-50 transition-colors">{item.step}</span>
              <div className="relative z-10">
                <h4 className="text-xl font-bold text-slate-800 mb-3">{item.name}</h4>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 pt-20 border-t border-slate-200">
        <h3 className="text-2xl font-bold text-center text-slate-900 mb-8">Technology Stack</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {["React 18", "TypeScript", "Tailwind CSS", "Gemini 3 Flash", "NLP Engines", "Vite"].map((tech) => (
            <span key={tech} className="px-6 py-2 bg-indigo-50 text-indigo-700 rounded-full font-semibold text-sm border border-indigo-100">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
