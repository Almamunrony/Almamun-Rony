import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  FileSpreadsheet, 
  Database, 
  BarChart3, 
  CheckCircle2, 
  Copy, 
  Check, 
  Layers, 
  TrendingUp, 
  AlertCircle,
  Table,
  Lightbulb
} from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  isDarkMode: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, isDarkMode }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'data' | 'queries' | 'insights'>('overview');
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);

  if (!project) return null;

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(idx);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden transition-all ${
          isDarkMode 
            ? 'bg-slate-900 border-slate-700 text-slate-100 shadow-teal-950/30' 
            : 'bg-white border-slate-300 text-slate-900 shadow-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Header */}
        <div className={`p-6 border-b flex items-start justify-between gap-4 ${
          isDarkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/70'
        }`}>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/20 text-teal-400 border border-teal-500/30">
                {project.category}
              </span>
              <span className="text-xs font-medium text-slate-400">
                Role: <strong className="text-teal-400">{project.role}</strong>
              </span>
              {project.period && (
                <span className="text-xs text-slate-500">• {project.period}</span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className={`p-2 rounded-xl border transition-colors ${
              isDarkMode 
                ? 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800' 
                : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className={`px-6 border-b flex gap-1 sm:gap-2 overflow-x-auto ${
          isDarkMode ? 'border-slate-800 bg-slate-950/20' : 'border-slate-200 bg-white'
        }`}>
          {[
            { id: 'overview', label: 'Project Overview & Objectives' },
            { id: 'data', label: 'Dataset & Data Preparation' },
            ...(project.daxOrSqlHighlights && project.daxOrSqlHighlights.length > 0 
              ? [{ id: 'queries', label: 'SQL / DAX Techniques' }] 
              : []),
            { id: 'insights', label: 'Key Insights & Business Value' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-teal-500 text-teal-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-2 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" />
                  <span>Business Problem & Context</span>
                </h3>
                <p className={`text-sm leading-relaxed p-4 rounded-xl border ${
                  isDarkMode ? 'bg-slate-950/50 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  {project.businessProblem}
                </p>
              </div>

              {/* Key Metrics / KPI Strip */}
              {project.metrics && project.metrics.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3">
                    Project Performance Metrics
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {project.metrics.map((metric) => (
                      <div 
                        key={metric.label}
                        className={`p-3.5 rounded-xl border ${
                          isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                        }`}
                      >
                        <div className="text-xs font-medium text-slate-400">{metric.label}</div>
                        <div className="text-lg font-bold font-mono text-teal-400 mt-0.5">{metric.value}</div>
                        {metric.detail && (
                          <div className="text-[11px] text-slate-500 mt-1">{metric.detail}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Analysis Areas */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3">
                  Scope of Analysis Performed
                </h3>
                <ul className="space-y-2">
                  {project.keyAnalysis.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools Used */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Tools & Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.toolsUsed.map((tool) => (
                    <span 
                      key={tool}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                        isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-800'
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DATA & PREPARATION */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              {/* Dataset Info */}
              <div className={`p-4 rounded-xl border ${
                isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <h4 className="text-sm font-bold mb-2 flex items-center gap-2 text-teal-400">
                  <Database className="w-4 h-4" />
                  <span>Dataset Architecture</span>
                </h4>
                {project.datasetInfo.size && (
                  <div className="text-xs mb-1">
                    <strong className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>Dataset Volume: </strong>
                    <span className="text-slate-400">{project.datasetInfo.size}</span>
                  </div>
                )}
                {project.datasetInfo.sourceOrType && (
                  <div className="text-xs mb-1">
                    <strong className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>Source & Domain: </strong>
                    <span className="text-slate-400">{project.datasetInfo.sourceOrType}</span>
                  </div>
                )}
                {project.datasetInfo.tables && (
                  <div className="text-xs mt-2">
                    <strong className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>Relational Tables:</strong>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {project.datasetInfo.tables.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded font-mono text-[11px] bg-slate-800 text-teal-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {project.datasetInfo.fields && (
                  <div className="text-xs mt-2">
                    <strong className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>Tracked Attributes:</strong>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {project.datasetInfo.fields.map(f => (
                        <span key={f} className="px-2 py-0.5 rounded font-mono text-[11px] bg-slate-800 text-slate-300">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Data Cleaning Steps */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3 flex items-center gap-1.5">
                  <Layers className="w-4 h-4" />
                  <span>Data Cleaning & Transformation Protocol</span>
                </h3>
                <div className="space-y-2.5">
                  {project.dataPreparation.map((prep, idx) => (
                    <div 
                      key={idx}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                        isDarkMode ? 'bg-slate-950/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-xs'
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {prep}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SQL / DAX QUERIES */}
          {activeTab === 'queries' && project.daxOrSqlHighlights && (
            <div className="space-y-6">
              <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Actual query logic, formulas, and calculation measures implemented in this project:
              </p>

              <div className="space-y-4">
                {project.daxOrSqlHighlights.map((item, idx) => (
                  <div 
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-semibold text-teal-400">
                      <span>{item.title}</span>
                      <button
                        onClick={() => handleCopyCode(item.code, idx)}
                        className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
                      >
                        {copiedCodeIndex === idx ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                    
                    <pre className="p-4 text-xs font-mono text-teal-300 overflow-x-auto leading-relaxed bg-slate-950">
                      <code>{item.code}</code>
                    </pre>

                    <div className="p-3 bg-slate-900/60 border-t border-slate-800/80 text-xs text-slate-400">
                      <strong className="text-slate-300">Technical Context: </strong>
                      {item.explanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: INSIGHTS & BUSINESS VALUE */}
          {activeTab === 'insights' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  <span>Key Analytical Insights Uncovered</span>
                </h3>
                <ul className="space-y-3">
                  {project.keyInsights.map((insight, idx) => (
                    <li 
                      key={idx}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                        isDarkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {insight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3">
                  Business Value & Impact
                </h3>
                <ul className="space-y-2">
                  {project.businessValue.map((val, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 flex-shrink-0"></span>
                      <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Links */}
        <div className={`p-4 sm:p-6 border-t flex flex-wrap items-center justify-between gap-4 ${
          isDarkMode ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex flex-wrap items-center gap-2">
            {project.links.sheetLink && (
              <a
                href={project.links.sheetLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-sm"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Open Google Spreadsheet</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {project.links.driveLink && (
              <a
                href={project.links.driveLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white transition-all shadow-sm"
              >
                <Database className="w-4 h-4" />
                <span>View Drive Project File</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              isDarkMode ? 'border-slate-800 text-slate-400 hover:text-white' : 'border-slate-300 text-slate-600 hover:text-slate-900'
            }`}
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
