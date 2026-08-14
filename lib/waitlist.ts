import { SITE } from "@/lib/constants";
import {
  getResendClient,
  getResendFromEmail,
  getResendToEmail,
  getWaitlistSegmentId,
} from "@/lib/resend-client";

export type AddWaitlistContactResult =
  | { ok: true; isDuplicate: boolean }
  | { ok: false };

function isDuplicateContactError(error: { message?: string; name?: string }): boolean {
  const message = error.message?.toLowerCase() ?? "";
  return (
    message.includes("already exists") ||
    message.includes("already been added") ||
    message.includes("duplicate")
  );
}

export async function addWaitlistContact(
  email: string,
): Promise<AddWaitlistContactResult> {
  const resend = getResendClient();
  const segmentId = getWaitlistSegmentId();

  if (!resend || !segmentId) {
    console.error(
      "[resend] Missing RESEND_API_KEY or RESEND_WAITLIST_SEGMENT_ID",
    );
    return { ok: false };
  }

  const { data, error } = await resend.contacts.create({
    email,
    segments: [{ id: segmentId }],
  });

  if (data) {
    return { ok: true, isDuplicate: false };
  }

  if (!error || !isDuplicateContactError(error)) {
    console.error("[resend] Failed to create waitlist contact", error);
    return { ok: false };
  }

  const { error: segmentError } = await resend.contacts.segments.add({
    email,
    segmentId,
  });

  if (segmentError && !isDuplicateContactError(segmentError)) {
    console.error("[resend] Failed to add existing contact to waitlist segment", segmentError);
    return { ok: false };
  }

  return { ok: true, isDuplicate: true };
}

export async function sendWaitlistConfirmation(email: string): Promise<boolean> {
  const resend = getResendClient();
  const from = getResendFromEmail();

  if (!resend || !from) {
    console.error("[resend] Missing RESEND_API_KEY or RESEND_FROM_EMAIL");
    return false;
  }

  const subject = "You're on the Dance waitlist";
  const text = [
    "Thanks for joining the Dance waitlist.",
    "",
    "We'll email you when early access opens. Early access rolls out in waves — waitlist members get first notice.",
    "",
    SITE.domain,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from,
      to: [email],
      replyTo: getResendToEmail(),
      subject,
      text,
    });

    if (error) {
      console.error("[resend] Failed to send waitlist confirmation", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[resend] Error sending waitlist confirmation", error);
    return false;
  }
}
