import { ImageResponse } from "next/og";

export const alt =
  "Atul Upmanyu — Web Developer & JIIT Computer Science Student";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06060A",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(139, 92, 246, 0.28), transparent 46%), radial-gradient(circle at 18% 82%, rgba(59, 130, 246, 0.22), transparent 48%)",
          padding: "72px",
          color: "#F5F5FA",
          border: "1px solid rgba(182, 156, 255, 0.28)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "sans-serif",
            fontSize: 18,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#B69CFF",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(167, 139, 250, 0.65)",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                letterSpacing: "0em",
                color: "#F5F4F8",
              }}
            >
              AU
            </div>
            <span>Atul Upmanyu</span>
          </div>
          <span style={{ color: "#A5A5B8" }}>JIIT · CSE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: "#F5F4F8",
            }}
          >
            <span>Modern Websites That</span>
            <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
              <span>Help Businesses</span>
              <span style={{ fontStyle: "italic", color: "#B69CFF" }}>
                Grow.
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              fontSize: 24,
              color: "#D1D3DF",
            }}
          >
            Web Developer · Business Websites · E-Commerce · Landing Pages
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212, 216, 232, 0.14)",
            paddingTop: 28,
            fontFamily: "sans-serif",
            fontSize: 17,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#A5A7BC",
          }}
        >
          <span style={{ color: "#B69CFF" }}>Featured: KLOTHÉ KÜHL</span>
          <span>atulupmanyu478@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
