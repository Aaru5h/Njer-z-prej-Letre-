import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f5f0e7", color: "#251f1b", border: "20px solid #6b272e" }}><div style={{ fontSize: 22, letterSpacing: 8, color: "#6b272e" }}>MARGINALIA</div><div style={{ display: "flex", fontFamily: "Georgia", fontSize: 118, lineHeight: 1 }}>Njerëz prej Letre<span style={{ color: "#6b272e" }}>.</span></div><div style={{ fontSize: 28 }}>Letërsi, ide dhe jetë në hapësirën mes rreshtave.</div></div>, size);
}
