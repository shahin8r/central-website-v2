import { enquirySchema } from "@/lib/forms";
import { vitec } from "@/lib/vitec";
import { getReferences } from "@/lib/vitec/data";
import { publicViewings } from "@/lib/vitec/mappers";
export const runtime = "nodejs";
const failure = (message: string, status = 400) =>
  Response.json(
    { success: false, error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return failure("Ogiltig förfrågan.", 403);
  if (Number(request.headers.get("content-length") ?? 0) > 20000)
    return failure("Meddelandet är för långt.", 413);
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return failure("Meddelandet är för långt.", 413);
    body = JSON.parse(raw);
  } catch {
    return failure("Ogiltig förfrågan.");
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success)
    return failure(
      "Kontrollera att alla obligatoriska fält är korrekt ifyllda.",
    );
  const data = parsed.data;
  try {
    if (!process.env.RECAPTCHA_SECRET_KEY)
      return failure(
        "Formuläret är tillfälligt otillgängligt. Kontakta oss via telefon eller e-post.",
        503,
      );
    const verification = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: data.token,
        }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      },
    );
    const captcha = await verification.json();
    if (
      !verification.ok ||
      !captcha.success ||
      captcha.action !== "enquiry" ||
      typeof captcha.score !== "number" ||
      captcha.score < 0.5
    )
      return failure("Verifieringen misslyckades. Försök igen.", 403);
    const hostname = new URL(request.url).hostname;
    if (captcha.hostname !== hostname)
      return failure("Verifieringen misslyckades.", 403);
    if (data.kind === "interest" || data.kind === "viewing") {
      const api = vitec();
      const reference = (await getReferences()).find(
        (r) => r.id === data.estateId,
      );
      if (!reference)
        return failure("Bostaden är inte längre tillgänglig.", 404);
      const estate = await api.estate(reference.id, reference.type);
      if (
        !estate.advertiseOn.homepage ||
        ![2, 3].includes(
          Number(estate.assignment.status?.id ?? reference.status.id),
        )
      )
        return failure("Bostaden är inte längre tillgänglig.", 409);
      const contact = {
        firstName: data.firstName!,
        lastName: data.lastName!,
        email: data.email,
        phone: data.phone,
      };
      if (data.kind === "viewing") {
        const viewings = publicViewings(await api.viewings(reference.id));
        const viewing = viewings.find((v) => v.id === data.viewingId);
        if (!viewing?.slots.some((s) => s.id === data.timeSlotId))
          return failure(
            "Visningstiden är inte längre bokningsbar. Välj en annan tid eller kontakta mäklaren.",
            409,
          );
        await api.bookViewing(
          data.viewingId!,
          data.timeSlotId!,
          contact,
          data.reminderTime,
        );
      } else await api.interest(reference.id, contact);
    } else {
      if (!process.env.RESEND_API_KEY)
        return failure("Formuläret är tillfälligt otillgängligt.", 503);
      const labels = {
        contact: "Kontakt",
        valuation: "Värdering",
        sell: "Sälja bostad",
        underhand: "Underhand",
      };
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "no-reply@centralfast.se",
          to: ["info@centralfast.se"],
          reply_to: data.email,
          subject: `${labels[data.kind]} – centralfast.se`,
          text: `Namn: ${data.name}\nE-post: ${data.email}\nTelefon: ${data.phone}\nAdress: ${data.address}\nPostnummer: ${data.zip}\n\n${data.message}`,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error("Mail delivery failed");
    }
    return Response.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return failure(
      "Det gick inte att bekräfta att förfrågan togs emot. Kontakta oss gärna så hjälper vi dig.",
      502,
    );
  }
}
