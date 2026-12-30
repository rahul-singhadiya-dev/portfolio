"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createCertificateAction } from "@/actions/about/create-certificate.action";
import { updateCertificateAction } from "@/actions/about/update-certificate.action";
import { FieldError } from "@/components/feedback/field-error";
import { ImageUploader } from "@/components/shared/admin/image-uploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type CertificateFormValues = {
  id?: string;
  title: string;
  issuer: string;
  issuedOn: string;
  credentialUrl: string;
  imageUrl: string | null;
  imagePublicId: string | null;
};

export function CertificateForm({
  initialValues,
  onSaved,
}: {
  initialValues: CertificateFormValues;
  onSaved: () => void;
}) {
  const [values, setValues] = useState<CertificateFormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const payload = {
      ...(values.id ? { id: values.id } : {}),
      title: values.title,
      issuer: values.issuer,
      issuedOn: values.issuedOn,
      credentialUrl: values.credentialUrl || null,
      imageUrl: values.imageUrl,
      imagePublicId: values.imagePublicId,
    };

    startTransition(async () => {
      const result = values.id
        ? await updateCertificateAction(payload)
        : await createCertificateAction(payload);
      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }
      toast.success(values.id ? "Certificate updated" : "Certificate added");
      onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cert-title">Title</Label>
        <Input
          id="cert-title"
          value={values.title}
          onChange={(e) => setValues({ ...values, title: e.target.value })}
        />
        <FieldError message={fieldErrors.title} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cert-issuer">Issuer</Label>
        <Input
          id="cert-issuer"
          value={values.issuer}
          onChange={(e) => setValues({ ...values, issuer: e.target.value })}
        />
        <FieldError message={fieldErrors.issuer} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cert-date">Issued on</Label>
        <Input
          id="cert-date"
          type="date"
          value={values.issuedOn}
          onChange={(e) => setValues({ ...values, issuedOn: e.target.value })}
        />
        <FieldError message={fieldErrors.issuedOn} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cert-url">Credential URL (optional)</Label>
        <Input
          id="cert-url"
          type="url"
          value={values.credentialUrl}
          onChange={(e) => setValues({ ...values, credentialUrl: e.target.value })}
        />
        <FieldError message={fieldErrors.credentialUrl} />
      </div>
      <ImageUploader
        id="cert-image-upload"
        label="Certificate image (optional)"
        purpose="certificate"
        onUploaded={(asset) => {
          setValues((curr) => ({
            ...curr,
            imageUrl: asset.url,
            imagePublicId: asset.publicId,
          }));
          toast.success("Image uploaded. Save certificate to apply.");
        }}
      />
      <FieldError message={error} />
      <Button type="submit" variant="primary" size="md" disabled={pending}>
        {pending ? "Saving" : values.id ? "Save certificate" : "Add certificate"}
      </Button>
    </form>
  );
}
