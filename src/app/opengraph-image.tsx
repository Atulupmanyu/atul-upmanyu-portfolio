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
          backgroundColor: "#06080C",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(56, 217, 245, 0.22), transparent 46%), radial-gradient(circle at 18% 82%, rgba(165, 233, 255, 0.16), transparent 48%)",
          padding: "72px",
          color: "#F5F9FC",
          border: "1px solid rgba(216, 226, 236, 0.2)",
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
            color: "#38D9F5",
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
                border: "1px solid rgba(56, 217, 245, 0.55)",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                letterSpacing: "0em",
                color: "#F5F9FC",
              }}
            >
              AU
            </div>
            <span>Atul Upmanyu</span>
          </div>
          <span style={{ color: "#A3B1C2" }}>JIIT · CSE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: "#F5F9FC",
            }}
          >
            <span>Modern Websites That</span>
            <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
              <span>Help Businesses</span>
              <span style={{ fontStyle: "italic", color: "#38D9F5" }}>
                Grow.
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              fontSize: 24,
              color: "#D6DEE8",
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
            borderTop: "1px solid rgba(216, 226, 236, 0.14)",
            paddingTop: 28,
            fontFamily: "sans-serif",
            fontSize: 17,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#A3B1C2",
          }}
        >
          <span style={{ color: "#A5E9FF" }}>Featured: KLOTHÉ KÜHL</span>
          <span>atulupmanyu478@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
