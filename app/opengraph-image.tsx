import { ImageResponse } from "next/og";

export const alt = "Sierras Techlab — Soluciones digitales a medida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 82% 34%, rgba(34, 197, 94, 0.19), transparent 34%), #0d1117",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: 0.12,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div
          style={{
            width: "68%",
            padding: "66px 0 62px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 36,
                height: 3,
                display: "flex",
                background: "#4ade80",
              }}
            />
            <div
              style={{
                display: "flex",
                color: "#4ade80",
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 5,
              }}
            >
              SIERRAS TECHLAB
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                maxWidth: 740,
                fontSize: 74,
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: -3,
              }}
            >
              Soluciones digitales a medida.
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 30,
                color: "#a8b0ba",
                fontSize: 25,
                lineHeight: 1.4,
              }}
            >
              Sistemas · Automatización · Web &amp; E-commerce
            </div>
          </div>

          <div style={{ display: "flex", color: "#d4d9df", fontSize: 19 }}>
            sierrastechlab.com
          </div>
        </div>

        <div
          style={{
            width: "32%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <svg
            width={430}
            height={430}
            viewBox="0 0 1000 1000"
            style={{ opacity: 0.92 }}
          >
            <path
              d="M274 490 L424 342 L567 484 L651 402 L726 477"
              fill="none"
              stroke="#4ade80"
              strokeWidth="25"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </div>

        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: 220,
            height: 8,
            display: "flex",
            background: "#22c55e",
          }}
        />
      </div>
    ),
    size,
  );
}
