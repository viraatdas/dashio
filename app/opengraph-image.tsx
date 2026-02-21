import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DashIO - Ambient Dashboard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#000",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Flip clock style digits */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["1", "2", ":", "0", "0"].map((char, i) =>
            char === ":" ? (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  padding: "0 8px",
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    background: "#f5f5f5",
                  }}
                />
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    background: "#f5f5f5",
                  }}
                />
              </div>
            ) : (
              <div
                key={i}
                style={{
                  width: 100,
                  height: 140,
                  background: "#1c1c1e",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 96,
                  fontWeight: 700,
                  color: "#f5f5f5",
                }}
              >
                {char}
              </div>
            )
          )}
          <div
            style={{
              marginLeft: 16,
              fontSize: 28,
              fontWeight: 700,
              color: "#a3a3a3",
            }}
          >
            PM
          </div>
        </div>

        {/* Title below */}
        <div
          style={{
            marginTop: 48,
            fontSize: 24,
            color: "#525252",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          DashIO
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 16,
            color: "#404040",
          }}
        >
          Ambient Dashboard
        </div>
      </div>
    ),
    { ...size }
  );
}
