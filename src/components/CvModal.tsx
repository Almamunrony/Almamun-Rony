import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Layers, 
  Mail, 
  Phone, 
  MapPin,
  FolderGit2
} from 'lucide-react';
import { personalInfo, experienceData, educationData, projectsData, skillCategories } from '../data/portfolioData';

interface CvModalProps {
  onClose: () => void;
  isDarkMode: boolean;
}

export const CvModal: React.FC<CvModalProps> = ({ onClose, isDarkMode }) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const cvText = `
AL MAMUN RONY
DATA ANALYST | BUSINESS ANALYTICS | TECHNICAL SUPPORT
Khulna, Bangladesh | +8801943245672 | almamunrony3@gmail.com

PROFESSIONAL SUMMARY
Data Analytics and Technical Support professional with hands-on experience in data analysis, data cleaning, reporting, dashboard development, technical support, business operations, accounting, and customer communication. Experienced in transforming raw data into structured information, developing dashboards, preparing reports, and supporting data-driven decisions.

CORE SKILLS
Data Analysis | Data Cleaning & Transformation | Data Visualization | Business Analytics | Dashboard Development | KPI Reporting | Microsoft Excel | Power Query | Power Pivot | Pivot Tables | Power BI | DAX | SQL | Reporting & Documentation | Technical Support | Data Collection & Monitoring | Business Operations | Accounting | Customer Communication | Social Media Marketing

PROFESSIONAL EXPERIENCE
Assistant Technical Support Officer | HYSAWA – Magenta Sensor Project (Aug, 2025 - Current)
- Conduct field visits to monitor sensor status and operational conditions.
- Collect and review field-level data using mWater and HOBO software.
- Support monthly data collection, monitoring, reporting, sensor reconfiguration, and troubleshooting.
- Analyze field information to identify operational issues and communicate findings to relevant team members.
- Maintain technical observations and project documentation.

Manager – Private Farm / Business Operations | Private Farm / Rice Import Business (2015 - 2025)
- Managed day-to-day business and operational activities, including records, inventory, labor, customers, and suppliers.
- Supported financial and operational decision-making through business records and reporting.
- Coordinated agricultural and business activities in a practical, field-based environment.

DATA ANALYTICS PROJECTS
1. SmartMart Sales Analytics (Excel, Power Query, Pivot Tables, Pivot Charts, Power BI, DAX)
- Cleaned and transformed 1,202 raw business sales transactions (BDT 128.93M revenue, BDT 17.74M gross profit).
- Standardized regional inconsistencies and whitespace variations.

2. SQL Sales & Customer Analytics (MySQL, company_db)
- Built relational data model across 3 tables using primary & foreign keys.
- Implemented multi-table JOINs, subqueries, Top 5 customers by sales, and monthly trend aggregations.

3. Power BI Sales Performance & Profitability Dashboard (Power BI, DAX)
- Developed interactive BI dashboard with Division, District, and Brand slicers.
- Implemented 4 core KPI cards, brand revenue donut chart, and comparative revenue vs profit bar chart.

EDUCATION & CERTIFICATIONS
- Master of Business Studies (Accounting) — Govt. B L College, Khulna, Bangladesh
- Data Analytics Job Ready Program (Batch 16) — Ostad (Certificate ID: A47110, Assignment 100%, Live Test 100%, Coach: Rashed Munshi, CEO: Abdullah Al Musabbir)

LANGUAGES
Bangla — Native | English — Professional Working Proficiency
    `.trim();

    navigator.clipboard.writeText(cvText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden bg-white text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Action Header Bar (No print) */}
        <div className="no-print p-4 bg-slate-900 border-b border-slate-800 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs sm:text-sm font-bold tracking-wide">
              Official Resume Preview — AL Mamun Rony
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="cv-modal-print-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-500 text-slate-950 hover:bg-teal-400 transition-all shadow-sm active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={handleCopyText}
              id="cv-modal-copy-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Text' : 'Copy Text'}</span>
            </button>

            <button
              onClick={onClose}
              id="cv-modal-close-btn"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body (Matches Official CV Format) */}
        <div className="p-8 sm:p-12 overflow-y-auto space-y-6 text-slate-900 bg-white font-sans text-xs sm:text-sm leading-relaxed">
          
          {/* Resume Header */}
          <div className="text-center pb-4 border-b-2 border-slate-900">
            <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-slate-900">
              AL MAMUN RONY
            </h1>
            <div className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider mt-1">
              DATA ANALYST | BUSINESS ANALYTICS | TECHNICAL SUPPORT
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 mt-2 font-medium">
              <span>{personalInfo.location}</span>
              <span>•</span>
              <span>{personalInfo.phone}</span>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`} className="text-teal-700 hover:underline">{personalInfo.email}</a>
              <span>•</span>
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className="text-teal-700 hover:underline">LinkedIn</a>
              <span>•</span>
              <a href={personalInfo.portfolioUrl} target="_blank" rel="noreferrer" className="text-teal-700 hover:underline">Portfolio</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              Data Analytics and Technical Support professional with hands-on experience in data analysis, data cleaning, reporting, dashboard development, technical support, business operations, accounting, and customer communication. Experienced in transforming raw data into structured information, developing dashboards, preparing reports, and supporting data-driven decisions.
            </p>
          </div>

          {/* Core Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              CORE SKILLS
            </h2>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
              Data Analysis | Data Cleaning & Transformation | Data Visualization | Business Analytics | Dashboard Development | KPI Reporting | Microsoft Excel | Power Query | Power Pivot | Pivot Tables | Power BI | DAX | SQL | Reporting & Documentation | Technical Support | Data Collection & Monitoring | Business Operations | Accounting | Customer Communication | Social Media Marketing
            </p>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              PROFESSIONAL EXPERIENCE
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between font-bold text-xs sm:text-sm">
                  <span>Assistant Technical Support Officer | HYSAWA – Magenta Sensor Project</span>
                  <span className="font-semibold text-slate-600">Aug, 2025 – Current</span>
                </div>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-700 text-xs sm:text-sm pl-1">
                  <li>Conduct field visits to monitor sensor status and operational conditions.</li>
                  <li>Collect and review field-level data using mWater and HOBO software.</li>
                  <li>Support monthly data collection, monitoring, reporting, sensor reconfiguration, and troubleshooting.</li>
                  <li>Analyze field information to identify operational issues and communicate findings to relevant team members.</li>
                  <li>Maintain technical observations and project documentation.</li>
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between font-bold text-xs sm:text-sm">
                  <span>Manager – Private Farm / Business Operations | Private Farm / Rice Import Business</span>
                  <span className="font-semibold text-slate-600">2015 – 2025</span>
                </div>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-700 text-xs sm:text-sm pl-1">
                  <li>Managed day-to-day business and operational activities, including records, inventory, labor, customers, and suppliers.</li>
                  <li>Supported financial and operational decision-making through business records and reporting.</li>
                  <li>Coordinated agricultural and business activities in a practical, field-based environment.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              PROJECTS
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between font-bold text-xs sm:text-sm">
                  <span>Business Sales Analytics Dashboard (SmartMart)</span>
                  <span className="text-teal-700 text-xs font-semibold">Excel, Power Query, Pivot Tables, Power BI, DAX</span>
                </div>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-700 text-xs pl-1">
                  <li>Cleaned and transformed 1,202 raw business sales transactions (BDT 128.93M revenue, BDT 17.74M gross profit).</li>
                  <li>Developed interactive dashboards to monitor sales, regional performance, products, trends, and KPIs.</li>
                  <li>Created clear visual reports to support data-driven business decisions.</li>
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between font-bold text-xs sm:text-sm">
                  <span>SQL Sales & Customer Analytics</span>
                  <span className="text-teal-700 text-xs font-semibold">MySQL, Relational DB, JOINs, Subqueries, GROUP BY</span>
                </div>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-700 text-xs pl-1">
                  <li>Built relational database across Customers, Product, and Sales tables with foreign key constraints.</li>
                  <li>Analyzed above-average sales via subqueries, Top 5 customers, and regional sales distribution (North 3,600 sales).</li>
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between font-bold text-xs sm:text-sm">
                  <span>Power BI Sales Performance & Profitability Dashboard</span>
                  <span className="text-teal-700 text-xs font-semibold">Power BI, DAX, Data Visualization, Slicers</span>
                </div>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-700 text-xs pl-1">
                  <li>Engineered interactive Power BI dashboard with Division, District, and Beverage Brand dynamic slicers.</li>
                  <li>Built 4 core KPI cards, donut brand contribution chart, and comparative revenue vs profit bar visual.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Professional Development */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              EDUCATION & PROFESSIONAL DEVELOPMENT
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between font-bold">
                <span>Master of Business Studies (Accounting) — Govt. B L College, Khulna, Bangladesh</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold">Data Analytics Job Ready Program — Ostad (Batch 16)</span>
                <span className="font-semibold text-slate-600">ID: A47110 | Assignment: 100% | Live Test: 100%</span>
              </div>
            </div>
          </div>

          {/* Additional Skills & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-1">
                ADDITIONAL SKILLS
              </h2>
              <p className="text-slate-700 text-xs leading-relaxed">
                Analytical Thinking | Problem Solving | Communication | Research | Administrative Support | Project Coordination | Customer Relationship Management | Field Data Collection | Reporting & Documentation
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-1">
                LANGUAGES
              </h2>
              <p className="text-slate-700 text-xs leading-relaxed">
                <strong>Bangla</strong> — Native | <strong>English</strong> — Professional Working Proficiency
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
