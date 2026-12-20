import { useState, FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, AlertCircle } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolio';

type ProjectType = 'Website' | 'Application' | 'UI / Frontend' | 'Other';

interface FormState {
  name: string;
  email: string;
  projectType: ProjectType;
  description: string;
  budget: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  description?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  projectType: 'Website',
  description: '',
  budget: '',
};

interface ContactProps {
  onNavigate: (href: string) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = 'Please share a brief project description (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setCopiedBrief(false);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedSummary(null);
      return;
    }

    const summary = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project Type: ${form.projectType}`,
      form.budget.trim() ? `Budget Range: ${form.budget.trim()}` : null,
      `Description: ${form.description.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedSummary(summary);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopiedBrief(true);
    } catch {
      setCopiedBrief(false);
    }
  };

  const mailtoSubject = encodeURIComponent(`Project Enquiry — ${form.projectType}`);
  const mailtoBody = preparedSummary ? encodeURIComponent(preparedSummary) : '';

  return (
    <footer
      id="contact"
      className="bg-[#141414] text-[#F3F1EB] pt-20 pb-12 sm:pt-24 sm:pb-14 border-t border-[#F3F1EB]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Closing Top Composition: Massive "LET'S TALK. ->" + Rebalanced 3-Column Directory */}
        <div className="pb-14 sm:pb-20 border-b border-[#F3F1EB]/12">
          <a
            href={CONTACT_LINKS.emailHref}
            className="group inline-flex items-center gap-4 sm:gap-6"
          >
            <h2 className="font-condensed uppercase text-[clamp(3rem,11vw,9.5rem)] leading-[0.88] text-[#F3F1EB] group-hover:text-[#174BFF] transition-colors">
              LET&apos;S TALK.
            </h2>
            <ArrowRight className="w-10 h-10 sm:w-16 sm:h-16 text-[#F3F1EB] group-hover:text-[#174BFF] group-hover:translate-x-2 transition-all" />
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={CONTACT_LINKS.emailHref}
              className="inline-flex items-center gap-2.5 bg-[#174BFF] text-[#F3F1EB] px-5 py-3 font-mono-tech text-xs tracking-[0.12em] uppercase hover:bg-[#F3F1EB] hover:text-[#141414] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{CONTACT_LINKS.email}</span>
            </a>

            <button
              type="button"
              onClick={() => setShowEnquiryForm((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[#F3F1EB]/30 text-[#F3F1EB] px-5 py-3 font-mono-tech text-xs tracking-[0.12em] uppercase hover:border-[#F3F1EB] transition-colors cursor-pointer"
            >
              <span>{showEnquiryForm ? 'Hide Enquiry Form' : 'Open Project Enquiry Form'}</span>
            </button>
          </div>
        </div>

        {/* Balanced 3-Column Index: [ N ] Navigation | [ S ] Socials | [ C ] Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-12 py-12 sm:py-16">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.14em] text-[#858585] block mb-4">
              [ N ]
            </span>
            <ul className="space-y-2.5 text-sm text-[#F3F1EB]/85">
              {[
                { label: 'Work', href: '#work' },
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Experience', href: '#experience' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="hover:text-[#174BFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono-tech text-xs tracking-[0.14em] text-[#858585] block mb-4">
              [ S ]
            </span>
            <ul className="space-y-2.5 text-sm text-[#F3F1EB]/85">
              <li>
                <a
                  href={CONTACT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#174BFF] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#858585]" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#174BFF] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#858585]" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#174BFF] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-mono-tech text-xs tracking-[0.14em] text-[#858585] block mb-4">
              [ C ]
            </span>
            <div className="space-y-2.5 text-sm text-[#F3F1EB]/85">
              <p>P.A. College of Engineering</p>
              <a
                href={CONTACT_LINKS.emailHref}
                className="block hover:text-[#174BFF] transition-colors break-all"
              >
                {CONTACT_LINKS.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#858585] hover:text-[#F3F1EB] transition-colors cursor-pointer pt-1"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#174BFF]" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Project Enquiry Form */}
        {showEnquiryForm && (
          <div className="mb-16 border border-[#F3F1EB]/15 bg-[#0D0D0F] p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#F3F1EB]/12 pb-4">
                <span className="font-mono-tech text-xs tracking-[0.16em] uppercase">
                  PROJECT ENQUIRY
                </span>
                <span className="font-mono-tech text-[11px] text-[#858585]">
                  SENDS VIA EMAIL CLIENT OR COPY BRIEF
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#858585] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full bg-[#141414] border border-[#F3F1EB]/20 px-4 py-3 text-sm text-[#F3F1EB] focus:outline-none focus:border-[#174BFF]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono-tech text-[11px] text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#858585] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full bg-[#141414] border border-[#F3F1EB]/20 px-4 py-3 text-sm text-[#F3F1EB] focus:outline-none focus:border-[#174BFF]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono-tech text-[11px] text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#858585] mb-2">
                    Project Type *
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Website', 'Application', 'UI / Frontend', 'Other'] as ProjectType[]).map(
                      (type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, projectType: type })}
                          className={`px-3 py-2.5 font-mono-tech text-[11px] uppercase border text-left transition-colors cursor-pointer ${
                            form.projectType === type
                              ? 'bg-[#174BFF] border-[#174BFF] text-[#F3F1EB]'
                              : 'bg-[#141414] border-[#F3F1EB]/20 text-[#F3F1EB]/80'
                          }`}
                        >
                          {type}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-budget"
                    className="block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#858585] mb-2"
                  >
                    Budget Range (Optional)
                  </label>
                  <input
                    id="enquiry-budget"
                    type="text"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="e.g. Flexible / Discussing scope"
                    className="w-full bg-[#141414] border border-[#F3F1EB]/20 px-4 py-3 text-sm text-[#F3F1EB] focus:outline-none focus:border-[#174BFF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-description"
                  className="block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#858585] mb-2"
                >
                  Project Description *
                </label>
                <textarea
                  id="enquiry-description"
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Briefly describe what you want to build..."
                  aria-invalid={Boolean(errors.description)}
                  className="w-full bg-[#141414] border border-[#F3F1EB]/20 px-4 py-3 text-sm text-[#F3F1EB] focus:outline-none focus:border-[#174BFF] resize-y"
                />
                {errors.description && (
                  <p className="mt-1.5 font-mono-tech text-[11px] text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#174BFF] text-[#F3F1EB] px-6 py-3 font-mono-tech text-xs tracking-[0.14em] uppercase hover:bg-[#F3F1EB] hover:text-[#141414] transition-colors cursor-pointer"
              >
                <span>Prepare Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {preparedSummary && (
                <div role="status" className="border border-[#174BFF] bg-[#174BFF]/10 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.14em]">
                      Enquiry Ready
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${CONTACT_LINKS.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                        className="inline-flex items-center gap-1.5 bg-[#174BFF] text-[#F3F1EB] px-3 py-1.5 font-mono-tech text-[11px] uppercase"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 border border-[#F3F1EB]/30 px-3 py-1.5 font-mono-tech text-[11px] uppercase cursor-pointer"
                      >
                        {copiedBrief ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedBrief ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                  <pre className="bg-[#141414] p-3 font-mono-tech text-xs text-[#F3F1EB]/90 whitespace-pre-wrap">
                    {preparedSummary}
                  </pre>
                </div>
              )}
            </form>
          </div>
        )}

      </div>
    </footer>
  );
}
