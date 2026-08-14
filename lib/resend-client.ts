import { Resend } from "resend";

export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }

  return new Resend(apiKey);
}

export function getResendFromEmail(): string | null {
  return process.env.RESEND_FROM_EMAIL ?? null;
}

export function getResendToEmail(): string {
  return process.env.RESEND_TO_EMAIL ?? "hello@usedance.com";
}

export function getWaitlistSegmentId(): string | null {
  return process.env.RESEND_WAITLIST_SEGMENT_ID ?? null;
}
