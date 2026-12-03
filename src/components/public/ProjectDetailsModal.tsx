import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { downloadProjectZip } from '../../utils/zipGenerator';
import {
  CheckCircle2,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers,
  Lock,
  MessageSquare,
  Star,
  Terminal,
  X,
} from 'lucide-react';

const MODAL_EASE = [0.16, 1, 0.3, 1] as const;

export const ProjectDetailsModal: React.FC = () => {
  const {
    selectedProject,
    setSelectedProject,
    currentUser,
    setActiveView,
    purchasedProjectIds,
    setCheckoutProject,
    recordFreeDownload,
    addProjectReview,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<'overview' | 'setup' | 'source' | 'viva' | 'reviews'>('overview');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const isOwned = selectedProject
    ? !selectedProject.isPremium || purchasedProjectIds.includes(selectedProject.id)
    : false;

  const handleAction = async () => {
    if (!selectedProject) return;
    if (!currentUser) {
      showToast('Please sign in to download or purchase projects.', 'info');
      setSelectedProject(null);
      setActiveView('login');
      return;
    }

    if (isOwned) {
      if (!selectedProject.isPremium) {
        recordFreeDownload(selectedProject.id);
      }
      await downloadProjectZip(selectedProject);
      showToast(`Downloading ${selectedProject.title} (.ZIP)...`, 'success');
    } else {
      setCheckoutProject(selectedProject);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !reviewText.trim()) return;
    addProjectReview(selectedProject.id, reviewRating, reviewText.trim());
    setReviewText('');
  };

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          data-motion-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: MODAL_EASE }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: MODAL_EASE }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-slate-900 text-white flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 rounded bg-blue-600">{selectedProject.category}</span>
                  <span className="text-amber-300 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    {selectedProject.rating} ({selectedProject.reviewCount} reviews)
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold">{selectedProject.title}</h2>
                <p className="text-xs text-slate-300">{selectedProject.tagline}</p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tab Bar */}
            <div className="px-6 pt-3 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto shrink-0">
              {[
                { id: 'overview', label: 'Overview', icon: Layers },
                { id: 'setup', label: 'Setup & Install', icon: Terminal },
                { id: 'source', label: 'Source & SQL', icon: Code2 },
                { id: 'viva', label: 'Viva Q&A', icon: GraduationCap },
                { id: 'reviews', label: `Reviews (${selectedProject.reviews.length})`, icon: MessageSquare },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id as typeof tab)}
                    className={`relative px-3.5 py-2.5 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      tab === item.id
                        ? 'text-blue-700'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {tab === item.id && (
                      <motion.span
                        layoutId="project-modal-tab-line"
                        transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                        className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-700 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5 text-sm">
              {tab === 'overview' && (
                <div className="space-y-5">
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Key Features</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.features.map((f, i) => (
                      <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Architecture & Stack</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {selectedProject.architectureSummary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'setup' && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900">1. Prerequisites</h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {selectedProject.setupGuide.prerequisites.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900">2. Database Configuration</h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {selectedProject.setupGuide.databaseImport.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900">3. Execution Steps</h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {selectedProject.setupGuide.executionSteps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                <h4 className="font-bold text-amber-950">Troubleshooting Common Errors</h4>
                {selectedProject.setupGuide.commonErrors.map((err, i) => (
                  <div key={i} className="space-y-0.5">
                    <div className="font-semibold text-amber-900">{err.error}</div>
                    <div className="text-amber-800">{err.solution}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'source' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Database className="w-4 h-4 text-blue-600" />
                  <span>Database Schema Preview</span>
                </div>
                <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto">
                  <code>{selectedProject.databaseSqlContent}</code>
                </pre>
              </div>
              {selectedProject.sourceFiles.map((file, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="text-xs font-mono font-bold text-slate-700">{file.name}</div>
                  <pre className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto">
                    <code>{file.content}</code>
                  </pre>
                </div>
              ))}
            </div>
          )}

          {tab === 'viva' && (
            <div className="space-y-3">
              {selectedProject.vivaQuestions.map((v, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="text-xs font-bold text-slate-900">
                    Q{i + 1}: {v.question}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.answer}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-5">
              <form
                onSubmit={handleSubmitReview}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">Write a Student Review</span>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience with setup and university viva..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold"
                >
                  Post Review
                </button>
              </form>

              <div className="space-y-3">
                {selectedProject.reviews.length === 0 ? (
                  <p className="text-xs text-slate-500">No reviews yet. Be the first student to review!</p>
                ) : (
                  selectedProject.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl border border-slate-200 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900">
                          {rev.userName} <span className="font-normal text-slate-500">• {rev.college}</span>
                        </span>
                        <span className="text-amber-500 font-bold">{'★'.repeat(rev.rating)}</span>
                      </div>
                      <p className="text-xs text-slate-600">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

            {/* Footer CTA */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div>
                <div className="text-[11px] text-slate-500">
                  Academic License
                  {selectedProject.customZip && (
                    <span className="ml-2 text-blue-700 font-semibold">
                      • ZIP: {selectedProject.customZip.fileName}
                    </span>
                  )}
                </div>
                <div className="text-lg font-extrabold text-slate-900 tabular-nums">
                  {selectedProject.isPremium ? `₹${selectedProject.price.toLocaleString('en-IN')}` : 'FREE'}
                </div>
              </div>
              <button
                onClick={handleAction}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition-colors ${
                  isOwned
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-blue-700 hover:bg-blue-800 text-white'
                }`}
              >
                {isOwned ? <Download className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                <span>
                  {isOwned
                    ? 'Download Complete Project (.ZIP)'
                    : `Unlock & Download (₹${selectedProject.price.toLocaleString('en-IN')})`}
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
