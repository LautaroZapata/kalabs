import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA } from "@/lib/feed";

/* ==========================================================================
   SERIE WADE & LETA — INTEGRACIÓN RADICAL 3D EN LA NATURALEZA

   Sin textos descriptivos ni párrafos explicativos: la imagen "habla sola".
   La tipografía 3D monumental interactúa físicamente con los elementos
   reales (agua, roca, flores/vegetación, arena de duna).

   Encuadre puramente editorial / galería de arte: micro-metadatos de catálogo
   en JetBrains Mono y Hanken Grotesk 800, dejando el 95% del plano despejado
   para la instalación.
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

interface MarcoInstalacionProps {
  fotoNombre: string;
  indice: string;
  escenario: string;
  coordenadas: string;
  material: string;
}

function MarcoInstalacion({
  fotoNombre,
  indice,
  escenario,
  coordenadas,
  material,
}: MarcoInstalacionProps) {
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
      {/* IMAGEN DE FONDO REAL GENERADA EN ALTA RESOLUCIÓN */}
      {foto && (
        <img
          src={foto}
          alt={escenario}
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

      {/* SUTIL GRADIENTE VIÑETA EN BORDES SUPERIOR E INFERIOR PARA LEGIBILIDAD DE MARCAS */}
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

      {/* CABECERA MINIMALISTA ESTILO CATÁLOGO DE MUSEO */}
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
            KALABS // ARTE PÚBLICO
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
          {escenario}
        </span>
      </div>

      {/* PLACA INFERIOR DISCRETA DE INSTALACIÓN — SIN TEXTOS DESCRIPTIVOS */}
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
        {/* Identificador y coordenadas */}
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
              INSTALACIÓN {indice}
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

        {/* Logotipo en esquina inferior derecha */}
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
   1. LA LAGUNA CRISTALINA (Reflejo, Ondas e Inmersión en Agua Pura)
   -------------------------------------------------------------------------- */
export function WadeIntAgua() {
  return (
    <MarcoInstalacion
      fotoNombre="wade-int-1-agua"
      indice="01"
      escenario="LAGUNA CRISTALINA · AGUA PURA"
      coordenadas="46°00'N 07°45'E // ELEV 2,150M"
      material="LACA BERMELLÓN & CROMO PULIDO"
    />
  );
}

/* --------------------------------------------------------------------------
   2. EL CAÑÓN DE ROCA ROJA (Incrustación Geológica y Sombra Cenital)
   -------------------------------------------------------------------------- */
export function WadeIntRoca() {
  return (
    <MarcoInstalacion
      fotoNombre="wade-int-2-roca"
      indice="02"
      escenario="CAÑÓN DE ARENISCA · GRIETA NATURAL"
      coordenadas="37°18'N 112°59'W // SLOTS CANYON"
      material="ESCULTURA POLIMÉRICA & LACA VIBRANTE"
    />
  );
}

/* --------------------------------------------------------------------------
   3. LA PRADERA SALVAJE (Flora Silvestre Entrelazada y Hierba Viva)
   -------------------------------------------------------------------------- */
export function WadeIntFlores() {
  return (
    <MarcoInstalacion
      fotoNombre="wade-int-3-flores"
      indice="03"
      escenario="PRADERA SALVAJE · FLORA ENCLAVADA"
      coordenadas="42°50'N 01°12'W // VALLE VERDE"
      material="ESCULTURA SATINADA BERMELLÓN & COBALTO"
    />
  );
}

/* --------------------------------------------------------------------------
   4. LAS DUNAS VIVAS (Arena Acumulada y Escultura Semienterrada)
   -------------------------------------------------------------------------- */
export function WadeIntArena() {
  return (
    <MarcoInstalacion
      fotoNombre="wade-int-4-arena"
      indice="04"
      escenario="DESIERTO DORADO · DUNAS ACTIVAS"
      coordenadas="24°30'N 54°20'E // VIENTO & ARENA"
      material="MONOLITO LACA BRILLANTE & CROMO ESPEJO"
    />
  );
}
