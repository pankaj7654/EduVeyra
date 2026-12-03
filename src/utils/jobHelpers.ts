import { JobCategory, UploadedFileAttachment } from '../types';

export interface JobCategoryMeta {
  id: JobCategory;
  label: string;
  shortLabel: string;
  badgeClass: string;
  sectionDescription: string;
}

export const JOB_CATEGORIES: JobCategoryMeta[] = [
  {
    id: 'private',
    label: 'Private Tech Companies',
    shortLabel: 'Private IT',
    badgeClass: 'bg-blue-50 text-blue-700 border border-blue-200',
    sectionDescription:
      'Full-time fresher and entry-level roles across top product-based and IT engineering companies with official apply portals and downloadable notifications.',
  },
  {
    id: 'government',
    label: 'Government & PSUs',
    shortLabel: 'Government / PSU',
    badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    sectionDescription:
      'Verified central, state, and Maharatna PSU recruitment drives with official PDF notifications, short notices, and direct application links.',
  },
  {
    id: 'private_internship',
    label: 'Private Internship',
    shortLabel: 'Private Internship',
    badgeClass: 'bg-violet-50 text-violet-700 border border-violet-200',
    sectionDescription:
      'Paid summer, winter, and 6-month industry internships at leading startups and tech firms designed for pre-final and final-year students.',
  },
  {
    id: 'government_internship',
    label: 'Government Internship',
    shortLabel: 'Govt Internship',
    badgeClass: 'bg-teal-50 text-teal-700 border border-teal-200',
    sectionDescription:
      'Official student internship programs across DRDO, ISRO, NIC, MeitY, and public research organisations with official circulars and apply links.',
  },
  {
    id: 'contract',
    label: 'Contract Basis Job',
    shortLabel: 'Contract Basis',
    badgeClass: 'bg-amber-50 text-amber-800 border border-amber-200',
    sectionDescription:
      'Fixed-term project-based, renewable contract, and technical consultant vacancies across government missions and enterprise teams.',
  },
];

export const ALL_JOBS_SECTION_DESCRIPTION =
  'Browse all active full-time Private IT jobs, Government & PSU recruitments, Private & Government Internships, and Contract Basis openings—complete with PDF notifications, short notice images, and official apply links.';

export function getJobCategoryMeta(type: JobCategory): JobCategoryMeta {
  return JOB_CATEGORIES.find((c) => c.id === type) ?? JOB_CATEGORIES[0];
}

export function sanitizeExternalUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function readFileAsAttachment(file: File): Promise<UploadedFileAttachment> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type || 'application/octet-stream',
        dataUrl: String(reader.result || ''),
        uploadedAt: new Date().toISOString().split('T')[0],
      });
    };
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export function triggerAttachmentDownload(attachment: UploadedFileAttachment): void {
  const anchor = document.createElement('a');
  anchor.href = attachment.dataUrl;
  anchor.download = attachment.fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function dataUrlToBlobUrl(dataUrl: string): string | null {
  try {
    const [meta, base64] = dataUrl.split(',');
    if (!meta || !base64) return null;
    const mimeMatch = meta.match(/data:([^;]+);base64/);
    const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mime });
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
