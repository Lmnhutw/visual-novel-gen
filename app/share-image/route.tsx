import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "64px 72px", background: "#12131a", color: "#f0edf7", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 23, color: "#a99cff", letterSpacing: 5 }}>
        <div style={{ width: 44, height: 5, background: "#a99cff" }} />
        A HOME FOR YOUR STORIES
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4 }}>Narrative Studio</div>
        <div style={{ fontSize: 32, color: "#c6b9f9" }}>Build worlds. Write stories. Share your imagination.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #3a3b4b", paddingTop: 28, fontSize: 24 }}>
        <span style={{ color: "#a9a7b7" }}>narrstu.vincverse.id.vn</span>
        <span style={{ color: "#e9d7b4" }}>Write · Publish · Read</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
