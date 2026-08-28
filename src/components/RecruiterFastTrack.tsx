import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  Mail, 
  Phone, 
  Database, 
  Award, 
  TrendingUp, 
  ArrowRight,
  X,
  ExternalLink
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface RecruiterFastTrackProps {
  onClose: () => void;
  onOpenCv: () => void;
  isDarkMode: boolean;
}

export const RecruiterFastTrack: React.FC<RecruiterFastTrackProps> = ({ onClose, onOpenCv, isDarkMode }) => {
  return (
    <div 
      id="recruiter-fast-track-panel"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 animate-fade-in"
    >
      <div className={`relative rounded-2xl border p-6 sm:p-8 shadow-xl overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border-amber-500/30 shadow-amber-950/10' 
          : 'bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 border-amber-300 shadow-lg shadow-amber-100/50'
      }`}>
        
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/20">
              <Sparkles className="w-5 h-5 font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Recruiter 15-Second Executive Brief
                </h3>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  FAST TRACK
                </span>
              </div>
              <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Concise overview of candidate qualification, verified projects, and hiring readiness.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Fast Track"
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Core Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          
          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-amber-200/80 shadow-sm'}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-500 mb-1">
              <Award className="w-4 h-4" />
              <span>ACCREDITATION</span>
            </div>
            <div className={`text-sm font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              100% Score Assessment
            </div>
            <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Ostad Data Analytics Cohort (ID: A47110). Master of Business Studies in Accounting.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-amber-200/80 shadow-sm'}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-teal-400 mb-1">
              <Database className="w-4 h-4" />
              <span>TECHNICAL ARSENAL</span>
            </div>
            <div className={`text-sm font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              SQL, Power BI, DAX & Excel
            </div>
            <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Multi-table SQL JOINs, nested subqueries, Power Query ETL, and dynamic DAX slicers.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-amber-200/80 shadow-sm'}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>REAL-WORLD SCALE</span>
            </div>
            <div className={`text-sm font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              BDT 128.9M Analyzed
            </div>
            <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Modeled 1,202 electronics sales records, 1,233 workforce records, and Beverage BI models.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-amber-200/80 shadow-sm'}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>FIELD & BUSINESS RIGOR</span>
            </div>
            <div className={`text-sm font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Tech Support & Operations
            </div>
            <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              HYSAWA sensor field data (mWater/HOBO) + 10-year business operations management.
            </p>
          </div>

        </div>

        {/* Quick Action Footer inside Fast Track */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="text-emerald-400 flex items-center gap-1 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping"></span>
              Immediate Availability
            </span>
            <span className="text-slate-500">•</span>
            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
              Target Roles: <strong>Data Analyst, Junior Data Analyst, Business Analyst, BI Specialist</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCv}
              id="recruiter-fast-track-download-cv"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all shadow-md shadow-amber-500/20 active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download Full CV</span>
            </button>

            <a
              href="#contact"
              id="recruiter-fast-track-contact"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800' 
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-teal-400" />
              <span>Schedule Interview / Contact</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
