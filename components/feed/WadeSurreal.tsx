import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA } from "@/lib/feed";

/* ==========================================================================
   SERIE WADE & LETA — FANTASÍA & REALIDAD (PERSPECTIVAS DISRUPTIVAS)

   Perspectivas y ópticas radicales con escalas humanas e íntimas:
   - Macro rasante con bokeh f/1.4 (hierba desenfocada en primer plano)
   - Vista aérea en picado (Land Art visto desde arriba a 60°)
   - Teleobjetivo cinematográfico 135mm (composición asimétrica por tercios)
   - Ángulo holandés dinámico a 24mm (escorzo en fisura de roca)

   Morfologías raras que fusionan fantasía especulativa y naturaleza real:
   mercurio líquido en levitación, cintas de titanio que canalizan olas,
   bulbos inflados aterciopelados y obsidiana con ámbar reflectante.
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

interface MarcoSurrealProps {
  fotoNombre: string;
  indice: string;
  palabra: string;
  optica: string;
  escala: string;
  morfologia: string;
  coordenadas: string;
}

function MarcoSurreal({
  fotoNombre,
  indice,
  palabra,
  optica,
  escala,
  morfologia,
  coordenadas,
}: MarcoSurrealProps) {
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
      {/* FOTOGRAFÍA SURREAL GENERADA CON Z-IMAGE TURBO */}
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

      {/* MARCAS TÉCNICAS DE ÓPTICA Y ENCUADRE */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 48,
          display: "flex",
          color: "rgba(255,255,255,0.75)",
          fontFamily: "Mono",
          fontSize: 14,
          letterSpacing: "0.1em",
        }}
      >
        ⌜ {optica}
      </div>
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 48,
          display: "flex",
          color: "rgba(255,255,255,0.75)",
          fontFamily: "Mono",
          fontSize: 14,
          letterSpacing: "0.1em",
        }}
      >
        SURREAL // {indice} ⌝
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
            KALABS // FANTASÍA & REALIDAD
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
          {escala}
        </span>
      </div>

      {/* PLACA INFERIOR DE INSTALACIÓN — DEJA RESPIRAR EL ENTORNO */}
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
        {/* Identificador y concepto morfológico */}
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
   1. CODIGO (Macro Rasante Íntimo f/1.4 — Vidrio Opalino y Mercurio Flotante)
   -------------------------------------------------------------------------- */
export function WadeSurMacro() {
  return (
    <MarcoSurreal
      fotoNombre="wade-sur-1-macro"
      indice="01"
      palabra="CODIGO"
      optica="80MM F/1.4 MACRO BOKEH"
      escala="ESCALA ÍNTIMA (60 CM) · RAS DE SUELO"
      morfologia="VIDRIO OPALINO & MERCURIO LÍQUIDO EN GRAVEDAD CERO"
      coordenadas="BOSQUE HÚMEDO // MUSGO & ROCÍO"
    />
  );
}

/* --------------------------------------------------------------------------
   2. FLUJO (Aérea Picada 60° — Cintas de Titanio en Playa Volcánica)
   -------------------------------------------------------------------------- */
export function WadeSurAerea() {
  return (
    <MarcoSurreal
      fotoNombre="wade-sur-2-aerea"
      indice="02"
      palabra="FLUJO"
      optica="DRONE 60° HIGH-ANGLE BIRD'S-EYE"
      escala="LAND ART COSTERA · SOMBRAS ALARGADAS"
      morfologia="CINTAS DE TITANIO TORNASOLADO & AGUA SALADA"
      coordenadas="COSTA VOLCÁNICA NEGRA // MAREA ALTA"
    />
  );
}

/* --------------------------------------------------------------------------
   3. SISTEMAS (Telefoto 135mm Asimétrico — Bulbos Inflados & Filamentos)
   -------------------------------------------------------------------------- */
export function WadeSurTelefoto() {
  return (
    <MarcoSurreal
      fotoNombre="wade-sur-3-telefoto"
      indice="03"
      palabra="SISTEMAS"
      optica="135MM CINEMATIC COMPRESSION"
      escala="ESCALA HUMANA (1.8M) · TERCIO ASIMÉTRICO"
      morfologia="BULBOS INFLADOS ATERCIOPELADOS & FILAMENTOS ORGÁNICOS"
      coordenadas="CRESTA ALPINA // PICOS NEVADOS DE FONDO"
    />
  );
}

/* --------------------------------------------------------------------------
   4. BOTS (Ángulo Holandés 24mm 15° — Obsidiana & Ámbar Prismático)
   -------------------------------------------------------------------------- */
export function WadeSurHolandes() {
  return (
    <MarcoSurreal
      fotoNombre="wade-sur-4-holandes"
      indice="04"
      palabra="BOTS"
      optica="24MM DYNAMIC DUTCH TILT 15°"
      escala="ESCALA MEDIA ENCASTRO GEOLÓGICO"
      morfologia="OBSIDIANA ESPEJADA & ÁMBAR TRASLÚCIDO PRISMÁTICO"
      coordenadas="FISURA DE CAÑÓN // DESTELLO CENITAL"
    />
  );
}
