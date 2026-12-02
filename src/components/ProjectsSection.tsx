import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Code,
  ExternalLink,
  Maximize2,
  Pencil,
  RotateCcw,
  X,
} from 'lucide-react';
import { DEFAULT_PROJECTS, type ProjectItem } from '../data/portfolioData';

const STORAGE_KEY = 'hg_keerthana_projects_v1';

export default function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProjectItem[];
        if (Array.isArray(parsed) && parsed.length === DEFAULT_PROJECTS.length) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROJECTS;
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftTech, setDraftTech] = useState('');
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // ignore storage errors
    }
  }, [projects]);

  useEffect(() => {
    if (!lightboxProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxProject]);

  const startEdit = (project: ProjectItem) => {
    setEditingId(project.id);
    setDraftTitle(project.title);
    setDraftDescription(project.description);
    setDraftTech(project.techStack.join(', '));
  };

  const saveEdit = (id: string) => {
    const cleanedTech = draftTech
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    setProjects((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: draftTitle.trim() || item.title,
              description: draftDescription.trim() || item.description,
              techStack: cleanedTech.length > 0 ? cleanedTech : item.techStack,
            }
          : item
      )
    );
    setEditingId(null);
  };

  const resetProject = (id: string) => {
    const original = DEFAULT_PROJECTS.find((p) => p.id === id);
    if (!original) return;
    setProjects((prev) => prev.map((item) => (item.id === id ? original : item)));
    setEditingId(null);
  };

  return (
    <section id="projects" className="py-16 lg:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#2563EB]">04. Selected Work</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Featured Software &amp; Engineering Projects
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Explore my academic and personal repositories. Editable project entries allow updating titles, descriptions, and technologies directly in-page.
          </p>
        </div>

        {/* Bento-Inspired Grid: 2 featured cards on top row, 3 cards on second row */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {projects.map((project, index) => {
            const isFeatured = index < 2;
            const isEditing = editingId === project.id;
            const imgFailed = failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`${
                  isFeatured ? 'md:col-span-3' : 'md:col-span-2'
                } rounded-2xl bg-[#F8FAFC] border border-slate-200 overflow-hidden flex flex-col justify-between`}
              >
                <div>
                  {/* Media Frame */}
                  <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden group">
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
                        <Code className="w-8 h-8 text-[#2563EB]" />
                        <span className="font-display text-base font-semibold text-slate-800 text-center">
                          {project.title}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Inspect ${project.title} preview`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <p className="text-xs font-medium text-slate-500">{project.category}</p>

                    {isEditing ? (
                      <div className="mt-3 space-y-3">
                        <div>
                          <label
                            htmlFor={`title-${project.id}`}
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Project Title
                          </label>
                          <input
                            id={`title-${project.id}`}
                            type="text"
                            value={draftTitle}
                            onChange={(e) => setDraftTitle(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`desc-${project.id}`}
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Description
                          </label>
                          <textarea
                            id={`desc-${project.id}`}
                            rows={3}
                            value={draftDescription}
                            onChange={(e) => setDraftDescription(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`tech-${project.id}`}
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Technologies (comma-separated)
                          </label>
                          <input
                            id={`tech-${project.id}`}
                            type="text"
                            value={draftTech}
                            onChange={(e) => setDraftTech(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => saveEdit(project.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Save</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                          >
                            <span>Cancel</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => resetProject(project.id)}
                            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors whitespace-nowrap"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F172A] leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {project.description}
                        </p>

                        {/* Unboxed Tech Stack Metadata (Zero-Pill Discipline) */}
                        <p className="mt-4 text-xs font-medium text-slate-500 leading-relaxed">
                          {project.techStack.join(' · ')}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Card Actions Footer */}
                {!isEditing && (
                  <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <span>View on GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {project.editable && (
                      <button
                        type="button"
                        onClick={() => startEdit(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-slate-600 hover:text-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit Description</span>
                      </button>
                    )}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">{lightboxProject.category}</p>
                <h3 id="lightbox-title" className="font-display text-lg font-bold text-[#0F172A]">
                  {lightboxProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {lightboxProject.description}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {lightboxProject.techStack.join(' · ')}
                </p>
              </div>
              <a
                href={lightboxProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
