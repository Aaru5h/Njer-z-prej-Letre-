import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/PreviewForms";
export const metadata: Metadata = { title: "Kontakt" };
export default function ContactPage() { return <><section className="contact-hero shell"><span className="small-label">Na shkruani</span><h1>Biseda vazhdon<br/><em>edhe këtu.</em></h1><p>Për pyetje, bashkëpunime ose ide për revistën, përdorni formularin e kontaktit. Për të dërguar një vepër, kaloni te <Link href="/dergo">faqja e shkrimeve</Link>.</p></section><section className="contact-content shell"><div><span className="small-label">Një shënim nga redaksia</span><p>Na interesojnë bisedat e hapura me lexues, shkrimtarë, përkthyes dhe nisma kulturore. Mund të na shkruani edhe te njerezprejletre@gmail.com.</p></div><div><h2>Çfarë keni në mendje?</h2><ContactForm/></div></section></>; }
