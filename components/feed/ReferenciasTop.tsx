import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   4 REFERENCIAS MAESTRAS DE ESTUDIOS TOP INTERNACIONALES

   1. RefBorsche      -> Bureau Borsche (Balenciaga, 032c, The Face)
   2. RefActualSource -> Actual Source / Standards Manual (Artefacto Físico)
   3. RefCollins      -> COLLINS (Spotify, San Francisco Symphony - Cartel Urbano)
   4. RefBasicAgency  -> Basic/Agency (Apple, Patagonia - Materia Oscura Tech)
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
   1. BUREAU BORSCHE: EL ARCHIVO EDITORIAL (Vanguardia / Portada de Culto)
   Fotografía arquitectónica enmarcada con precisión + tipografía monumental
   de borde a borde + fichas técnicas en monospace.
   -------------------------------------------------------------------------- */
export function RefBorsche() {
  const foto = cargarFotoSegura("ref-1-borsche");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0c0e10",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "60px",
        justifyContent: "space-between",
      }}
    >
      {/* CABECERA: Archivo institucional de vanguardia */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(247, 242, 231, 0.2)",
          paddingBottom: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 10, height: 10, borderRadius: 2, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.18em", color: "#F7F2E7" }}>
            KALABS ARCHIVE · ISSUE 01
          </span>
        </div>
        <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(247, 242, 231, 0.6)" }}>
          MONTEVIDEO / 2026
        </span>
      </div>

      {/* CUADRO FOTOGRÁFICO CENTRAL ENMARCADO CON PRECISIÓN (Passepartout suizo) */}
      <div
        style={{
          width: "100%",
          height: 680,
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#16191c",
          border: "1px solid rgba(247, 242, 231, 0.15)",
        }}
      >
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={foto}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : null}

        {/* Coordenadas en marcas angulares de visor de cámara */}
        <div style={{ position: "absolute", top: 20, left: 24, display: "flex", color: "#F7F2E7", fontFamily: "Mono", fontSize: 13, letterSpacing: "0.1em" }}>
          SEC.01 · BRUTALISMO & CÓDIGO
        </div>
        <div style={{ position: "absolute", bottom: 20, right: 24, display: "flex", color: "rgba(247, 242, 231, 0.7)", fontFamily: "Mono", fontSize: 13, letterSpacing: "0.1em" }}>
          34°54&apos;S 56°11&apos;W
        </div>
      </div>

      {/* BLOQUE INFERIOR: TIPOGRAFÍA MONUMENTAL Y MANIFIESTO */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <h1
            style={{
              fontSize: 104,
              lineHeight: 0.88,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#F7F2E7",
              letterSpacing: "-0.04em",
              margin: 0,
            }}
          >
            ESTRUCTURA
          </h1>
          <span style={{ fontSize: 18, fontFamily: "Mono", fontWeight: 700, color: BRASA, letterSpacing: "0.12em" }}>
            [KL-2026]
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingTop: 16, borderTop: "1px solid rgba(247, 242, 231, 0.15)" }}>
          <p
            style={{
              fontSize: 20,
              lineHeight: 1.35,
              fontWeight: 400,
              fontFamily: "Cuerpo",
              color: "rgba(247, 242, 231, 0.85)",
              maxWidth: 680,
              margin: 0,
            }}
          >
            El diseño de autor no sigue tendencias de plantilla. Resuelve problemas reales con rigor formal y carácter indestructible.
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            <span style={{ fontSize: 12, fontFamily: "Mono", color: "rgba(247, 242, 231, 0.5)", letterSpacing: "0.12em" }}>
              ESPECIFICACIÓN
            </span>
            <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: "#F7F2E7" }}>
              PRODUCCIÓN CONTINUA
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. ACTUAL SOURCE / STANDARDS MANUAL: EL ARTEFACTO FÍSICO
   Documentación fotográfica de un libro de diseño encuadernado en tela negra
   con acabados reales sobre mesa de estudio.
   -------------------------------------------------------------------------- */
export function RefActualSource() {
  const foto = cargarFotoSegura("ref-2-actualsource");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#181b1e",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL-BLEED DEL ARTEFACTO */}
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

      {/* Gradiente tenue superior e inferior para legibilidad editorial */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(20,23,26,0.65) 0%, rgba(20,23,26,0) 30%, rgba(20,23,26,0.75) 100%)",
        }}
      />

      {/* Marcas de imprenta / registro de fotomecánica */}
      <div style={{ position: "absolute", top: 36, left: 36, display: "flex", color: "rgba(247,242,231,0.45)", fontFamily: "Mono", fontSize: 18 }}>
        ⌜ SPEC-01
      </div>
      <div style={{ position: "absolute", top: 36, right: 36, display: "flex", color: "rgba(247,242,231,0.45)", fontFamily: "Mono", fontSize: 18 }}>
        KALABS ⌝
      </div>
      <div style={{ position: "absolute", bottom: 36, left: 36, display: "flex", color: "rgba(247,242,231,0.45)", fontFamily: "Mono", fontSize: 18 }}>
        ⌞ 2026
      </div>
      <div style={{ position: "absolute", bottom: 36, right: 36, display: "flex", color: "rgba(247,242,231,0.45)", fontFamily: "Mono", fontSize: 18 }}>
        KLB-02 ⌟
      </div>

      {/* CABECERA EDITORIAL */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: "#F7F2E7" }}>
            PUBLICACIÓN TÉCNICA KALABS
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(247,242,231,0.65)" }}>
          ENCUADERNACIÓN EN TELA · ED. LIMITADA
        </span>
      </div>

      {/* CONTENIDO INFERIOR: FICHA DE CATÁLOGO & AFIRMACIÓN CONTUNDENTE */}
      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div style={{ width: 48, height: 2, background: BRASA, display: "flex" }} />
        
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.16em", color: BRASA, fontWeight: 700 }}>
            ESPECIFICACIÓN DE MATERIA
          </span>
          <h2
            style={{
              fontSize: 34,
              lineHeight: 1.2,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#F7F2E7",
              letterSpacing: "-0.03em",
              maxWidth: 920,
              margin: 0,
            }}
          >
            Tratamos cada línea de código con el mismo peso, rigor y permanencia de un libro impreso en plomo.
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(247, 242, 231, 0.2)",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(247,242,231,0.6)" }}>
            CATÁLOGO: KLB-MANUAL-2026
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(247,242,231,0.6)" }}>
            ESTUDIO DIGITAL INDEPENDIENTE
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. COLLINS: EL CARTELISMO URBANO MONUMENTAL
   Un gran afiche tipográfico pegado con engrudo en un muro de hormigón urbano.
   Presencia en el mundo físico y escala arquitectónica.
   -------------------------------------------------------------------------- */
