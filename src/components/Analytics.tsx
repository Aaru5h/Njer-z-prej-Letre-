"use client";
import { useEffect, useState } from "react";
import Script from "next/script";

const id = process.env.NEXT_PUBLIC_ANALYTICS_ID;
export default function Analytics() {
  const [choice, setChoice] = useState<"yes" | "no" | null>(null);
  useEffect(() => { const stored = localStorage.getItem("npl-analytics-consent"); if (stored === "yes" || stored === "no") setChoice(stored); }, []);
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  function choose(value: "yes" | "no") { localStorage.setItem("npl-analytics-consent", value); setChoice(value); }
  return <>{choice === "yes" && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive"/><Script id="npl-analytics" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script></>}{choice === null && <div className="consent-banner" role="region" aria-label="Zgjedhja për analizat"><p>A mund të përdorim analiza për të kuptuar si lexohet revista? Mund të vazhdoni pa to.</p><div><button onClick={() => choose("no")}>Jo, faleminderit</button><button onClick={() => choose("yes")}>Pranoj analizat</button></div></div>}</>;
}
