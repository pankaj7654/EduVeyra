import React from 'react';
import { useApp } from '../../context/AppContext';
import { GraduationCap, Mail, Phone, Shield, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView, setSelectedNoteSubjectFilter, siteContent } = useApp();

  const openCsSubject = (subject: string) => {
    setSelectedNoteSubjectFilter(subject);
    setActiveView('cs-notes');
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <button
              onClick={() => setActiveView('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                {siteContent.header.brandPrefix}
                <span className="text-blue-400">{siteContent.header.brandHighlight}</span>
              </span>
            </button>
            <p className="text-xs text-slate-400 leading-relaxed">
              {siteContent.footer.description}
            </p>
            <div className="space-y-1.5 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{siteContent.pages.supportEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>
                  {siteContent.pages.supportPhone} ({siteContent.pages.supportHours})
                </span>
              </div>
            </div>
          </div>

          {/* CS Notes Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {siteContent.header.navCsNotes} Library
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => openCsSubject('Data Structures & Algorithms')}
                  className="hover:text-white transition-colors"
                >
                  Data Structures & Algorithms
                </button>
              </li>
              <li>
                <button
                  onClick={() => openCsSubject('DBMS & SQL')}
                  className="hover:text-white transition-colors"
                >
                  DBMS & SQL Normalization
                </button>
              </li>
              <li>
                <button
                  onClick={() => openCsSubject('Operating Systems')}
                  className="hover:text-white transition-colors"
                >
                  Operating Systems Notes
                </button>
              </li>
              <li>
                <button
                  onClick={() => openCsSubject('Computer Networks')}
                  className="hover:text-white transition-colors"
                >
                  Computer Networks & TCP/IP
                </button>
              </li>
              <li>
                <button
                  onClick={() => openCsSubject('All')}
                  className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                >
                  Browse All {siteContent.header.navCsNotes} →
                </button>
              </li>
            </ul>
          </div>

          {/* Academic & Career */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Projects & Career
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => setActiveView('projects')}
                  className="hover:text-white transition-colors"
                >
                  {siteContent.header.navProjects}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('interview-prep')}
                  className="hover:text-white transition-colors"
                >
                  {siteContent.header.navInterview}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('jobs')}
                  className="hover:text-white transition-colors"
                >
                  {siteContent.header.navJobs}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('about')}
                  className="hover:text-white transition-colors"
                >
                  {siteContent.header.navAbout}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('support')}
                  className="hover:text-white transition-colors"
                >
                  {siteContent.header.navSupport}
                </button>
              </li>
            </ul>
          </div>

          {/* Portals & Policies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Account Portals
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 mb-5">
              <li>
                <button
                  onClick={() => setActiveView('login')}
                  className="flex items-center gap-1.5 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                  <span>Student Login</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('admin-login')}
                  className="flex items-center gap-1.5 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-rose-400" />
                  <span>Admin Portal Login</span>
                </button>
              </li>
            </ul>

            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Legal & Compliance
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400">
              <button onClick={() => setActiveView('privacy')} className="hover:text-white">
                {siteContent.policies.privacyTitle}
              </button>
              <button onClick={() => setActiveView('terms')} className="hover:text-white">
                {siteContent.policies.termsTitle}
              </button>
              <button onClick={() => setActiveView('refund')} className="hover:text-white">
                {siteContent.policies.refundTitle}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteContent.footer.copyrightText}
          </p>
          <p>{siteContent.footer.bottomNote}</p>
        </div>
      </div>
    </footer>
  );
};
