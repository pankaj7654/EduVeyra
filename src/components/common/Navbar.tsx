import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { ViewType } from '../../types';
import {
  GraduationCap,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  KeyRound,
  UserPlus,
  BookOpen,
  Sun,
  Moon,
  Languages,
  FolderCode,
  MessageSquareText,
  Briefcase,
  Info,
  Headset,
  Home,
  ChevronRight,
  Shield,
} from 'lucide-react';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    currentUser,
    isAuthenticated,
    isAdmin,
    logout,
    siteContent,
    theme,
    toggleTheme,
    language,
    toggleLanguage,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const h = siteContent.header;

  // CS Notes stays 3rd from the left; About Us is included directly in the header
  const navLinks: { id: ViewType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'projects', label: h.navProjects, icon: FolderCode },
    { id: 'interview-prep', label: h.navInterview, icon: MessageSquareText },
    { id: 'cs-notes', label: h.navCsNotes, icon: BookOpen },
    { id: 'jobs', label: h.navJobs, icon: Briefcase },
    { id: 'about', label: h.navAbout, icon: Info },
    { id: 'support', label: h.navSupport, icon: Headset },
  ];

  const handleNavClick = (viewId: ViewType) => {
    setActiveView(viewId);
    setDrawerOpen(false);
    setUserDropdownOpen(false);
  };

  // Handle Escape key while drawer is open (keep background page scrollable)
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const drawerPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {drawerOpen && (
              <div
                data-motion-modal="true"
                className="fixed inset-0 z-50 pointer-events-none flex items-start justify-start"
                role="dialog"
                aria-modal="false"
                aria-label="Navigation Drawer"
              >
                {/* Backdrop: click outside to close, while allowing background page scroll */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.26, ease: EASE_OUT }}
                  onClick={() => setDrawerOpen(false)}
                  style={{ touchAction: 'pan-y' }}
                  className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] pointer-events-auto"
                />

                {/* Smooth Left-to-Right Slide-Over Drawer: 80% mobile, 50% tablet, height fits menu items */}
                <motion.aside
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.36, ease: EASE_OUT }}
                  className="relative z-10 pointer-events-auto w-[80vw] md:w-[50vw] h-fit max-h-[94vh] bg-white border-r border-b border-slate-200 rounded-br-2xl shadow-2xl flex flex-col overflow-hidden"
                >
                  {/* Drawer Header — all items adjusted cleanly within the same 80% drawer width */}
                  <div className="px-3.5 sm:px-6 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0 min-w-0">
                    <button
                      onClick={() => handleNavClick('home')}
                      className="flex items-center gap-2 text-left focus:outline-hidden min-w-0"
                      data-no-translate="true"
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-700 flex items-center justify-center text-white shadow-xs shrink-0">
                        <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 truncate">
                        {h.brandPrefix}
                        <span className="text-blue-700">{h.brandHighlight}</span>
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={toggleTheme}
                        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0"
                        data-no-translate="true"
                      >
                        {theme === 'dark' ? (
                          <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
                        ) : (
                          <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={toggleLanguage}
                        className={`h-8 sm:h-9 px-2 sm:px-2.5 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center gap-1 shrink-0 whitespace-nowrap ${
                          language === 'hi'
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                        }`}
                        data-no-translate="true"
                      >
                        <Languages className="w-3.5 h-3.5 shrink-0" />
                        <span>{language === 'en' ? 'ENG' : 'हिन्दी'}</span>
                      </button>
                      <motion.button
                        whileHover={{ rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        onClick={() => setDrawerOpen(false)}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center shrink-0"
                        aria-label="Close Drawer"
                      >
                        <X className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Drawer Body — hugs menu items cleanly, only scrolls if taller than viewport */}
                  <div className="overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
                    {/* User Banner (if logged in) */}
                    {isAuthenticated && currentUser && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05, duration: 0.26, ease: EASE_OUT }}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center shrink-0">
                            {currentUser.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{currentUser.name}</p>
                            <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            handleNavClick(isAdmin ? 'admin-dashboard' : 'student-dashboard')
                          }
                          className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5" />
                          <span>{isAdmin ? 'Admin Dashboard' : 'Student Dashboard'}</span>
                        </button>
                      </motion.div>
                    )}

                    {/* Primary Navigation Links with smooth staggered left-to-right entrance */}
                    <div className="space-y-1">
                      <div className="px-2 pb-1 text-xs font-semibold text-slate-500">
                        Navigation
                      </div>

                      <motion.button
                        initial={{ opacity: 0, x: -22 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05, duration: 0.26, ease: EASE_OUT }}
                        onClick={() => handleNavClick('home')}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-all ${
                          activeView === 'home'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Home className="w-4 h-4" />
                          <span>Home</span>
                        </span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </motion.button>

                      {navLinks.map((link, idx) => {
                        const Icon = link.icon;
                        const isActive = activeView === link.id;
                        return (
                          <motion.button
                            key={link.id}
                            initial={{ opacity: 0, x: -22 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.08 + idx * 0.032,
                              duration: 0.26,
                              ease: EASE_OUT,
                            }}
                            onClick={() => handleNavClick(link.id)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-all ${
                              isActive
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon className="w-4 h-4" />
                              <span>{link.label}</span>
                            </span>
                            <ChevronRight className="w-4 h-4 opacity-50" />
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Portal Shortcuts */}
                    {!isAuthenticated && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.28, duration: 0.26, ease: EASE_OUT }}
                        className="pt-2 border-t border-slate-200 space-y-1"
                      >
                        <div className="px-2 pb-0.5 text-xs font-semibold text-slate-500">
                          Account Portals
                        </div>
                        <button
                          onClick={() => handleNavClick('admin-login')}
                          className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                        >
                          <span className="flex items-center gap-3">
                            <Shield className="w-4 h-4 text-rose-500" />
                            <span>Admin Portal Login</span>
                          </span>
                          <ChevronRight className="w-4 h-4 opacity-50" />
                        </button>
                      </motion.div>
                    )}
                  </div>

                  {/* Drawer Footer Auth Actions */}
                  <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 shrink-0">
                    {isAuthenticated && currentUser ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          onClick={() =>
                            handleNavClick(isAdmin ? 'admin-dashboard' : 'student-dashboard')
                          }
                          className="flex-1 py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-center gap-2"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span>{isAdmin ? 'Admin CMS Dashboard' : 'Student Dashboard'}</span>
                        </button>
                        <button
                          onClick={() => {
                            setDrawerOpen(false);
                            logout();
                          }}
                          className="py-2.5 px-4 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center justify-center gap-1.5"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => handleNavClick('login')}
                          className="py-2.5 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 text-xs font-bold flex items-center justify-center gap-1.5"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          <span>{h.loginButtonText}</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('student-registration')}
                          className="py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>{h.registerButtonText}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-3 h-16">
          {/* Left Zone: Mobile/Tablet Drawer Button (first left) + Brand Wordmark */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            {/* Left-to-Right Drawer Trigger — Mobile & Tablet Screen Sizes Only */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0"
              aria-label="Open Navigation Drawer"
              aria-expanded={drawerOpen}
              title="Open Menu Drawer"
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 sm:gap-2.5 text-left focus:outline-hidden group min-w-0"
              data-no-translate="true"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-700 flex items-center justify-center text-white shadow-xs group-hover:shadow-md transition-shadow shrink-0">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-rotate-6 transition-transform duration-200" />
              </div>
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                {h.brandPrefix}
                <span className="text-blue-700">{h.brandHighlight}</span>
              </span>
            </motion.button>
          </div>

          {/* Primary Navigation — Shared-layout sliding underline */}
          <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600">
            {navLinks.map((link) => {
              const isActive = activeView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-blue-700 py-2 ${
                    isActive ? 'text-blue-700 font-semibold' : 'text-slate-600'
                  }`}
                >
                  {link.id === 'cs-notes' && <BookOpen className="w-3.5 h-3.5" />}
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="edu-nav-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-px h-0.5 rounded-full bg-blue-700"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Dark/Light + ENG/हिन्दी placed right BEFORE Login / User Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 relative">
            {/* Theme (Dark / Light) Toggle Icon with rotating morph */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors duration-300 shrink-0 overflow-hidden"
              data-no-translate="true"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -70, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 70, scale: 0.6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 70, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -70, scale: 0.6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="w-4 h-4 text-slate-700" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Language (ENG / हिन्दी) Toggle Icon with smooth label swap (Tablet & Desktop; available in drawer on mobile) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={toggleLanguage}
              title={language === 'en' ? 'हिन्दी में बदलें' : 'Switch to English'}
              aria-label={language === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
              className={`hidden sm:flex h-9 px-2.5 rounded-xl border text-xs font-bold items-center gap-1.5 transition-colors duration-300 whitespace-nowrap shrink-0 overflow-hidden ${
                language === 'hi'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
              }`}
              data-no-translate="true"
            >
              <Languages className="w-3.5 h-3.5 shrink-0" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={language}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  {language === 'en' ? 'ENG' : 'हिन्दी'}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Auth / User Menu (Mobile, Tablet & Desktop) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {isAuthenticated && currentUser ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 sm:gap-2.5 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-left"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center">
                      {currentUser.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div className="leading-tight hidden md:block">
                      <div className="text-xs font-semibold text-slate-900 truncate max-w-[125px]">
                        {currentUser.name}
                      </div>
                      <div className="text-[11px] text-slate-500 capitalize">
                        {currentUser.role.replace('_', ' ')}
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: EASE_OUT }}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 origin-top-right"
                      >
                        <div className="px-3.5 py-2 border-b border-slate-100">
                          <p className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                        </div>
                        <button
                          onClick={() =>
                            handleNavClick(isAdmin ? 'admin-dashboard' : 'student-dashboard')
                          }
                          className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <LayoutDashboard className="w-4 h-4 text-blue-600" />
                          <span>{isAdmin ? 'Admin CMS Dashboard' : 'Student Dashboard'}</span>
                        </button>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full px-3.5 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => handleNavClick('login')}
                    className="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 sm:gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <KeyRound className="w-3.5 h-3.5 shrink-0" />
                    <span>{h.loginButtonText}</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('student-registration')}
                    className="hidden sm:flex h-9 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold items-center gap-1.5 shadow-xs transition-colors whitespace-nowrap"
                  >
                    <UserPlus className="w-3.5 h-3.5 shrink-0" />
                    <span>{h.registerButtonText}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {drawerPortal}
    </header>
  );
};
