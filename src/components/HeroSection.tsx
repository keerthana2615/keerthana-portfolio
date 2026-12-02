import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Camera, Download, RotateCcw, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  portraitSrc: string;
  isCustomPortrait: boolean;
  onPortraitChange: (dataUrl: string) => void;
  onPortraitReset: () => void;
  onDownloadResume: () => void;
  hasCustomResume: boolean;
}

export default function HeroSection({
  portraitSrc,
  isCustomPortrait,
  onPortraitChange,
  onPortraitReset,
  onDownloadResume,
  hasCustomResume,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Image exceeds 4 MB. Choose a smaller photo.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onPortraitChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <section id="top" className="pt-12 pb-8 lg:pt-16 lg:pb-12">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-slate-500 tracking-normal mb-5">
                {PROFILE.role} <span aria-hidden="true" className="mx-1.5">·</span> {PROFILE.university}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-[#0F172A] text-balance">
                {PROFILE.name}
              </h1>

              <p className="mt-4 text-lg sm:text-xl font-medium text-[#2563EB] tracking-tight text-balance">
                {PROFILE.headline}
              </p>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 max-w-[60ch]">
                {PROFILE.heroIntro}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0F172A] bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 text-[#2563EB]" />
                <span>{hasCustomResume ? 'Download Resume (PDF)' : 'Download Resume'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Replaceable Profile Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 aspect-[4/5] lg:aspect-auto lg:min-h-[420px] lg:max-h-[470px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group">
              {!imgError ? (
                <img
                  src={portraitSrc}
                  alt="HG Keerthana professional portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[50%_18%] scale-[1.06]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
                  <User className="w-12 h-12 text-slate-400" />
                  <p className="font-display text-lg font-semibold text-slate-800">{PROFILE.name}</p>
                  <p className="text-xs text-slate-500 text-center">Upload a profile photo using the button below</p>
                </div>
              )}

              {/* Subtle bottom scrim & Replace Photo affordance */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent flex items-end justify-between gap-3">
                <div className="text-white">
                  <p className="text-sm font-semibold leading-tight">{PROFILE.shortName}</p>
                  <p className="text-xs text-slate-200">AI &amp; ML Undergraduate</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                    aria-label="Upload replacement profile photo"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-medium text-slate-900 bg-white/95 hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Replace Photo</span>
                  </button>
                  {isCustomPortrait && (
                    <button
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        onPortraitReset();
                      }}
                      title="Restore default portrait"
                      aria-label="Restore default portrait"
                      className="inline-flex items-center justify-center w-9 h-9 text-white bg-slate-900/75 hover:bg-slate-900 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {uploadError && (
              <p role="alert" className="mt-2 text-xs text-rose-600 font-medium">
                {uploadError}
              </p>
            )}
          </motion.div>
        </div>

        {/* Full-Width 4-Column Highlights Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Current Degree</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#0F172A]">B.Tech AI &amp; ML</p>
            <p className="text-xs text-slate-500">REVA University</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Primary Domains</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#0F172A]">AI, ML &amp; Web Dev</p>
            <p className="text-xs text-slate-500">Data &amp; Full-Stack Apps</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">GitHub Projects</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#0F172A] tabular-nums">05 Repositories</p>
            <p className="text-xs text-slate-500">Open-Source &amp; Academic</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Core Strength</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#0F172A]">Problem Solving</p>
            <p className="text-xs text-slate-500">C, Python, JavaScript &amp; React</p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider Ribbon */}
      <div className="mt-12 border-y border-slate-200 bg-white overflow-hidden py-3.5" aria-hidden="true">
        <div className="animate-marquee text-sm text-slate-500 font-medium tracking-wide">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-6 px-3 whitespace-nowrap">
              <span>Artificial Intelligence</span>
              <span>·</span>
              <span>Machine Learning</span>
              <span>·</span>
              <span>Web Development</span>
              <span>·</span>
              <span>Data Analysis</span>
              <span>·</span>
              <span>Python Visualization</span>
              <span>·</span>
              <span>Problem Solving</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
