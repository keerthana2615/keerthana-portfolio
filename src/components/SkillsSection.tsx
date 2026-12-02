import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Layers,
  Users,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryFilter,
  type SkillItem,
} from '../data/portfolioData';

function getCategoryIcon(category: SkillItem['category']) {
  switch (category) {
    case 'Programming':
      return Code2;
    case 'Web Development':
      return Globe;
    case 'AI & Data':
      return BrainCircuit;
    case 'Tools & Technologies':
      return Database;
    case 'Professional Skills':
      return Users;
    default:
      return Layers;
  }
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryFilter>('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">03. Capabilities</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
              Technical &amp; Professional Skills
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Core programming languages, web frameworks, AI &amp; data analysis tools, and collaborative practices.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[36px] text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isSelected
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <motion.div
                key={`${skill.category}-${skill.name}`}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#2563EB]" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[#0F172A] truncate">
                          {skill.name}
                        </h3>
                        <p className="text-xs text-slate-500 truncate">{skill.category}</p>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-medium text-slate-600 tabular-nums shrink-0">
                      {skill.level}%
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600">{skill.note}</p>
                </div>

                {/* Clean Progress Indicator */}
                <div
                  className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency ${skill.level} percent`}
                >
                  <div
                    className="h-full bg-[#2563EB] rounded-full transition-transform duration-300 origin-left"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
