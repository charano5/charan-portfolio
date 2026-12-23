import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { RESUME_DATA } from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

interface ContactSectionProps {
  onViewResume: () => void;
}

export function ContactSection({ onViewResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback safely ignored; mailto link remains directly accessible
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="07 // Communication Portal"
            title="Contact — Communication Portal"
            subtitle="Open to AI engineering internships, collaborative software projects, and research discussions."
            align="center"
          />
        </div>

        <div
          data-reveal
          className="cosmos-panel relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12"
        >
          {/* Controlled radial highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(255,183,50,0.34) 0%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(209,29,83,0.38) 0%, transparent 72%)',
            }}
          />

          {/* Final Inspiring Quote */}
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="font-display text-xl font-semibold leading-snug text-[#FFF8F0] sm:text-2xl md:text-3xl">
              &ldquo;{RESUME_DATA.contact.closingMessage}&rdquo;
            </p>
          </div>

          {/* Primary Action Bar */}
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={RESUME_DATA.contact.emailHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#FFB732] px-6 py-3 text-sm font-semibold text-[#040206] shadow-[0_0_26px_rgba(255,183,50,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FFCA5C]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Email Me</span>
            </a>

            <a
              href={RESUME_DATA.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#C4B2BA]/25 bg-[#040206]/85 px-6 py-3 text-sm font-semibold text-[#FFF8F0] transition-colors hover:border-[#FFB732]/60 hover:text-[#FFB732]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#C4B2BA]" aria-hidden="true" />
            </a>

            <a
              href={RESUME_DATA.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#C4B2BA]/25 bg-[#040206]/85 px-6 py-3 text-sm font-semibold text-[#FFF8F0] transition-colors hover:border-[#F2541B]/70 hover:text-[#FFB732]"
            >
              <Linkedin className="h-4 w-4 text-[#F2541B]" aria-hidden="true" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#C4B2BA]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onViewResume}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#D11D53]/50 bg-[#040206]/85 px-6 py-3 text-sm font-semibold text-[#FFF8F0] transition-colors hover:border-[#FFB732]/60 hover:text-[#FFB732]"
            >
              <FileText className="h-4 w-4 text-[#FFB732]" aria-hidden="true" />
              <span>View Resume</span>
            </button>
          </div>

          {/* Direct Channels Grid */}
          <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/80 p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FFB732]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-[#C4B2BA]/20 px-2.5 text-[11px] text-[#C4B2BA] transition-colors hover:border-[#FFB732]/50 hover:text-[#FFF8F0]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#FFB732]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={RESUME_DATA.contact.emailHref}
                className="mt-2.5 break-all text-sm font-medium text-[#FFF8F0] transition-colors hover:text-[#FFB732]"
              >
                {RESUME_DATA.contact.email}
              </a>
            </div>

            {/* GitHub Card */}
            <a
              href={RESUME_DATA.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/80 p-4 transition-colors hover:border-[#FFB732]/45"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#D11D53]">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </span>
              <span className="mt-2.5 break-all text-sm font-medium text-[#FFF8F0] transition-colors group-hover:text-[#FFB732]">
                {RESUME_DATA.contact.githubLabel}
              </span>
            </a>

            {/* LinkedIn Card */}
            <a
              href={RESUME_DATA.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/80 p-4 transition-colors hover:border-[#F2541B]/60"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F2541B]">
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </span>
              <span className="mt-2.5 break-all text-sm font-medium text-[#FFF8F0] transition-colors group-hover:text-[#FFB732]">
                {RESUME_DATA.contact.linkedinLabel}
              </span>
            </a>

            {/* Phone Card (from resume) */}
            <a
              href={RESUME_DATA.contact.phoneHref}
              className="group flex flex-col justify-between rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/80 p-4 transition-colors hover:border-[#FFB732]/45"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FFB732]">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Phone
              </span>
              <span className="mt-2.5 text-sm font-medium text-[#FFF8F0] transition-colors group-hover:text-[#FFB732]">
                {RESUME_DATA.contact.phone}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
