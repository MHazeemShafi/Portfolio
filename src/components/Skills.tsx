import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const visibleGroups =
    activeCategory === 'ALL'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeCategory);

  return (
    <section
      id="skills"
      className="bg-[#141414] text-[#F3F1EB] py-20 sm:py-24 lg:py-28 border-t border-[#F3F1EB]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Section Label */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#858585]">
              &bull; TECHNICAL SKILLS
            </span>
          </div>

          {/* Right Editorial Stack & Filter Strip */}
          <div className="lg:col-span-9 space-y-8">
            <p className="text-xl sm:text-2xl text-[#F3F1EB]/90 leading-[1.42] max-w-3xl">
              Tools and technologies I use across web platforms, desktop applications, and computer
              vision systems.
            </p>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {['ALL', ...SKILL_GROUPS.map((g) => g.category)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  data-cursor-label="Filter"
                  className={`cursor-target font-mono-tech text-xs tracking-[0.12em] uppercase px-3.5 py-2 border transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#174BFF] border-[#174BFF] text-[#F3F1EB]'
                      : 'border-[#F3F1EB]/20 text-[#858585] hover:text-[#F3F1EB] hover:border-[#F3F1EB]/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Category Rows */}
            <div className="divide-y divide-[#F3F1EB]/12 border-t border-b border-[#F3F1EB]/12">
              {visibleGroups.map((group) => (
                <div
                  key={group.category}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-4 font-mono-tech text-xs tracking-[0.14em] text-[#858585]">
                    {group.category}
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-x-6 gap-y-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="font-display font-medium text-lg sm:text-xl text-[#F3F1EB] hover:text-[#174BFF] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
