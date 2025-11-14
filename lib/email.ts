import { Resend } from "resend";

export function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  try {
    return new Resend(apiKey);
  } catch {
    return null;
  }
}

export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "hello@startly.com";


