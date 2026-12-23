import { Suspense, lazy, useState } from 'react';
import { Calendar, ExternalLink, Maximize2, ShieldCheck, Star } from 'lucide-react';
import { RESUME_DATA, type CertificationEntry } from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

const CertificateModal = lazy(() =>
  import('../modals/CertificateModal').then((mod) => ({ default: mod.CertificateModal })),
);

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(
    null,
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div data-reveal>
          <SectionHeading
            id="certifications-heading"
            eyebrow="06 // Achievement Stars"
            title="Certifications — Achievement Stars"
            subtitle="Verified foundational AI credentials completed across leading artificial intelligence organizations."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RESUME_DATA.certifications.map((cert, index) => (
            <article
              key={cert.id}
              data-reveal
              className="cosmos-panel cosmos-panel-interactive group relative flex flex-col justify-between overflow-hidden rounded-3xl"
            >
              {/* Card Top Strip + Unobstructed Certificate Preview */}
              <div className="border-b border-[#C4B2BA]/15 bg-[#040206] p-3">
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B2BA]/25 bg-[#120912] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C4B2BA]">
                    <Star
                      className="h-3 w-3"
                      style={{ color: cert.accent }}
                      aria-hidden="true"
                    />
                    Star 0{index + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Inspect ${cert.title} certificate`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B2BA]/25 bg-[#120912] px-2.5 py-1 font-mono text-[10px] font-medium text-[#C4B2BA] transition-colors hover:border-[#FFB732]/60 hover:text-[#FFB732]"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Inspect</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`View full certificate for ${cert.title}`}
                  className="block w-full overflow-hidden rounded-2xl bg-[#120912] focus-visible:outline-none"
                >
                  <img
                    src={cert.imageSrc}
                    srcSet={cert.imageSrcSet}
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px"
                    alt={cert.imageAlt}
                    width={cert.imageWidth}
                    height={cert.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              </div>

              {/* Certificate Metadata */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold text-[#FFF8F0]"
                      style={{
                        borderColor: `${cert.accent}45`,
                        backgroundColor: 'rgba(4, 2, 6, 0.85)',
                      }}
                    >
                      <ShieldCheck
                        className="h-3.5 w-3.5"
                        style={{ color: cert.accent }}
                        aria-hidden="true"
                      />
                      {cert.issuedBy ?? cert.issuer}
                    </span>

                    {cert.issuedDate && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B2BA]">
                        <Calendar className="h-3 w-3 text-[#FFB732]" aria-hidden="true" />
                        {cert.issuedDate}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#FFF8F0] sm:text-xl">
                    {cert.title}
                  </h3>

                  {cert.subtitle && (
                    <p className="mt-1.5 text-sm text-[#C4B2BA]">{cert.subtitle}</p>
                  )}

                  {cert.certificateId && (
                    <p className="mt-2 font-mono text-[11px] text-[#C4B2BA]">
                      Certificate ID: {cert.certificateId}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#C4B2BA]/15 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full border border-[#FFB732]/45 bg-[#040206]/90 px-4 py-2 text-xs font-semibold text-[#FFB732] transition-colors hover:bg-[#FFB732] hover:text-[#040206] sm:text-sm"
                  >
                    <span>View Certificate</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#C4B2BA]/25 bg-[#040206]/90 px-4 py-2 text-xs font-medium text-[#FFF8F0] transition-colors hover:border-[#FFB732]/55 hover:text-[#FFB732] sm:text-sm"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Suspense fallback={null}>
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      </Suspense>
    </section>
  );
}
