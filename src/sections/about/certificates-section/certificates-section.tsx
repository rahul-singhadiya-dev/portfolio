import { SectionHeading } from "@/components/shared/content/section-heading";
import { CertificateCard } from "@/sections/about/certificates-section/parts/certificate-card";
import type { PublicCertificate } from "@/types/portfolio.types";

type CertificatesSectionProps = {
  heading: string;
  certificates: readonly PublicCertificate[];
};

export function CertificatesSection({
  heading,
  certificates,
}: CertificatesSectionProps) {
  if (certificates.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="certificates-heading"
      className="bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="certificates-heading" title={heading} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {certificates.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>
      </div>
    </section>
  );
}
