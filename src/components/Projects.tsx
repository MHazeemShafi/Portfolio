import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);

  const activeProject = PROJECTS[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
    }
  };

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailProject(null);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  return (
    <section
      id="work"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Projects"
      className="bg-[#141414] text-[#F3F1EB] py-16 sm:py-24 lg:py-28 border-t border-[#F3F1EB]/10 outline-none"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row: Left "• PROJECTS" + Quick Switch | Right Prev/Next */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center mb-8 sm:mb-12">
          <div className="lg:col-span-7 flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#858585] shrink-0">
              &bull; PROJECTS
            </span>

            <div className="flex flex-wrap gap-2">
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-target font-mono-tech text-xs tracking-[0.1em] uppercase px-3 py-1.5 border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#174BFF] border-[#174BFF] text-[#F3F1EB]'
                        : 'border-[#F3F1EB]/20 text-[#858585] hover:text-[#F3F1EB] hover:border-[#F3F1EB]/50'
                    }`}
                    data-cursor-label="Select"
                  >
                    {project.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 hidden sm:flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1))
              }
              aria-label="Previous project"
              className="w-10 h-10 border border-[#F3F1EB]/20 flex items-center justify-center hover:border-[#174BFF] hover:bg-[#174BFF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1))
              }
              aria-label="Next project"
              className="w-10 h-10 border border-[#F3F1EB]/20 flex items-center justify-center hover:border-[#174BFF] hover:bg-[#174BFF] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Project Plate */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-[#0B0B0D] border border-[#F3F1EB]/15 p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden"
              >
                <div aria-hidden="true" className="absolute top-0 left-0 w-full h-1 bg-[#174BFF]" />

                <div>
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#174BFF] block mb-2">
                    {activeProject.category}
                  </span>
                  <h2 className="font-condensed uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[#F3F1EB]">
                    {activeProject.title}
                  </h2>
                </div>

                <div className="my-6 sm:my-8 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-b border-[#F3F1EB]/12 py-5 sm:py-6">
                  {activeProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#F3F1EB]/88"
                    >
                      <span className="w-1.5 h-1.5 bg-[#174BFF] mt-2 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 font-mono-tech text-xs text-[#858585]">
                  <span>{activeProject.plateNote}</span>
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F3F1EB] hover:text-[#174BFF] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>{activeProject.repoUrl.replace('https://github.com/', '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Description, Tech Stack & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeProject.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-3">
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#858585] block">
                    OVERVIEW
                  </span>
                  <p className="text-base sm:text-xl text-[#F3F1EB]/90 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#F3F1EB]/12">
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#858585] block">
                    TECHNOLOGY STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-xs border border-[#F3F1EB]/20 px-3 py-1.5 text-[#F3F1EB]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[#F3F1EB]/12">
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="GitHub"
                className="cursor-target inline-flex items-center gap-2 bg-[#174BFF] text-[#F3F1EB] px-5 py-3 font-mono-tech text-xs tracking-[0.12em] uppercase hover:bg-[#F3F1EB] hover:text-[#141414] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setDetailProject(activeProject)}
                data-cursor-label="Open"
                className="cursor-target inline-flex items-center gap-2 border border-[#F3F1EB]/30 text-[#F3F1EB] px-5 py-3 font-mono-tech text-xs tracking-[0.12em] uppercase hover:border-[#F3F1EB] transition-colors cursor-pointer"
              >
                <span>Project Dossier</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Project Detail Dossier Modal */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-50 bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="w-full max-w-3xl bg-[#141414] border border-[#F3F1EB]/20 p-6 sm:p-10 text-[#F3F1EB] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#F3F1EB]/12 pb-4 mb-6">
                <span className="font-mono-tech text-xs tracking-[0.16em] text-[#174BFF]">
                  {detailProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  aria-label="Close project details"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase border border-[#F3F1EB]/25 px-3 py-1.5 hover:bg-[#F3F1EB] hover:text-[#141414] transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 id="project-modal-title" className="font-condensed text-4xl sm:text-5xl uppercase mb-3">
                {detailProject.title}
              </h3>
              <p className="text-base sm:text-lg text-[#F3F1EB]/85 leading-relaxed mb-6">
                {detailProject.description}
              </p>

              <div className="space-y-4 border-t border-[#F3F1EB]/12 pt-5 mb-6">
                <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#858585] block">
                  HIGHLIGHTS
                </span>
                <ul className="space-y-2 text-sm sm:text-base text-[#F3F1EB]/85">
                  {detailProject.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="text-[#174BFF]">/</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F1EB]/12 pt-5">
                <div className="flex flex-wrap gap-2">
                  {detailProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-xs border border-[#F3F1EB]/20 px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={detailProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#174BFF] text-[#F3F1EB] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.12em] hover:bg-[#F3F1EB] hover:text-[#141414] transition-colors"
                >
                  <span>Open Repository</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
