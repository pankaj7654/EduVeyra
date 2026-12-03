import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CsNote } from '../../types';
import { downloadCsNoteFile } from '../../utils/zipGenerator';
import {
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Lock,
  Search,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';

const SUBJECT_ALIASES: Record<string, string[]> = {
  'data structure': ['data structure', 'data structures', 'data structures & algorithms', 'dsa'],
  'operating system': ['operating system', 'operating systems', 'os'],
  'object oriented': ['object oriented', 'object-oriented programming', 'oops', 'oop'],
  'placement preparation': ['placement preparation', 'placement prep'],
  'fast api': ['fast api', 'fastapi'],
  'digital electronic design & ded': ['digital electronic design & ded', 'ded', 'digital electronics'],
  'dbms & sql': ['dbms & sql', 'dbms', 'sql'],
  'compiler design & toc': ['compiler design & toc', 'compiler design', 'toc'],
};

function matchesNoteTab(note: CsNote, tabId: string): boolean {
  const normalizedTab = tabId.trim().toLowerCase();
  if (!normalizedTab || normalizedTab === 'all') return true;

  const noteLevel = note.level.trim().toLowerCase();
  const noteSubject = note.subject.trim().toLowerCase();
  const aliases = SUBJECT_ALIASES[normalizedTab] ?? [normalizedTab];

  // Match track/level tabs (Core CS, Placement Preparation, University Exam)
  if (aliases.includes(noteLevel)) return true;

  // Match subject tabs (exact or alias match)
  if (aliases.includes(noteSubject)) return true;

  // Match tags for flexible Admin-created custom tabs
  if (note.tags.some((t) => aliases.includes(t.trim().toLowerCase()))) return true;

  return false;
}

export const CsNotesView: React.FC = () => {
  const {
    csNotes,
    savedNoteIds,
    purchasedNoteIds,
    isAdmin,
    toggleSaveNote,
    recordNoteDownload,
    setCheckoutNote,
    selectedNoteSubjectFilter,
    setSelectedNoteSubjectFilter,
    siteContent,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [accessFilter, setAccessFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [activeNote, setActiveNote] = useState<CsNote | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const pageCms = siteContent.csNotesPage;
  const tabs = pageCms.tabs;

  const publishedNotes = useMemo(
    () => csNotes.filter((n) => n.status === 'published'),
    [csNotes]
  );

  const isNoteUnlocked = (note: CsNote): boolean => {
    if (!note.isPremium || note.price <= 0) return true;
    if (isAdmin) return true;
    return purchasedNoteIds.includes(note.id);
  };

  const activeTabMeta = useMemo(() => {
    const found = tabs.find(
      (t) =>
        t.id.toLowerCase() === selectedNoteSubjectFilter.toLowerCase() ||
        t.label.toLowerCase() === selectedNoteSubjectFilter.toLowerCase()
    );
    return found ?? tabs[0] ?? { id: 'All', label: 'All', description: pageCms.subtitle };
  }, [tabs, selectedNoteSubjectFilter, pageCms.subtitle]);

  const filteredNotes = useMemo(() => {
    return publishedNotes.filter((note) => {
      if (!matchesNoteTab(note, activeTabMeta.id)) {
        return false;
      }
      const isPaid = note.isPremium && note.price > 0;
      if (accessFilter === 'free' && isPaid) return false;
      if (accessFilter === 'paid' && !isPaid) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inTitle = note.title.toLowerCase().includes(q);
        const inSummary = note.summary.toLowerCase().includes(q);
        const inTags = note.tags.some((t) => t.toLowerCase().includes(q));
        const inSubject = note.subject.toLowerCase().includes(q);
        const inLevel = note.level.toLowerCase().includes(q);
        return inTitle || inSummary || inTags || inSubject || inLevel;
      }
      return true;
    });
  }, [publishedNotes, activeTabMeta.id, accessFilter, searchQuery]);

  const freeCount = useMemo(
    () => publishedNotes.filter((n) => !n.isPremium || n.price <= 0).length,
    [publishedNotes]
  );
  const paidCount = publishedNotes.length - freeCount;

  const handleDownload = (note: CsNote) => {
    if (!isNoteUnlocked(note)) {
      setCheckoutNote(note);
      return;
    }
    downloadCsNoteFile(note);
    recordNoteDownload(note.id);
    showToast(`Downloaded "${note.title}" study guide.`, 'success');
  };

  const handleCopyCode = (code: string, key: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(key);
    showToast('Snippet copied to clipboard.', 'info');
    setTimeout(() => setCopiedId(null), 1800);
  };

  const activeNoteUnlocked = activeNote ? isNoteUnlocked(activeNote) : false;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-7">
      {/* Header Banner (100% Dynamic from Admin CMS) */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 border border-slate-800 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
            <BookOpen className="w-4 h-4" />
            <span>{pageCms.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {pageCms.title}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">{pageCms.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-xl font-extrabold text-white">{publishedNotes.length}</div>
            <div className="text-[11px] text-slate-400">{pageCms.stat1Label}</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-center">
            <div className="text-xl font-extrabold text-emerald-400">{pageCms.stat2Value}</div>
            <div className="text-[11px] text-slate-400">{pageCms.stat2Label}</div>
          </div>
        </div>
      </div>

      {/* Search, Access Filter & Dynamic 21-Tab Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={pageCms.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {[
              { id: 'all' as const, label: `All (${publishedNotes.length})` },
              { id: 'free' as const, label: `Free (${freeCount})` },
              { id: 'paid' as const, label: `Paid (${paidCount})` },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setAccessFilter(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                  accessFilter === item.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Admin-Managed Tabs */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
          {tabs.map((tab) => {
            const isSelected = activeTabMeta.id === tab.id;
            const tabCount = publishedNotes.filter((n) => matchesNoteTab(n, tab.id)).length;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedNoteSubjectFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {tabCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Section Description */}
        {activeTabMeta.description && (
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold text-slate-900">{activeTabMeta.label}: </span>
              <span className="text-slate-600">{activeTabMeta.description}</span>
            </div>
            <span className="font-semibold text-blue-700 shrink-0">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'} shown
            </span>
          </div>
        )}
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">{pageCms.emptyTitle}</h3>
          <p className="text-xs text-slate-500">{pageCms.emptySubtitle}</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setAccessFilter('all');
              setSelectedNoteSubjectFilter('All');
            }}
            className="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => {
            const isSaved = savedNoteIds.includes(note.id);
            const isPaid = note.isPremium && note.price > 0;
            const unlocked = isNoteUnlocked(note);

            return (
              <div
                key={note.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">
                        {note.subject}
                      </span>
                      {!isPaid ? (
                        <span className="text-[11px] font-extrabold px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {pageCms.freeBadgeText}
                        </span>
                      ) : unlocked ? (
                        <span className="text-[11px] font-extrabold px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>UNLOCKED</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-extrabold px-2 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          <span>
                            ₹{note.price} • {pageCms.paidBadgeText}
                          </span>
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => toggleSaveNote(note.id)}
                      className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                        isSaved
                          ? 'bg-amber-50 border-amber-200 text-amber-600'
                          : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                      }`}
                      title={isSaved ? 'Remove bookmark' : 'Save to Student Dashboard'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 mb-1">
                      {note.level === 'Placement Prep' ? 'Placement Preparation' : note.level}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                      {note.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      {note.pages} pages • {note.semester}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {note.readTime}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveNote(note)}
                      className="py-2 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{unlocked ? pageCms.readFreeBtnText : 'Preview'}</span>
                    </button>

                    {unlocked ? (
                      <button
                        onClick={() => handleDownload(note)}
                        className="py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {note.customZip
                            ? `ZIP (${note.downloads})`
                            : `${pageCms.downloadBtnText} (${note.downloads})`}
                        </span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setCheckoutNote(note)}
                        className="py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Buy ₹{note.price}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Interactive Note Reader Modal (with Free Full Access vs Paid Preview Paywall) */}
      {activeNote && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-5 bg-slate-900 text-white flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="px-2.5 py-0.5 rounded bg-blue-600 text-white">
                    {activeNote.subject}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-slate-800 text-slate-300">
                    {activeNote.level === 'Placement Prep'
                      ? 'Placement Preparation'
                      : activeNote.level}{' '}
                    • {activeNote.semester}
                  </span>
                  {activeNote.isPremium && activeNote.price > 0 ? (
                    activeNoteUnlocked ? (
                      <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-white inline-flex items-center gap-1">
                        <Unlock className="w-3 h-3" />
                        <span>Unlocked</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded bg-amber-400 text-slate-950 font-bold">
                        ₹{activeNote.price} • Paid Guide
                      </span>
                    )
                  ) : (
                    <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-white">
                      {pageCms.freeBadgeText}
                    </span>
                  )}
                  <span className="text-slate-400">Updated {activeNote.updatedAt}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                  {activeNote.title}
                </h2>
                <p className="text-xs text-slate-400">
                  Author: {activeNote.author} • {activeNote.pages} Pages • {activeNote.readTime}
                </p>
              </div>
              <button
                onClick={() => setActiveNote(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close reader"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeNote.summary}
              </div>

              {activeNoteUnlocked ? (
                <>
                  {activeNote.sections.map((section, idx) => (
                    <div
                      key={idx}
                      className="space-y-3 pb-5 border-b border-slate-100 last:border-b-0"
                    >
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{section.heading}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {section.content}
                      </p>

                      {section.keyPoints && section.keyPoints.length > 0 && (
                        <ul className="space-y-1.5 bg-slate-50 rounded-xl p-4 border border-slate-200/70">
                          {section.keyPoints.map((pt, i) => (
                            <li
                              key={i}
                              className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed"
                            >
                              <span className="text-blue-600 font-bold">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.codeExample && (
                        <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                          <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                            <span>Reference Implementation / Formula</span>
                            <button
                              onClick={() =>
                                handleCopyCode(section.codeExample!, `${activeNote.id}_${idx}`)
                              }
                              className="flex items-center gap-1 hover:text-white"
                            >
                              {copiedId === `${activeNote.id}_${idx}` ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span className="text-emerald-400">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed">
                            <code>{section.codeExample}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Exam & Interview Tips */}
                  {activeNote.examTips.length > 0 && (
                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wide">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>University Exam & Interview Tips</span>
                      </div>
                      <ul className="space-y-1.5">
                        {activeNote.examTips.map((tip, i) => (
                          <li key={i} className="text-xs text-amber-950 flex items-start gap-2">
                            <GraduationCap className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                /* Paid Preview Paywall */
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-slate-900">Included Chapters & Topics</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeNote.sections.map((sec, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center gap-2"
                        >
                          <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span className="font-semibold text-slate-800">
                            {idx + 1}. {sec.heading}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 text-center space-y-4 border border-slate-800">
                    <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center mx-auto">
                      <Lock className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5 max-w-md mx-auto">
                      <h4 className="text-lg font-extrabold">
                        Premium Study Guide — Unlock Full Access
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Complete a one-time payment of{' '}
                        <strong className="text-amber-300">
                          ₹{activeNote.price.toLocaleString('en-IN')}
                        </strong>{' '}
                        to read all {activeNote.pages} pages, copy reference code snippets, view exam tips, and download the complete study guide ({activeNote.customZip ? '.ZIP bundle' : 'revision sheet'}).
                      </p>
                    </div>
                    <button
                      onClick={() => setCheckoutNote(activeNote)}
                      className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors"
                    >
                      <Unlock className="w-4 h-4" />
                      <span>
                        {pageCms.unlockPaidBtnText} — Pay ₹{activeNote.price.toLocaleString('en-IN')}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                onClick={() => toggleSaveNote(activeNote.id)}
                className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  savedNoteIds.includes(activeNote.id)
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    savedNoteIds.includes(activeNote.id) ? 'fill-amber-500 text-amber-500' : ''
                  }`}
                />
                <span>
                  {savedNoteIds.includes(activeNote.id)
                    ? 'Saved in Student Portal'
                    : 'Bookmark Note'}
                </span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveNote(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-100"
                >
                  Close
                </button>
                {activeNoteUnlocked ? (
                  <button
                    onClick={() => handleDownload(activeNote)}
                    className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Full Study Guide</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setCheckoutNote(activeNote)}
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 shadow-xs"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Pay ₹{activeNote.price} & Download</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
