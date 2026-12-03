import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadCsNoteFile, downloadProjectZip } from '../../utils/zipGenerator';
import {
  BookOpen,
  Bookmark,
  Briefcase,
  CreditCard,
  Download,
  FolderCode,
  GraduationCap,
  Headset,
  Lock,
  User as UserIcon,
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const {
    currentUser,
    projects,
    csNotes,
    purchasedProjectIds,
    purchasedNoteIds,
    setCheckoutNote,
    savedProjectIds,
    freeDownloadedIds,
    savedNoteIds,
    downloadedNoteIds,
    toggleSaveNote,
    recordNoteDownload,
    applications,
    orders,
    tickets,
    setSelectedProject,
    setActiveView,
    updateProfile,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<'projects' | 'cs-notes' | 'applications' | 'orders' | 'tickets' | 'profile'>(
    'projects'
  );

  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    college: currentUser?.college || '',
    course: currentUser?.course || 'B.Tech',
    branch: currentUser?.branch || '',
    semester: currentUser?.semester || '',
    graduationYear: currentUser?.graduationYear || '2026',
  });

  if (!currentUser) return null;

  const purchasedProjects = projects.filter((p) => purchasedProjectIds.includes(p.id));
  const savedProjects = projects.filter((p) => savedProjectIds.includes(p.id));
  const freeProjects = projects.filter((p) => freeDownloadedIds.includes(p.id));
  const savedNotes = csNotes.filter((n) => savedNoteIds.includes(n.id));
  const myDownloadedNotes = csNotes.filter((n) => downloadedNoteIds.includes(n.id));
  const myOrders = orders.filter((o) => o.userEmail === currentUser.email || o.userId === currentUser.id);
  const myApplications = applications.filter((a) => a.userId === currentUser.id);
  const myTickets = tickets.filter((t) => t.userId === currentUser.id || t.userEmail === currentUser.email);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-700 text-white flex items-center justify-center shadow-xs">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">{currentUser.name}</h1>
            <p className="text-xs text-slate-500">
              {currentUser.college || 'Student Account'} • {currentUser.course || 'B.Tech'}{' '}
              {currentUser.branch ? `(${currentUser.branch})` : ''}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveView('cs-notes')}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>Browse CS Notes</span>
          </button>
          <button
            onClick={() => setActiveView('projects')}
            className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <FolderCode className="w-3.5 h-3.5" />
            <span>Explore Projects</span>
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs text-slate-500 font-medium">Purchased Projects</div>
          <div className="text-2xl font-extrabold text-blue-700 mt-1">{purchasedProjects.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs text-slate-500 font-medium">Saved CS Notes</div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">{savedNotes.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs text-slate-500 font-medium">Job Applications</div>
          <div className="text-2xl font-extrabold text-amber-600 mt-1">{myApplications.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs text-slate-500 font-medium">Support Tickets</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{myTickets.length}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto text-xs font-semibold">
        {[
          { id: 'projects', label: 'My Projects', icon: FolderCode },
          { id: 'cs-notes', label: `My CS Notes (${savedNotes.length})`, icon: BookOpen },
          { id: 'applications', label: 'Job Applications', icon: Briefcase },
          { id: 'orders', label: 'Payment History', icon: CreditCard },
          { id: 'tickets', label: 'Support Tickets', icon: Headset },
          { id: 'profile', label: 'Academic Profile', icon: UserIcon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={`px-4 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                tab === item.id ? 'bg-white text-blue-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      {tab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Purchased & Unlocked Projects</h2>
            {purchasedProjects.length === 0 ? (
              <p className="text-xs text-slate-500">No purchased projects yet.</p>
            ) : (
              purchasedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{proj.title}</h3>
                    <p className="text-[11px] text-slate-500">{proj.technologies.join(' • ')}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700"
                    >
                      Setup & Viva
                    </button>
                    <button
                      onClick={() => downloadProjectZip(proj)}
                      className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>ZIP</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900">Free Downloads</h2>
              {freeProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 text-xs"
                >
                  <span className="font-semibold text-slate-800">{proj.title}</span>
                  <button
                    onClick={() => downloadProjectZip(proj)}
                    className="text-blue-700 font-semibold hover:underline"
                  >
                    Download ZIP
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900">Saved Projects</h2>
              {savedProjects.length === 0 ? (
                <p className="text-xs text-slate-500">No bookmarked projects.</p>
              ) : (
                savedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 text-xs"
                  >
                    <span className="font-semibold text-slate-800">{proj.title}</span>
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="text-blue-700 font-semibold hover:underline"
                    >
                      Inspect
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'cs-notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>Bookmarked CS Notes</span>
              </h2>
              <button
                onClick={() => setActiveView('cs-notes')}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Explore Library →
              </button>
            </div>
            {savedNotes.length === 0 ? (
              <p className="text-xs text-slate-500">
                You haven&apos;t bookmarked any CS Notes yet. Visit the CS Notes page to save guides for exam revision.
              </p>
            ) : (
              savedNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-blue-700">
                      {note.subject}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{note.title}</h3>
                    <p className="text-[11px] text-slate-500">
                      {note.pages} pages • {note.semester}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {!note.isPremium || note.price <= 0 || purchasedNoteIds.includes(note.id) ? (
                      <button
                        onClick={() => {
                          downloadCsNoteFile(note);
                          recordNoteDownload(note.id);
                          showToast(`Downloaded ${note.title}`, 'success');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setCheckoutNote(note)}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold flex items-center gap-1"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Unlock ₹{note.price}</span>
                      </button>
                    )}
                    <button
                      onClick={() => toggleSaveNote(note.id)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:text-rose-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Unlocked & Downloaded CS Notes</h2>
            {myDownloadedNotes.length === 0 ? (
              <p className="text-xs text-slate-500">No CS Notes downloaded yet.</p>
            ) : (
              myDownloadedNotes.map((note) => (
                <div
                  key={note.id}
                  className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">{note.title}</div>
                    <div className="text-slate-500">
                      {note.subject} • {note.pages} pages •{' '}
                      {note.isPremium && note.price > 0 ? `Paid (₹${note.price})` : 'Free'}
                    </div>
                  </div>
                  <button
                    onClick={() => downloadCsNoteFile(note)}
                    className="text-blue-700 font-semibold hover:underline shrink-0"
                  >
                    Re-download
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'applications' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Job Application History</h2>
          {myApplications.length === 0 ? (
            <p className="text-xs text-slate-500">No job applications submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {myApplications.map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{app.jobTitle}</div>
                    <div className="text-slate-500">
                      {app.company} • Applied {app.appliedAt}
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Payment & Invoice History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Project</th>
                  <th className="p-3">Payment Ref</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="p-3 font-mono font-semibold">{o.id}</td>
                    <td className="p-3 font-semibold text-slate-900">{o.projectTitle}</td>
                    <td className="p-3 font-mono text-slate-500">{o.paymentId}</td>
                    <td className="p-3 text-slate-500">{o.date}</td>
                    <td className="p-3 font-bold text-emerald-700">₹{o.amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'tickets' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Support Tickets</h2>
            <button
              onClick={() => setActiveView('support')}
              className="px-3.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold"
            >
              + New Ticket
            </button>
          </div>
          {myTickets.map((t) => (
            <div key={t.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">
                  {t.id} — {t.subject}
                </span>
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
              {t.adminReply && (
                <div className="p-3 rounded-lg bg-white border border-emerald-200 text-emerald-900">
                  <strong>Support Reply:</strong> {t.adminReply}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-2xl border border-slate-200 p-6 max-w-2xl space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">Academic Profile Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Phone</label>
              <input
                type="text"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">College / University</label>
              <input
                type="text"
                value={profileForm.college}
                onChange={(e) => setProfileForm({ ...profileForm, college: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Branch / Department</label>
              <input
                type="text"
                value={profileForm.branch}
                onChange={(e) => setProfileForm({ ...profileForm, branch: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
          >
            Save Profile Changes
          </button>
        </form>
      )}
    </div>
  );
};
