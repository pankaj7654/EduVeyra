import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  ViewType,
  Project,
  CsNote,
  InterviewQuestion,
  JobListing,
  OrderRecord,
  SupportTicket,
  JobApplication,
  ToastMessage,
  SiteContent,
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_PROJECTS,
  INITIAL_CS_NOTES,
  INITIAL_INTERVIEW_QUESTIONS,
  INITIAL_JOBS,
  INITIAL_ORDERS,
  INITIAL_TICKETS,
  INITIAL_APPLICATIONS,
} from '../data/mockData';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import { AppLanguage } from '../utils/i18n';

const STORAGE_KEYS = {
  SITE_CONTENT: 'eduveyra_cms_site_content_v1',
  PROJECTS: 'eduveyra_cms_projects_v1',
  CS_NOTES: 'eduveyra_cms_cs_notes_v2',
  PURCHASED_NOTES: 'eduveyra_purchased_notes_v1',
  INTERVIEWS: 'eduveyra_cms_interviews_v1',
  JOBS: 'eduveyra_cms_jobs_v2',
  THEME: 'eduveyra_theme_v1',
  LANGUAGE: 'eduveyra_language_v1',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStored<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

interface AppContextType {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  selectedNoteSubjectFilter: string;
  setSelectedNoteSubjectFilter: (subject: string) => void;

  // Theme & Language (Applies smoothly across Public, Student & Admin pages)
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: AppLanguage;
  toggleLanguage: () => void;

  // Dynamic Site Content (Admin-only editable)
  siteContent: SiteContent;
  updateSiteContent: (updates: SiteContent) => void;
  resetSiteContent: () => void;

  // Auth & Users
  users: User[];
  currentUser: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loginAsUser: (
    email: string,
    password: string,
    requiredRole?: 'student' | 'admin'
  ) => { success: boolean; error?: string };
  registerStudent: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    college: string;
    course: string;
    branch: string;
    semester: string;
    graduationYear: string;
  }) => { success: boolean; error?: string };
  updateProfile: (updates: Partial<User>) => void;
  logout: () => void;

  // Forgot Password OTP
  sendPasswordResetOtp: (email: string) => { success: boolean; otp?: string; error?: string };
  verifyPasswordResetOtp: (
    email: string,
    otp: string,
    newPassword: string
  ) => { success: boolean; error?: string };

  // Projects (Admin-only CRUD + ZIPs)
  projects: Project[];
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  checkoutProject: Project | null;
  setCheckoutProject: (project: Project | null) => void;
  purchasedProjectIds: string[];
  savedProjectIds: string[];
  freeDownloadedIds: string[];
  toggleSaveProject: (projectId: string) => void;
  recordFreeDownload: (projectId: string) => void;
  completeProjectPurchase: (project: Project, paymentId: string) => void;
  addProject: (project: Omit<Project, 'id' | 'downloads' | 'reviews' | 'updatedAt'>) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  toggleProjectStatus: (projectId: string) => void;
  addProjectReview: (projectId: string, rating: number, comment: string) => void;

  // CS Notes (Admin-only CRUD + ZIPs + Free/Paid Unlock)
  csNotes: CsNote[];
  checkoutNote: CsNote | null;
  setCheckoutNote: (note: CsNote | null) => void;
  purchasedNoteIds: string[];
  completeNotePurchase: (note: CsNote, paymentId: string) => void;
  savedNoteIds: string[];
  downloadedNoteIds: string[];
  toggleSaveNote: (noteId: string) => void;
  recordNoteDownload: (noteId: string) => void;
  addCsNote: (note: Omit<CsNote, 'id' | 'downloads' | 'updatedAt'>) => void;
  updateCsNote: (noteId: string, updates: Partial<CsNote>) => void;
  deleteCsNote: (noteId: string) => void;
  toggleCsNoteStatus: (noteId: string) => void;

  // Interview Prep (Admin-only CRUD)
  interviewQuestions: InterviewQuestion[];
  addInterviewQuestion: (q: Omit<InterviewQuestion, 'id'>) => void;
  updateInterviewQuestion: (id: string, updates: Partial<InterviewQuestion>) => void;
  deleteInterviewQuestion: (id: string) => void;

  // Jobs (Admin-only CRUD + ZIPs)
  jobs: JobListing[];
  applications: JobApplication[];
  applyToJob: (job: JobListing, options?: { externalRedirect?: boolean }) => void;
  addJob: (job: Omit<JobListing, 'id'>) => void;
  updateJob: (jobId: string, updates: Partial<JobListing>) => void;
  toggleJobStatus: (jobId: string) => void;
  deleteJob: (jobId: string) => void;

  // Orders & Support
  orders: OrderRecord[];
  tickets: SupportTicket[];
  createTicket: (subject: string, category: string, priority: SupportTicket['priority'], message: string) => void;
  replyToTicket: (ticketId: string, reply: string, status: SupportTicket['status']) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_PASSWORDS: Record<string, string> = {
  'student@gmail.com': 'Stu@123',
  'admin@gmail.com': 'Admin@123',
  'pkumarpandit25@gmail.com': 'Admin@123',
  'support@eduveyra.com': 'Support@123',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveViewState] = useState<ViewType>('home');
  const [selectedNoteSubjectFilter, setSelectedNoteSubjectFilter] = useState<string>('All');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [language, setLanguage] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const stored = loadStored<Partial<SiteContent> | null>(STORAGE_KEYS.SITE_CONTENT, null);
    if (!stored) return DEFAULT_SITE_CONTENT;
    return {
      ...DEFAULT_SITE_CONTENT,
      ...stored,
      header: { ...DEFAULT_SITE_CONTENT.header, ...(stored.header || {}) },
      home: { ...DEFAULT_SITE_CONTENT.home, ...(stored.home || {}) },
      about: { ...DEFAULT_SITE_CONTENT.about, ...(stored.about || {}) },
      pages: { ...DEFAULT_SITE_CONTENT.pages, ...(stored.pages || {}) },
      csNotesPage: {
        ...DEFAULT_SITE_CONTENT.csNotesPage,
        ...(stored.csNotesPage || {}),
        tabs:
          stored.csNotesPage?.tabs && stored.csNotesPage.tabs.length > 0
            ? stored.csNotesPage.tabs
            : DEFAULT_SITE_CONTENT.csNotesPage.tabs,
      },
      footer: { ...DEFAULT_SITE_CONTENT.footer, ...(stored.footer || {}) },
      policies: { ...DEFAULT_SITE_CONTENT.policies, ...(stored.policies || {}) },
    };
  });

  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [userPasswords, setUserPasswords] = useState<Record<string, string>>(INITIAL_PASSWORDS);
  const [otpStore, setOtpStore] = useState<Record<string, { code: string; expiresAt: number }>>({});
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [projects, setProjects] = useState<Project[]>(() =>
    loadStored<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS)
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [checkoutProject, setCheckoutProject] = useState<Project | null>(null);
  const [purchasedProjectIds, setPurchasedProjectIds] = useState<string[]>(['proj_1']);
  const [savedProjectIds, setSavedProjectIds] = useState<string[]>(['proj_3', 'proj_6']);
  const [freeDownloadedIds, setFreeDownloadedIds] = useState<string[]>(['proj_2']);

  const [csNotes, setCsNotes] = useState<CsNote[]>(() => {
    const storedV2 = loadStored<CsNote[] | null>(STORAGE_KEYS.CS_NOTES, null);
    if (storedV2 && Array.isArray(storedV2)) {
      return storedV2.map((n) => ({
        ...n,
        price: typeof n.price === 'number' ? n.price : 0,
        isPremium: typeof n.isPremium === 'boolean' ? n.isPremium : (n.price ?? 0) > 0,
      }));
    }
    const legacyV1 = loadStored<CsNote[] | null>('eduveyra_cms_cs_notes_v1', null);
    if (legacyV1 && Array.isArray(legacyV1)) {
      const customLegacy = legacyV1
        .filter((n) => !INITIAL_CS_NOTES.some((d) => d.id === n.id))
        .map((n) => ({
          ...n,
          price: typeof n.price === 'number' ? n.price : 0,
          isPremium: typeof n.isPremium === 'boolean' ? n.isPremium : (n.price ?? 0) > 0,
        }));
      return [...customLegacy, ...INITIAL_CS_NOTES];
    }
    return INITIAL_CS_NOTES;
  });
  const [checkoutNote, setCheckoutNote] = useState<CsNote | null>(null);
  const [purchasedNoteIds, setPurchasedNoteIds] = useState<string[]>(() =>
    loadStored<string[]>(STORAGE_KEYS.PURCHASED_NOTES, [])
  );
  const [savedNoteIds, setSavedNoteIds] = useState<string[]>(['note_dsa', 'note_dbms']);
  const [downloadedNoteIds, setDownloadedNoteIds] = useState<string[]>(['note_dsa']);

  const [interviewQuestions, setInterviewQuestions] = useState<InterviewQuestion[]>(() =>
    loadStored<InterviewQuestion[]>(STORAGE_KEYS.INTERVIEWS, INITIAL_INTERVIEW_QUESTIONS)
  );
  const [jobs, setJobs] = useState<JobListing[]>(() => {
    const storedV2 = loadStored<JobListing[] | null>(STORAGE_KEYS.JOBS, null);
    if (storedV2) return storedV2;
    const legacyV1 = loadStored<JobListing[] | null>('eduveyra_cms_jobs_v1', null);
    if (legacyV1 && Array.isArray(legacyV1)) {
      const existingIds = new Set(legacyV1.map((j) => j.id));
      const newDefaults = INITIAL_JOBS.filter((j) => !existingIds.has(j.id));
      const mergedLegacy = legacyV1.map((j) => {
        const match = INITIAL_JOBS.find((d) => d.id === j.id);
        return !j.applyUrl && match?.applyUrl ? { ...j, applyUrl: match.applyUrl } : j;
      });
      return [...mergedLegacy, ...newDefaults];
    }
    return INITIAL_JOBS;
  });
  const [applications, setApplications] = useState<JobApplication[]>(INITIAL_APPLICATIONS);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isAdmin = Boolean(
    currentUser && ['admin', 'super_admin', 'staff', 'support_team'].includes(currentUser.role)
  );

  // Sync dynamic CMS content to localStorage safely
  useEffect(() => {
    saveStored(STORAGE_KEYS.SITE_CONTENT, siteContent);
  }, [siteContent]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.PROJECTS, projects);
  }, [projects]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.CS_NOTES, csNotes);
  }, [csNotes]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.PURCHASED_NOTES, purchasedNoteIds);
  }, [purchasedNoteIds]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.INTERVIEWS, interviewQuestions);
  }, [interviewQuestions]);

  useEffect(() => {
    saveStored(STORAGE_KEYS.JOBS, jobs);
  }, [jobs]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 380);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const setActiveView = (view: ViewType) => {
    setActiveViewState(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const requireAdminGuard = (): boolean => {
    if (!isAdmin) {
      showToast('Admin authorization required. Only administrators can modify platform content.', 'error');
      return false;
    }
    return true;
  };

  // Site Content CMS (Admin-only)
  const updateSiteContent = (updates: SiteContent) => {
    if (!requireAdminGuard()) return;
    setSiteContent(updates);
    showToast('Website content & page texts updated live!', 'success');
  };

  const resetSiteContent = () => {
    if (!requireAdminGuard()) return;
    setSiteContent(DEFAULT_SITE_CONTENT);
    showToast('Site text content restored to default template.', 'info');
  };

  const loginAsUser = (
    emailInput: string,
    password: string,
    requiredRole?: 'student' | 'admin'
  ): { success: boolean; error?: string } => {
    const email = emailInput.trim().toLowerCase();
    const matchedUser = users.find((u) => u.email.toLowerCase() === email);
    const expectedPass = userPasswords[email];

    if (!matchedUser || !expectedPass || expectedPass !== password) {
      return { success: false, error: 'Invalid email address or password.' };
    }

    const isAdminAccount = ['admin', 'super_admin', 'staff', 'support_team'].includes(matchedUser.role);

    if (requiredRole === 'admin' && !isAdminAccount) {
      return { success: false, error: 'Access denied. This portal is restricted to administrators.' };
    }
    if (requiredRole === 'student' && matchedUser.role !== 'student') {
      return { success: false, error: 'Please sign in through the dedicated Admin Portal for staff accounts.' };
    }

    setCurrentUser(matchedUser);
    showToast(`Welcome back, ${matchedUser.name}!`, 'success');
    setActiveView(isAdminAccount ? 'admin-dashboard' : 'student-dashboard');
    return { success: true };
  };

  const registerStudent: AppContextType['registerStudent'] = (data) => {
    const email = data.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser: User = {
      id: 'usr_' + Date.now(),
      name: data.name.trim(),
      email,
      role: 'student',
      phone: data.phone.trim(),
      college: data.college.trim(),
      course: data.course,
      branch: data.branch.trim(),
      semester: data.semester,
      graduationYear: data.graduationYear,
      skills: ['C++', 'SQL', 'Web Development'],
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers((prev) => [...prev, newUser]);
    setUserPasswords((prev) => ({ ...prev, [email]: data.password }));
    setCurrentUser(newUser);
    showToast(`Account created! Welcome to EduVeyra, ${newUser.name}.`, 'success');
    setActiveView('student-dashboard');
    return { success: true };
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    showToast('Profile updated successfully.', 'success');
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Signed out successfully.', 'info');
    setActiveView('home');
  };

  const sendPasswordResetOtp = (emailInput: string) => {
    const email = emailInput.trim().toLowerCase();
    const userExists = users.some((u) => u.email.toLowerCase() === email);
    if (!userExists) {
      return { success: false, error: 'No registered EduVeyra account found for that email.' };
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setOtpStore((prev) => ({
      ...prev,
      [email]: { code, expiresAt: Date.now() + 5 * 60 * 1000 },
    }));
    showToast(`Verification OTP sent to ${email}`, 'info');
    return { success: true, otp: code };
  };

  const verifyPasswordResetOtp = (emailInput: string, otp: string, newPassword: string) => {
    const email = emailInput.trim().toLowerCase();
    const record = otpStore[email];
    if (!record || Date.now() > record.expiresAt) {
      return { success: false, error: 'OTP has expired. Please request a new code.' };
    }
    if (record.code !== otp.trim()) {
      return { success: false, error: 'Invalid 6-digit OTP code. Please verify and try again.' };
    }
    if (newPassword.length < 6) {
      return { success: false, error: 'New password must be at least 6 characters long.' };
    }
    setUserPasswords((prev) => ({ ...prev, [email]: newPassword }));
    setOtpStore((prev) => {
      const next = { ...prev };
      delete next[email];
      return next;
    });
    showToast('Password updated! You may now sign in with your new password.', 'success');
    return { success: true };
  };

  // Projects actions
  const toggleSaveProject = (projectId: string) => {
    if (!currentUser) {
      showToast('Please sign in to save projects.', 'info');
      setActiveView('login');
      return;
    }
    setSavedProjectIds((prev) => {
      const exists = prev.includes(projectId);
      showToast(exists ? 'Removed from saved projects.' : 'Project saved to your dashboard.', 'info');
      return exists ? prev.filter((id) => id !== projectId) : [...prev, projectId];
    });
  };

  const recordFreeDownload = (projectId: string) => {
    setFreeDownloadedIds((prev) => (prev.includes(projectId) ? prev : [...prev, projectId]));
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, downloads: p.downloads + 1 } : p)));
  };

  const completeProjectPurchase = (project: Project, paymentId: string) => {
    setPurchasedProjectIds((prev) => (prev.includes(project.id) ? prev : [...prev, project.id]));
    setProjects((prev) => prev.map((p) => (p.id === project.id ? { ...p, downloads: p.downloads + 1 } : p)));
    const newOrder: OrderRecord = {
      id: 'ORD-2026-' + Math.floor(1000 + Math.random() * 9000),
      userId: currentUser?.id || 'guest',
      userName: currentUser?.name || 'Student',
      userEmail: currentUser?.email || 'student@gmail.com',
      projectId: project.id,
      projectTitle: project.title,
      amount: project.price,
      paymentId,
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCheckoutProject(null);
    showToast(`Payment confirmed (${paymentId})! Full source code unlocked.`, 'success');
  };

  const addProject: AppContextType['addProject'] = (proj) => {
    if (!requireAdminGuard()) return;
    const created: Project = {
      ...proj,
      id: 'proj_' + Date.now(),
      downloads: 0,
      reviews: [],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setProjects((prev) => [created, ...prev]);
    showToast(`Project "${created.title}" published to marketplace.`, 'success');
  };

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    if (!requireAdminGuard()) return;
    const today = new Date().toISOString().split('T')[0];
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, ...updates, updatedAt: today } : p))
    );
    setSelectedProject((prev) =>
      prev && prev.id === projectId ? { ...prev, ...updates, updatedAt: today } : prev
    );
    showToast('Project details & ZIP package updated.', 'success');
  };

  const deleteProject = (projectId: string) => {
    if (!requireAdminGuard()) return;
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    showToast('Project deleted from marketplace.', 'info');
  };

  const toggleProjectStatus = (projectId: string) => {
    if (!requireAdminGuard()) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, status: p.status === 'published' ? 'draft' : 'published' } : p
      )
    );
    showToast('Project visibility updated.', 'info');
  };

  const addProjectReview = (projectId: string, rating: number, comment: string) => {
    if (!currentUser) {
      showToast('Please sign in to submit a review.', 'info');
      return;
    }
    const newRev = {
      id: 'rev_' + Date.now(),
      userName: currentUser.name,
      college: currentUser.college || 'Verified Student',
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    };
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              reviews: [newRev, ...p.reviews],
              reviewCount: p.reviewCount + 1,
            }
          : p
      )
    );
    showToast('Thank you for reviewing this project!', 'success');
  };

  // CS Notes actions
  const toggleSaveNote = (noteId: string) => {
    if (!currentUser) {
      showToast('Please sign in to bookmark CS Notes.', 'info');
      setActiveView('login');
      return;
    }
    setSavedNoteIds((prev) => {
      const exists = prev.includes(noteId);
      showToast(exists ? 'Removed from saved CS Notes.' : 'CS Note bookmarked to your Student Portal!', 'success');
      return exists ? prev.filter((id) => id !== noteId) : [...prev, noteId];
    });
  };

  const recordNoteDownload = (noteId: string) => {
    setDownloadedNoteIds((prev) => (prev.includes(noteId) ? prev : [...prev, noteId]));
    setCsNotes((prev) => prev.map((n) => (n.id === noteId ? { ...n, downloads: n.downloads + 1 } : n)));
  };

  const completeNotePurchase = (note: CsNote, paymentId: string) => {
    setPurchasedNoteIds((prev) => (prev.includes(note.id) ? prev : [...prev, note.id]));
    setDownloadedNoteIds((prev) => (prev.includes(note.id) ? prev : [...prev, note.id]));
    setCsNotes((prev) => prev.map((n) => (n.id === note.id ? { ...n, downloads: n.downloads + 1 } : n)));
    const newOrder: OrderRecord = {
      id: 'ORD-NOTE-' + Math.floor(1000 + Math.random() * 9000),
      userId: currentUser?.id || 'guest',
      userName: currentUser?.name || 'Student',
      userEmail: currentUser?.email || 'student@gmail.com',
      projectId: note.id,
      projectTitle: `CS Note: ${note.title}`,
      amount: note.price,
      paymentId,
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCheckoutNote(null);
    showToast(`Payment confirmed (${paymentId})! Full CS Note unlocked for reading & download.`, 'success');
  };

  const addCsNote: AppContextType['addCsNote'] = (note) => {
    if (!requireAdminGuard()) return;
    const created: CsNote = {
      ...note,
      id: 'note_' + Date.now(),
      downloads: 0,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setCsNotes((prev) => [created, ...prev]);
    showToast(`CS Note "${created.title}" added successfully.`, 'success');
  };

  const updateCsNote = (noteId: string, updates: Partial<CsNote>) => {
    if (!requireAdminGuard()) return;
    setCsNotes((prev) =>
      prev.map((n) =>
        n.id === noteId ? { ...n, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : n
      )
    );
    showToast('CS Note updated successfully.', 'success');
  };

  const deleteCsNote = (noteId: string) => {
    if (!requireAdminGuard()) return;
    setCsNotes((prev) => prev.filter((n) => n.id !== noteId));
    showToast('CS Note deleted.', 'info');
  };

  const toggleCsNoteStatus = (noteId: string) => {
    if (!requireAdminGuard()) return;
    setCsNotes((prev) =>
      prev.map((n) =>
        n.id === noteId ? { ...n, status: n.status === 'published' ? 'draft' : 'published' } : n
      )
    );
    showToast('CS Note status toggled.', 'info');
  };

  // Interview Qs (Admin-only CRUD)
  const addInterviewQuestion: AppContextType['addInterviewQuestion'] = (q) => {
    if (!requireAdminGuard()) return;
    setInterviewQuestions((prev) => [{ ...q, id: 'iq_' + Date.now() }, ...prev]);
    showToast('Interview question added to bank.', 'success');
  };

  const updateInterviewQuestion = (id: string, updates: Partial<InterviewQuestion>) => {
    if (!requireAdminGuard()) return;
    setInterviewQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...updates } : q)));
    showToast('Interview question & answer updated.', 'success');
  };

  const deleteInterviewQuestion = (id: string) => {
    if (!requireAdminGuard()) return;
    setInterviewQuestions((prev) => prev.filter((q) => q.id !== id));
    showToast('Interview question removed.', 'info');
  };

  // Jobs (Admin-only CRUD + PDF/Image/ZIPs)
  const applyToJob = (job: JobListing, options?: { externalRedirect?: boolean }) => {
    if (!currentUser) {
      if (options?.externalRedirect) {
        return;
      }
      showToast('Please sign in as a student to apply.', 'info');
      setActiveView('login');
      return;
    }
    if (applications.some((a) => a.jobId === job.id && a.userId === currentUser.id)) {
      if (!options?.externalRedirect) {
        showToast('You have already applied for this role.', 'info');
      }
      return;
    }
    const newApp: JobApplication = {
      id: 'APP-' + Math.floor(1000 + Math.random() * 9000),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      userId: currentUser.id,
      userName: currentUser.name,
      appliedAt: new Date().toISOString().split('T')[0],
      status: 'Submitted',
    };
    setApplications((prev) => [newApp, ...prev]);
    showToast(
      options?.externalRedirect
        ? `Application tracked & opening ${job.company} apply portal!`
        : `Application submitted to ${job.company}!`,
      'success'
    );
  };

  const addJob: AppContextType['addJob'] = (job) => {
    if (!requireAdminGuard()) return;
    setJobs((prev) => [{ ...job, id: 'job_' + Date.now() }, ...prev]);
    showToast(`Job vacancy "${job.title}" published.`, 'success');
  };

  const updateJob = (jobId: string, updates: Partial<JobListing>) => {
    if (!requireAdminGuard()) return;
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, ...updates } : j)));
    showToast('Job vacancy details & ZIP updated.', 'success');
  };

  const toggleJobStatus = (jobId: string) => {
    if (!requireAdminGuard()) return;
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, status: j.status === 'active' ? 'closed' : 'active' } : j
      )
    );
    showToast('Job listing status updated.', 'info');
  };

  const deleteJob = (jobId: string) => {
    if (!requireAdminGuard()) return;
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
    showToast('Job listing removed.', 'info');
  };

  // Support Tickets
  const createTicket: AppContextType['createTicket'] = (subject, category, priority, message) => {
    const ticket: SupportTicket = {
      id: 'TKT-' + Math.floor(1000 + Math.random() * 9000),
      userId: currentUser?.id || 'guest',
      userName: currentUser?.name || 'Guest Student',
      userEmail: currentUser?.email || 'student@gmail.com',
      subject,
      category,
      priority,
      message,
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTickets((prev) => [ticket, ...prev]);
    showToast(`Support ticket ${ticket.id} created! SLA response under 2 hours.`, 'success');
  };

  const replyToTicket = (ticketId: string, reply: string, status: SupportTicket['status']) => {
    if (!requireAdminGuard()) return;
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, adminReply: reply, status } : t))
    );
    showToast(`Ticket ${ticketId} updated to ${status}.`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedNoteSubjectFilter,
        setSelectedNoteSubjectFilter,
        theme,
        toggleTheme,
        language,
        toggleLanguage,
        siteContent,
        updateSiteContent,
        resetSiteContent,
        users,
        currentUser,
        isAuthenticated: !!currentUser,
        isAdmin,
        loginAsUser,
        registerStudent,
        updateProfile,
        logout,
        sendPasswordResetOtp,
        verifyPasswordResetOtp,
        projects,
        selectedProject,
        setSelectedProject,
        checkoutProject,
        setCheckoutProject,
        purchasedProjectIds,
        savedProjectIds,
        freeDownloadedIds,
        toggleSaveProject,
        recordFreeDownload,
        completeProjectPurchase,
        addProject,
        updateProject,
        deleteProject,
        toggleProjectStatus,
        addProjectReview,
        csNotes,
        checkoutNote,
        setCheckoutNote,
        purchasedNoteIds,
        completeNotePurchase,
        savedNoteIds,
        downloadedNoteIds,
        toggleSaveNote,
        recordNoteDownload,
        addCsNote,
        updateCsNote,
        deleteCsNote,
        toggleCsNoteStatus,
        interviewQuestions,
        addInterviewQuestion,
        updateInterviewQuestion,
        deleteInterviewQuestion,
        jobs,
        applications,
        applyToJob,
        addJob,
        updateJob,
        toggleJobStatus,
        deleteJob,
        orders,
        tickets,
        createTicket,
        replyToTicket,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
