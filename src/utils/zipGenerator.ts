import JSZip from 'jszip';
import { Project, CsNote, JobListing, UploadedZipAttachment } from '../types';
import { getJobCategoryMeta } from './jobHelpers';

export function triggerUploadedZipDownload(attachment: UploadedZipAttachment): void {
  const anchor = document.createElement('a');
  anchor.href = attachment.dataUrl;
  anchor.download = attachment.fileName.endsWith('.zip')
    ? attachment.fileName
    : `${attachment.fileName}.zip`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function readZipFileAsAttachment(file: File): Promise<UploadedZipAttachment> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        fileName: file.name,
        fileSize: file.size,
        dataUrl: String(reader.result || ''),
        uploadedAt: new Date().toISOString().split('T')[0],
      });
    };
    reader.onerror = () => reject(new Error('Failed to read ZIP file.'));
    reader.readAsDataURL(file);
  });
}

export async function downloadProjectZip(project: Project): Promise<void> {
  if (project.customZip?.dataUrl) {
    triggerUploadedZipDownload(project.customZip);
    return;
  }

  const zip = new JSZip();

  zip.file(
    'README.md',
    `# ${project.title}\n${project.tagline}\n\nCategory: ${project.category}\nTechnologies: ${project.technologies.join(', ')}\nRating: ${project.rating}/5.0 (${project.reviewCount} Reviews)\n\n## Description\n${project.description}\n\n## Key Features\n${project.features.map((f) => `- ${f}`).join('\n')}\n\n## System Requirements\n### Hardware\n${project.systemRequirements.hardware.map((h) => `- ${h}`).join('\n')}\n\n### Software\n${project.systemRequirements.software.map((s) => `- ${s}`).join('\n')}\n\nDownloaded from EduVeyra Academic Platform.`
  );

  const setupContent = `# Setup & Execution Guide\n\n## Prerequisites\n${project.setupGuide.prerequisites.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n## Database Import\n${project.setupGuide.databaseImport.map((d, i) => `${i + 1}. ${d}`).join('\n')}\n\n## Execution Steps\n${project.setupGuide.executionSteps.map((e, i) => `${i + 1}. ${e}`).join('\n')}\n\n## Common Errors & Fixes\n${project.setupGuide.commonErrors.map((c) => `### ${c.error}\n**Solution:** ${c.solution}\n`).join('\n')}`;
  zip.folder('docs')?.file('SETUP_GUIDE.md', setupContent);

  const vivaContent = `# Academic Viva Voce Guide\n\n${project.vivaQuestions.map((v, i) => `### Q${i + 1}: ${v.question}\n**Answer:** ${v.answer}\n`).join('\n')}`;
  zip.folder('docs')?.file('VIVA_QUESTIONS.md', vivaContent);

  zip.folder('database')?.file('schema.sql', project.databaseSqlContent);

  const srcFolder = zip.folder('source_code');
  for (const file of project.sourceFiles) {
    srcFolder?.file(file.name, file.content);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeTitle = project.title.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  anchor.href = url;
  anchor.download = `EduVeyra_${safeTitle}.zip`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function downloadJobZip(job: JobListing): Promise<void> {
  if (job.prepZip?.dataUrl) {
    triggerUploadedZipDownload(job.prepZip);
    return;
  }

  const zip = new JSZip();

  const categoryMeta = getJobCategoryMeta(job.type);

  zip.file(
    'JOB_NOTIFICATION.txt',
    `====================================================================
EDUVEYRA — JOB VACANCY & PREPARATION KIT
====================================================================
Role           : ${job.title}
Organization   : ${job.company}
Category       : ${categoryMeta.shortLabel}
Location       : ${job.location}
Compensation   : ${job.salary}
Eligible Batch : ${job.batch}
Qualification  : ${job.qualification}
Apply Deadline : ${job.deadline}
Apply URL      : ${job.applyUrl || 'Apply via EduVeyra Portal'}
Status         : ${job.status.toUpperCase()}
====================================================================

ROLE OVERVIEW
-------------
${job.description}

REQUIRED TECHNICAL SKILLS
-------------------------
${job.skills.map((s) => `- ${s}`).join('\n')}
`
  );

  zip.file(
    'INTERVIEW_PREP_CHECKLIST.md',
    `# Preparation Roadmap for ${job.title} (${job.company})\n\n## Core Skills to Revise\n${job.skills.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n## Round-Wise Tips\n- Online Assessment: Revise DSA arrays, trees, graphs, and SQL queries.\n- Technical Interview: Be ready to explain your final-year academic project architecture.\n- HR Round: Prepare STAR-format stories for teamwork, leadership, and conflict resolution.\n`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeTitle = `${job.company}_${job.title}`.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  anchor.href = url;
  anchor.download = `EduVeyra_JobKit_${safeTitle}.zip`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function downloadCsNoteFile(note: CsNote): void {
  if (note.customZip?.dataUrl) {
    triggerUploadedZipDownload(note.customZip);
    return;
  }

  const sectionsText = note.sections
    .map((sec, idx) => {
      let block = `\n${idx + 1}. ${sec.heading.toUpperCase()}\n${'-'.repeat(sec.heading.length + 4)}\n${sec.content}\n`;
      if (sec.keyPoints && sec.keyPoints.length > 0) {
        block += `\nKey Points:\n${sec.keyPoints.map((kp) => `  • ${kp}`).join('\n')}\n`;
      }
      if (sec.codeExample) {
        block += `\nCode / Syntax Reference:\n${sec.codeExample}\n`;
      }
      return block;
    })
    .join('\n');

  const tipsText = note.examTips.map((t, i) => `  ${i + 1}. ${t}`).join('\n');

  const fullText = `====================================================================
EDUVEYRA — COMPUTER SCIENCE STUDY NOTES
====================================================================
Title      : ${note.title}
Subject    : ${note.subject}
Track      : ${note.level} (${note.semester})
Author     : ${note.author}
Updated    : ${note.updatedAt}
Tags       : ${note.tags.join(', ')}
====================================================================

OVERVIEW
--------
${note.summary}
${sectionsText}

EXAM & INTERVIEW QUICK TIPS
---------------------------
${tipsText}

--------------------------------------------------------------------
Generated by EduVeyra – Learn. Build. Prepare. Succeed.
`;

  const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeTitle = note.title.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  anchor.href = url;
  anchor.download = `EduVeyra_CS_Notes_${safeTitle}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function downloadNotesFile(title: string, content: string): void {
  const blob = new Blob(
    [`==================================================\n${title}\nEduVeyra Career & Interview Prep\n==================================================\n\n${content}`],
    { type: 'text/plain;charset=utf-8;' }
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
