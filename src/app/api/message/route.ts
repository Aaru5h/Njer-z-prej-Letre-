import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const maxBytes = 6 * 1024 * 1024;
const clean = (value: FormDataEntryValue | null, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const emailValid = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
function fail(message: string, status = 400) { return NextResponse.json({ message }, { status }); }

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin) {
    let sameHost = false;
    try { sameHost = new URL(origin).host === request.headers.get("host"); } catch { /* invalid origin */ }
    if (!sameHost && origin !== "https://njerezprejletre.com") return fail("Kërkesa nuk u pranua.", 403);
  }
  const size = Number(request.headers.get("content-length") || 0);
  if (size > maxBytes) return fail("Skedari është shumë i madh. Kufiri është 5 MB.", 413);
  if (!process.env.RESEND_API_KEY || !process.env.MAIL_FROM) return fail("Dërgimi nuk është aktivizuar ende. Ju lutemi shkruani drejtpërdrejt në email.", 503);
  let data: FormData;
  try { data = await request.formData(); } catch { return fail("Formulari nuk u lexua. Provoni përsëri."); }
  if (clean(data.get("website"), 100)) return NextResponse.json({ message: "U pranua." });
  const kind = clean(data.get("kind"), 20);
  const name = clean(data.get("name"), 120);
  const email = clean(data.get("email"), 254);
  if (!name || !emailValid(email)) return fail("Plotësoni emrin dhe një adresë emaili të vlefshme.");
  const lines = [`Emri: ${name}`, `Email: ${email}`];
  let subject = "Mesazh nga faqja";
  const attachments: { filename: string; content: string }[] = [];
  if (kind === "submission") {
    const title = clean(data.get("title"), 180);
    const type = clean(data.get("type"), 60);
    const note = clean(data.get("note"), 3000);
    const manuscript = clean(data.get("manuscript"), 500);
    const consent = data.get("consent") === "on";
    const file = data.get("file");
    if (!title || !type || !consent || (!manuscript && !(file instanceof File && file.size))) return fail("Plotësoni titullin, llojin, dorëshkrimin dhe pëlqimin.");
    if (manuscript) {
      try {
        const url = new URL(manuscript);
        if (url.protocol !== "https:" || !url.pathname.toLowerCase().endsWith(".pdf")) throw new Error();
      } catch { return fail("Lidhja duhet të jetë një adresë HTTPS e drejtpërdrejtë për PDF."); }
    }
    if (file instanceof File && file.size) {
      if (file.size > 5 * 1024 * 1024 || !file.name.toLowerCase().endsWith(".pdf") || (file.type && file.type !== "application/pdf")) return fail("Pranohen vetëm skedarë PDF deri në 5 MB.");
      const bytes = Buffer.from(await file.arrayBuffer());
      if (bytes.subarray(0, 5).toString("ascii") !== "%PDF-") return fail("Skedari nuk është PDF i vlefshëm.");
      attachments.push({ filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 100), content: bytes.toString("base64") });
    }
    subject = `Dorëshkrim për shqyrtim: ${title}`;
    lines.push(`Titulli: ${title}`, `Lloji: ${type}`, `Lidhja: ${manuscript || "pa lidhje"}`, `Shënim: ${note}`, "Pëlqim për kushtet: po", "STATUS: Për shqyrtim. Mos publikoni automatikisht.");
  } else if (kind === "contact") {
    const message = clean(data.get("message"), 5000);
    if (message.length < 10) return fail("Mesazhi duhet të ketë të paktën 10 shkronja.");
    lines.push(`Mesazhi:\n${message}`);
  } else return fail("Lloji i formularit nuk njihet.");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM, to: [process.env.EDITORIAL_EMAIL || "njerezprejletre@gmail.com"], reply_to: email, subject, text: lines.join("\n\n"), attachments }),
      cache: "no-store",
    });
    if (!response.ok) { console.error("Email provider failed", response.status); return fail("Mesazhi nuk u dërgua. Provoni përsëri ose na shkruani në email.", 502); }
    return NextResponse.json({ message: kind === "submission" ? "Dorëshkrimi iu dërgua redaksisë për shqyrtim. Faleminderit!" : "Mesazhi iu dërgua redaksisë. Faleminderit!" });
  } catch { return fail("Lidhja me shërbimin e emailit dështoi. Provoni përsëri.", 502); }
}
