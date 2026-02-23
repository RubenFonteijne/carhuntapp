import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { signToken } from "../middleware/auth.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";
import { validateUsername } from "../lib/username.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { email, password, username: rawUsername } = req.body as { email?: string; password?: string; username?: string };
  if (!email || !password || typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ error: "Email and password required" });
    return;
  }
  if (!rawUsername || typeof rawUsername !== "string") {
    res.status(400).json({ error: "Username is required" });
    return;
  }
  const usernameResult = validateUsername(rawUsername);
  if (!usernameResult.ok) {
    res.status(400).json({ error: usernameResult.error });
    return;
  }
  const username = usernameResult.value;
  const [existingEmail, existingUsername] = await Promise.all([
    prisma.user.findUnique({ where: { email: email.toLowerCase() } }),
    prisma.user.findUnique({ where: { username } }),
  ]);
  if (existingEmail) {
    res.status(409).json({ error: "Email already registered" });
    return;
  }
  if (existingUsername) {
    res.status(409).json({ error: "Username is already taken" });
    return;
  }
  const maxAccounts = Math.max(0, Number(process.env.MAX_ACCOUNTS) || 500);
  const userCount = await prisma.user.count();
  if (userCount >= maxAccounts) {
    res.status(503).json({ error: "registration_full" });
    return;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      passwordHash,
      username,
    },
  });
  const token = signToken({ userId: user.id, email: user.email });
  res.status(201).json({
    token,
    user: { id: user.id, email: user.email, username: user.username, name: user.name, avatarUrl: user.avatarUrl, isPremium: user.isPremium, role: user.role },
  });
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email: login, password } = req.body as { email?: string; password?: string };
    if (!login || !password || typeof login !== "string") {
      res.status(400).json({ error: "Email/username and password required" });
      return;
    }
    const normalized = login.trim().toLowerCase();
    const isEmail = normalized.includes("@");
    const user = isEmail
      ? await prisma.user.findUnique({ where: { email: normalized } })
      : await prisma.user.findUnique({ where: { username: normalized } });
    if (!user?.passwordHash) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }
    const token = signToken({ userId: user.id, email: user.email });
    res.json({
      token,
      user: { id: user.id, email: user.email, username: user.username, name: user.name, avatarUrl: user.avatarUrl, isPremium: user.isPremium, role: user.role },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

authRouter.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, email: true, username: true, name: true, avatarUrl: true, isPremium: true, role: true },
  });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
});
