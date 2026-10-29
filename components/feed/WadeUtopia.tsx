import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA } from "@/lib/feed";

/* ==========================================================================
   SERIE WADE & LETA — TIPOGRAFÍA UTÓPICA Y BIOMÓRFICA EN LA NATURALEZA

   Fuentes disruptivas cuyas morfologías nacen y responden a las leyes físicas
   y biológicas del entorno (tensión superficial del agua, crecimiento micelial
   y botánico, aerodinámica del viento del desierto, estratificación geológica).

   Sin bloques de texto descriptivos invasivos: la tipografía escultórica
   utópica es la protagonista absoluta.

   1. WadeUtoFlujo    -> 'FLUJO' en tubos de vidrio líquido y cromo ondulante
   2. WadeUtoSistemas -> 'SISTEMAS' biomórfica inflada con zarcillos orgánicos
   3. WadeUtoBots     -> 'BOTS' aerodinámica paramétrica esculpida por viento
   4. WadeUtoCodigo   -> 'CODIGO' monolítica estratificada que sigue las rocas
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

interface MarcoUtopiaProps {
  fotoNombre: string;
  indice: string;
  palabra: string;
  morfologia: string;
  entorno: string;
  coordenadas: string;
  material: string;
}

function MarcoUtopia({
  fotoNombre,
  indice,
  palabra,
  morfologia,
  entorno,
  coordenadas,
  material,
}: MarcoUtopiaProps) {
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
      {/* FOTOGRAFÍA UTÓPICA REAL GENERADA CON Z-IMAGE TURBO */}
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

      {/* SUTIL GRADIENTE VIÑETA EDITORIAL PARA MARCAS PERIFÉRICAS */}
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

      {/* MARCAS DE ENCUADRE DE CÁMARA */}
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
        ⌜ 35MM HASSELBLAD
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
        UTOPIA // {indice} ⌝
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
            KALABS // TIPOGRAFÍA UTÓPICA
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
          {entorno}
        </span>
      </div>

      {/* PLACA INFERIOR DISCRETA DE INSTALACIÓN */}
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
        {/* Identificador, morfología y materiales */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontSize: 13,
                fontFamily: "Cuerpo",
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: BRASA,
              }}
            >
              «{palabra}»
            </span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "Mono",
                letterSpacing: "0.12em",
                color: "rgba(250,247,242,0.8)",
              }}
            >
              {morfologia}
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
            {material} · {coordenadas}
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
   1. FLUJO (Tipografía Líquida de Vidrio y Cromo — Marea Oceánica)
   -------------------------------------------------------------------------- */
export function WadeUtoFlujo() {
  return (
    <MarcoUtopia
      fotoNombre="wade-uto-1-flujo"
      indice="01"
      palabra="FLUJO"
      morfologia="MORFOLOGÍA ONDULANTE DE VIDRIO & TENSIÓN SUPERFICIAL"
      entorno="MAREA OCEÁNICA & ROCA BASÁLTICA"
      coordenadas="38°47'N 09°29'W"
      material="VIDRIO TUBULAR & CROMO LÍQUIDO"
    />
  );
}

/* --------------------------------------------------------------------------
   2. SISTEMAS (Tipografía Biomórfica Inflada con Zarcillos — Bosque Místico)
   -------------------------------------------------------------------------- */
export function WadeUtoSistemas() {
  return (
    <MarcoUtopia
      fotoNombre="wade-uto-2-sistemas"
      indice="02"
      palabra="SISTEMAS"
      morfologia="MORFOLOGÍA BIOMÓRFICA INFLADA & ZARCILLOS VEGETALES"
      entorno="BOSQUE DE PINOS & NIEBLA MATUTINA"
      coordenadas="46°35'N 08°30'E"
      material="POLÍMERO ATERCIOPELADO & LACA BERMELLÓN"
    />
  );
}

/* --------------------------------------------------------------------------
   3. BOTS (Tipografía Aerodinámica Paramétrica — Viento del Desierto)
   -------------------------------------------------------------------------- */
export function WadeUtoBots() {
  return (
    <MarcoUtopia
      fotoNombre="wade-uto-3-bots"
      indice="03"
      palabra="BOTS"
      morfologia="MORFOLOGÍA AERODINÁMICA PARAMÉTRICA & CINTA CONTINUA"
      entorno="DUNAS ROJAS & VIENTO DESÉRTICO"
      coordenadas="24°15'N 54°40'E"
      material="TITANIO ANODIZADO & LACA VIBRANTE"
    />
  );
}

/* --------------------------------------------------------------------------
   4. CODIGO (Tipografía Monolítica Estratificada — Cañón de Arenisca)
   -------------------------------------------------------------------------- */
export function WadeUtoCodigo() {
  return (
    <MarcoUtopia
      fotoNombre="wade-uto-4-codigo"
      indice="04"
      palabra="CODIGO"
      morfologia="MORFOLOGÍA ESTRATIFICADA DE FALLA TECTÓNICA"
      entorno="CAÑÓN DE ARENISCA & HAZ CENITAL"
      coordenadas="37°18'N 112°59'W"
      material="LÁMINAS DE TERRACOTA & CROMO ESPEJO"
    />
  );
}
