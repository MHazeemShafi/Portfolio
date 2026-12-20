import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  const toggleExpand = (idx: number) => {
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="experience"
      className="bg-[#141414] text-[#F3F1EB] py-20 sm:py-24 lg:py-28 border-t border-[#F3F1EB]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Section Label */}
          <div className="lg:col-span-3 space-y-2">
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#858585] block">
              &bull; EXPERIENCE
            </span>
            <p className="text-sm text-[#858585] max-w-xs leading-relaxed">
              Hackathons, pitch competitions, and technical workshops.
            </p>
          </div>

          {/* Right Coherent Interactive Editorial List */}
          <div className="lg:col-span-9 border-t border-[#F3F1EB]/12">
            {EXPERIENCE.map((item, idx) => {
              const isExpanded = expandedIdx === idx;

              return (
                <div
                  key={item.number}
                  className={`border-b transition-colors ${
                    isExpanded ? 'border-[#174BFF]' : 'border-[#F3F1EB]/12'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(idx)}
                    aria-expanded={isExpanded}
                    className="w-full text-left py-6 sm:py-7 flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                      <span
                        className={`font-condensed uppercase leading-[0.98] text-[clamp(2rem,4vw,3.5rem)] transition-colors ${
                          isExpanded
                            ? 'text-[#F3F1EB]'
                            : 'text-[#F3F1EB]/80 group-hover:text-[#F3F1EB]'
                        }`}
                      >
                        {isExpanded ? `— ${item.title}` : item.title}
                      </span>

                      <div className="flex items-center gap-3 font-mono-tech text-xs text-[#858585]">
                        <span>{item.category}</span>
                        <span>&middot;</span>
                        <span>{item.yearOrTag}</span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#858585] transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#174BFF]' : 'group-hover:text-[#F3F1EB]'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 space-y-4">
                          <p className="text-base sm:text-lg text-[#F3F1EB]/85 leading-relaxed max-w-3xl">
                            {item.summary}
                          </p>

                          {(item.role || item.project) && (
                            <div className="flex flex-wrap gap-2.5">
                              {item.role && (
                                <span className="font-mono-tech text-xs uppercase tracking-[0.1em] border border-[#F3F1EB]/20 px-3 py-1 text-[#F3F1EB]/90">
                                  Role: {item.role}
                                </span>
                              )}
                              {item.project && (
                                <span className="font-mono-tech text-xs uppercase tracking-[0.1em] border border-[#174BFF] bg-[#174BFF]/12 px-3 py-1 text-[#F3F1EB]">
                                  Project: {item.project}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
