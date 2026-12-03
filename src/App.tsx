import React, { useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { RazorpayModal } from './components/common/RazorpayModal';
import { Hero } from './components/public/Hero';
import { ProjectsList } from './components/public/ProjectsList';
import { ProjectDetailsModal } from './components/public/ProjectDetailsModal';
import { CsNotesView } from './components/public/CsNotesView';
import { InterviewPrepView } from './components/public/InterviewPrepView';
import { JobPortalView } from './components/public/JobPortalView';
import { SupportView } from './components/public/SupportView';
import { AboutUs } from './components/public/AboutUs';
import { PolicyViews } from './components/public/PolicyViews';
import { LoginPage } from './components/public/LoginPage';
import { AdminLoginPage } from './components/public/AdminLoginPage';
import { ForgotPasswordPage } from './components/public/ForgotPasswordPage';
import { RegisterPage } from './components/public/RegisterPage';
import { StudentDashboard } from './components/student/StudentDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { applyDomLanguage } from './utils/i18n';

const PAGE_EASE = [0.16, 1, 0.3, 1] as const;

const MainRouter: React.FC = () => {
  const { activeView, currentUser, language, siteContent } = useApp();
  const appRootRef = useRef<HTMLDivElement>(null);

  const isAdmin =
    currentUser && ['admin', 'super_admin', 'staff', 'support_team'].includes(currentUser.role);

  useEffect(() => {
    const root = document.body;
    if (!root) return;

    let rafId = 0;
    const runTranslate = () => {
      applyDomLanguage(document.body, language);
    };

    runTranslate();

    if (language !== 'hi') return;

    const observer = new MutationObserver(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(runTranslate);
    });

    observer.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [language, activeView, currentUser, siteContent]);

  return (
    <div
      ref={appRootRef}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors duration-300"
    >
      <Navbar />

      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: PAGE_EASE }}
          >
            {activeView === 'home' && <Hero />}
            {activeView === 'projects' && <ProjectsList />}
            {activeView === 'cs-notes' && <CsNotesView />}
            {activeView === 'interview-prep' && <InterviewPrepView />}
            {activeView === 'jobs' && <JobPortalView />}
            {activeView === 'support' && <SupportView />}
            {activeView === 'about' && <AboutUs />}
            {activeView === 'login' && <LoginPage />}
            {activeView === 'admin-login' && <AdminLoginPage />}
            {activeView === 'forgot-password' && <ForgotPasswordPage />}
            {activeView === 'student-registration' && <RegisterPage />}
            {activeView === 'student-dashboard' &&
              (currentUser ? <StudentDashboard /> : <LoginPage />)}
            {activeView === 'admin-dashboard' &&
              (isAdmin ? <AdminDashboard /> : <AdminLoginPage />)}
            {activeView === 'privacy' && <PolicyViews policy="privacy" />}
            {activeView === 'terms' && <PolicyViews policy="terms" />}
            {activeView === 'refund' && <PolicyViews policy="refund" />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <ProjectDetailsModal />
      <RazorpayModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <MainRouter />
      </AppProvider>
    </MotionConfig>
  );
}
