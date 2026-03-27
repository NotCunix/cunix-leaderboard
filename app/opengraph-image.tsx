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
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #fffdf1 0%, #e7efdc 48%, #285A48 100%)",
          color: "#173128",
          padding: "64px",
          justifyContent: "space-between",
          alignItems: "stretch",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "62%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "18px",
                background: "#285A48",
                color: "#fffdf1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              WL
            </div>
            CunixReward
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.05 }}>
              Track Your Wager Performance Like a Pro
            </div>
            <div style={{ fontSize: "28px", lineHeight: 1.4, color: "#355749" }}>
              Wager leaderboard, stats, and socials presented in one clean
              performance showcase.
            </div>
          </div>
          <div style={{ display: "flex", gap: "18px" }}>
            {["1000+ Accounts", "$500K+ Wager", "98% Accuracy"].map((item) => (
              <div
                key={item}
                style={{
                  padding: "14px 20px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.75)",
                  border: "1px solid rgba(40,90,72,0.15)",
                  fontSize: "22px",
                  fontWeight: 700,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            width: "32%",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.72)",
            border: "1px solid rgba(40,90,72,0.14)",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            boxShadow: "0 20px 60px rgba(40,90,72,0.12)",
          }}
        >
          {[
            ["Total Accounts", "1,264"],
            ["FTD", "378"],
            ["Wager Volume", "$524,900"],
            ["Earnings", "$31,482"],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "16px 0",
                borderBottom: "1px solid rgba(40,90,72,0.1)",
              }}
            >
              <div style={{ fontSize: "18px", color: "#567468" }}>{label}</div>
              <div style={{ fontSize: "34px", fontWeight: 900 }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
