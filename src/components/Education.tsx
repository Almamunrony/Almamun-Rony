import React from 'react';
import { 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  ExternalLink, 
  BookOpen,
  Calendar,
  Sparkles
} from 'lucide-react';
import { educationData } from '../data/portfolioData';

interface EducationProps {
  isDarkMode: boolean;
}

export const Education: React.FC<EducationProps> = ({ isDarkMode }) => {
  return (
    <section 
      id="education" 
      className={`py-20 border-t transition-colors ${
        isDarkMode ? 'bg-slate-950/80 border-slate-900' : 'bg-slate-50/70 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic & Professional Credentials</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Education & Professional Development
          </h2>
          <p className={`text-base sm:text-lg max-w-3xl leading-relaxed ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Formal academic grounding in accounting combined with intensive certified practical training in modern data analytics pipelines.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((item) => {
            const isOstad = !!item.certificateId;

            return (
              <div
                key={item.degree}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isOstad
                    ? isDarkMode 
                      ? 'bg-slate-900/90 border-amber-500/30 shadow-xl shadow-amber-950/10' 
                      : 'bg-white border-amber-300 shadow-xl shadow-amber-50/60'
                    : isDarkMode
                      ? 'bg-slate-900/50 border-slate-800'
                      : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  {/* Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    {isOstad ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>VETTED & VERIFIED BY OSTAD</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20">
                        <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
                        <span>POSTGRADUATE DEGREE</span>
                      </div>
                    )}

                    {item.location && (
                      <span className="text-xs text-slate-400">{item.location}</span>
                    )}
                  </div>

                  {/* Degree Title */}
                  <h3 className={`text-xl sm:text-2xl font-bold tracking-tight mb-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {item.degree}
                  </h3>

                  {/* Institution */}
                  <div className="text-sm sm:text-base font-semibold text-teal-400 mb-4">
                    {item.institution}
                  </div>

                  {/* Ostad Score Highlights if applicable */}
                  {item.verificationScore && (
                    <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-4">
                      <div>
                        <div className="text-[11px] font-semibold text-amber-300 uppercase">Assignment Score</div>
                        <div className="text-xl font-bold font-mono text-amber-400 mt-0.5">{item.verificationScore.assignment}</div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold text-amber-300 uppercase">Live Test Score</div>
                        <div className="text-xl font-bold font-mono text-amber-400 mt-0.5">{item.verificationScore.liveTest}</div>
                      </div>
                    </div>
                  )}

                  {/* Details */}
                  {item.details && (
                    <p className={`text-sm leading-relaxed mb-4 ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {item.details}
                    </p>
                  )}

                  {/* Instructors / Credential ID */}
                  {item.certificateId && (
                    <div className="text-xs font-mono text-slate-400 space-y-1 mb-4">
                      <div>Certificate ID: <strong className="text-amber-400 font-bold">{item.certificateId}</strong></div>
                      {item.instructors && (
                        <div className="text-[11px] text-slate-500">{item.instructors}</div>
                      )}
                    </div>
                  )}
                </div>

                {/* Link */}
                {item.link && (
                  <div className="pt-4 border-t border-slate-800/60 mt-2">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors"
                    >
                      <span>View Verification Record</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
