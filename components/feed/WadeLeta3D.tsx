import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   SERIE WADE & LETA — ESCULTURAS 3D TIPOGRÁFICAS EN EL MUNDO REAL

   Inspirado en "Paint Your Own Path" (Leta Sobierajski & Wade Jeffree x Toyota):
   Tipografía y formas escultóricas 3D de escala monumental, con acabados de
   laca vibrante y cromo, físicamente integradas en paisajes naturales reales
   con sombras y luces reales.

   1. WadePradera -> Pradera Verde y Cielo Abierto (Rolling Hills)
   2. WadeCosta   -> Costa Rocosa y Acantilado Marino (Rugged Ocean Rocks)
   3. WadeDunas   -> Dunas de Arena y Viento (Desert Dunes Balance)
   4. WadeBosque  -> Bosque Húmedo y Musgo (Misty Pine Clearing)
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

/* --------------------------------------------------------------------------
   1. LA PRADERA (Wade & Leta Clásico)
   Esculturas tipográficas 3D en laca naranja brasa y azul cobalto posadas
   sobre colinas verdes, con sombras nítidas y hierba tocando la base.
   -------------------------------------------------------------------------- */
export function WadePradera() {
  const foto = cargarFotoSegura("wade-1-pradera");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0c1014",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL BLEED DE LA INSTALACIÓN ESCULTÓRICA */}
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* Degradado tenue para contraste de textos editoriales */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(12,16,20,0.55) 0%, rgba(12,16,20,0) 25%, rgba(12,16,20,0) 70%, rgba(12,16,20,0.85) 100%)",
        }}
      />

      {/* Marcas de encuadre fotográfico de 35mm */}
      <div style={{ position: "absolute", top: 36, left: 36, display: "flex", color: "rgba(255,255,255,0.7)", fontFamily: "Mono", fontSize: 16 }}>
        ⌜ 35MM
      </div>
      <div style={{ position: "absolute", top: 36, right: 36, display: "flex", color: "rgba(255,255,255,0.7)", fontFamily: "Mono", fontSize: 16 }}>
        KLB-01 ⌝
      </div>

      {/* CABECERA EDITORIAL CONTEMPORÁNEA */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.18em", color: "#FAF7F2" }}>
            KALABS ESCULTURAS PÚBLICAS
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(250,247,242,0.75)" }}>
          MONTEVIDEO · 2026
        </span>
      </div>

      {/* BLOQUE INFERIOR: DECLARACIÓN DISRUPTIVA */}
      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: BRASA }}>
            [01 / ESCALA & PAISAJE]
          </span>
          <span style={{ fontSize: 12, fontFamily: "Mono", color: "rgba(250,247,242,0.6)" }}>
            COLINAS & NATURALEZA
          </span>
        </div>

        <h1
          style={{
            fontSize: 44,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.03em",
            maxWidth: 880,
            margin: 0,
            textShadow: "0 4px 24px rgba(0,0,0,0.4)",
          }}
        >
          El software no tiene por qué ser gris. Construimos sistemas vivos y memorables.
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(250,247,242,0.7)" }}>
            INSTALACIÓN FÍSICA ESCULTÓRICA
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
            KALABS.DEV
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. LA COSTA (Acantilado Marino y Rocas Húmedas)
   Esculturas 3D en laca brillante y cromo sobre rocas oceánicas oscuras
   bajo la luz dorada del atardecer costero.
   -------------------------------------------------------------------------- */
export function WadeCosta() {
  const foto = cargarFotoSegura("wade-2-costa");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0d1116",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL BLEED */}
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(13,17,22,0.5) 0%, rgba(13,17,22,0) 30%, rgba(13,17,22,0.8) 100%)",
        }}
      />

      {/* CABECERA */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.18em", color: "#FAF7F2" }}>
            KALABS · COSTA ATLÁNTICA
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(250,247,242,0.75)" }}>
          ROCA & SALITRE
        </span>
      </div>

      {/* BLOQUE INFERIOR */}
      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: BRASA }}>
          [02 / RESISTENCIA A LA INTEMPERIE]
        </span>

        <h1
          style={{
            fontSize: 44,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.03em",
            maxWidth: 880,
            margin: 0,
            textShadow: "0 4px 24px rgba(0,0,0,0.5)",
          }}
        >
          Esculpido para absorber olas reales y soportar el paso del tiempo.
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(250,247,242,0.7)" }}>
            LACA POLIURETÁNICA & CROMO SOBRE ROCA
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
            34°58&apos;S 54°56&apos;W
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. LAS DUNAS (Equilibrio y Tensión en la Arena)
   Formas 3D y letras apiladas en equilibrio precario sobre dunas doradas,
   con sombras pronunciadas por el viento.
   -------------------------------------------------------------------------- */
export function WadeDunas() {
  const foto = cargarFotoSegura("wade-3-dunas");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#16130e",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL BLEED */}
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(22,19,14,0.45) 0%, rgba(22,19,14,0) 30%, rgba(22,19,14,0.8) 100%)",
        }}
      />

      {/* CABECERA */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.18em", color: "#FAF7F2" }}>
            KALABS · DUNAS & DESIERTO
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(250,247,242,0.75)" }}>
          PAINT YOUR OWN PATH
        </span>
      </div>

      {/* BLOQUE INFERIOR */}
      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: BRASA }}>
          [03 / EQUILIBRIO & TENSIÓN]
        </span>

        <h1
          style={{
            fontSize: 44,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.03em",
            maxWidth: 880,
            margin: 0,
            textShadow: "0 4px 24px rgba(0,0,0,0.5)",
          }}
        >
          Equilibrio y tensión estructural sobre cualquier terreno.
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(250,247,242,0.7)" }}>
            FORMAS GEOMÉTRICAS APILADAS EN EQUILIBRIO
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
            EDICIÓN LIMITADA 2026
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. EL BOSQUE (Naturaleza Mística y Musgo)
   Esculturas 3D en laca brillante lila y naranja entre pinos y rayos de sol.
   -------------------------------------------------------------------------- */
export function WadeBosque() {
  const foto = cargarFotoSegura("wade-4-bosque");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0c130f",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL BLEED */}
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(12,19,15,0.45) 0%, rgba(12,19,15,0) 30%, rgba(12,19,15,0.85) 100%)",
        }}
      />

      {/* CABECERA */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.18em", color: "#FAF7F2" }}>
            KALABS · BOSQUE & NATURALEZA
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(250,247,242,0.75)" }}>
          LUZ & FOLLAJE
        </span>
      </div>

      {/* BLOQUE INFERIOR */}
      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: BRASA }}>
          [04 / INTEGRACIÓN ORGÁNICA]
        </span>

        <h1
          style={{
            fontSize: 44,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.03em",
            maxWidth: 880,
            margin: 0,
            textShadow: "0 4px 24px rgba(0,0,0,0.5)",
          }}
        >
          Tecnología integrada con el entorno natural, no impuesta sobre él.
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(250,247,242,0.7)" }}>
            CLARO ENTRE PINOS & MUSGO HÚMEDO
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
            KALABS ESTUDIO
          </span>
        </div>
      </div>
    </div>
  );
}
