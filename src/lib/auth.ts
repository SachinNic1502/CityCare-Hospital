import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
const JWT_EXPIRES_IN = "7d";

export type JWTPayload = {
  userId: string;
  email: string;
  role: string;
  name: string;
};

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

export function setAuthCookie(token: string): string {
  const isProd = process.env.NODE_ENV === "production";
  return `auth-token=${token}; HttpOnly; Secure=${isProd}; SameSite=Strict; Path=/; Max-Age=${7 * 24 * 60 * 60}`;
}

export function clearAuthCookie(): string {
  return "auth-token=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0";
}
