import { z } from "zod";

export const socialPlatformSchema = z.enum(["EMAIL", "GITHUB", "LINKEDIN", "X"]);

export const upsertLinkSchema = z
  .object({
    id: z.string().trim().min(1).optional(),
    platform: socialPlatformSchema,
    url: z.string().trim().min(1, "Enter a URL or email address."),
    handle: z.string().trim().min(1, "Enter a display handle.").max(100),
    visible: z.boolean().default(true),
  })
  .superRefine((data, ctx) => {
    if (data.platform === "EMAIL") {
      const emailCheck = z.string().email().safeParse(data.url);
      if (!emailCheck.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Enter a valid email address.",
          path: ["url"],
        });
      }
      return;
    }

    const urlCheck = z
      .string()
      .url()
      .refine((v) => v.startsWith("https://"))
      .safeParse(data.url);
    if (!urlCheck.success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a full link starting with https://",
        path: ["url"],
      });
    }
  });

export type UpsertLinkInput = z.infer<typeof upsertLinkSchema>;
