import { EDUCATION, PROFILE, DEFAULT_PROJECTS } from '../data/portfolioData';

const DB_NAME = 'hg_keerthana_portfolio_db';
const STORE_NAME = 'resume_files';
const RESUME_KEY = 'custom_resume_pdf';

export interface StoredResume {
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  data: ArrayBuffer;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveResumePdf(file: File): Promise<StoredResume> {
  const data = await file.arrayBuffer();
  const record: StoredResume = {
    fileName: file.name,
    fileSize: file.size,
    uploadedAt: new Date().toISOString(),
    data,
  };
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record, RESUME_KEY);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(req.error);
  });
}

export async function loadResumePdf(): Promise<StoredResume | null> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(RESUME_KEY);
      req.onsuccess = () => resolve((req.result as StoredResume) || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function clearResumePdf(): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(RESUME_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid single-page PDF document from HG Keerthana's portfolio profile
 * so the Download Resume action works immediately even before a custom PDF is uploaded.
 */
export function generateStarterResumePdfBlob(): Blob {
  const lines: { text: string; size: number; bold?: boolean; gap?: number }[] = [
    { text: PROFILE.name, size: 18, bold: true, gap: 22 },
    { text: PROFILE.headline, size: 10.5, gap: 15 },
    { text: `Email: ${PROFILE.email}  |  GitHub: github.com/hgKeerthana`, size: 9.5, gap: 13 },
    { text: 'LinkedIn: linkedin.com/in/keerthana-hg-183bb7444', size: 9.5, gap: 20 },

    { text: 'PROFILE SUMMARY', size: 11.5, bold: true, gap: 15 },
    ...wrapText(PROFILE.aboutBio, 88).map((line) => ({ text: line, size: 9.5, gap: 13 })),
    { text: '', size: 8, gap: 8 },

    { text: 'EDUCATION', size: 11.5, bold: true, gap: 15 },
    ...EDUCATION.flatMap((edu) => [
      { text: `${edu.degree} - ${edu.institution} (${edu.status})`, size: 9.5, bold: true, gap: 13 },
      ...wrapText(edu.summary, 88).map((line) => ({ text: line, size: 9, gap: 12 })),
    ]),
    { text: '', size: 8, gap: 8 },

    { text: 'TECHNICAL SKILLS', size: 11.5, bold: true, gap: 15 },
    { text: 'Programming: C Programming, Python, JavaScript', size: 9.5, gap: 13 },
    { text: 'Web Development: HTML, CSS, JavaScript, React', size: 9.5, gap: 13 },
    { text: 'AI & Data: Artificial Intelligence, Machine Learning, Data Analysis, Data Visualization (Python)', size: 9.5, gap: 13 },
    { text: 'Tools & Databases: Git, GitHub, VS Code, MySQL, Supabase', size: 9.5, gap: 13 },
    { text: 'Professional: Problem Solving, Communication, Teamwork, Project Management, Adaptability', size: 9.5, gap: 18 },

    { text: 'SELECTED PROJECTS', size: 11.5, bold: true, gap: 15 },
    ...DEFAULT_PROJECTS.slice(0, 4).flatMap((proj) => [
      { text: `${proj.title} (${proj.techStack.join(', ')})`, size: 9.5, bold: true, gap: 13 },
      ...wrapText(proj.description, 88).map((line) => ({ text: line, size: 9, gap: 12 })),
    ]),
  ];

  let y = 760;
  const contentOps: string[] = ['BT'];
  for (const item of lines) {
    if (y < 45) break;
    if (item.text) {
      const font = item.bold ? '/F2' : '/F1';
      contentOps.push(`${font} ${item.size} Tf`);
      contentOps.push(`1 0 0 1 48 ${y} Tm`);
      contentOps.push(`(${escapePdfText(item.text)}) Tj`);
    }
    y -= item.gap ?? 13;
  }
  contentOps.push('ET');
  const streamContent = contentOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerDownloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
