export type ActionErrorPayload = {
  code:
    | "VALIDATION"
    | "UNAUTHENTICATED"
    | "FORBIDDEN"
    | "NOT_FOUND"
    | "CONFLICT"
    | "RATE_LIMITED"
    | "INTERNAL"
    | "UNAVAILABLE";
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: ActionErrorPayload };
