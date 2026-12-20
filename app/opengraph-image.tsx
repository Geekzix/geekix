import { ImageResponse } from "next/og";

export const alt =
  "Geekix — Technology for everyone. Solutions for every organization.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F5F5F2",
        color: "#111111",
        padding: "56px 64px",
        fontFamily: "sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -130,
          width: 430,
          height: 430,
          borderRadius: 9999,
          background: "#C8F169",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 44,
          top: 44,
          width: 168,
          height: 168,
          border: "1px solid rgba(17,17,17,0.16)",
          borderRadius: 9999,
          display: "flex",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#C8F169",
              border: "1px solid #111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            G
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: -1.5,
            }}
          >
            Geekix
          </div>
        </div>
        <div
          style={{
            fontSize: 15,
            letterSpacing: 3.4,
            color: "#111111",
            textTransform: "uppercase",
            display: "flex",
          }}
        >
          Independent technology company
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 78,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: -4.2,
          }}
        >
          Technology for everyone.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 78,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: -4.2,
            marginTop: 10,
          }}
        >
          Solutions for every organization.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 30,
            fontSize: 23,
            color: "#676762",
            letterSpacing: -0.3,
          }}
        >
          Geekix Life — everyday technology · Geekix Business — organization
          software
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #D9D9D4",
          paddingTop: 22,
          fontSize: 15,
          letterSpacing: 2.8,
          color: "#676762",
          textTransform: "uppercase",
        }}
      >
        <div style={{ display: "flex" }}>01 / Life · 02 / Business</div>
        <div style={{ display: "flex" }}>Built with intent.</div>
      </div>
    </div>,
    size,
  );
}
