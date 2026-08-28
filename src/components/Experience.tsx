import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Activity, 
  Radio, 
  Building, 
  ArrowUpRight, 
  Layers,
  Sparkles
} from 'lucide-react';
import { experienceData } from '../data/portfolioData';

interface ExperienceProps {
  isDarkMode: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ isDarkMode }) => {
  return (
    <section 
      id="experience" 
      className={`py-20 border-t transition-colors ${
        isDarkMode ? 'bg-slate-950/70 border-slate-900' : 'bg-slate-50/60 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Career History</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Professional Experience
          </h2>
          <p className={`text-base sm:text-lg max-w-3xl leading-relaxed ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Authentic operational and technical positions illustrating field data monitoring, hardware telemetry, business management, and practical reporting.
          </p>
        </div>

        {/* Timeline List */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-slate-800/60">
          {experienceData.map((exp, index) => {
            const isCurrent = exp.isCurrent;

            return (
              <div 
                key={exp.title + exp.organization}
                className={`relative rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                  isCurrent
                    ? isDarkMode 
                      ? 'bg-slate-900/90 border-teal-500/40 shadow-xl shadow-teal-950/20 ring-1 ring-teal-500/20' 
                      : 'bg-white border-teal-400 shadow-xl shadow-teal-100/60 ring-1 ring-teal-300'
                    : isDarkMode
                      ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                      : 'bg-white/80 border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Current Role Badge */}
                {isCurrent && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40 mb-4 shadow-sm">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                    </span>
                    <span>CURRENT ACTIVE ROLE — FIELD DATA & SENSOR MONITORING</span>
                  </div>
                )}

                {/* Role & Org Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className={`text-xl sm:text-2xl font-bold tracking-tight mb-1 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold text-teal-400">
                      <span>{exp.organization}</span>
                      {exp.projectOrDivision && (
                        <>
                          <span className="text-slate-600">•</span>
                          <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                            {exp.projectOrDivision}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Duration Chip */}
                  <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold self-start ${
                    isDarkMode ? 'bg-slate-950 border border-slate-800 text-slate-300' : 'bg-slate-100 border border-slate-200 text-slate-700'
                  }`}>
                    <Calendar className="w-3.5 h-3.5 text-teal-400" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Responsibilities Bullet List */}
                <div className="mb-6">
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    Key Responsibilities & Operational Scope
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-1" />
                        <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                          {resp}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Analytical Bridge Box (Transferable Value to Data Analytics) */}
                <div className={`p-4 rounded-xl border mb-5 ${
                  isDarkMode 
                    ? 'bg-slate-950/60 border-slate-800/90' 
                    : 'bg-teal-50/50 border-teal-200/80'
                }`}>
                  <div className="flex items-center gap-2 text-xs font-bold text-teal-400 mb-1.5 uppercase tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Data Analyst Transferable Skills</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {exp.dataAnalystConnection}
                  </p>
                </div>

                {/* Tools & Methods Tags */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    Tools & Methodologies Utilized
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.toolsAndMethods.map((tool) => (
                      <span
                        key={tool}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                          isDarkMode 
                            ? 'bg-slate-950 border-slate-800 text-slate-300' 
                            : 'bg-slate-100 border-slate-200 text-slate-800'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
