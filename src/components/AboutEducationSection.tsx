import { motion, useReducedMotion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, INTERESTS, PROFILE } from '../data/portfolioData';

export default function AboutEducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* About Me & Interests */}
      <section id="about" className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-sm font-semibold text-[#2563EB]">01. About Me</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                Driven by curiosity, grounded in engineering.
              </h2>
              <p
                style={{ fontFamily: 'var(--font-serif-editorial)' }}
                className="mt-4 text-lg italic text-slate-500"
              >
                Exploring artificial intelligence, data, and purposeful software design.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              <p className="text-base sm:text-[17px] leading-[1.75] text-slate-700">
                {PROFILE.aboutBio}
              </p>

              <div className="pt-6 border-t border-slate-200">
                <h3 className="font-display text-lg font-semibold text-[#0F172A] mb-5">
                  Areas of Interest
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {INTERESTS.map((interest, idx) => (
                    <div key={interest.title} className="pb-4 border-b border-slate-200/70">
                      <p className="text-xs font-mono text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-[#0F172A]">{interest.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{interest.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
      <section id="education" className="py-16 lg:py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#2563EB]">02. Education &amp; Milestones</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
              Academic Foundation
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Formal academic training in Artificial Intelligence, Machine Learning, and analytical sciences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span>{edu.period}</span>
                    <span className="font-semibold text-[#2563EB]">{edu.status}</span>
                  </div>

                  <div className="mt-5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0F172A] leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-slate-700">{edu.institution}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{edu.summary}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Achievements & Highlights */}
          <div className="mt-12 pt-10 border-t border-slate-200">
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-5 h-5 text-[#2563EB]" />
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Key Highlights &amp; Achievements
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/90"
                >
                  <p className="text-xs font-mono text-slate-500 tabular-nums">{item.year}</p>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-[#0F172A]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
