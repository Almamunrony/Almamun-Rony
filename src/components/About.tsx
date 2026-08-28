import React from 'react';
import { 
  Building2, 
  Layers, 
  Database, 
  TrendingUp, 
  CheckCircle2, 
  FileSpreadsheet,
  Activity,
  Calculator,
  Compass,
  ArrowRight
} from 'lucide-react';
import { aboutData } from '../data/portfolioData';

interface AboutProps {
  isDarkMode: boolean;
}

export const About: React.FC<AboutProps> = ({ isDarkMode }) => {
  return (
    <section 
      id="about" 
      className={`py-20 border-t transition-colors ${
        isDarkMode ? 'bg-slate-950/60 border-slate-900' : 'bg-slate-50/70 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            About AL Mamun Rony
          </h2>
          <p className={`text-base sm:text-lg max-w-3xl leading-relaxed ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {aboutData.headline}
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative Context */}
          <div className="lg:col-span-7 space-y-5">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p 
                key={idx}
                className={`text-base leading-relaxed ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Transferable Skills Highlight Box */}
            <div className={`p-6 rounded-2xl border mt-8 ${
              isDarkMode 
                ? 'bg-slate-900/70 border-slate-800' 
                : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h4 className={`text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2 ${
                isDarkMode ? 'text-teal-400' : 'text-teal-700'
              }`}>
                <Activity className="w-4 h-4" />
                <span>The Multi-Disciplinary Edge</span>
              </h4>
              <p className={`text-sm leading-relaxed mb-4 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Many analysts analyze data as abstract numbers. My background in <strong>Master of Business Studies (Accounting)</strong> combined with <strong>10 years managing private farm and commercial operations</strong> and <strong>field-level sensor telemetry support (mWater, HOBO)</strong> gives me deep intuition into what the numbers mean for cash flow, stock turnover, operational efficiency, and executive strategy.
              </p>

              {/* Tags for multi-disciplinary background */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  'Data Analytics',
                  'Business Analytics',
                  'Technical Support',
                  'Accounting Principles',
                  'Business Operations',
                  'Field Data Collection',
                  'Customer Communication'
                ].map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1 rounded-md text-xs font-medium border ${
                      isDarkMode 
                        ? 'bg-slate-950 border-slate-800 text-slate-300' 
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: 4 Strategic Capability Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {aboutData.pillars.map((pillar, idx) => {
              const icons = [
                <TrendingUp className="w-5 h-5 text-teal-400" key={0} />,
                <Layers className="w-5 h-5 text-cyan-400" key={1} />,
                <Database className="w-5 h-5 text-emerald-400" key={2} />,
                <Building2 className="w-5 h-5 text-amber-400" key={3} />
              ];

              return (
                <div
                  key={pillar.title}
                  className={`p-5 rounded-xl border transition-all duration-200 hover:translate-y-[-2px] ${
                    isDarkMode 
                      ? 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80' 
                      : 'bg-white border-slate-200 hover:border-teal-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2 rounded-lg ${
                      isDarkMode ? 'bg-slate-800' : 'bg-slate-100'
                    }`}>
                      {icons[idx]}
                    </div>
                    <div>
                      <h4 className={`text-base font-bold mb-1.5 ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {pillar.title}
                      </h4>
                      <p className={`text-xs sm:text-sm leading-relaxed ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
