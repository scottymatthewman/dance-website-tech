import {
  getResendClient,
  getResendFromEmail,
  getResendToEmail,
} from "@/lib/resend-client";

type FormNotificationKind = "use-case";

function getNotificationContent(
  fields: { email: string; events?: string },
): { subject: string; text: string } {
  return {
    subject: "New use case interest",
    text: `New use case interest\n\nEmail: ${fields.email}\n\nEvents:\n${fields.events ?? ""}`,
  };
}

export async function sendFormNotification(
  kind: FormNotificationKind,
  fields: { email: string; events?: string },
): Promise<boolean> {
  const resend = getResendClient();
  const from = getResendFromEmail();
  const to = getResendToEmail();

  if (!resend || !from) {
    console.error("[resend] Missing RESEND_API_KEY or RESEND_FROM_EMAIL");
    return false;
  }

  const { subject, text } = getNotificationContent(fields);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      subject,
      text,
    });

    if (error) {
      console.error(`[resend] Failed to send ${kind} notification`, error);
      return false;
    }

    return true;
  } catch (error) {
    console.error(`[resend] Error sending ${kind} notification`, error);
    return false;
  }
}
