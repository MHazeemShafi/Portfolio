import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

interface ServicesProps {
  onDiscussProject: () => void;
}

export function Services({ onDiscussProject }: ServicesProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="services"
      className="bg-[#0E0E10] text-[#F3F1EB] py-16 sm:py-24 lg:py-28 border-t border-[#F3F1EB]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Section Label + Intro */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#858585] block">
              &bull; SERVICES
            </span>
            <p className="text-sm sm:text-base text-[#F3F1EB]/75 leading-relaxed">
              Available for custom website development, application interfaces, and interactive
              digital experiences.
            </p>
            <button
              type="button"
              onClick={onDiscussProject}
              data-cursor-label="Enquire"
              className="cursor-target inline-flex items-center gap-2 bg-[#174BFF] text-[#F3F1EB] px-4 py-2.5 font-mono-tech text-xs tracking-[0.12em] uppercase hover:bg-[#F3F1EB] hover:text-[#141414] transition-colors cursor-pointer"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Editorial Service Grid */}
          <div className="lg:col-span-9 space-y-6">
            <h2 className="font-condensed uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95] text-[#F3F1EB]">
              WHAT I CAN BUILD FOR YOU.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {SERVICES.map((srv, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <div
                    key={srv.number}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`p-6 sm:p-7 border transition-colors flex flex-col justify-between gap-6 cursor-pointer ${
                      isActive
                        ? 'border-[#174BFF] bg-[#174BFF]/10'
                        : 'border-[#F3F1EB]/15 bg-[#141414] hover:border-[#F3F1EB]/40'
                    }`}
                  >
                    <div className="space-y-3">
                      <h3 className="font-condensed uppercase text-3xl sm:text-4xl leading-[0.95] text-[#F3F1EB]">
                        {srv.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#F3F1EB]/80 leading-relaxed">
                        {srv.tagline}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[#F3F1EB]/12 pt-4 font-mono-tech text-xs text-[#F3F1EB]/80">
                      {srv.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-[#174BFF] mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
