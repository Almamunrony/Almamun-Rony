import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecruiterFastTrack } from './components/RecruiterFastTrack';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { InteractiveDataExplorer } from './components/InteractiveDataExplorer';
import { Education } from './components/Education';
import { CareerTarget } from './components/CareerTarget';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { ProjectItem } from './types';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [showFastTrack, setShowFastTrack] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);

  useEffect(() => {
    // Check saved theme preference
    const savedTheme = localStorage.getItem('rony_portfolio_theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light-mode');
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light-mode');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light-mode');
        localStorage.setItem('rony_portfolio_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light-mode');
        localStorage.setItem('rony_portfolio_theme', 'light');
      }
      return next;
    });
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-200 ${
      isDarkMode 
        ? 'bg-slate-950 text-slate-100 bg-grid-pattern' 
        : 'bg-slate-50 text-slate-900 bg-grid-pattern'
    }`}>
      
      {/* Sticky Top Navigation */}
      <Navbar
        onOpenCv={() => setIsCvModalOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        showFastTrack={showFastTrack}
        onToggleFastTrack={() => setShowFastTrack(prev => !prev)}
      />

      {/* Main Content Areas */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero 
          onOpenCv={() => setIsCvModalOpen(true)}
          isDarkMode={isDarkMode}
        />

        {/* Recruiter Fast Track Banner (Optional quick toggle) */}
        {showFastTrack && (
          <RecruiterFastTrack
            onClose={() => setShowFastTrack(false)}
            onOpenCv={() => setIsCvModalOpen(true)}
            isDarkMode={isDarkMode}
          />
        )}

        {/* 2. About Me */}
        <About 
          isDarkMode={isDarkMode}
        />

        {/* 3. Skills & Technical Stack */}
        <Skills 
          isDarkMode={isDarkMode}
        />

        {/* 4. Professional Experience */}
        <Experience 
          isDarkMode={isDarkMode}
        />

        {/* 5. Data Analytics Projects */}
        <Projects
          onSelectProject={(project) => setSelectedProject(project)}
          isDarkMode={isDarkMode}
        />

        {/* 6. Interactive Live Data Explorer */}
        <InteractiveDataExplorer 
          isDarkMode={isDarkMode}
        />

        {/* 7. Education & Professional Development */}
        <Education 
          isDarkMode={isDarkMode}
        />

        {/* 8. Career Target Roles */}
        <CareerTarget 
          isDarkMode={isDarkMode}
        />

        {/* 9. Contact Section */}
        <Contact 
          onOpenCv={() => setIsCvModalOpen(true)}
          isDarkMode={isDarkMode}
        />
      </main>

      {/* 10. Footer */}
      <Footer 
        isDarkMode={isDarkMode}
        onOpenCv={() => setIsCvModalOpen(true)}
      />

      {/* Modals */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          isDarkMode={isDarkMode}
        />
      )}

      {isCvModalOpen && (
        <CvModal
          onClose={() => setIsCvModalOpen(false)}
          isDarkMode={isDarkMode}
        />
      )}

    </div>
  );
}
