import { Router, Request } from "express";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { prisma } from "../lib/prisma.js";
import { signToken } from "../middleware/auth.js";

const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID?.trim());

if (googleEnabled) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        callbackURL: process.env.GOOGLE_CALLBACK_URL || "http://localhost:3001/api/auth/google/callback",
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;
          const name = profile.displayName || profile.name?.givenName;
          const avatarUrl = profile.photos?.[0]?.value;
          if (!email) return done(new Error("No email from Google"), undefined);
          let user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: { accounts: { where: { provider: "google" } } },
          });
          if (user) {
            const account = user.accounts[0];
            if (!account) {
              await prisma.account.create({
                data: { userId: user.id, provider: "google", providerAccountId: profile.id },
              });
            }
          } else {
            const maxAccounts = Math.max(0, Number(process.env.MAX_ACCOUNTS) || 500);
            const userCount = await prisma.user.count();
            if (userCount >= maxAccounts) {
              return done(new Error("registration_full"), undefined);
            }
            user = await prisma.user.create({
              data: {
                email: email.toLowerCase(),
                name: name ?? null,
                avatarUrl: avatarUrl ?? null,
                accounts: {
                  create: { provider: "google", providerAccountId: profile.id },
                },
              },
              include: { accounts: true },
            });
          }
          done(null, user!);
        } catch (e) {
          done(e as Error, undefined);
        }
      }
    )
  );
}

export const googleAuthRouter = Router();

if (googleEnabled) {
  googleAuthRouter.get(
    "/",
    passport.authenticate("google", { scope: ["profile", "email"], session: false })
  );
  googleAuthRouter.get("/callback", (req: Request, res, next) => {
    passport.authenticate("google", { session: false }, (err: Error | null, user?: { id: string; email: string }) => {
      if (err?.message === "registration_full") {
        res.redirect(`${frontendUrl}/login?error=registration_full`);
        return;
      }
      if (err) {
        res.redirect(`${frontendUrl}/login?error=google`);
        return;
      }
      if (!user) {
        res.redirect(`${frontendUrl}/login?error=unknown`);
        return;
      }
      const token = signToken({ userId: user.id, email: user.email });
      res.redirect(`${frontendUrl}/auth/callback?token=${encodeURIComponent(token)}`);
    })(req, res, next);
  });
} else {
  googleAuthRouter.get("/", (_req, res) => res.status(503).json({ error: "Google login not configured" }));
  googleAuthRouter.get("/callback", (_req, res) => res.redirect(`${frontendUrl}/login?error=google-disabled`));
}
