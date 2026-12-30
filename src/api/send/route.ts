import { Resend } from "resend";

const resend = new Resend(import.meta.env.VITE_RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, number } = await req.json();

  const { data, error } = await resend.emails.send({
    from: "onboarding@resend.dev", // Replace with your verified domain in production
    to: ['alostary2026@gmail.com'],
      subject: `New creator ${name}`,
      html: `
                <h2>New Creator Outreach</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Number:</strong> ${number}</p>
            `,
  });

  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  return Response.json({ data });
}
