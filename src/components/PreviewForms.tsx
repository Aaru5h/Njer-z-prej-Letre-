"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowIcon } from "./Icons";

const newsletter = "https://open.substack.com/pub/njerezprejletre";

export function NewsletterForm() {
  return <div className="newsletter-form"><p>Regjistrimi në buletin bëhet në Substack.</p><a className="button-dark" href={newsletter} target="_blank" rel="noopener noreferrer">Hap buletinin <ArrowIcon size={18}/></a></div>;
}

function useSend() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (state === "sending") return;
    setState("sending"); setMessage("Po dërgohet…");
    try {
      const response = await fetch("/api/message", { method: "POST", body: new FormData(form) });
      const payload = await response.json();
      setMessage(payload.message || "Dërgimi dështoi.");
      setState(response.ok ? "success" : "error");
      if (response.ok) form.reset();
    } catch { setMessage("Nuk u lidhëm me serverin. Provoni përsëri."); setState("error"); }
  }
  return { state, message, send };
}

export function SubmissionForm() {
  const { state, message, send } = useSend();
  return <form className="submission-form" onSubmit={send} encType="multipart/form-data"><input type="hidden" name="kind" value="submission"/><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><div className="field-grid"><label>Emri dhe mbiemri<input required name="name" maxLength={120} placeholder="Emri juaj"/></label><label>Email<input required type="email" name="email" maxLength={254} placeholder="emri@shembull.com"/></label></div><div className="field-grid"><label>Lloji i shkrimit<select required name="type" defaultValue=""><option value="" disabled>Zgjidhni një lloj</option><option>Ese</option><option>Poezi</option><option>Tregim</option><option>Kritikë letrare</option><option>Intervistë</option></select></label><label>Titulli i shkrimit<input required name="title" maxLength={180} placeholder="Titulli"/></label></div><label>Shënim për redaksinë<textarea name="note" maxLength={3000} rows={5} placeholder="Na tregoni pak për shkrimin tuaj..."/></label><label>Lidhja te PDF-ja <span className="optional">(opsionale nëse ngarkoni skedar)</span><input type="url" name="manuscript" placeholder="https://shembull.com/shkrimi.pdf"/></label><label>Ose ngarkoni dorëshkrimin <span className="optional">Vetëm PDF; deri në 5 MB</span><input type="file" name="file" accept=".pdf,application/pdf"/></label><label className="check-label"><input type="checkbox" name="consent" required/><span>Konfirmoj se shkrimi është krijimi im origjinal, nuk është botuar më parë dhe pranoj <Link href="/kushtet-e-dergimit">kushtet e dërgimit</Link>. E kuptoj se redaksia e shqyrton përpara botimit.</span></label><button className="button-dark" type="submit" disabled={state === "sending" || state === "success"}>{state === "sending" ? "Po dërgohet…" : "Dërgo për shqyrtim"} <ArrowIcon size={18}/></button><p className="form-note" role="status">{message || "Asgjë nuk publikohet automatikisht. Për pyetje: njerezprejletre@gmail.com"}</p></form>;
}

export function ContactForm() {
  const { state, message, send } = useSend();
  return <form className="submission-form contact-form" onSubmit={send}><input type="hidden" name="kind" value="contact"/><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><label>Emri juaj<input required name="name" maxLength={120} placeholder="Emri juaj"/></label><label>Email<input required type="email" name="email" maxLength={254} placeholder="emri@shembull.com"/></label><label>Mesazhi<textarea required name="message" minLength={10} maxLength={5000} rows={6} placeholder="Si mund të lidhemi?"/></label><button className="button-dark" type="submit" disabled={state === "sending" || state === "success"}>{state === "sending" ? "Po dërgohet…" : "Dërgo mesazhin"} <ArrowIcon size={18}/></button><p className="form-note" role="status">{message || "Mund të na shkruani edhe te njerezprejletre@gmail.com."}</p></form>;
}
