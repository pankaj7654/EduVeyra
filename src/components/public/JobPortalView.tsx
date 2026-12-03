import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobCategory, JobListing } from '../../types';
import { downloadJobZip } from '../../utils/zipGenerator';
import {
  ALL_JOBS_SECTION_DESCRIPTION,
  JOB_CATEGORIES,
  dataUrlToBlobUrl,
  formatFileSize,
  getJobCategoryMeta,
  sanitizeExternalUrl,
  triggerAttachmentDownload,
} from '../../utils/jobHelpers';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileArchive,
  FileCheck2,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Landmark,
  MapPin,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';

type FilterTab = 'all' | JobCategory;

const TAB_ICONS: Record<FilterTab, React.ComponentType<{ className?: string }>> = {
  all: Briefcase,
  private: Building2,
  government: Landmark,
  private_internship: GraduationCap,
  government_internship: ShieldCheck,
  contract: FileCheck2,
};

export const JobPortalView: React.FC = () => {
  const { jobs, applications, currentUser, applyToJob, siteContent, showToast } = useApp();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [previewPdfJob, setPreviewPdfJob] = useState<JobListing | null>(null);
  const [previewImageJob, setPreviewImageJob] = useState<JobListing | null>(null);

  const activeJobs = useMemo(() => jobs.filter((j) => j.status === 'active'), [jobs]);
  const visibleJobs = useMemo(
    () => activeJobs.filter((j) => filter === 'all' || j.type === filter),
    [activeJobs, filter]
  );

  // Convert uploaded PDF dataUrl into a temporary Blob URL for clean in-modal viewing
  const pdfBlobUrl = useMemo(() => {
    if (!previewPdfJob?.notificationPdf?.dataUrl) return null;
    return dataUrlToBlobUrl(previewPdfJob.notificationPdf.dataUrl);
  }, [previewPdfJob]);

  useEffect(() => {
    return () => {
      if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
    };
  }, [pdfBlobUrl]);

  const handleDownloadJobKit = async (job: JobListing) => {
    await downloadJobZip(job);
    showToast(`Downloaded prep ZIP pack for ${job.title} (${job.company}).`, 'success');
  };

  const activeSectionMeta =
    filter === 'all'
      ? {
          title: 'All Active Openings',
          description: ALL_JOBS_SECTION_DESCRIPTION,
        }
      : {
          title: getJobCategoryMeta(filter).label,
          description: getJobCategoryMeta(filter).sectionDescription,
        };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-7">
      {/* Header Banner */}
      <div className="bg-blue-900 text-white rounded-2xl p-6 sm:p-10 shadow-lg space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
          {siteContent.pages.jobsBadge}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          {siteContent.pages.jobsTitle}
        </h1>
        <p className="text-sm text-blue-100 max-w-3xl">
          {siteContent.pages.jobsSubtitle}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as FilterTab, label: 'All Openings', count: activeJobs.length },
            ...JOB_CATEGORIES.map((cat) => ({
              id: cat.id as FilterTab,
              label: cat.label,
              count: activeJobs.filter((j) => j.type === cat.id).length,
            })),
          ].map((item) => {
            const Icon = TAB_ICONS[item.id];
            const isSelected = filter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Section Short Description */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-slate-900">{activeSectionMeta.title}: </span>
            <span className="text-xs text-slate-600">{activeSectionMeta.description}</span>
          </div>
          <span className="text-[11px] font-semibold text-blue-700 shrink-0">
            {visibleJobs.length} {visibleJobs.length === 1 ? 'listing' : 'listings'} available
          </span>
        </div>
      </div>

      {/* Job / Internship / Contract Listings */}
      {visibleJobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <Briefcase className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-900">
            No active listings in {activeSectionMeta.title} right now
          </h3>
          <p className="text-xs text-slate-500">
            Check back soon or explore another tab—administrators publish verified openings continuously.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleJobs.map((job) => {
            const catMeta = getJobCategoryMeta(job.type);
            const safeApplyUrl = sanitizeExternalUrl(job.applyUrl);
            const hasApplied =
              currentUser &&
              applications.some((a) => a.jobId === job.id && a.userId === currentUser.id);

            return (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-blue-200 transition-all flex flex-col lg:flex-row lg:items-start justify-between gap-6"
              >
                {/* Left Details + Optional Short Notice Thumbnail */}
                <div className="flex flex-col sm:flex-row gap-5 flex-1 min-w-0">
                  {job.shortNoticeImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewImageJob(job)}
                      className="group relative w-full sm:w-36 h-36 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shrink-0 text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
                      title="Click to view full short notification image"
                    >
                      <img
                        src={job.shortNoticeImage.dataUrl}
                        alt={`Short notification for ${job.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-slate-950/75 text-white text-[10px] font-bold px-2 py-1 flex items-center justify-center gap-1">
                        <ImageIcon className="w-3 h-3" />
                        <span>Short Notice</span>
                      </span>
                    </button>
                  )}

                  <div className="space-y-2.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded uppercase ${catMeta.badgeClass}`}
                      >
                        {catMeta.shortLabel}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Deadline: {job.deadline}
                      </span>
                      {job.notificationPdf && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          <span>PDF Notification</span>
                        </span>
                      )}
                      {job.prepZip && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 flex items-center gap-1">
                          <FileArchive className="w-3 h-3" />
                          <span>Admin ZIP</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">{job.title}</h3>
                      <p className="text-xs font-semibold text-blue-700">{job.company}</p>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{job.description}</p>

                    <div className="text-xs text-slate-600">
                      <strong>Qualification:</strong> {job.qualification} • <strong>Batch:</strong>{' '}
                      {job.batch}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-slate-100 text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Salary + Student Action Buttons */}
                <div className="lg:text-right border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100 shrink-0 space-y-2.5 flex flex-col lg:items-end lg:min-w-[220px]">
                  <div className="text-base sm:text-lg font-extrabold text-emerald-700">
                    {job.salary}
                  </div>

                  <div className="flex flex-wrap lg:flex-col gap-2 w-full">
                    {/* Primary Apply Action (Redirects to Admin Apply URL when provided) */}
                    {safeApplyUrl ? (
                      <div className="flex flex-col gap-1.5 w-full">
                        <a
                          href={safeApplyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => applyToJob(job, { externalRedirect: true })}
                          className="w-full px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                        >
                          <span>{hasApplied ? 'Open Apply Link Again' : 'Apply Now'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {hasApplied && (
                          <div className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Tracked in Student Portal</span>
                          </div>
                        )}
                      </div>
                    ) : hasApplied ? (
                      <div className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Applied</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => applyToJob(job)}
                        className="w-full px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Apply Now</span>
                      </button>
                    )}

                    {/* Official PDF Job Notification View & Download */}
                    {job.notificationPdf && (
                      <button
                        type="button"
                        onClick={() => setPreviewPdfJob(job)}
                        className="w-full px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Notification (PDF)</span>
                      </button>
                    )}

                    {/* Short Notification Image Lightbox Preview */}
                    {job.shortNoticeImage && (
                      <button
                        type="button"
                        onClick={() => setPreviewImageJob(job)}
                        className="w-full px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Short Notice (Image)</span>
                      </button>
                    )}

                    {/* Prep Kit .ZIP Download */}
                    <button
                      type="button"
                      onClick={() => handleDownloadJobKit(job)}
                      className="w-full px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-blue-700" />
                      <span>{job.prepZip ? 'Download Attached .ZIP' : 'Download Job Kit (.ZIP)'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* PDF Job Notification Viewer Modal */}
      {previewPdfJob && previewPdfJob.notificationPdf && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewPdfJob(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full h-[88vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="text-xs font-bold text-rose-300 uppercase">Official Job Notification (PDF)</div>
                <h3 className="text-sm font-bold truncate">
                  {previewPdfJob.title} — {previewPdfJob.company}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => triggerAttachmentDownload(previewPdfJob.notificationPdf!)}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewPdfJob(null)}
                  className="p-1.5 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 relative">
              {pdfBlobUrl ? (
                <iframe
                  src={pdfBlobUrl}
                  title={previewPdfJob.notificationPdf.fileName}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                  <FileText className="w-10 h-10 text-rose-600" />
                  <p className="text-sm font-bold text-slate-900">
                    {previewPdfJob.notificationPdf.fileName}
                  </p>
                  <p className="text-xs text-slate-500">
                    Size: {formatFileSize(previewPdfJob.notificationPdf.fileSize)}
                  </p>
                  <button
                    type="button"
                    onClick={() => triggerAttachmentDownload(previewPdfJob.notificationPdf!)}
                    className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
                  >
                    Download PDF Notification
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Short Notification Image Lightbox Modal */}
      {previewImageJob && previewImageJob.shortNoticeImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewImageJob(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="text-xs font-bold text-amber-300 uppercase">Short Notification Notice</div>
                <h3 className="text-sm font-bold truncate">
                  {previewImageJob.title} — {previewImageJob.company}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => triggerAttachmentDownload(previewImageJob.shortNoticeImage!)}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Image</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewImageJob(null)}
                  className="p-1.5 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-100 overflow-auto flex items-center justify-center">
              <img
                src={previewImageJob.shortNoticeImage.dataUrl}
                alt={`Short notification for ${previewImageJob.title}`}
                className="max-w-full max-h-[70vh] rounded-xl border border-slate-200 shadow-sm object-contain bg-white"
              />
            </div>

            {sanitizeExternalUrl(previewImageJob.applyUrl) && (
              <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-600 truncate">
                  Ready to apply? Continue directly on {previewImageJob.company}’s official portal.
                </span>
                <a
                  href={sanitizeExternalUrl(previewImageJob.applyUrl)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => applyToJob(previewImageJob, { externalRedirect: true })}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold inline-flex items-center gap-1.5 shrink-0"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
