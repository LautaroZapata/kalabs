import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA } from "@/lib/feed";

/* ==========================================================================
   SERIE WADE & LETA — PALABRAS TEMÁTICAS 3D EN EL MUNDO REAL

   Instalaciones tipográficas 3D gigantes con las palabras clave de los
   servicios de Kalabs (CÓDIGO, SISTEMAS, DATA, FLUJO, BOTS) físicamente
   integradas en la naturaleza, sin textos descriptivos para que la imagen
   hable por sí sola.

   1. WadeTemCodigo   -> 'CODIGO' sumergido en laguna alpina cristalina
   2. WadeTemSistemas -> 'SISTEMAS' monumental en pradera verde y flores
   3. WadeTemData     -> 'DATA' en cromo líquido encastrado en cañón de roca
   4. WadeTemFlujo    -> 'FLUJO' con agua corriente fluyendo entre las letras
   5. WadeTemBots     -> 'BOTS' semienterrado en dunas de arena dorada
   ========================================================================== */

function cargarFotoSegura(nombre: string): string | null {
  const baseDir = path.resolve(process.cwd(), "feed-fondos");
  for (const ext of ["png", "jpg", "jpeg", "webp"]) {
    const p = path.resolve(baseDir, `${nombre}.${ext}`);
    if (!p.startsWith(baseDir)) return null;
    if (existsSync(p)) {
      const bytes = readFileSync(p);
      const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
      return `data:${mime};base64,${bytes.toString("base64")}`;
    }
  }
  return null;
}

interface MarcoTematicoProps {
  fotoNombre: string;
  indice: string;
  servicioTag: string;
  palabra: string;
  coordenadas: string;
  material: string;
}

function MarcoTematico({
  fotoNombre,
  indice,
  servicioTag,
  palabra,
  coordenadas,
  material,
}: MarcoTematicoProps) {
  const foto = cargarFotoSegura(fotoNombre);

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0c1014",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA REAL GENERADA CON Z-IMAGE TURBO */}
      {foto && (
        <img
          src={foto}
          alt={palabra}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      )}

      {/* SUTIL GRADIENTE VIÑETA PARA CONTRASTE EDITORIAL */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 160,
          background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1080,
          height: 180,
          background: "linear-gradient(0deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 100%)",
          display: "flex",
        }}
      />

      {/* MARCAS DE ENCUADRE DE CÁMARA (HASSELBLAD / 35MM) */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 48,
          display: "flex",
          color: "rgba(255,255,255,0.75)",
          fontFamily: "Mono",
          fontSize: 15,
          letterSpacing: "0.08em",
        }}
      >
        ⌜ 35MM FORMAT
      </div>
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 48,
          display: "flex",
          color: "rgba(255,255,255,0.75)",
          fontFamily: "Mono",
          fontSize: 15,
          letterSpacing: "0.08em",
        }}
      >
        {indice} ⌝
      </div>

      {/* CABECERA MINIMALISTA */}
      <div
        style={{
          position: "absolute",
          top: 76,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              background: BRASA,
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 14,
              fontFamily: "Mono",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#FAF7F2",
              textShadow: "0 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            KALABS // {servicioTag}
          </span>
        </div>
        <span
          style={{
            fontSize: 12,
            fontFamily: "Mono",
            letterSpacing: "0.16em",
            color: "rgba(250,247,242,0.85)",
            textShadow: "0 2px 8px rgba(0,0,0,0.6)",
          }}
        >
          OBRA {indice} · {palabra}
        </span>
      </div>

      {/* PLACA INFERIOR DISCRETA DE INSTALACIÓN — DEJA HABLAR A LA FOTO */}
      <div
        style={{
          position: "absolute",
          bottom: 48,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        {/* Identificador y materiales */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontSize: 12,
                fontFamily: "Mono",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: BRASA,
              }}
            >
              SERIE TEMÁTICA // {palabra}
            </span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "Mono",
                letterSpacing: "0.12em",
                color: "rgba(250,247,242,0.75)",
              }}
            >
              {material}
            </span>
          </div>
          <span
            style={{
              fontSize: 11,
              fontFamily: "Mono",
              letterSpacing: "0.14em",
              color: "rgba(250,247,242,0.6)",
            }}
          >
            {coordenadas}
          </span>
        </div>

        {/* Marca de autor */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontSize: 13,
              fontFamily: "Cuerpo",
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#FAF7F2",
              textShadow: "0 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            KALABS.DEV
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   1. CÓDIGO (Desarrollo Web & Software — Sumergido en Agua Pura)
   -------------------------------------------------------------------------- */
export function WadeTemCodigo() {
  return (
    <MarcoTematico
      fotoNombre="wade-tem-1-codigo"
      indice="01"
      servicioTag="DESARROLLO DE SOFTWARE"
      palabra="CODIGO"
      coordenadas="46°00'N 07°45'E // LAGUNA ALPINA"
      material="LACA BERMELLÓN & CROMO PULIDO"
    />
  );
}

/* --------------------------------------------------------------------------
   2. SISTEMAS (Sistemas a Medida — Pradera Verde & Flores)
   -------------------------------------------------------------------------- */
export function WadeTemSistemas() {
  return (
    <MarcoTematico
      fotoNombre="wade-tem-2-sistemas"
      indice="02"
      servicioTag="ARQUITECTURA DE SISTEMAS"
      palabra="SISTEMAS"
      coordenadas="42°50'N 01°12'W // VALLE VERDE"
      material="LACA BERMELLÓN & AZUL COBALTO"
    />
  );
}

/* --------------------------------------------------------------------------
   3. DATA (Bases de Datos & Dashboards — Cañón de Roca Roja)
   -------------------------------------------------------------------------- */
export function WadeTemData() {
  return (
    <MarcoTematico
      fotoNombre="wade-tem-3-data"
      indice="03"
      servicioTag="INFRAESTRUCTURA DE DATOS"
      palabra="DATA"
      coordenadas="37°18'N 112°59'W // CAÑÓN DE ARENISCA"
      material="CROMO ESPEJO & LACA NARANJA"
    />
  );
}

/* --------------------------------------------------------------------------
   4. FLUJO (Automatizaciones & Integraciones — Rápidos de Río)
   -------------------------------------------------------------------------- */
export function WadeTemFlujo() {
  return (
    <MarcoTematico
      fotoNombre="wade-tem-4-flujo"
      indice="04"
      servicioTag="AUTOMATIZACIÓN & FLUJOS"
      palabra="FLUJO"
      coordenadas="45°25'N 06°30'E // RÁPIDOS DE RÍO"
      material="ACERO INOXIDABLE & LACA BRILLANTE"
    />
  );
}

/* --------------------------------------------------------------------------
   5. BOTS (Bots de WhatsApp & Agentes IA — Dunas de Desierto)
   -------------------------------------------------------------------------- */
export function WadeTemBots() {
  return (
    <MarcoTematico
      fotoNombre="wade-tem-5-bots"
      indice="05"
      servicioTag="AGENTES IA & BOTS"
      palabra="BOTS"
      coordenadas="24°30'N 54°20'E // DUNAS ACTIVAS"
      material="LACA CÁLIDA & AZUL CIELO"
    />
  );
}
