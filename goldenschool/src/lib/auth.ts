import { cookies } from "next/headers";

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "golden2015";
const COOKIE_NAME = "gfps_admin_session";

export async function verifyAdminCredentials(user: string, pass: string): Promise<boolean> {
  return user === ADMIN_USERNAME && pass === ADMIN_PASSWORD;
}

export async function setAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = Buffer.from(`admin:${Date.now()}:gfps-auth-valid`).toString("base64");
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME);
  if (!session || !session.value) return false;
  try {
    const decoded = Buffer.from(session.value, "base64").toString("utf8");
    return decoded.startsWith("admin:") && decoded.endsWith(":gfps-auth-valid");
  } catch {
    return false;
  }
}

