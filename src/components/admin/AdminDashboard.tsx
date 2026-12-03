import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { CsNote, InterviewQuestion, JobCategory, JobListing, Project } from '../../types';
import { JOB_CATEGORIES, getJobCategoryMeta } from '../../utils/jobHelpers';
import { SiteContentEditor } from './SiteContentEditor';
import {
  CsNoteEditorModal,
  InterviewEditorModal,
  JobEditorModal,
  ProjectEditorModal,
} from './AdminModals';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileArchive,
  FileText,
  FolderCode,
  Globe,
  Headset,
  HelpCircle,
  Image as ImageIcon,
  IndianRupee,
  LayoutDashboard,
  Lock,
  Plus,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';

type AdminTab =
  | 'overview'
  | 'site-cms'
  | 'projects'
  | 'cs-notes'
  | 'interviews'
  | 'jobs'
  | 'orders'
  | 'tickets'
  | 'students';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    isAdmin,
    setActiveView,
    users,
    projects,
    csNotes,
    siteContent,
    interviewQuestions,
    jobs,
    orders,
    tickets,
    addCsNote,
    updateCsNote,
    deleteCsNote,
    toggleCsNoteStatus,
    addProject,
    updateProject,
    deleteProject,
    toggleProjectStatus,
    addInterviewQuestion,
    updateInterviewQuestion,
    deleteInterviewQuestion,
    addJob,
    updateJob,
    toggleJobStatus,
    deleteJob,
    replyToTicket,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [interviewFilter, setInterviewFilter] = useState<'all' | 'hr' | 'technical'>('all');
  const [jobFilter, setJobFilter] = useState<'all' | JobCategory>('all');

  // Modal states
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  const [editingNote, setEditingNote] = useState<CsNote | null>(null);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  const [editingInterview, setEditingInterview] = useState<InterviewQuestion | null>(null);
  const [interviewModalOpen, setInterviewModalOpen] = useState(false);

  const [editingJob, setEditingJob] = useState<JobListing | null>(null);
  const [jobModalOpen, setJobModalOpen] = useState(false);

  // Ticket reply drafts
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Strict Admin-only access guard
  if (!currentUser || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Administrator Access Only</h1>
        <p className="text-sm text-slate-600">
          All website text, projects, CS notes, interview Q&As, jobs, and ZIP packages can only be modified by authorized administrators.
        </p>
        <button
          onClick={() => setActiveView('admin-login')}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
        >
          Go to Admin Sign In
        </button>
      </div>
    );
  }

  const totalRevenue = orders.reduce((acc, o) => acc + (o.status === 'completed' ? o.amount : 0), 0);
  const studentUsers = users.filter((u) => u.role === 'student');
  const totalNoteDownloads = csNotes.reduce((acc, n) => acc + n.downloads, 0);

  const visibleInterviews = interviewQuestions.filter(
    (q) => interviewFilter === 'all' || q.type === interviewFilter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Admin Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-400">
            <Shield className="w-3.5 h-3.5" />
            <span>Admin-Only Dynamic Content Control</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Platform CMS, Assets & ZIP Manager
          </h1>
          <p className="text-xs text-slate-400">
            Signed in as <strong className="text-white">{currentUser.name}</strong> (
            {currentUser.role.replace('_', ' ')}) — Every text, note, Q&A, job, project, and ZIP file updates live across the website.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('site-cms')}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Edit Site & About Us</span>
          </button>
          <button
            onClick={() => {
              setEditingNote(null);
              setNoteModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add CS Note</span>
          </button>
          <button
            onClick={() => {
              setEditingProject(null);
              setProjectModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white rounded-xl border border-slate-200 p-4 border-l-4 border-l-emerald-600">
          <div className="text-[11px] font-semibold text-slate-500">Total Revenue</div>
          <div className="text-lg font-extrabold text-slate-900 mt-1">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 border-l-4 border-l-blue-600">
          <div className="text-[11px] font-semibold text-slate-500">Projects</div>
          <div className="text-lg font-extrabold text-slate-900 mt-1">{projects.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 border-l-4 border-l-indigo-600">
          <div className="text-[11px] font-semibold text-slate-500">CS Notes</div>
          <div className="text-lg font-extrabold text-slate-900 mt-1">{csNotes.length}</div>
          <div className="text-[10px] text-indigo-600 font-semibold">
            {totalNoteDownloads.toLocaleString()} dl
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 border-l-4 border-l-violet-600">
          <div className="text-[11px] font-semibold text-slate-500">Interview Q&As</div>
          <div className="text-lg font-extrabold text-slate-900 mt-1">
            {interviewQuestions.length}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 border-l-4 border-l-amber-500">
          <div className="text-[11px] font-semibold text-slate-500">Job Vacancies</div>
          <div className="text-lg font-extrabold text-slate-900 mt-1">{jobs.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 border-l-4 border-l-rose-600">
          <div className="text-[11px] font-semibold text-slate-500">Support Queue</div>
          <div className="text-lg font-extrabold text-slate-900 mt-1">{tickets.length}</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto text-xs font-semibold">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'site-cms', label: 'Site Content & About Us', icon: Globe },
          { id: 'projects', label: `Projects & ZIPs (${projects.length})`, icon: FolderCode },
          { id: 'cs-notes', label: `CS Notes & ZIPs (${csNotes.length})`, icon: BookOpen },
          {
            id: 'interviews',
            label: `Interview Q&A (${interviewQuestions.length})`,
            icon: HelpCircle,
          },
          { id: 'jobs', label: `Jobs & ZIPs (${jobs.length})`, icon: Briefcase },
          { id: 'orders', label: `Orders (${orders.length})`, icon: IndianRupee },
          { id: 'tickets', label: `Support (${tickets.length})`, icon: Headset },
          { id: 'students', label: `Students (${studentUsers.length})`, icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={`relative px-3.5 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                activeTab === item.id
                  ? 'text-blue-800'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activeTab === item.id && (
                <motion.span
                  layoutId="admin-active-tab-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 bg-white rounded-lg shadow-xs"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      >
      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Edit Website Text & About Us',
                desc: 'Header, Hero, About Us page, Contact info, Footer & Legal Policies',
                tab: 'site-cms' as AdminTab,
                cta: 'Open Site CMS',
              },
              {
                title: 'Manage Projects & ZIPs',
                desc: 'Edit descriptions, SQL, setup guides, viva Q&A & upload .ZIP bundles',
                tab: 'projects' as AdminTab,
                cta: 'Manage Projects',
              },
              {
                title: 'Manage CS Notes & Interview Q&A',
                desc: 'Publish/edit CS subject guides, attach .ZIPs & update HR/Tech Q&As',
                tab: 'cs-notes' as AdminTab,
                cta: 'Manage CS Notes',
              },
              {
                title: 'Manage Job Vacancies & ZIPs',
                desc: 'Edit private/PSU openings and attach notification/syllabus .ZIP kits',
                tab: 'jobs' as AdminTab,
                cta: 'Manage Jobs',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
                <button
                  onClick={() => setActiveTab(card.tab)}
                  className="self-start text-xs font-bold text-blue-700 hover:underline"
                >
                  {card.cta} →
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">Top Performing CS Notes</h2>
                <button
                  onClick={() => setActiveTab('cs-notes')}
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  Manage All →
                </button>
              </div>
              <div className="space-y-3">
                {[...csNotes]
                  .sort((a, b) => b.downloads - a.downloads)
                  .slice(0, 5)
                  .map((note) => (
                    <div
                      key={note.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-900">{note.title}</div>
                        <div className="text-slate-500">
                          {note.subject} • {note.level}
                        </div>
                      </div>
                      <span className="font-bold text-blue-700 shrink-0">
                        {note.downloads.toLocaleString()} downloads
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Recent Transactions</h2>
              <div className="space-y-3">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{ord.projectTitle}</div>
                      <div className="text-slate-500">
                        {ord.userName} • {ord.date}
                      </div>
                    </div>
                    <span className="font-extrabold text-emerald-700 shrink-0">
                      ₹{ord.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SITE CONTENT & ABOUT US CMS TAB */}
      {activeTab === 'site-cms' && <SiteContentEditor />}

      {/* PROJECTS & ZIPS TAB */}
      {activeTab === 'projects' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Academic Projects & ZIP Package Manager
              </h2>
              <p className="text-xs text-slate-500">
                Edit any project’s details, setup guide, SQL schema, viva Q&As, or upload a replacement .ZIP archive.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingProject(null);
                setProjectModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="p-3">Title & Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">ZIP Package</th>
                  <th className="p-3">Downloads</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{p.title}</div>
                      <div className="text-[11px] text-slate-500">
                        {p.category} • Updated {p.updatedAt}
                      </div>
                    </td>
                    <td className="p-3 font-bold">
                      {p.isPremium ? `₹${p.price.toLocaleString('en-IN')}` : 'FREE'}
                    </td>
                    <td className="p-3">
                      {p.customZip ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">
                          <FileArchive className="w-3 h-3" />
                          <span className="truncate max-w-[140px]">{p.customZip.fileName}</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">Auto-generated .ZIP</span>
                      )}
                    </td>
                    <td className="p-3">{p.downloads}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold capitalize ${
                          p.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setEditingProject(p);
                            setProjectModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-blue-50 text-slate-600 hover:text-blue-700"
                          title="Edit Project Details & Upload ZIP"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toggleProjectStatus(p.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-amber-50 text-slate-600 hover:text-amber-700"
                          title="Toggle visibility"
                        >
                          {p.status === 'published' ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => deleteProject(p.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-600"
                          title="Delete project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CS NOTES & ZIPS TAB */}
      {activeTab === 'cs-notes' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                CS Notes, Free/Paid Access & ZIP Bundle Manager
              </h2>
              <p className="text-xs text-slate-500">
                Create or edit notes across all subjects, set Free (₹0) or Paid pricing, attach .ZIP packs, or customize page tabs & headings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={() => setActiveTab('site-cms')}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-blue-700" />
                <span>Edit Page & Tabs</span>
              </button>
              <button
                onClick={() => {
                  setEditingNote(null);
                  setNoteModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add New CS Note</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="p-3">Title & Semester</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3">Access / Price</th>
                  <th className="p-3">ZIP Bundle</th>
                  <th className="p-3">Downloads</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {csNotes.map((note) => (
                  <tr key={note.id} className="hover:bg-slate-50/70">
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{note.title}</div>
                      <div className="text-[11px] text-slate-500">
                        {note.semester} • {note.pages} pages • Updated {note.updatedAt}
                      </div>
                    </td>
                    <td className="p-3 font-medium text-slate-700">{note.subject}</td>
                    <td className="p-3">
                      {note.isPremium && note.price > 0 ? (
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                          ₹{note.price} Paid
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                          FREE
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      {note.customZip ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">
                          <FileArchive className="w-3 h-3" />
                          <span className="truncate max-w-[130px]">{note.customZip.fileName}</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">Text Study Guide</span>
                      )}
                    </td>
                    <td className="p-3 font-semibold text-slate-800">
                      {note.downloads.toLocaleString()}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold capitalize ${
                          note.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {note.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setEditingNote(note);
                            setNoteModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-blue-50 text-slate-600 hover:text-blue-700"
                          title="Edit CS Note, Price & Upload ZIP"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toggleCsNoteStatus(note.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-amber-50 text-slate-600 hover:text-amber-700"
                          title={note.status === 'published' ? 'Move to Draft' : 'Publish'}
                        >
                          {note.status === 'published' ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => deleteCsNote(note.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 text-slate-600 hover:text-rose-700"
                          title="Delete CS Note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INTERVIEW Q&A MANAGER TAB */}
      {activeTab === 'interviews' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Interview Questions & Answers Bank
              </h2>
              <p className="text-xs text-slate-500">
                Add, edit, or delete HR and Technical interview questions, model answers, strategy tips, and company tags.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingInterview(null);
                setInterviewModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Question & Answer</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {(['all', 'hr', 'technical'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setInterviewFilter(t)}
                className={`px-3 py-1.5 rounded-lg font-semibold capitalize ${
                  interviewFilter === t
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t === 'all' ? `All (${interviewQuestions.length})` : t === 'hr' ? 'HR Round' : 'Technical'}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleInterviews.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-xs"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                        q.type === 'hr'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {q.type}
                    </span>
                    <span className="font-semibold text-slate-700">{q.category}</span>
                    <span className="text-slate-400">• {q.difficulty}</span>
                  </div>
                  <div className="font-bold text-slate-900 text-sm">{q.question}</div>
                  <p className="text-slate-600 line-clamp-2">{q.answer}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      setEditingInterview(q);
                      setInterviewModalOpen(true);
                    }}
                    className="p-2 rounded-lg border border-slate-200 bg-white text-blue-700 hover:bg-blue-50"
                    title="Edit Question & Answer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteInterviewQuestion(q.id)}
                    className="p-2 rounded-lg border border-slate-200 bg-white text-rose-600 hover:bg-rose-50"
                    title="Delete Question"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* JOBS, INTERNSHIPS & CONTRACT TAB */}
      {activeTab === 'jobs' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Job Vacancies, Internships & Contract Openings Manager
              </h2>
              <p className="text-xs text-slate-500">
                Post or update Private IT, Government PSU, Private &amp; Government Internships, and Contract Basis roles—upload PDF notifications, short notice images, prep ZIPs, and official Apply URLs.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingJob(null);
                setJobModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Post Vacancy</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <button
              onClick={() => setJobFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${
                jobFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All ({jobs.length})
            </button>
            {JOB_CATEGORIES.map((cat) => {
              const count = jobs.filter((j) => j.type === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setJobFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold ${
                    jobFilter === cat.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {jobs
              .filter((j) => jobFilter === 'all' || j.type === jobFilter)
              .map((j) => {
                const catMeta = getJobCategoryMeta(j.type);
                return (
                  <div
                    key={j.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${catMeta.badgeClass}`}
                        >
                          {catMeta.shortLabel}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">{j.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            j.status === 'active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {j.status}
                        </span>
                      </div>
                      <div className="text-slate-500">
                        {j.company} • {j.location} • {j.salary} • Deadline: {j.deadline}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {j.applyUrl && (
                          <a
                            href={j.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold hover:bg-emerald-100"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>Apply URL Set</span>
                          </a>
                        )}
                        {j.notificationPdf && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                            <FileText className="w-3 h-3" />
                            <span className="truncate max-w-[140px]">
                              PDF: {j.notificationPdf.fileName}
                            </span>
                          </span>
                        )}
                        {j.shortNoticeImage && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                            <ImageIcon className="w-3 h-3" />
                            <span>Short Notice Image</span>
                          </span>
                        )}
                        {j.prepZip && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                            <FileArchive className="w-3 h-3" />
                            <span className="truncate max-w-[130px]">{j.prepZip.fileName}</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          setEditingJob(j);
                          setJobModalOpen(true);
                        }}
                        className="p-2 rounded-lg border border-slate-200 bg-white text-blue-700 hover:bg-blue-50"
                        title="Edit Vacancy, Apply URL, PDF, Image & ZIP"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toggleJobStatus(j.id)}
                        className="p-2 rounded-lg border border-slate-200 bg-white text-amber-700 hover:bg-amber-50"
                        title="Toggle Active / Closed"
                      >
                        {j.status === 'active' ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => deleteJob(j.id)}
                        className="p-2 rounded-lg border border-slate-200 bg-white text-rose-600 hover:bg-rose-50"
                        title="Delete Vacancy"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 overflow-x-auto">
          <h2 className="text-base font-bold text-slate-900 mb-4">Order & Revenue Ledger</h2>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Student</th>
                <th className="p-3">Project</th>
                <th className="p-3">Payment ID</th>
                <th className="p-3">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="p-3 font-mono font-bold">{o.id}</td>
                  <td className="p-3">
                    <div className="font-semibold text-slate-900">{o.userName}</div>
                    <div className="text-[11px] text-slate-500">{o.userEmail}</div>
                  </td>
                  <td className="p-3 text-slate-700">{o.projectTitle}</td>
                  <td className="p-3 font-mono text-slate-500">{o.paymentId}</td>
                  <td className="p-3 font-bold text-emerald-700">
                    ₹{o.amount.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUPPORT TICKETS TAB */}
      {activeTab === 'tickets' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Student Support Queue</h2>
          {tickets.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">
                    {t.id} — {t.subject}
                  </span>
                  <span className="ml-2 text-slate-500">
                    ({t.userName} • {t.category})
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold ${
                    t.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {t.status}
                </span>
              </div>
              <p className="text-slate-600">{t.message}</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replyDrafts[t.id] ?? t.adminReply ?? ''}
                  onChange={(e) => setReplyDrafts({ ...replyDrafts, [t.id]: e.target.value })}
                  placeholder="Write official technical resolution..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
                <button
                  onClick={() =>
                    replyToTicket(
                      t.id,
                      replyDrafts[t.id] || 'Resolved by EduVeyra Engineering Team.',
                      'Resolved'
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Resolve</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STUDENTS TAB */}
      {activeTab === 'students' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 overflow-x-auto">
          <h2 className="text-base font-bold text-slate-900 mb-4">Registered Students</h2>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">College & Course</th>
                <th className="p-3">Semester</th>
                <th className="p-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentUsers.map((s) => (
                <tr key={s.id}>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{s.name}</div>
                    <div className="text-[11px] text-slate-500">{s.email}</div>
                  </td>
                  <td className="p-3 text-slate-700">
                    {s.college || '—'} ({s.course || 'B.Tech'})
                  </td>
                  <td className="p-3 text-slate-600">{s.semester || '—'}</td>
                  <td className="p-3 text-slate-500">{s.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      </motion.div>

      {/* MODALS */}
      {projectModalOpen && (
        <ProjectEditorModal
          project={editingProject}
          onClose={() => setProjectModalOpen(false)}
          onSave={(data, id) => {
            if (id) updateProject(id, data);
            else addProject(data);
            setProjectModalOpen(false);
          }}
        />
      )}

      {noteModalOpen && (
        <CsNoteEditorModal
          note={editingNote}
          defaultAuthor={currentUser.name}
          availableSubjects={siteContent.csNotesPage.tabs.map((t) => t.label)}
          onClose={() => setNoteModalOpen(false)}
          onSave={(data, id) => {
            if (id) updateCsNote(id, data);
            else addCsNote(data);
            setNoteModalOpen(false);
          }}
        />
      )}

      {interviewModalOpen && (
        <InterviewEditorModal
          item={editingInterview}
          onClose={() => setInterviewModalOpen(false)}
          onSave={(data, id) => {
            if (id) updateInterviewQuestion(id, data);
            else addInterviewQuestion(data);
            setInterviewModalOpen(false);
          }}
        />
      )}

      {jobModalOpen && (
        <JobEditorModal
          job={editingJob}
          onClose={() => setJobModalOpen(false)}
          onSave={(data, id) => {
            if (id) updateJob(id, data);
            else addJob(data);
            setJobModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
