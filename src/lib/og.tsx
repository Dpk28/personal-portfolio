import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

export function ogCard() {
  const [first, last] = site.name.split(" ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "radial-gradient(65% 85% at 87% 47%, #482313 0%, #0a0a0a 82%)",
          color: "#f5f4f2",
          padding: "64px 78px",
          fontFamily: "sans-serif",
        }}
      >
        <svg style={{ position: "absolute", right: -75, top: 18 }} viewBox="0 0 620 520" width="620" height="520" fill="none">
          {Array.from({ length: 72 }, (_, i) => (
            <path key={i} stroke="#ff642d" strokeWidth="1.5"
              d={`M10 240 C210 ${-155 + i * 10} 320 ${755 - i * 7} 620 ${140 + i * 2}`} />
          ))}
        </svg>
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, letterSpacing: 4, color: "#cecdca" }}>
          <div style={{ width: 13, height: 13, borderRadius: 13, background: "#ff642d", marginRight: 18 }} />
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 146, lineHeight: 0.97, letterSpacing: -7 }}>
          <span>{first}</span>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            {last}
            <div style={{ width: 22, height: 22, borderRadius: 22, background: "#ff642d", marginLeft: 10, transform: "translateY(-19px)" }} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #ffffff26", paddingTop: 24, fontSize: 28 }}>
          <span>{site.role}</span>
          <span style={{ color: "#aaa8a4" }}>{site.location}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
