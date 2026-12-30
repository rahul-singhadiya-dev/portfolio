import { AlertCircle } from "lucide-react";

type FieldErrorProps = {
  id?: string;
  message?: string | readonly string[] | null;
};

export function FieldError({ id, message }: FieldErrorProps) {
  const text = Array.isArray(message) ? message[0] : message;
  if (!text) {
    return null;
  }

  return (
    <p
      id={id}
      role="alert"
      className="flex items-center gap-1.5 text-[13px] font-medium text-danger"
    >
      <AlertCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}
