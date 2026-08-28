import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Sparkles, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  BarChart2, 
  Mail,
  Linkedin,
  Phone
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onOpenCv: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  showFastTrack: boolean;
  onToggleFastTrack: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCv,
  isDarkMode,
  onToggleTheme,
  showFastTrack,
  onToggleFastTrack,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'playground', 'education', 'target', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Live Explorer', href: '#playground' },
    { name: 'Education', href: '#education' },
    { name: 'Target Roles', href: '#target' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? isDarkMode 
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20' 
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-md shadow-slate-200/50'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-lg p-1"
            id="nav-brand-link"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div>
              <div className={`font-bold text-base tracking-tight leading-tight transition-colors ${
                isDarkMode ? 'text-white group-hover:text-teal-400' : 'text-slate-900 group-hover:text-teal-600'
              }`}>
                {personalInfo.name}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-teal-500 dark:text-teal-400 tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Data Analyst</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-sm font-medium" id="desktop-navbar-menu">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3 py-1.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? isDarkMode 
                        ? 'text-teal-400 bg-teal-500/10 font-semibold' 
                        : 'text-teal-700 bg-teal-50 font-semibold'
                      : isDarkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Recruiter Fast Track Toggle */}
            <button
              onClick={onToggleFastTrack}
              id="recruiter-fast-track-btn"
              title="Toggle Recruiter 15-Second Summary Mode"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide border transition-all duration-200 ${
                showFastTrack
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm shadow-amber-500/20 ring-2 ring-amber-500/30'
                  : isDarkMode
                    ? 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-500/50 hover:text-amber-400'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-amber-500 hover:text-amber-700'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${showFastTrack ? 'text-amber-400 animate-spin-slow' : 'text-amber-500'}`} />
              <span>Recruiter Mode</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              id="theme-toggle-btn"
              aria-label="Toggle Light/Dark Theme"
              className={`p-2 rounded-lg border transition-colors ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-teal-400 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-teal-600 hover:bg-slate-200'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Download / View CV Button */}
            <button
              onClick={onOpenCv}
              id="nav-cv-download-btn"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 transition-all shadow-sm shadow-teal-500/20 active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onToggleTheme}
              id="mobile-theme-toggle"
              aria-label="Toggle Theme"
              className={`p-2 rounded-lg border ${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              aria-label="Toggle mobile menu"
              className={`p-2 rounded-lg border ${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-navigation-dropdown"
          className={`lg:hidden px-4 pt-2 pb-6 border-b transition-all ${
            isDarkMode 
              ? 'bg-slate-950/95 backdrop-blur-xl border-slate-800 shadow-2xl' 
              : 'bg-white/95 backdrop-blur-xl border-slate-200 shadow-xl'
          }`}
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.href.replace('#', '')
                    ? isDarkMode 
                      ? 'text-teal-400 bg-teal-500/10 font-bold' 
                      : 'text-teal-700 bg-teal-50 font-bold'
                    : isDarkMode 
                      ? 'text-slate-300 hover:bg-slate-900' 
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-slate-800/50 flex flex-col gap-2">
              <button
                onClick={() => {
                  onToggleFastTrack();
                  setMobileMenuOpen(false);
                }}
                id="mobile-recruiter-mode-btn"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{showFastTrack ? 'Disable Recruiter Mode' : 'Enable Recruiter 15s View'}</span>
              </button>

              <button
                onClick={() => {
                  onOpenCv();
                  setMobileMenuOpen(false);
                }}
                id="mobile-download-cv-btn"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-teal-600 to-emerald-600"
              >
                <FileText className="w-4 h-4" />
                <span>View & Download CV</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
