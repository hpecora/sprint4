import { ImageResponse } from "next/og";

export const config = { runtime: "edge" };

/** Imagem de prévia (1200×630) usada ao compartilhar o site no LinkedIn, WhatsApp etc. */
export default function handler() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "linear-gradient(135deg, #102f52 0%, #0b4f96 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="14" fill="#087bf0" />
            <path
              d="M32 54s17-8.5 17-21.25V17.875L32 11.5l-17 6.375V32.75C15 45.5 32 54 32 54z"
              fill="none"
              stroke="#fff"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
            Portal<span style={{ color: "#8dcaff", marginLeft: 10 }}>Auto</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Seu carro em dia.
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#8dcaff" }}>
            Sua vida em movimento.
          </div>
          <div style={{ fontSize: 30, color: "#c4d7e7", marginTop: 28 }}>
            Serviços automotivos e consulta de CEP com a API ViaCEP
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#d6e8f9", letterSpacing: 1 }}>
          PROJETO ACADÊMICO • FIAP • NEXT.JS · REACT · TYPESCRIPT
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
