import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_INFO } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#141414] text-[#F3F1EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Section Label */}
          <div className="lg:col-span-3 about-stagger">
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#858585]">
              &bull; ABOUT ME
            </span>
          </div>

          {/* Right Editorial Bio + 3-Column Education Row */}
          <div className="lg:col-span-9 space-y-10">
            <div className="about-stagger space-y-5 max-w-4xl">
              {PERSONAL_INFO.bioParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-xl sm:text-2xl lg:text-[26px] text-[#F3F1EB]/92 leading-[1.42] font-normal"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-stagger grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#F3F1EB]/12">
              {PERSONAL_INFO.education.map((edu) => (
                <div key={edu.institution} className="space-y-1.5">
                  <div className="font-condensed text-3xl sm:text-4xl text-[#F3F1EB] leading-none">
                    {edu.period}
                  </div>
                  <div className="text-base font-medium text-[#F3F1EB]/95">{edu.institution}</div>
                  <div className="text-sm text-[#858585]">{edu.program}</div>
                </div>
              ))}

              <div className="space-y-1.5">
                <div className="font-condensed text-3xl sm:text-4xl text-[#F3F1EB] leading-none">
                  FOCUS
                </div>
                <div className="text-base font-medium text-[#F3F1EB]/95">Core Interests</div>
                <div className="text-sm text-[#858585]">Software, AI/ML &amp; Web Apps</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
