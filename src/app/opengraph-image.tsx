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
          backgroundColor: "#070707",
          padding: "72px",
          color: "#F5F1E9",
          border: "1px solid rgba(198, 169, 114, 0.25)",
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
            color: "#C6A972",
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
                border: "1px solid rgba(198, 169, 114, 0.55)",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                letterSpacing: "0em",
                color: "#F5F1E9",
              }}
            >
              AU
            </div>
            <span>Atul Upmanyu</span>
          </div>
          <span style={{ color: "#A6A197" }}>JIIT · CSE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: "#F5F1E9",
            }}
          >
            <span>Modern Websites That</span>
            <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
              <span>Help Businesses</span>
              <span style={{ fontStyle: "italic", color: "#C6A972" }}>
                Grow.
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              fontSize: 24,
              color: "#A6A197",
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
            borderTop: "1px solid rgba(245, 241, 233, 0.12)",
            paddingTop: 28,
            fontFamily: "sans-serif",
            fontSize: 17,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#A6A197",
          }}
        >
          <span style={{ color: "#C6A972" }}>Featured: KLOTHÉ KÜHL</span>
          <span>atulupmanyu478@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