export function RefCollins() {
  const foto = cargarFotoSegura("ref-3-collins");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#1c1e22",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA URBANA CON MURO Y CARTEL */}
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

      {/* Sutil sombra de perspectiva urbana */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(18,20,24,0.4) 0%, rgba(18,20,24,0) 40%, rgba(18,20,24,0.6) 100%)",
        }}
      />

      {/* EL AFICHE URBANO TIPOGRÁFICO INTEGRADO EN LA ESCENA */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 120,
          right: 120,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {/* Cabecera del cartel pegado */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.2em", color: "#111417" }}>
            KALABS MANIFIESTO
          </span>
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
            MONTEVIDEO · 2026
          </span>
        </div>

        {/* Título Monumental Rotundo (estilo COLLINS / San Francisco Symphony) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <span
            style={{
              fontSize: 106,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#0F1215",
              letterSpacing: "-0.04em",
              lineHeight: 0.88,
            }}
          >
            EL SOFTWARE
          </span>
          <span
            style={{
              fontSize: 106,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#0F1215",
              letterSpacing: "-0.04em",
              lineHeight: 0.88,
            }}
          >
            QUE NO CAE
          </span>
          <span
            style={{
              fontSize: 106,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: BRASA,
              letterSpacing: "-0.04em",
              lineHeight: 0.88,
            }}
          >
            NO TIENE
          </span>
          <span
            style={{
              fontSize: 106,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#0F1215",
              letterSpacing: "-0.04em",
              lineHeight: 0.88,
            }}
          >
            TRUCOS.
          </span>
        </div>

        {/* Pie del cartel */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid #0F1215",
            paddingTop: 20,
          }}
        >
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.3,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#1a1e22",
              maxWidth: 540,
              margin: 0,
            }}
          >
            Construimos plataformas que absorben tráfico real y duran años.
          </p>
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: "#111417" }}>
            KALABS.DEV
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. BASIC/AGENCY: MATERIA OSCURA Y LUJO TECNOLÓGICO
   Titanio oscuro bajo luz rasante + grilla técnica de precisión absoluta.
   -------------------------------------------------------------------------- */
export function RefBasicAgency() {
  const foto = cargarFotoSegura("ref-4-basicagency");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#080a0c",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "60px",
        justifyContent: "space-between",
      }}
    >
      {/* CAPA 1: IMAGEN DE OBJETO EN FONDO OSCURO */}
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
            opacity: 0.85,
          }}
        />
      ) : null}

      {/* Degradado oscuro para integrar el objeto en el vacío de lujo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(8,10,12,0.8) 0%, rgba(8,10,12,0.15) 40%, rgba(8,10,12,0.85) 100%)",
        }}
      />

      {/* CABECERA TÉCNICA */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          paddingBottom: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "flex" }} />
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: "#F7F2E7" }}>
            KALABS · SISTEMAS EN TIEMPO REAL
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(247,242,231,0.5)" }}>
          METROLOGÍA 0.01MS
        </span>
      </div>

      {/* GRILLA MODULAR CENTRAL FLOTANTE (Estilo Apple Pro / Basic) */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          position: "relative",
          margin: "auto 0",
        }}
      >
        {/* Declaración monumental */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
          <div style={{ width: 36, height: 2, background: BRASA, display: "flex" }} />
          <h1
            style={{
              fontSize: 68,
              lineHeight: 1.05,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#FAF7F2",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Construido con la tolerancia de una pieza de relojería.
          </h1>
        </div>

        {/* Módulo de métricas de alta tecnología */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            background: "rgba(18, 22, 26, 0.75)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            padding: "24px",
            borderRadius: 4,
            width: 280,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(247,242,231,0.5)", letterSpacing: "0.1em" }}>
              TIEMPO DE RESPUESTA
            </span>
            <span style={{ fontSize: 26, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
              &lt; 14 MS
            </span>
          </div>

          <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.08)", display: "flex" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(247,242,231,0.5)", letterSpacing: "0.1em" }}>
              DISPONIBILIDAD
            </span>
            <span style={{ fontSize: 26, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
              99.99 %
            </span>
          </div>

          <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.08)", display: "flex" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(247,242,231,0.5)", letterSpacing: "0.1em" }}>
              ESTADO DE KERNEL
            </span>
            <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: "#10b981" }}>
              ● OPTIMIZADO
            </span>
          </div>
        </div>
      </div>

      {/* PIE DE ESPECIFICACIÓN */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: "20px",
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(247,242,231,0.6)", letterSpacing: "0.1em" }}>
          TITANIO GRADO 5 & CÓDIGO NATIVO
        </span>
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
          KALABS.DEV · ESTUDIO
        </span>
      </div>
    </div>
  );
}
