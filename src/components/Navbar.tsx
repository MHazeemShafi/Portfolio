import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
];

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-[#141414]/92 backdrop-blur-md border-b border-[#F3F1EB]/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`cursor-target text-sm tracking-[0.01em] transition-colors ${
                  idx === 0
                    ? 'text-[#F3F1EB] underline underline-offset-4 decoration-[#F3F1EB]/80'
                    : 'text-[#F3F1EB]/75 hover:text-[#F3F1EB]'
                }`}
                data-cursor-label={item.label}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Leftmost Monogram */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="md:hidden font-condensed text-2xl tracking-wide text-[#F3F1EB]"
          >
            MH
          </a>

          {/* Right Contact CTA & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              data-cursor-label="Contact"
              className="cursor-target hidden md:inline-flex items-center gap-3 text-sm text-[#F3F1EB] group"
            >
              <span className="group-hover:opacity-80 transition-opacity">Contact Me</span>
              <span className="w-8 h-8 rounded-full border border-[#F3F1EB]/40 flex items-center justify-center group-hover:bg-[#F3F1EB] group-hover:text-[#141414] transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#F3F1EB] border border-[#F3F1EB]/35 px-3.5 py-2 min-h-[40px]"
            >
              <span>Menu</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#141414] text-[#F3F1EB] flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F3F1EB]/15 pb-4">
              <span className="font-mono-tech text-xs tracking-[0.16em] text-[#858585]">
                NAVIGATION
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase border border-[#F3F1EB]/30 px-3.5 py-2 min-h-[40px]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 my-auto">
              {[...NAV_LINKS, { label: 'Contact', href: '#contact' }].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="border-b border-[#F3F1EB]/10 py-3.5 font-condensed text-4xl uppercase text-[#F3F1EB] hover:text-[#174BFF] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#858585]">
              CSE STUDENT · SOFTWARE DEVELOPER
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
