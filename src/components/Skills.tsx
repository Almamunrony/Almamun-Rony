import React, { useState } from 'react';
import { 
  BarChart3, 
  PieChart, 
  Database, 
  Settings, 
  CheckCircle2, 
  Layers, 
  Search, 
  Filter,
  Sparkles,
  Terminal,
  Cpu
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

interface SkillsProps {
  isDarkMode: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-teal-400" />;
      case 'PieChart':
        return <PieChart className="w-5 h-5 text-yellow-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-blue-400" />;
      case 'Settings':
        return <Settings className="w-5 h-5 text-emerald-400" />;
      default:
        return <Cpu className="w-5 h-5 text-teal-400" />;
    }
  };

  const filteredCategories = skillCategories.map(cat => {
    if (selectedCategory !== 'ALL' && cat.category !== selectedCategory) {
      return null;
    }
    const filteredSkills = cat.skills.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.description && s.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    if (filteredSkills.length === 0 && searchQuery) {
      return null;
    }

    return {
      ...cat,
      skills: filteredSkills
    };
  }).filter(Boolean);

  return (
    <section 
      id="skills" 
      className={`py-20 transition-colors ${
        isDarkMode ? 'bg-slate-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>Technical & Domain Capabilities</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Skills & Technical Stack
            </h2>
            <p className={`text-base max-w-2xl ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Categorized toolkit spanning advanced business analytics, business intelligence modeling, relational SQL querying, and operational field execution.
            </p>
          </div>

          {/* Quick Search & Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search skill (e.g., DAX, SQL, Cleaning)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-9 pr-3 py-1.5 rounded-lg text-xs font-medium border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all w-48 sm:w-64 ${
                  isDarkMode 
                    ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
              selectedCategory === 'ALL'
                ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                : isDarkMode
                  ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
            }`}
          >
            All Skills ({skillCategories.reduce((acc, curr) => acc + curr.skills.length, 0)})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                selectedCategory === cat.category
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : isDarkMode
                    ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                    : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
              }`}
            >
              {cat.category} ({cat.skills.length})
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCategories.map((cat) => {
            if (!cat) return null;
            return (
              <div
                key={cat.category}
                className={`rounded-2xl border p-6 transition-all duration-300 hover:border-teal-500/40 ${
                  isDarkMode 
                    ? 'bg-slate-900/60 border-slate-800/80 shadow-lg shadow-black/20' 
                    : 'bg-slate-50/80 border-slate-200 shadow-md shadow-slate-100'
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${
                      isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-white border border-slate-200 shadow-xs'
                    }`}>
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <div>
                      <h3 className={`text-base font-bold tracking-tight ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {cat.category}
                      </h3>
                      <p className={`text-xs ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skills Cards / Chips Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`p-3 rounded-xl border transition-all duration-200 group ${
                        skill.highlight
                          ? isDarkMode
                            ? 'bg-slate-950/80 border-teal-500/30 hover:border-teal-400'
                            : 'bg-white border-teal-200 hover:border-teal-400 shadow-xs'
                          : isDarkMode
                            ? 'bg-slate-950/40 border-slate-800/70 hover:border-slate-700'
                            : 'bg-white/80 border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1.5 mb-1">
                        <span className={`text-xs sm:text-sm font-bold group-hover:text-teal-400 transition-colors ${
                          isDarkMode ? 'text-slate-200' : 'text-slate-800'
                        }`}>
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1 flex-shrink-0" title="Core Specialization"></span>
                        )}
                      </div>
                      {skill.description && (
                        <p className={`text-[11px] leading-relaxed ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

        {/* Methodology Footer Note */}
        <div className={`mt-10 p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isDarkMode 
            ? 'bg-slate-900/30 border-slate-800 text-slate-300' 
            : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-teal-400">Recruiter Policy:</span> All technical competencies are validated through verifiable projects, assessment credentials, and live code implementations. No artificial percentage bars.
            </div>
          </div>
          <a
            href="#projects"
            className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1 flex-shrink-0"
          >
            <span>See Project Proof</span>
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
};
