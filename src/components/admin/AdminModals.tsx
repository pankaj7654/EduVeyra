import React, { useState } from 'react';
import {
  CsNote,
  CsSubject,
  InterviewQuestion,
  JobCategory,
  JobListing,
  Project,
  UploadedFileAttachment,
  UploadedZipAttachment,
} from '../../types';
import { readZipFileAsAttachment, triggerUploadedZipDownload } from '../../utils/zipGenerator';
import {
  JOB_CATEGORIES,
  formatFileSize,
  readFileAsAttachment,
  sanitizeExternalUrl,
  triggerAttachmentDownload,
} from '../../utils/jobHelpers';
import {
  Download,
  FileArchive,
  FileText,
  Image as ImageIcon,
  Link2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

export const SUBJECT_OPTIONS: CsSubject[] = [
  'Python',
  'Django',
  'Flask',
  'Fast API',
  'Data Structure',
  'React',
  'Web Technology',
  'DBMS & SQL',
  'SQLite',
  'MongoDB',
  'Operating System',
  'Computer Networks',
  'Object Oriented',
  'System Design',
  'Software Engineering',
  'Compiler Design & TOC',
  'Digital Electronic Design & DED',
];

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

interface ZipUploaderFieldProps {
  label: string;
  helper: string;
  attachment?: UploadedZipAttachment;
  onChange: (next?: UploadedZipAttachment) => void;
}

const ZipUploaderField: React.FC<ZipUploaderFieldProps> = ({
  label,
  helper,
  attachment,
  onChange,
}) => {
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (!file.name.toLowerCase().endsWith('.zip')) {
      setError('Please upload a valid .zip archive file.');
      return;
    }
    try {
      const parsed = await readZipFileAsAttachment(file);
      onChange(parsed);
    } catch {
      setError('Could not read the selected ZIP file.');
    }
  };

  return (
    <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-slate-900">
          <FileArchive className="w-4 h-4 text-blue-700" />
          <span>{label}</span>
        </div>
        <label className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1.5">
          <Upload className="w-3.5 h-3.5" />
          <span>{attachment ? 'Replace .ZIP' : 'Upload .ZIP'}</span>
          <input type="file" accept=".zip" onChange={handleFileChange} className="hidden" />
        </label>
      </div>
      <p className="text-[11px] text-slate-600">{helper}</p>

      {error && <p className="text-[11px] text-rose-600 font-semibold">{error}</p>}

      {attachment ? (
        <div className="flex items-center justify-between gap-3 bg-white p-2.5 rounded-lg border border-blue-200 text-[11px]">
          <div className="min-w-0">
            <div className="font-bold text-slate-900 truncate">{attachment.fileName}</div>
            <div className="text-slate-500">
              {formatSize(attachment.fileSize)} • Uploaded {attachment.uploadedAt}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => triggerUploadedZipDownload(attachment)}
              className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 text-blue-700"
              title="Download attached ZIP"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onChange(undefined)}
              className="p-1.5 rounded-md border border-slate-200 hover:bg-rose-50 text-rose-600"
              title="Remove attached ZIP"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-[11px] text-slate-500 italic">
          No custom .ZIP uploaded yet — auto-generated package from fields below will be served until a custom .ZIP is uploaded.
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 1. PROJECT FULL EDITOR MODAL (CREATE / EDIT + ZIP UPLOAD)
// =========================================================================
interface ProjectEditorModalProps {
  project: Project | null;
  onClose: () => void;
  onSave: (
    data: Omit<Project, 'id' | 'downloads' | 'reviews' | 'updatedAt'>,
    editingId: string | null
  ) => void;
}

export const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  project,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(project?.title || '');
  const [tagline, setTagline] = useState(project?.tagline || '');
  const [description, setDescription] = useState(project?.description || '');
  const [category, setCategory] = useState<Project['category']>(
    project?.category || 'Final-Year Projects'
  );
  const [price, setPrice] = useState<number>(project?.price ?? 1299);
  const [technologies, setTechnologies] = useState(
    project?.technologies.join(', ') || 'React, Node.js, MySQL, Tailwind CSS'
  );
  const [featuresText, setFeaturesText] = useState(
    project?.features.join('\n') ||
      'Complete tested source code\nNormalized database schema\nAdmin & Student dashboards\nViva defense documentation'
  );
  const [architectureSummary, setArchitectureSummary] = useState(
    project?.architectureSummary || 'Modular MVC architecture with secure session handling and clean database design.'
  );
  const [prerequisitesText, setPrerequisitesText] = useState(
    project?.setupGuide.prerequisites.join('\n') || 'Local server / runtime installed\nModern web browser'
  );
  const [dbStepsText, setDbStepsText] = useState(
    project?.setupGuide.databaseImport.join('\n') || 'Create database and import database/schema.sql'
  );
  const [execStepsText, setExecStepsText] = useState(
    project?.setupGuide.executionSteps.join('\n') || 'Configure credentials and launch application'
  );
  const [vivaQ, setVivaQ] = useState(
    project?.vivaQuestions[0]?.question || 'Explain the database normalization and architecture.'
  );
  const [vivaA, setVivaA] = useState(
    project?.vivaQuestions[0]?.answer || 'The schema follows 3NF with indexed primary keys and relational foreign key constraints.'
  );
  const [sqlContent, setSqlContent] = useState(
    project?.databaseSqlContent || '-- SQL Schema included in project package\nCREATE TABLE users (id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(120));'
  );
  const [mainFileName, setMainFileName] = useState(project?.sourceFiles[0]?.name || 'index.ts');
  const [mainFileCode, setMainFileCode] = useState(
    project?.sourceFiles[0]?.content || '// Main application entry point'
  );
  const [status, setStatus] = useState<'published' | 'draft'>(project?.status || 'published');
  const [customZip, setCustomZip] = useState<UploadedZipAttachment | undefined>(project?.customZip);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(0, Number(price) || 0);
    const splitLines = (str: string) =>
      str
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

    onSave(
      {
        title: title.trim(),
        tagline: tagline.trim(),
        description: description.trim() || tagline.trim(),
        category,
        technologies: technologies
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        price: numericPrice,
        isPremium: numericPrice > 0,
        isFeatured: project?.isFeatured ?? true,
        isTrending: project?.isTrending ?? false,
        rating: project?.rating ?? 4.9,
        reviewCount: project?.reviewCount ?? 1,
        thumbnailColor: project?.thumbnailColor || 'from-blue-700 to-indigo-800',
        features: splitLines(featuresText),
        objectives: project?.objectives || ['Production-grade academic implementation'],
        architectureSummary: architectureSummary.trim(),
        systemRequirements: project?.systemRequirements || {
          hardware: ['4 GB RAM', '500 MB Free Disk'],
          software: ['Modern Browser', 'Code Editor'],
        },
        setupGuide: {
          prerequisites: splitLines(prerequisitesText),
          databaseImport: splitLines(dbStepsText),
          executionSteps: splitLines(execStepsText),
          commonErrors: project?.setupGuide.commonErrors || [],
        },
        vivaQuestions: [
          { question: vivaQ.trim(), answer: vivaA.trim() },
          ...(project?.vivaQuestions.slice(1) || []),
        ],
        databaseSqlContent: sqlContent,
        sourceFiles: [
          { name: mainFileName.trim() || 'main.txt', language: 'text', content: mainFileCode },
          ...(project?.sourceFiles.slice(1) || []),
        ],
        customZip,
        status,
      },
      project?.id || null
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <h3 className="text-base font-bold">
            {project ? 'Edit Academic Project & ZIP Package' : 'Add New Academic Project'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <ZipUploaderField
            label="Project Source Code & Documentation (.ZIP)"
            helper="Upload a custom .ZIP bundle for this project. Students will download this exact archive when clicking Download Project (.ZIP)."
            attachment={customZip}
            onChange={setCustomZip}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Project Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Short Tagline *</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Project Description *</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Project['category'])}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Final-Year Projects">Final-Year Projects</option>
                <option value="Major Projects">Major Projects</option>
                <option value="Minor Projects">Minor Projects</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Price (INR — 0 for Free)</label>
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Visibility</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Technologies (comma-separated)</label>
            <input
              type="text"
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Key Features (one per line)</label>
              <textarea
                rows={4}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Architecture Summary</label>
              <textarea
                rows={4}
                value={architectureSummary}
                onChange={(e) => setArchitectureSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Prerequisites (1/line)</label>
              <textarea
                rows={3}
                value={prerequisitesText}
                onChange={(e) => setPrerequisitesText(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">DB Import Steps (1/line)</label>
              <textarea
                rows={3}
                value={dbStepsText}
                onChange={(e) => setDbStepsText(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Execution Steps (1/line)</label>
              <textarea
                rows={3}
                value={execStepsText}
                onChange={(e) => setExecStepsText(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="font-bold text-slate-900">Featured Viva Q&A</div>
            <input
              type="text"
              value={vivaQ}
              onChange={(e) => setVivaQ(e.target.value)}
              placeholder="Viva Question"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
            />
            <textarea
              rows={2}
              value={vivaA}
              onChange={(e) => setVivaA(e.target.value)}
              placeholder="Model Viva Answer"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Database SQL Schema Preview</label>
              <textarea
                rows={3}
                value={sqlContent}
                onChange={(e) => setSqlContent(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block font-bold text-slate-700">Primary Source File</label>
              <input
                type="text"
                value={mainFileName}
                onChange={(e) => setMainFileName(e.target.value)}
                placeholder="Filename (e.g. app.php)"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 font-mono"
              />
              <textarea
                rows={2}
                value={mainFileCode}
                onChange={(e) => setMainFileCode(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
            >
              {project ? 'Save Project Updates' : 'Publish Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// =========================================================================
// 2. CS NOTE FULL EDITOR MODAL (CREATE / EDIT + FREE/PAID + MULTI-CHAPTER + ZIP)
// =========================================================================
interface CsNoteEditorModalProps {
  note: CsNote | null;
  defaultAuthor: string;
  availableSubjects?: string[];
  onClose: () => void;
  onSave: (
    data: Omit<CsNote, 'id' | 'downloads' | 'updatedAt'>,
    editingId: string | null
  ) => void;
}

export const CsNoteEditorModal: React.FC<CsNoteEditorModalProps> = ({
  note,
  defaultAuthor,
  availableSubjects,
  onClose,
  onSave,
}) => {
  const subjectChoices = Array.from(
    new Set([
      ...(availableSubjects && availableSubjects.length > 0 ? availableSubjects : SUBJECT_OPTIONS),
      ...(note?.subject ? [note.subject] : []),
    ])
  ).filter((s) => !['All', 'Core CS', 'Placement Preparation', 'University Exam'].includes(s));

  const [title, setTitle] = useState(note?.title || '');
  const [subject, setSubject] = useState<CsSubject>(note?.subject || subjectChoices[0] || 'Python');
  const [level, setLevel] = useState<CsNote['level']>(
    note?.level === 'Placement Prep' ? 'Placement Preparation' : note?.level || 'Core CS'
  );
  const [semester, setSemester] = useState(note?.semester || 'Sem 4');
  const [pages, setPages] = useState<number>(note?.pages || 24);
  const [readTime, setReadTime] = useState(note?.readTime || '15 min read');
  const [price, setPrice] = useState<number>(note?.price ?? 0);
  const [author, setAuthor] = useState(note?.author || defaultAuthor);
  const [summary, setSummary] = useState(note?.summary || '');
  const [tags, setTags] = useState(note?.tags.join(', ') || 'Core CS, Revision');
  const [sections, setSections] = useState(
    note?.sections && note.sections.length > 0
      ? note.sections.map((s) => ({
          heading: s.heading,
          content: s.content,
          codeExample: s.codeExample || '',
          keyPointsText: (s.keyPoints || []).join('\n'),
        }))
      : [
          {
            heading: 'Core Concepts & Theory',
            content: '',
            codeExample: '',
            keyPointsText: '',
          },
        ]
  );
  const [examTipsText, setExamTipsText] = useState(note?.examTips.join('\n') || '');
  const [status, setStatus] = useState<'published' | 'draft'>(note?.status || 'published');
  const [customZip, setCustomZip] = useState<UploadedZipAttachment | undefined>(note?.customZip);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(0, Number(price) || 0);
    const tagsArr = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const tipsArr = examTipsText
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedSections = sections
      .filter((s) => s.heading.trim() || s.content.trim())
      .map((s) => {
        const kps = s.keyPointsText
          .split('\n')
          .map((p) => p.trim())
          .filter(Boolean);
        return {
          heading: s.heading.trim() || 'Core Concepts',
          content: s.content.trim() || summary.trim(),
          codeExample: s.codeExample.trim() || undefined,
          keyPoints: kps.length > 0 ? kps : undefined,
        };
      });

    onSave(
      {
        title: title.trim(),
        subject,
        level,
        semester: semester.trim(),
        pages: Number(pages) || 20,
        readTime: readTime.trim() || '15 min read',
        price: numericPrice,
        isPremium: numericPrice > 0,
        author: author.trim() || defaultAuthor,
        summary: summary.trim(),
        tags: tagsArr.length > 0 ? tagsArr : ['CS Notes'],
        sections:
          parsedSections.length > 0
            ? parsedSections
            : [{ heading: 'Overview', content: summary.trim() }],
        examTips: tipsArr,
        customZip,
        status,
      },
      note?.id || null
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <h3 className="text-base font-bold">
            {note ? 'Edit CS Note, Pricing & ZIP Bundle' : 'Publish New CS Note'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <ZipUploaderField
            label="CS Notes Study Bundle (.ZIP — Optional)"
            helper="Attach a custom .ZIP (PDFs, handwritten notes, slides, lab programs) for students to download directly."
            attachment={customZip}
            onChange={setCustomZip}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Note Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Price (INR — 0 for Free)
              </label>
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-amber-300 bg-amber-50/40 font-bold"
              />
              <p className="text-[10px] text-slate-500 mt-0.5">
                {Number(price) > 0
                  ? `Paid Note (₹${price}) — requires payment to read full & download`
                  : 'Free Note — open read & download for all students'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Subject Tab *</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as CsSubject)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white font-semibold"
              >
                {subjectChoices.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Track / Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as CsNote['level'])}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Core CS">Core CS</option>
                <option value="Placement Preparation">Placement Preparation</option>
                <option value="University Exam">University Exam</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Semester / Track</label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Pages</label>
              <input
                type="number"
                min={1}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Read Time</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Summary *</label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Tags (comma-separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>

          {/* Multi-Chapter Editor */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-slate-900">Chapters & Sections ({sections.length})</div>
              <button
                type="button"
                onClick={() =>
                  setSections([
                    ...sections,
                    { heading: `Chapter ${sections.length + 1}`, content: '', codeExample: '', keyPointsText: '' },
                  ])
                }
                className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold"
              >
                + Add Chapter
              </button>
            </div>

            {sections.map((sec, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-700">Chapter {idx + 1}</span>
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSections(sections.filter((_, i) => i !== idx))}
                      className="text-rose-600 text-[11px] font-semibold hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={sec.heading}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, heading: e.target.value };
                    setSections(next);
                  }}
                  placeholder="Chapter Heading"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-semibold"
                />
                <textarea
                  rows={2}
                  value={sec.content}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, content: e.target.value };
                    setSections(next);
                  }}
                  placeholder="Detailed explanation..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
                <textarea
                  rows={2}
                  value={sec.keyPointsText}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, keyPointsText: e.target.value };
                    setSections(next);
                  }}
                  placeholder="Key bullet points (one per line, optional)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                />
                <textarea
                  rows={2}
                  value={sec.codeExample}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, codeExample: e.target.value };
                    setSections(next);
                  }}
                  placeholder="Optional code snippet or formula..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-mono"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Exam & Interview Tips (one per line)
            </label>
            <textarea
              rows={2}
              value={examTipsText}
              onChange={(e) => setExamTipsText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
            >
              {note ? 'Save CS Note Updates' : 'Publish CS Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// =========================================================================
// 3. INTERVIEW QUESTION & ANSWER EDITOR MODAL (CREATE / EDIT)
// =========================================================================
interface InterviewEditorModalProps {
  item: InterviewQuestion | null;
  onClose: () => void;
  onSave: (data: Omit<InterviewQuestion, 'id'>, editingId: string | null) => void;
}

export const InterviewEditorModal: React.FC<InterviewEditorModalProps> = ({
  item,
  onClose,
  onSave,
}) => {
  const [type, setType] = useState<'hr' | 'technical'>(item?.type || 'technical');
  const [category, setCategory] = useState(item?.category || 'DBMS & SQL');
  const [difficulty, setDifficulty] = useState<InterviewQuestion['difficulty']>(
    item?.difficulty || 'Intermediate'
  );
  const [companyTags, setCompanyTags] = useState(
    item?.companyTags.join(', ') || 'TCS, Infosys, Amazon'
  );
  const [question, setQuestion] = useState(item?.question || '');
  const [tip, setTip] = useState(item?.tip || '');
  const [answer, setAnswer] = useState(item?.answer || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      {
        type,
        category: category.trim() || (type === 'hr' ? 'Behavioral' : 'Core CS'),
        difficulty,
        companyTags: companyTags
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean),
        question: question.trim(),
        tip: tip.trim() || undefined,
        answer: answer.trim(),
      },
      item?.id || null
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <h3 className="text-base font-bold">
            {item ? 'Edit Interview Question & Answer' : 'Add Interview Question & Answer'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Round Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'hr' | 'technical')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="hr">HR Interview</option>
                <option value="technical">Technical Interview</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category / Topic *</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. DSA, DBMS, Leadership"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as InterviewQuestion['difficulty'])}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Company Tags (comma-separated)</label>
            <input
              type="text"
              value={companyTags}
              onChange={(e) => setCompanyTags(e.target.value)}
              placeholder="Amazon, Google, TCS, Infosys"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Interview Question *</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Strategy Tip (Optional)</label>
            <input
              type="text"
              value={tip}
              onChange={(e) => setTip(e.target.value)}
              placeholder="e.g. Use STAR method or compare time complexity..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Model Answer *</label>
            <textarea
              rows={5}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
            >
              {item ? 'Save Q&A Changes' : 'Add Interview Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// =========================================================================
// 4. JOB VACANCY EDITOR MODAL (CREATE / EDIT + PDF + IMAGE + ZIP + APPLY URL)
// =========================================================================
interface JobEditorModalProps {
  job: JobListing | null;
  onClose: () => void;
  onSave: (data: Omit<JobListing, 'id'>, editingId: string | null) => void;
}

export const JobEditorModal: React.FC<JobEditorModalProps> = ({ job, onClose, onSave }) => {
  const [title, setTitle] = useState(job?.title || '');
  const [company, setCompany] = useState(job?.company || '');
  const [type, setType] = useState<JobCategory>(job?.type || 'private');
  const [location, setLocation] = useState(job?.location || 'Bengaluru, India');
  const [salary, setSalary] = useState(job?.salary || '₹6.5 - 9.0 LPA');
  const [batch, setBatch] = useState(job?.batch || '2025 / 2026 Batch');
  const [qualification, setQualification] = useState(job?.qualification || 'B.Tech / MCA / BCA');
  const [deadline, setDeadline] = useState(job?.deadline || 'June 30, 2026');
  const [skills, setSkills] = useState(job?.skills.join(', ') || 'DSA, SQL, Java, Web Dev');
  const [description, setDescription] = useState(job?.description || '');
  const [applyUrl, setApplyUrl] = useState(job?.applyUrl || '');
  const [applyUrlError, setApplyUrlError] = useState<string | null>(null);
  const [status, setStatus] = useState<'active' | 'closed'>(job?.status || 'active');

  const [notificationPdf, setNotificationPdf] = useState<UploadedFileAttachment | undefined>(
    job?.notificationPdf
  );
  const [pdfError, setPdfError] = useState<string | null>(null);

  const [shortNoticeImage, setShortNoticeImage] = useState<UploadedFileAttachment | undefined>(
    job?.shortNoticeImage
  );
  const [imageError, setImageError] = useState<string | null>(null);

  const [prepZip, setPrepZip] = useState<UploadedZipAttachment | undefined>(job?.prepZip);

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfError(null);
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setPdfError('Please upload a valid .pdf job notification file.');
      return;
    }
    try {
      const parsed = await readFileAsAttachment(file);
      setNotificationPdf(parsed);
    } catch {
      setPdfError('Could not read the selected PDF file.');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageError(null);
    const isImage =
      file.type.startsWith('image/') ||
      /\.(png|jpe?g|webp|gif)$/i.test(file.name);
    if (!isImage) {
      setImageError('Please upload a valid image file (PNG, JPG, JPEG, or WebP).');
      return;
    }
    try {
      const parsed = await readFileAsAttachment(file);
      setShortNoticeImage(parsed);
    } catch {
      setImageError('Could not read the selected image file.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplyUrlError(null);

    let normalizedUrl: string | undefined = undefined;
    if (applyUrl.trim()) {
      const safe = sanitizeExternalUrl(applyUrl.trim());
      if (!safe) {
        setApplyUrlError('Please enter a valid URL starting with https:// or http://');
        return;
      }
      normalizedUrl = safe;
    }

    onSave(
      {
        title: title.trim(),
        company: company.trim(),
        type,
        location: location.trim(),
        salary: salary.trim(),
        batch: batch.trim(),
        qualification: qualification.trim(),
        deadline: deadline.trim(),
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        description: description.trim() || `Opening for ${title.trim()} at ${company.trim()}.`,
        applyUrl: normalizedUrl,
        notificationPdf,
        shortNoticeImage,
        prepZip,
        status,
      },
      job?.id || null
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <h3 className="text-base font-bold">
            {job
              ? 'Edit Job / Internship Vacancy & Notifications'
              : 'Post New Job / Internship / Contract Vacancy'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* Core Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Role / Internship Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Software Engineering Intern or SDE-1"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Company / Organization / PSU *</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. DRDO, Razorpay, NIC, Infosys"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Section / Category *</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as JobCategory)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold"
              >
                {JOB_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Salary / Stipend</label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. ₹35,000/mo or ₹6.5 LPA"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          {/* Official Apply Redirect URL */}
          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
            <label className="flex items-center gap-1.5 font-bold text-slate-900">
              <Link2 className="w-4 h-4 text-emerald-700" />
              <span>Official Apply URL (Redirect Link for Students)</span>
            </label>
            <input
              type="url"
              value={applyUrl}
              onChange={(e) => {
                setApplyUrl(e.target.value);
                setApplyUrlError(null);
              }}
              placeholder="https://careers.company.com/apply-now"
              className="w-full px-3.5 py-2 rounded-xl border border-emerald-200 bg-white"
            />
            <p className="text-[11px] text-slate-600">
              When students click <strong>Apply Now</strong>, they will be redirected directly to this URL.
            </p>
            {applyUrlError && <p className="text-[11px] text-rose-600 font-semibold">{applyUrlError}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Eligible Batch</label>
              <input
                type="text"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Apply Deadline</label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'active' | 'closed')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="active">Active</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Qualification</label>
              <input
                type="text"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Skills (comma-separated)</label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Short Description & Eligibility *</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a clear short description covering role responsibilities, duration, stipend/pay, and eligibility..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          {/* Official Notification PDF & Short Notification Image Uploads */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* PDF Job Notification Uploader */}
            <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <FileText className="w-4 h-4 text-rose-600" />
                  <span>Job Notification (.PDF)</span>
                </div>
                <label className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{notificationPdf ? 'Replace PDF' : 'Upload PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-[11px] text-slate-600">
                Upload the official recruitment PDF notification for students to view and download.
              </p>
              {pdfError && <p className="text-[11px] text-rose-600 font-semibold">{pdfError}</p>}
              {notificationPdf ? (
                <div className="flex items-center justify-between gap-2 bg-white p-2.5 rounded-lg border border-rose-200 text-[11px]">
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 truncate">{notificationPdf.fileName}</div>
                    <div className="text-slate-500">
                      {formatFileSize(notificationPdf.fileSize)} • {notificationPdf.uploadedAt}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => triggerAttachmentDownload(notificationPdf)}
                      className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 text-rose-600"
                      title="Download PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotificationPdf(undefined)}
                      className="p-1.5 rounded-md border border-slate-200 hover:bg-rose-50 text-rose-600"
                      title="Remove PDF"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 italic">No PDF notification uploaded yet.</div>
              )}
            </div>

            {/* Image Short Notification Uploader */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <ImageIcon className="w-4 h-4 text-amber-700" />
                  <span>Short Notification (Image)</span>
                </div>
                <label className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{shortNoticeImage ? 'Replace Image' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-[11px] text-slate-600">
                Upload a short notification notice image (JPG, PNG, WebP) for quick student preview.
              </p>
              {imageError && <p className="text-[11px] text-rose-600 font-semibold">{imageError}</p>}
              {shortNoticeImage ? (
                <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-amber-200 text-[11px]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={shortNoticeImage.dataUrl}
                      alt="Short notification preview"
                      className="w-11 h-11 rounded-md object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 truncate">{shortNoticeImage.fileName}</div>
                      <div className="text-slate-500">
                        {formatFileSize(shortNoticeImage.fileSize)} • {shortNoticeImage.uploadedAt}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => triggerAttachmentDownload(shortNoticeImage)}
                      className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 text-amber-700"
                      title="Download image"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShortNoticeImage(undefined)}
                      className="p-1.5 rounded-md border border-slate-200 hover:bg-rose-50 text-rose-600"
                      title="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 italic">No short notice image uploaded yet.</div>
              )}
            </div>
          </div>

          {/* Optional Prep Kit ZIP Uploader */}
          <ZipUploaderField
            label="Syllabus & Prep Kit (.ZIP — Optional)"
            helper="Upload an optional exam syllabus, previous-year papers, or prep kit .ZIP archive."
            attachment={prepZip}
            onChange={setPrepZip}
          />

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold"
            >
              {job ? 'Save Vacancy Updates' : 'Publish Vacancy'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
