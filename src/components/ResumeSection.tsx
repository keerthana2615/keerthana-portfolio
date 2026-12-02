import { useRef, useState } from 'react';
import { Download, FileText, Trash2, Upload } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import type { StoredResume } from '../utils/resumeStorage';

interface ResumeSectionProps {
  storedResume: StoredResume | null;
  resumeObjectUrl: string | null;
  onUploadResume: (file: File) => Promise<void>;
  onRemoveResume: () => Promise<void>;
  onDownloadResume: () => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResumeSection({
  storedResume,
  resumeObjectUrl,
  onUploadResume,
  onRemoveResume,
  onDownloadResume,
}: ResumeSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = async (file: File | undefined) => {
    setUploadError(null);
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('Please upload a PDF file (.pdf).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setUploadError('PDF file must be under 15 MB.');
      return;
    }
    try {
      await onUploadResume(file);
    } catch {
      setUploadError('Unable to save the PDF file in browser storage.');
    }
  };

  return (
    <section id="resume" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Resume Controls & Upload Manager */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#2563EB]">05. Curriculum Vitae</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                Resume &amp; Credentials
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Preview my academic and technical profile, upload or replace the PDF resume at any time, or download a copy directly.
              </p>
            </div>

            {/* Active Resume Status Box */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-[#2563EB]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#0F172A] truncate">
                    {storedResume ? storedResume.fileName : 'HG_Keerthana_Resume_Template.pdf'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {storedResume
                      ? `Uploaded PDF · ${formatFileSize(storedResume.fileSize)}`
                      : 'Built-in portfolio PDF summary · Ready to download or replace'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>

                {storedResume && (
                  <button
                    type="button"
                    onClick={() => void onRemoveResume()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Custom PDF</span>
                  </button>
                )}
              </div>
            </div>

            {/* Drag & Drop PDF Upload Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                void handleFile(e.dataTransfer.files?.[0]);
              }}
              className={`p-6 rounded-2xl border border-dashed transition-colors duration-150 ${
                isDragging
                  ? 'border-[#2563EB] bg-[#2563EB]/5'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={(e) => {
                  void handleFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
                className="sr-only"
                aria-label="Upload or replace resume PDF"
              />

              <div className="flex flex-col items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                  <Upload className="w-4 h-4 text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {storedResume ? 'Replace Resume PDF' : 'Upload Your Resume PDF'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Drag and drop a PDF file here, or browse from your device. Stored locally in your browser so the preview and download button serve your exact file.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{storedResume ? 'Choose Replacement PDF' : 'Select PDF File'}</span>
                </button>
                {uploadError && (
                  <p role="alert" className="text-xs font-medium text-rose-600">
                    {uploadError}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Live Resume Document Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <div className="px-6 py-3.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-600">
                  {storedResume ? 'Uploaded PDF Preview' : 'Resume Document Preview'}
                </span>
                <span className="text-xs text-slate-500">A4 Document Layout</span>
              </div>

              {resumeObjectUrl ? (
                <div className="h-[580px] w-full bg-slate-100">
                  <iframe
                    src={resumeObjectUrl}
                    title="Uploaded Resume PDF Preview"
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="p-6 sm:p-10 space-y-7 text-slate-800">
                  {/* Resume Header */}
                  <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                        {PROFILE.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#2563EB]">
                        {PROFILE.headline}
                      </p>
                    </div>
                    <div className="text-xs text-slate-500 space-y-1 sm:text-right">
                      <p>{PROFILE.email}</p>
                      <p>github.com/hgKeerthana · LinkedIn</p>
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 tracking-wide">
                      Profile Summary
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {PROFILE.aboutBio}
                    </p>
                  </div>

                  {/* Education */}
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 tracking-wide">
                      Education
                    </h4>
                    <div className="mt-3 space-y-3">
                      {EDUCATION.map((edu) => (
                        <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                          <div>
                            <p className="text-sm font-semibold text-[#0F172A]">{edu.degree}</p>
                            <p className="text-xs text-slate-600">{edu.institution}</p>
                          </div>
                          <span className="text-xs font-medium text-[#2563EB] shrink-0">
                            {edu.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Skills Summary */}
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 tracking-wide">
                      Technical Competencies
                    </h4>
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                      <div>
                        <span className="font-semibold text-[#0F172A]">Programming:</span>{' '}
                        C Programming, Python, JavaScript
                      </div>
                      <div>
                        <span className="font-semibold text-[#0F172A]">Web Development:</span>{' '}
                        HTML, CSS, JavaScript, React
                      </div>
                      <div>
                        <span className="font-semibold text-[#0F172A]">AI &amp; Data:</span>{' '}
                        Artificial Intelligence, Machine Learning, Data Analysis, Python Visualization
                      </div>
                      <div>
                        <span className="font-semibold text-[#0F172A]">Tools &amp; Databases:</span>{' '}
                        Git, GitHub, VS Code, MySQL, Supabase
                      </div>
                    </div>
                  </div>

                  {/* Projects Summary */}
                  <div className="pt-4 border-t border-slate-200">
                    <h4 className="text-xs font-semibold text-slate-500 tracking-wide">
                      Selected Projects
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs text-slate-700">
                      <li>
                        <span className="font-semibold text-[#0F172A]">
                          ClassTrack – Attendance Tracker:
                        </span>{' '}
                        Student attendance management application for organizing and monitoring records.
                      </li>
                      <li>
                        <span className="font-semibold text-[#0F172A]">
                          2D Character Canvas Editor:
                        </span>{' '}
                        C-based text drawing application supporting shape creation, modification, and deletion.
                      </li>
                      <li>
                        <span className="font-semibold text-[#0F172A]">
                          TrueFlow &amp; Web Engineering Projects:
                        </span>{' '}
                        Modern interactive workflows and responsive web architectures on GitHub.
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
