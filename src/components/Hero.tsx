import React from 'react';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  ExternalLink,
  CheckCircle2, 
  Layers, 
  Database, 
  TrendingUp, 
  Table2, 
  BarChart, 
  Cpu
} from 'lucide-react';
import { heroData, personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenCv: () => void;
  isDarkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCv, isDarkMode }) => {
  const techIcons: Record<string, React.ReactNode> = {
    'Excel': <Table2 className="w-4 h-4 text-emerald-400" />,
    'Power Query': <Layers className="w-4 h-4 text-amber-400" />,
    'Power BI': <BarChart className="w-4 h-4 text-yellow-400" />,
    'DAX': <Cpu className="w-4 h-4 text-cyan-400" />,
    'SQL': <Database className="w-4 h-4 text-blue-400" />,
    'Data Visualization': <TrendingUp className="w-4 h-4 text-indigo-400" />,
    'Business Analytics': <CheckCircle2 className="w-4 h-4 text-teal-400" />,
    'MySQL': <Database className="w-4 h-4 text-sky-400" />,
    'Pivot Tables': <Table2 className="w-4 h-4 text-emerald-300" />
  };

  return (
    <section 
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden transition-colors"
    >
      {/* Background Glows and Modern Geometry */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-teal-500/10 via-cyan-500/10 to-indigo-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-500/5 blur-[90px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status / Identity Chip */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-teal-500/30 bg-teal-500/10 text-teal-400 mb-6 shadow-sm shadow-teal-500/10 animate-fade-in">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Data Analyst & BI Roles</span>
            </div>

            {/* Candidate Name & Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-4">
              <span className={`block font-bold tracking-tight ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                {heroData.headline}
              </span>
              <span className="block mt-1 bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                {heroData.role}
              </span>
            </h1>

            {/* Secondary Positioning Subtitle */}
            <div className="text-sm sm:text-base font-medium text-teal-500 dark:text-teal-400 mb-4 tracking-wide">
              {heroData.positioning}
            </div>

            {/* Core Message & Tagline */}
            <div className={`text-xl sm:text-2xl font-semibold mb-5 italic flex items-center gap-2 ${
              isDarkMode ? 'text-slate-200' : 'text-slate-800'
            }`}>
              <span className="text-teal-500 font-serif text-3xl">“</span>
              <span>{heroData.tagline}</span>
              <span className="text-teal-500 font-serif text-3xl">”</span>
            </div>

            {/* Supporting Summary */}
            <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-2xl ${
              isDarkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {heroData.bioSummary}
            </p>

            {/* Core Technologies Chips */}
            <div className="w-full mb-9">
              <div className="text-xs font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-teal-400" />
                <span>Core Toolset & Technical Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {heroData.coreTechnologies.map((tech) => (
                  <div
                    key={tech}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 hover:scale-105 ${
                      isDarkMode 
                        ? 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-teal-500/50 hover:bg-slate-800' 
                        : 'bg-white border-slate-200 text-slate-800 hover:border-teal-400 hover:shadow-sm'
                    }`}
                  >
                    {techIcons[tech] || <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />}
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons / CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-8">
              {/* Primary CTA: View Projects */}
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 transition-all shadow-lg shadow-teal-500/25 active:scale-98"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Secondary CTA: Download CV */}
              <button
                onClick={onOpenCv}
                id="hero-download-cv-btn"
                className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition-all active:scale-98 ${
                  isDarkMode 
                    ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-teal-400 hover:text-teal-300 hover:bg-slate-800' 
                    : 'bg-white border-slate-300 text-slate-800 hover:border-teal-600 hover:text-teal-700 hover:shadow-sm'
                }`}
              >
                <FileText className="w-4 h-4 text-teal-400" />
                <span>Download CV</span>
              </button>

              {/* Tertiary CTA: Contact Me */}
              <a
                href="#contact"
                id="hero-contact-me-btn"
                className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition-all active:scale-98 ${
                  isDarkMode 
                    ? 'bg-slate-900/50 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Mail className="w-4 h-4 text-teal-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Contact Bar from CV */}
            <div className={`flex flex-wrap items-center gap-4 text-xs font-medium pt-5 border-t w-full ${
              isDarkMode ? 'border-slate-800/80 text-slate-400' : 'border-slate-200 text-slate-500'
            }`}>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>{personalInfo.location}</span>
              </div>
              <span className="text-slate-600">•</span>
              <a 
                href={`mailto:${personalInfo.email}`} 
                className="flex items-center gap-1.5 hover:text-teal-400 transition-colors"
                id="hero-quick-email"
              >
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <span>{personalInfo.email}</span>
              </a>
              <span className="text-slate-600">•</span>
              <a 
                href={`tel:${personalInfo.phone}`} 
                className="flex items-center gap-1.5 hover:text-teal-400 transition-colors"
                id="hero-quick-phone"
              >
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <span>{personalInfo.phone}</span>
              </a>
              <span className="text-slate-600">•</span>
              <a 
                href={personalInfo.linkedinUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-teal-400 transition-colors"
                id="hero-quick-linkedin"
              >
                <Linkedin className="w-3.5 h-3.5 text-teal-400" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Visual Analytics Card / Live Preview Cockpit */}
          <div className="lg:col-span-5 relative">
            <div className={`relative rounded-2xl border p-6 shadow-2xl transition-all duration-300 ${
              isDarkMode 
                ? 'bg-slate-900/90 border-slate-800 shadow-teal-950/20' 
                : 'bg-white/95 border-slate-200 shadow-xl shadow-slate-200/60'
            }`}>
              
              {/* Analytics Header Window Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  <span className="text-xs font-mono font-medium text-slate-400 ml-2">analytics_summary.pbix</span>
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>LIVE DATA MODEL</span>
                </span>
              </div>

              {/* Mini KPI Quad */}
              <div className="grid grid-cols-2 gap-3.5 mb-5">
                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-medium text-slate-400 mb-1">Total Sales Analyzed</div>
                  <div className="text-xl font-bold font-mono text-teal-400">1,202+</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Electronics transactions</div>
                </div>

                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-medium text-slate-400 mb-1">Revenue Modeled</div>
                  <div className="text-xl font-bold font-mono text-emerald-400">128.93M</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">BDT SmartMart volume</div>
                </div>

                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-medium text-slate-400 mb-1">Assessment Score</div>
                  <div className="text-xl font-bold font-mono text-cyan-400">100%</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Ostad Job Ready Test</div>
                </div>

                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-medium text-slate-400 mb-1">Academic Degree</div>
                  <div className="text-xl font-bold font-mono text-indigo-400">MBS</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Accounting Major</div>
                </div>
              </div>

              {/* Data Pipeline / Skill Flow Diagram */}
              <div className={`p-4 rounded-xl border mb-5 ${isDarkMode ? 'bg-slate-950/40 border-slate-800/80' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                  <span>Data-to-Decision Pipeline</span>
                  <span className="text-[10px] text-teal-400 font-mono">ETL → DAX → BI</span>
                </div>
                
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">1. Raw Collection & Validation</span>
                    <span className="font-mono text-xs text-amber-400">mWater & Power Query</span>
                  </div>
                  <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-400 to-teal-400 h-full w-full rounded-full"></div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">2. Relational Querying & Modeling</span>
                    <span className="font-mono text-xs text-blue-400">SQL & Power Pivot</span>
                  </div>
                  <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-400 h-full w-full rounded-full"></div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">3. Executive Interactive Dashboards</span>
                    <span className="font-mono text-xs text-emerald-400">Power BI & DAX</span>
                  </div>
                  <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-teal-400 to-emerald-400 h-full w-full rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Value Proposition Note */}
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-teal-500/10 border border-teal-500/20 text-xs">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">
                  <strong className="text-teal-400">Recruiter Advantage:</strong> Rare combination of technical querying, data visualization rigor, and 10+ years of operational business intuition.
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
