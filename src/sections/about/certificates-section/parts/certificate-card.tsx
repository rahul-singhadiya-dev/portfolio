import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PublicCertificate } from "@/types/portfolio.types";

type CertificateCardProps = {
  certificate: PublicCertificate;
};

const ISSUED_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function CertificateCard({ certificate }: CertificateCardProps) {
  const issuedDate = ISSUED_FORMATTER.format(new Date(certificate.issuedOn));

  return (
    <Card variant="tinted" className="bg-background p-5 sm:p-6">
      {certificate.imageUrl ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-surface">
          <Image
            src={certificate.imageUrl}
            alt={`${certificate.title} certificate`}
            fill
            sizes="(max-width: 639px) 100vw, 342px"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-1">
        <h3 className="font-display text-[18px] leading-[1.3] font-semibold text-text-primary">
          {certificate.title}
        </h3>
        <p className="text-[13px] text-text-secondary">
          {`${certificate.issuer}, ${issuedDate}`}
        </p>
      </div>

      {certificate.credentialUrl ? (
        <div className="pt-1">
          <Button asChild variant="outline" size="sm">
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${certificate.title} certificate (opens in a new tab)`}
            >
              Verify certificate
              <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </Button>
        </div>
      ) : null}
    </Card>
  );
}
