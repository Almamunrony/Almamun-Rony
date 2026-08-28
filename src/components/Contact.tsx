import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Copy, 
  Check, 
  FileText, 
  Send, 
  ExternalLink,
  MessageSquare,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ContactProps {
  onOpenCv: () => void;
  isDarkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ onOpenCv, isDarkMode }) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Data Analyst Opportunity / Inquiry',
    message: ''
  });
  const [formSent, setFormSent] = useState(false);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(type);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setFormSent(true);
  };

  return (
    <section 
      id="contact" 
      className={`py-20 border-t transition-colors ${
        isDarkMode ? 'bg-slate-950/90 border-slate-900' : 'bg-slate-50/80 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect & Inquire</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Let's Work With Data
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            I'm open to opportunities where I can use data, analytics, and business knowledge to solve real-world problems and support better decisions.
          </p>
        </div>

        {/* 2-Column Grid: Contact Information & Direct Email Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className={`p-5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
              isDarkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400">Email Address</div>
                  <a 
                    href={`mailto:${personalInfo.email}`} 
                    className={`text-sm sm:text-base font-bold hover:text-teal-400 transition-colors ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy(personalInfo.email, 'email')}
                className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
                  copiedItem === 'email'
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : isDarkMode 
                      ? 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800' 
                      : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title="Copy Email"
              >
                {copiedItem === 'email' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className={`p-5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
              isDarkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400">Phone & WhatsApp</div>
                  <a 
                    href={`tel:${personalInfo.phone}`} 
                    className={`text-sm sm:text-base font-bold hover:text-teal-400 transition-colors ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
                  copiedItem === 'phone'
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : isDarkMode 
                      ? 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800' 
                      : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title="Copy Phone Number"
              >
                {copiedItem === 'phone' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location & LinkedIn Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400">Location</div>
                  <div className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    {personalInfo.location}
                  </div>
                </div>
              </div>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className={`p-4 rounded-xl border flex items-center justify-between gap-2 hover:border-teal-500/40 transition-colors ${
                  isDarkMode ? 'bg-slate-900/50 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs font-bold">
                  <Linkedin className="w-4 h-4 text-teal-400" />
                  <span>LinkedIn Profile</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Prominent Download CV Box */}
            <div className={`p-6 rounded-2xl border text-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-teal-950/40 via-slate-900 to-slate-950 border-teal-500/30' 
                : 'bg-gradient-to-br from-teal-50 via-white to-emerald-50 border-teal-200 shadow-sm'
            }`}>
              <FileText className="w-8 h-8 text-teal-400 mx-auto mb-2" />
              <h4 className={`text-base font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Looking for the Official Resume?
              </h4>
              <p className={`text-xs mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Download or view the high-fidelity executive PDF resume with all verified qualifications.
              </p>
              <button
                onClick={onOpenCv}
                id="contact-download-cv-btn"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 shadow-lg shadow-teal-500/25 active:scale-98 transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>Download AL Mamun Rony CV</span>
              </button>
            </div>

          </div>

          {/* Right Column: Direct Message Composer */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              isDarkMode ? 'bg-slate-900/80 border-slate-800 shadow-xl' : 'bg-white border-slate-200 shadow-lg shadow-slate-100'
            }`}>
              <h3 className={`text-xl font-bold tracking-tight mb-2 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Send a Message or Project Request
              </h3>
              <p className={`text-xs sm:text-sm mb-6 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Fill out the brief note below to instantly send an email inquiry directly to <strong className="text-teal-400">{personalInfo.email}</strong>.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Your Name / Company
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins (Hiring Manager)"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all ${
                        isDarkMode 
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all ${
                        isDarkMode 
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Subject / Role Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Data Analyst Opportunity / Reporting Project"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all ${
                      isDarkMode 
                        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hi AL Mamun, we reviewed your Power BI & SQL portfolio and would love to discuss a Data Analyst role..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all ${
                      isDarkMode 
                        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-teal-400 hover:bg-teal-300 transition-all shadow-md shadow-teal-500/20 active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to AL Mamun Rony</span>
                </button>

                {formSent && (
                  <div className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs text-center font-medium">
                    Your email client is ready. Thank you for connecting!
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
