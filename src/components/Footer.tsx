import React from 'react';
import { 
  BarChart2, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  ExternalLink, 
  Heart,
  ArrowUp
} from 'lucide-react';
import { personalInfo, heroData } from '../data/portfolioData';

interface FooterProps {
  isDarkMode: boolean;
  onOpenCv: () => void;
}

export const Footer: React.FC<FooterProps> = ({ isDarkMode, onOpenCv }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t transition-colors ${
      isDarkMode ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-300'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Core Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-teal-500/20">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-white text-lg tracking-tight">
                  {personalInfo.name}
                </span>
                <div className="text-xs text-teal-400 font-semibold tracking-wider uppercase">
                  Data Analyst Portfolio
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Combining 10+ years of operational business understanding with advanced SQL querying, Power Query ETL pipelines, and interactive Power BI dashboard architecture.
            </p>

            <div className="text-xs italic text-slate-300 font-medium">
              “{heroData.tagline}”
            </div>
          </div>

          {/* Col 2: Quick Jump Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Quick Navigation
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About Background</a></li>
              <li><a href="#skills" className="hover:text-teal-400 transition-colors">Skills & Technical Stack</a></li>
              <li><a href="#experience" className="hover:text-teal-400 transition-colors">Professional Experience</a></li>
              <li><a href="#projects" className="hover:text-teal-400 transition-colors">Data Analytics Projects</a></li>
              <li><a href="#playground" className="hover:text-teal-400 transition-colors">Live SQL & Slicer Explorer</a></li>
              <li><a href="#education" className="hover:text-teal-400 transition-colors">Education & Ostad Credentials</a></li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Contact & Resume
            </div>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <a href={`mailto:${personalInfo.email}`} className="text-slate-300 hover:text-teal-400">{personalInfo.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <a href={`tel:${personalInfo.phone}`} className="text-slate-300 hover:text-teal-400">{personalInfo.phone}</a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold bg-teal-500/10 border border-teal-500/30 text-teal-300 hover:bg-teal-500/20 transition-all"
              >
                <span>Download Official CV (PDF)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} AL Mamun Rony. All rights reserved. Professional Data Analyst Portfolio.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-teal-400 transition-colors text-slate-400"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
