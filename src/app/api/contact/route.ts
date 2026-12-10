import { NextResponse } from "next/server";
import { getMailConfig, sendEmail } from "@/lib/mail";

type ContactPayload = {
  source?: string;
  flow?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  countryCode?: string;
  persona?: string;
  program?: string;
  teamSize?: string;
  consultingFocus?: string;
  requirements?: string;
  notes?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function sourceLabel(source?: string) {
  if (source === "live-assistant") return "KOMBI Live Assistant";
  if (source === "course-register") return "Course registration";
  if (source === "blog-enquiry") return "Blog enquiry";
  return "Contact form";
}

function buildLeadText(payload: ContactPayload, phone: string) {
  const lines = [
    "New website enquiry",
    "",
    `Source: ${sourceLabel(payload.source)}`,
    payload.flow ? `Assistant flow: ${payload.flow}` : null,
    `Name: ${payload.firstName} ${payload.lastName}`,
    `Email: ${payload.email}`,
    `Phone: ${phone}`,
    payload.persona ? `Enquiry type: ${payload.persona}` : null,
    payload.teamSize ? `Team size: ${payload.teamSize}` : null,
    payload.program ? `Program / interest: ${payload.program}` : null,
    payload.consultingFocus
      ? `Consulting focus: ${payload.consultingFocus}`
      : null,
    "",
    "Details:",
    payload.requirements?.trim() || payload.notes?.trim() || "(none)",
  ];

  return lines.filter((line) => line !== null).join("\n");
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;

    const firstName = payload.firstName?.trim() ?? "";
    const lastName = payload.lastName?.trim() ?? "";
    const email = payload.email?.trim() ?? "";
    const phoneRaw = payload.phone?.trim() ?? "";
    const countryCode = payload.countryCode?.trim() ?? "";

    if (!firstName || !lastName) {
      return NextResponse.json(
        { ok: false, error: "Name is required." },
        { status: 400 },
      );
    }

    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email." },
        { status: 400 },
      );
    }

    if (!phoneRaw) {
      return NextResponse.json(
        { ok: false, error: "Phone is required." },
        { status: 400 },
      );
    }

    const phone =
      payload.source === "live-assistant" && countryCode
        ? `${countryCode} ${phoneRaw}`
        : phoneRaw;

    const config = getMailConfig();
    if (!config) {
      console.error("[contact] RESEND_API_KEY is not configured");
      return NextResponse.json(
        { ok: false, error: "Mail is not configured." },
        { status: 503 },
      );
    }

    const isAssistant = payload.source === "live-assistant";
    const isRegistration = payload.source === "course-register";
    const leadSubject = isAssistant
      ? `KOMBI enquiry — ${firstName} ${lastName}`
      : isRegistration
        ? `Course registration — ${firstName} ${lastName}`
        : `Website enquiry — ${firstName} ${lastName}`;

    const leadResult = await sendEmail(config, {
      to: config.toEmail,
      subject: leadSubject,
      text: buildLeadText(payload, phone),
      replyTo: email || undefined,
    });

    if (!leadResult.ok) {
      console.error("[contact] lead email failed", leadResult.error);
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    if (email) {
      const confirmResult = await sendEmail(config, {
        to: email,
        subject: "We received your enquiry — KOMBAN Consulting",
        text: [
          `Hi ${firstName},`,
          "",
          "Thank you for contacting KOMBAN Consulting.",
          "We have received your enquiry and a member of our team will respond shortly.",
          "",
          "If your message was urgent, you can also reach us at support@kombangroup.com.",
          "",
          "Regards,",
          "KOMBAN Consulting",
          "India – UAE",
        ].join("\n"),
      });

      if (!confirmResult.ok) {
        // Lead already delivered; log confirmation failure but still succeed.
        console.error(
          "[contact] confirmation email failed",
          confirmResult.error,
        );
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[contact] unexpected error", error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
