import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {PROFILE.role} · {PROFILE.university}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to HG Keerthana"
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HG Keerthana LinkedIn profile"
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HG Keerthana GitHub profile"
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} HG Keerthana. All rights reserved.</p>
          <p className="text-slate-300 font-medium">Designed and Developed by HG Keerthana</p>
        </div>
      </div>
    </footer>
  );
}
