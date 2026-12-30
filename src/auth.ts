import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import { verifyPassword } from "@/lib/auth/password";
import { getEnv } from "@/lib/config/env";
import { prisma } from "@/lib/db/client";
import { signInSchema } from "@/lib/schemas/auth/sign-in";

const env = getEnv();

export function isAllowedGitHubAdminId(providerAccountId: string | undefined): boolean {
  const allowedId = env.ADMIN_GITHUB_ID?.trim();
  if (!allowedId || !providerAccountId) {
    return false;
  }
  return providerAccountId === allowedId;
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  secret: env.AUTH_SECRET,
  trustHost: true,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24, // 24 hours
  },
  pages: {
    signIn: "/sign-in",
    error: "/access-denied",
  },
  providers: [
    ...(env.AUTH_GITHUB_ID && env.AUTH_GITHUB_SECRET
      ? [
          GitHub({
            clientId: env.AUTH_GITHUB_ID,
            clientSecret: env.AUTH_GITHUB_SECRET,
          }),
        ]
      : []),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(rawCredentials) {
        const record =
          rawCredentials && typeof rawCredentials === "object"
            ? (rawCredentials as Record<string, unknown>)
            : null;
        const parsed = signInSchema.safeParse({
          email: record?.email,
          password: record?.password,
        });
        if (!parsed.success) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
          select: {
            id: true,
            email: true,
            passwordHash: true,
            role: true,
          },
        });

        const passwordOk = await verifyPassword(
          parsed.data.password,
          user?.passwordHash ?? null,
        );
        if (!user || !passwordOk || user.role !== "ADMIN") {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ account }) {
      if (account?.provider === "github") {
        if (!isAllowedGitHubAdminId(account.providerAccountId)) {
          return "/access-denied";
        }
        return true;
      }
      return account?.provider === "credentials";
    },
    async jwt({ token, user, account }) {
      if (user && user.id) {
        token.id = user.id;
        token.role = "ADMIN";
      } else if (account?.provider === "github" && isAllowedGitHubAdminId(account.providerAccountId)) {
        const admin = await prisma.user.findFirst({
          where: { role: "ADMIN" },
          select: { id: true, email: true, role: true },
        });
        if (admin) {
          token.id = admin.id;
          token.email = admin.email;
          token.role = admin.role;
        }
      }
      return token;
    },
    session({ session, token }) {
      if (token.id && token.role === "ADMIN") {
        session.user.id = token.id;
        session.user.email = typeof token.email === "string" ? token.email : session.user.email;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
