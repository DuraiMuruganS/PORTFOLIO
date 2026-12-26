import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { CardReveal } from '../components/CardReveal';
import { SectionHeading } from '../components/SectionHeading';
import { CERTIFICATIONS, type CertificationEntry } from '../data/certifications';

const CertificateModal = lazy(() =>
  import('../components/CertificateModal').then((mod) => ({ default: mod.CertificateModal })),
);

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(null);

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 bg-surface border-b border-chrome/14 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="06"
          label="Credentials"
          title="Certifications."
          subtitle="Click any entry to inspect the original certificate."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20 border-t border-chrome/14">
          {CERTIFICATIONS.map((cert, idx) => {
            const count = cert.certificates.length;
            return (
              <CardReveal
                key={cert.id}
                delay={(idx % 2) * 0.08 + Math.floor(idx / 2) * 0.04}
                variant="up"
                sweep
                className="border-b border-chrome/14"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group w-full py-7 flex items-start justify-between gap-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal/70 rounded-sm"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] mb-2">
                      <span className="text-signal font-bold tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-chrome/45">{cert.category}</span>
                      {count > 1 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-signal/12 border border-signal/35 text-signal font-bold tracking-[0.14em]">
                          <Layers className="w-2.5 h-2.5" />
                          {count} Certificates
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-signal group-active:text-signal transition-colors leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-chrome/55">
                      {cert.issuer}
                      {cert.period && (
                        <span className="text-chrome/35"> · {cert.period}</span>
                      )}
                    </p>
                  </div>

                  <span className="shrink-0 mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/40 group-hover:text-signal group-active:text-signal transition-colors">
                    <span className="hidden sm:inline">View</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </CardReveal>
            );
          })}
        </div>
      </div>

      {selectedCert && (
        <Suspense fallback={null}>
          <CertificateModal
            certification={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
