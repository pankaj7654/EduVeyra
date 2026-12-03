export type UserRole = 'super_admin' | 'admin' | 'staff' | 'support_team' | 'student';

export type ViewType =
  | 'home'
  | 'about'
  | 'projects'
  | 'cs-notes'
  | 'interview-prep'
  | 'jobs'
  | 'support'
  | 'login'
  | 'admin-login'
  | 'forgot-password'
  | 'student-registration'
  | 'student-dashboard'
  | 'admin-dashboard'
  | 'privacy'
  | 'terms'
  | 'refund';

export interface UploadedZipAttachment {
  fileName: string;
  fileSize: number;
  dataUrl: string;
  uploadedAt: string;
}

export interface SiteStatItem {
  value: string;
  label: string;
}

export interface AboutPillarItem {
  title: string;
  description: string;
}

export interface CsNotesTabItem {
  id: string;
  label: string;
  description: string;
}

export interface SiteContent {
  header: {
    brandPrefix: string;
    brandHighlight: string;
    tagline: string;
    navProjects: string;
    navInterview: string;
    navCsNotes: string;
    navJobs: string;
    navAbout: string;
    navSupport: string;
    loginButtonText: string;
    registerButtonText: string;
  };
  home: {
    heroBadge: string;
    heroHeadline: string;
    heroHighlight: string;
    heroSubtext: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    tertiaryCtaText: string;
    checklist: [string, string, string];
    quickAccessTitle: string;
    quickAccessBadge: string;
    stats: [SiteStatItem, SiteStatItem, SiteStatItem, SiteStatItem];
    featuredNotesEyebrow: string;
    featuredNotesHeading: string;
    featuredProjectsEyebrow: string;
    featuredProjectsHeading: string;
  };
  about: {
    badge: string;
    headline: string;
    subtitle: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    storyTitle: string;
    storyText: string;
    stats: [SiteStatItem, SiteStatItem, SiteStatItem, SiteStatItem];
    pillarsHeading: string;
    pillars: [AboutPillarItem, AboutPillarItem, AboutPillarItem, AboutPillarItem];
    ctaBadge: string;
    ctaHeadline: string;
    ctaSubtext: string;
  };
  pages: {
    projectsBadge: string;
    projectsTitle: string;
    projectsSubtitle: string;
    csNotesBadge: string;
    csNotesTitle: string;
    csNotesSubtitle: string;
    interviewBadge: string;
    interviewTitle: string;
    interviewSubtitle: string;
    jobsBadge: string;
    jobsTitle: string;
    jobsSubtitle: string;
    supportBadge: string;
    supportTitle: string;
    supportSubtitle: string;
    supportEmail: string;
    supportPhone: string;
    supportHours: string;
    mentorSessionTitle: string;
    mentorSessionDescription: string;
  };
  csNotesPage: {
    badge: string;
    title: string;
    subtitle: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    searchPlaceholder: string;
    freeBadgeText: string;
    paidBadgeText: string;
    readFreeBtnText: string;
    unlockPaidBtnText: string;
    downloadBtnText: string;
    emptyTitle: string;
    emptySubtitle: string;
    tabs: CsNotesTabItem[];
  };
  footer: {
    description: string;
    copyrightText: string;
    bottomNote: string;
  };
  policies: {
    privacyTitle: string;
    privacyBody: string;
    termsTitle: string;
    termsBody: string;
    refundTitle: string;
    refundBody: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  college?: string;
  course?: string;
  branch?: string;
  semester?: string;
  graduationYear?: string;
  skills?: string[];
  avatarUrl?: string;
  resumeName?: string;
  createdAt: string;
}

export interface ProjectSourceFile {
  name: string;
  language: string;
  content: string;
}

export interface ProjectReview {
  id: string;
  userName: string;
  college: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Minor Projects' | 'Major Projects' | 'Final-Year Projects';
  technologies: string[];
  price: number;
  isPremium: boolean;
  isFeatured: boolean;
  isTrending: boolean;
  rating: number;
  reviewCount: number;
  downloads: number;
  thumbnailColor: string;
  features: string[];
  objectives: string[];
  architectureSummary: string;
  systemRequirements: {
    hardware: string[];
    software: string[];
  };
  setupGuide: {
    prerequisites: string[];
    databaseImport: string[];
    executionSteps: string[];
    commonErrors: { error: string; solution: string }[];
  };
  vivaQuestions: { question: string; answer: string }[];
  databaseSqlContent: string;
  sourceFiles: ProjectSourceFile[];
  customZip?: UploadedZipAttachment;
  reviews: ProjectReview[];
  status: 'published' | 'draft';
  updatedAt: string;
}

export type CsSubject = string;

export interface CsNoteSection {
  heading: string;
  content: string;
  codeExample?: string;
  keyPoints?: string[];
}

export interface CsNote {
  id: string;
  title: string;
  subject: CsSubject;
  level: 'Core CS' | 'Placement Preparation' | 'Placement Prep' | 'University Exam';
  semester: string;
  pages: number;
  readTime: string;
  author: string;
  updatedAt: string;
  downloads: number;
  price: number;
  isPremium: boolean;
  summary: string;
  tags: string[];
  sections: CsNoteSection[];
  examTips: string[];
  customZip?: UploadedZipAttachment;
  status: 'published' | 'draft';
}

export interface InterviewQuestion {
  id: string;
  type: 'hr' | 'technical';
  category: string;
  question: string;
  answer: string;
  tip?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  companyTags: string[];
}

export interface UploadedFileAttachment {
  fileName: string;
  fileSize: number;
  mimeType: string;
  dataUrl: string;
  uploadedAt: string;
}

export type JobCategory =
  | 'private'
  | 'government'
  | 'private_internship'
  | 'government_internship'
  | 'contract';

export interface JobListing {
  id: string;
  title: string;
  company: string;
  type: JobCategory;
  location: string;
  salary: string;
  batch: string;
  qualification: string;
  deadline: string;
  skills: string[];
  description: string;
  applyUrl?: string;
  notificationPdf?: UploadedFileAttachment;
  shortNoticeImage?: UploadedFileAttachment;
  prepZip?: UploadedZipAttachment;
  status: 'active' | 'closed';
}

export interface OrderRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  projectId: string;
  projectTitle: string;
  amount: number;
  paymentId: string;
  status: 'completed' | 'refunded';
  date: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  message: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  adminReply?: string;
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  userId: string;
  userName: string;
  appliedAt: string;
  status: 'Submitted' | 'Under Review' | 'Shortlisted';
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
