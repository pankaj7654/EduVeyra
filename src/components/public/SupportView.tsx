import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SupportTicket } from '../../types';
import { Clock, Headset, Mail, Phone, Send, Video } from 'lucide-react';

export const SupportView: React.FC = () => {
  const { createTicket, showToast, siteContent } = useApp();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Project Setup');
  const [priority, setPriority] = useState<SupportTicket['priority']>('Medium');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    createTicket(subject.trim(), category, priority, message.trim());
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-lg space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
          {siteContent.pages.supportBadge}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          {siteContent.pages.supportTitle}
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          {siteContent.pages.supportSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-1">Raise a Support Ticket</h2>
          <p className="text-xs text-slate-500 mb-6">
            Include any error message or screenshot context so we can help faster.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Unable to import schema.sql in phpMyAdmin"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option>Project Setup</option>
                  <option>CS Notes Clarification</option>
                  <option>Payment & Invoice</option>
                  <option>Viva Preparation</option>
                  <option>Account & Login</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as SupportTicket['priority'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High (Urgent Submission)</option>
                  <option value="Critical">Critical (Viva Today)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Detailed Description
              </label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your question or paste console logs..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Submit Support Ticket</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Headset className="w-5 h-5 text-blue-700" />
              <span>Direct Support Channels</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                <div>
                  <div className="text-slate-500">Official Support Desk</div>
                  <div className="font-bold text-slate-900">{siteContent.pages.supportEmail}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-slate-500">Student Helpline</div>
                  <div className="font-bold text-slate-900">{siteContent.pages.supportPhone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <div>
                  <div className="text-slate-500">Operating Hours</div>
                  <div className="font-bold text-slate-900">{siteContent.pages.supportHours}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-700 text-white rounded-2xl p-6 shadow-md space-y-3">
            <div className="flex items-center gap-2 font-bold text-base">
              <Video className="w-5 h-5" />
              <span>{siteContent.pages.mentorSessionTitle}</span>
            </div>
            <p className="text-xs text-blue-100 leading-relaxed">
              {siteContent.pages.mentorSessionDescription}
            </p>
            <button
              onClick={() =>
                showToast('Mentor session request queued! Calendar link sent to your email.', 'success')
              }
              className="w-full py-2.5 rounded-xl bg-white text-blue-800 hover:bg-blue-50 text-xs font-bold transition-colors"
            >
              Book Mentor Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
