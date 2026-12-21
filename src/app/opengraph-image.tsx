import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Signal — AI careers, in focus";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "90px", background: "#f7faff", color: "#14213d", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
        <div style={{ width: 92, height: 92, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", background: "#2563eb", color: "white", fontSize: 58, fontWeight: 700 }}>S</div>
        <div style={{ fontSize: 74, fontWeight: 700 }}>Signal<span style={{ color: "#2563eb" }}>.</span></div>
      </div>
      <div style={{ marginTop: 54, fontSize: 32, color: "#63708a" }}>AI careers, in focus.</div>
      <div style={{ marginTop: 18, fontSize: 24, color: "#63708a" }}>A KAS project for finding what’s next.</div>
      <div style={{ marginTop: 72, fontSize: 18, letterSpacing: 4, color: "#2563eb" }}>SIGNAL-CAS.VERCEL.APP</div>
    </div>,
    { ...size },
  );
}
