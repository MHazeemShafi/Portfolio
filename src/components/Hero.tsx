import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PERSONAL_INFO } from '../data/portfolio';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-name-word', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.12,
      }).from(
        '.hero-portrait-stage',
        {
          opacity: 0,
          duration: 0.85,
        },
        '-=0.7'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] md:min-h-screen overflow-hidden flex flex-col justify-between pt-20 pb-0 md:pt-24 md:pb-12 select-none bg-[radial-gradient(circle_at_50%_58%,#0D38D8_0%,#072285_48%,#001C52_100%)] md:bg-[#001C52] md:bg-none"
    >
      <h1 className="sr-only">
        Hazeem Shafi — Computer Science Engineering Student &amp; Software Developer
      </h1>

      {/* Mobile-First Editorial Header (hidden on md+ where split diagonal typography is used) */}
      <div className="md:hidden relative z-10 px-5 pt-3 space-y-2 text-center">
        <div aria-hidden="true" className="overflow-hidden">
          <span className="hero-name-word block font-condensed uppercase text-[#F3F1EB] leading-[0.88] text-[clamp(3.25rem,15vw,4.75rem)]">
            {PERSONAL_INFO.firstName} {PERSONAL_INFO.lastName}
          </span>
        </div>
        <p className="font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[#F3F1EB]/85 max-w-xs mx-auto leading-relaxed">
          {PERSONAL_INFO.roleLine}
        </p>
      </div>

      {/* Desktop Split Diagonal Top-Left First Name */}
      <div className="hidden md:block relative z-10 max-w-[1440px] w-full mx-auto px-8 lg:px-12 pt-4 pointer-events-none">
        <div aria-hidden="true" className="overflow-hidden">
          <span className="hero-name-word block font-condensed uppercase text-[#F3F1EB] leading-[0.86] text-[clamp(5.5rem,12vw,11rem)]">
            {PERSONAL_INFO.firstName}
          </span>
        </div>
      </div>

      {/* Portrait Stage: Seamless Vertical Cutout on Mobile | Full-Bleed 16:9 Static Portrait on Desktop */}
      <div className="hero-portrait-stage relative md:absolute md:inset-0 flex items-end justify-center pointer-events-none mt-auto md:my-0">
        {/* Mobile Portrait (transparent cutout, zero rectangular box, anchored flush to bottom) */}
        <div className="md:hidden relative mx-auto w-[86vw] max-w-[360px] aspect-[743/1024]">
          <img
            src={PERSONAL_INFO.cutout}
            alt="Hazeem Shafi — Computer Science Engineering student and software developer"
            draggable={false}
            className="w-full h-full object-contain object-bottom"
          />
        </div>

        {/* Desktop Portrait (unchanged full-bleed hero-wide.jpg) */}
        <div className="hidden md:block relative w-full h-full overflow-hidden">
          <img
            src={PERSONAL_INFO.portrait}
            alt="Hazeem Shafi — Computer Science Engineering student and software developer"
            draggable={false}
            className="w-full h-full object-cover object-[center_bottom]"
          />
        </div>
      </div>

      {/* Desktop Bottom Row: Role Left & Last Name Right */}
      <div className="hidden md:flex relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-2 flex-row items-end justify-between gap-6 pointer-events-none">
        <div className="pointer-events-auto flex flex-col items-start gap-3">
          <p className="font-mono-tech text-xs tracking-[0.1em] uppercase text-[#F3F1EB]/90 max-w-sm leading-relaxed">
            {PERSONAL_INFO.roleLine}
          </p>
        </div>

        <div aria-hidden="true" className="overflow-hidden self-end">
          <span className="hero-name-word block font-condensed uppercase text-[#F3F1EB] leading-[0.86] text-[clamp(5.5rem,12vw,11rem)] text-right">
            {PERSONAL_INFO.lastName}
          </span>
        </div>
      </div>
    </section>
  );
}
