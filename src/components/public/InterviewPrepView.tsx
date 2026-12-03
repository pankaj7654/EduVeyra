import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, BookOpen, Code2, Lightbulb, Users } from 'lucide-react';

export const InterviewPrepView: React.FC = () => {
  const { interviewQuestions, setActiveView, setSelectedNoteSubjectFilter, siteContent } = useApp();
  const [tab, setTab] = useState<'hr' | 'technical'>('hr');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filtered = interviewQuestions.filter((q) => {
    if (q.type !== tab) return false;
    if (categoryFilter !== 'All' && q.category !== categoryFilter) return false;
    return true;
  });

  const categories = [
    'All',
    ...Array.from(
      new Set(interviewQuestions.filter((q) => q.type === tab).map((q) => q.category))
    ),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
            {siteContent.pages.interviewBadge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {siteContent.pages.interviewTitle}
          </h1>
          <p className="text-sm text-slate-300">
            {siteContent.pages.interviewSubtitle}
          </p>
        </div>

        {/* Cross-link to dedicated CS Notes library */}
        <button
          onClick={() => {
            setSelectedNoteSubjectFilter('All');
            setActiveView('cs-notes');
          }}
          className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-2 shrink-0 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Open Full CS Notes Library</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
          <button
            onClick={() => {
              setTab('hr');
              setCategoryFilter('All');
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
              tab === 'hr' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>HR Interview Questions</span>
          </button>
          <button
            onClick={() => {
              setTab('technical');
              setCategoryFilter('All');
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
              tab === 'technical' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Questions</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                categoryFilter === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {filtered.map((q, idx) => (
          <div
            key={`${tab}-${q.id}`}
            style={{ animation: 'eduFadeUp 320ms cubic-bezier(0.16, 1, 0.3, 1) both', animationDelay: `${Math.min(idx * 40, 200)}ms` }}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-blue-50 text-blue-700">
                  {q.category}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  {q.difficulty}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {q.companyTags.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-500"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="text-base font-bold text-slate-900">
              Q{idx + 1}. {q.question}
            </h3>

            {q.tip && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Strategy Tip:</strong> {q.tip}
                </span>
              </div>
            )}

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-4 border border-slate-100">
              {q.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
