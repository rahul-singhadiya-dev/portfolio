import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { UserRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isAllowlistedOwner } from "@/lib/auth-helpers";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
  },
  rateLimit: {
    enabled: true,
    storage: "database",
    customRules: {
      "/sign-in/email": {
        window: 300,
        max: 5,
      },
    },
  },
  socialProviders:
    process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? {
          github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
          },
        }
      : undefined,
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        input: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const isOwner = isAllowlistedOwner({ email: user.email });
          return {
            data: {
              ...user,
              role: isOwner ? UserRole.ADMIN : null,
            },
          };
        },
      },
    },
    account: {
      create: {
        after: async (account) => {
          if (
            account.providerId === "github" &&
            isAllowlistedOwner({ githubAccountId: account.accountId })
          ) {
            await prisma.user.update({
              where: { id: account.userId },
              data: { role: UserRole.ADMIN },
            });
          }
        },
      },
    },
  },
  plugins: [nextCookies()],
});
