import { ImageResponse } from "next/og";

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
          backgroundColor: "#033d27",
          color: "#ffffff",
          padding: "56px 64px",
          border: "12px solid #0d1b14",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#6ee7b7",
              textTransform: "uppercase",
            }}
          >
            NON-PARTISAN CIVIC DESK
          </div>
          <div
            style={{
              backgroundColor: "#ffffff",
              color: "#033d27",
              padding: "8px 18px",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            NIGERIA 2027
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            NaijaVote 2027
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#d1fae5",
              maxWidth: "960px",
              lineHeight: 1.35,
            }}
          >
            Locate 176,846 INEC polling units, preview 2027 ballots, and monitor the Election Situation Room.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "2px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#a7f3d0",
          }}
        >
          <span>37 States</span>
          <span>·</span>
          <span>774 LGAs</span>
          <span>·</span>
          <span>8,809 Wards</span>
          <span>·</span>
          <span>English · Pidgin · Hausa · Yorùbá · Igbo</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
