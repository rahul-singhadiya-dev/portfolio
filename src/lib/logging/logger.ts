export type LogContext = {
  requestId?: string;
  route?: string;
  userId?: string;
  code?: string;
  err?: unknown;
  meta?: Record<string, string | number | boolean | null>;
};

export const logger = {
  warn(message: string, context: LogContext = {}): void {
    console.warn({ level: "warn", message, ...context });
  },
  error(message: string, context: LogContext = {}): void {
    console.error({ level: "error", message, ...context });
  },
};
