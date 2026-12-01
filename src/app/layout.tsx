import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Analytics from "@/components/Analytics";
import "./globals.css";

const siteUrl = "https://njerezprejletre.com";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Njerëz prej Letre — Marginalia", template: "%s | Njerëz prej Letre" },
  description: "Një revistë e pavarur në shqip për letërsinë, idetë dhe njerëzit pas fjalëve.",
  openGraph: { type: "website", locale: "sq_AL", siteName: "Njerëz prej Letre — Marginalia", url: siteUrl, title: "Njerëz prej Letre — Marginalia", description: "Letërsi, ide dhe jetë në hapësirën mes rreshtave." },
  robots: { index: process.env.ENABLE_INDEXING === "true" && Boolean(process.env.WORDPRESS_API_URL), follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="sq"><body><a className="skip-link" href="#main-content">Kalo te përmbajtja</a><SiteHeader/><main id="main-content">{children}</main><SiteFooter/><Analytics/></body></html>;
}
