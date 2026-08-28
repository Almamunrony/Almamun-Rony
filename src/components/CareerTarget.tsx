import React from 'react';
import { 
  Target, 
  CheckCircle2, 
  Globe2, 
  Clock, 
  MapPin, 
  Languages, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { careerTargetData } from '../data/portfolioData';

interface CareerTargetProps {
  isDarkMode: boolean;
}

export const CareerTarget: React.FC<CareerTargetProps> = ({ isDarkMode }) => {
  return (
    <section 
      id="target" 
      className={`py-20 transition-colors ${
        isDarkMode ? 'bg-slate-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
            <Target className="w-3.5 h-3.5" />
            <span>Target Roles & Opportunities</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {careerTargetData.headline}
          </h2>
          <p className={`text-base sm:text-lg max-w-3xl leading-relaxed ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {careerTargetData.subtitle}
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {careerTargetData.targetRoles.map((role) => (
            <div
              key={role.title}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 hover:border-teal-500/40 ${
                isDarkMode 
                  ? 'bg-slate-900/60 border-slate-800' 
                  : 'bg-slate-50/80 border-slate-200 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20">
                    {role.badge}
                  </span>
                </div>
                <h3 className={`text-lg font-bold tracking-tight mb-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {role.title}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {role.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center text-xs font-semibold text-teal-400">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                <span>Ready for Day 1 Impact</span>
              </div>
            </div>
          ))}
        </div>

        {/* Working Preferences Strip */}
        <div className={`p-6 sm:p-8 rounded-2xl border ${
          isDarkMode 
            ? 'bg-slate-900/40 border-slate-800' 
            : 'bg-slate-50 border-slate-200 shadow-sm'
        }`}>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Workplace Logistics & Availability</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerTargetData.workingPreferences.map((pref) => (
              <div key={pref.label}>
                <div className="text-xs font-medium text-slate-400 mb-1">{pref.label}</div>
                <div className={`text-sm font-bold ${
                  isDarkMode ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {pref.value}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
