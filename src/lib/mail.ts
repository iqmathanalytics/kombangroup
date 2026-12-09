export type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
};

export type MailConfig = {
  apiKey: string;
  toEmail: string;
  fromEmail: string;
};

export function getMailConfig(): MailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "support@kombangroup.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "KOMBAN Consulting <noreply@kombangroup.com>";

  if (!apiKey) return null;

  return { apiKey, toEmail, fromEmail };
}

export async function sendEmail(
  config: MailConfig,
  input: SendEmailInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [input.to],
        subject: input.subject,
        text: input.text,
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      return {
        ok: false,
        error: `Resend ${response.status}: ${body.slice(0, 300)}`,
      };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Mail send failed",
    };
  }
}
