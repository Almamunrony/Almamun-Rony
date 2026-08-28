import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  FileSpreadsheet, 
  Database, 
  BarChart2, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight,
  TrendingUp,
  Table2,
  PieChart,
  Eye
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  isDarkMode: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject, isDarkMode }) => {
  const [filter, setFilter] = useState<string>('ALL');

  const categories = ['ALL', 'Excel', 'Power BI', 'SQL', 'Business Analytics'];

  const filteredProjects = filter === 'ALL' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section 
      id="projects" 
      className={`py-20 transition-colors ${
        isDarkMode ? 'bg-slate-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Real-World Analytics Portfolio</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Data Analytics Projects
            </h2>
            <p className={`text-base max-w-2xl ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Documented case studies demonstrating end-to-end data pipelines: data cleaning, relational SQL querying, DAX modeling, and executive BI dashboards.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  filter === cat
                    ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                    : isDarkMode
                      ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                      : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:border-teal-500/50 hover:shadow-xl ${
                isDarkMode 
                  ? 'bg-slate-900/70 border-slate-800 hover:bg-slate-900' 
                  : 'bg-slate-50/90 border-slate-200 hover:bg-white shadow-md shadow-slate-100'
              }`}
            >
              <div className="p-6 sm:p-7">
                {/* Card Top Category & Role Bar */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {project.role}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className={`text-xl sm:text-2xl font-bold tracking-tight mb-2.5 group-hover:text-teal-400 transition-colors ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className={`text-sm leading-relaxed mb-5 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {project.shortDescription}
                </p>

                {/* Metrics Highlight Strip if present */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div 
                        key={m.label}
                        className={`p-2.5 rounded-lg border ${
                          isDarkMode ? 'bg-slate-950/60 border-slate-800/80' : 'bg-white border-slate-200 shadow-xs'
                        }`}
                      >
                        <div className="text-[11px] font-medium text-slate-400">{m.label}</div>
                        <div className="text-sm font-bold font-mono text-teal-400">{m.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tools Chips */}
                <div className="mb-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    Key Tools & Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.toolsUsed.slice(0, 5).map((tool) => (
                      <span 
                        key={tool}
                        className={`px-2 py-0.5 rounded text-[11px] font-medium border ${
                          isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                    {project.toolsUsed.length > 5 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium text-slate-400">
                        +{project.toolsUsed.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className={`px-6 py-4 border-t flex items-center justify-between gap-3 ${
                isDarkMode ? 'border-slate-800/80 bg-slate-950/40' : 'border-slate-200 bg-white'
              }`}>
                <button
                  onClick={() => onSelectProject(project)}
                  className="flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 group-hover:translate-x-0.5 transition-transform"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Project Deep Dive</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {project.links.sheetLink && (
                    <a
                      href={project.links.sheetLink}
                      target="_blank"
                      rel="noreferrer"
                      title="Open Google Sheet"
                      className={`p-2 rounded-lg border transition-colors ${
                        isDarkMode ? 'border-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:text-emerald-600 hover:bg-slate-100'
                      }`}
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                    </a>
                  )}

                  {project.links.driveLink && (
                    <a
                      href={project.links.driveLink}
                      target="_blank"
                      rel="noreferrer"
                      title="Open Drive File"
                      className={`p-2 rounded-lg border transition-colors ${
                        isDarkMode ? 'border-slate-800 text-slate-400 hover:text-teal-400 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:text-teal-600 hover:bg-slate-100'
                      }`}
                    >
                      <Database className="w-4 h-4" />
                    </a>
                  )}

                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      title="GitHub Repository"
                      className={`p-2 rounded-lg border transition-colors ${
                        isDarkMode ? 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
