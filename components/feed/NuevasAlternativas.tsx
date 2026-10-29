import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   4 NUEVAS ALTERNATIVAS MAESTRAS DE DISEÑO GRÁFICO

   1. AltKenyaHara -> Kenya Hara & Wim Crouwel (El Vacío Zen y la Grilla Racional)
   2. AltJetset    -> Experimental Jetset (La Grilla Deconstruida / Ámsterdam)
   3. AltSaville   -> Peter Saville & Factory Records (Artefacto Científico Industrial)
   4. AltVignelli  -> Massimo Vignelli & Otl Aicher (El Diagrama Maestro / Arquitectura)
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
   1. KENYA HARA x WIM CROUWEL: EL VACÍO ZEN Y LA GRILLA RACIONAL
   75% espacio negativo en papel hueso cálido, un elemento escultórico central,
   y micro-anclajes tipográficos milimétricos en coordenadas cartesianas.
   -------------------------------------------------------------------------- */
export function AltKenyaHara() {
  const foto = cargarFotoSegura("alt-1-kenyahara");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#F5F2EB",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "72px",
        justifyContent: "space-between",
      }}
    >
      {/* CABECERA MINIMALISTA ZEN */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.24em", color: "#181B1E" }}>
            KALABS
          </span>
          <span style={{ fontSize: 12, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(24, 27, 30, 0.5)" }}>
            ESTUDIO DIGITAL
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.16em", color: "rgba(24, 27, 30, 0.7)" }}>
            34.9011° S, 56.1645° W
          </span>
        </div>
      </div>

      {/* ISLA ESCULTÓRICA CENTRAL (Fotografía con sombra tenue y aire alrededor) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          margin: "auto 0",
          gap: 48,
        }}
      >
        <div
          style={{
            width: 720,
            height: 480,
            display: "flex",
            position: "relative",
            overflow: "hidden",
            borderRadius: 2,
            boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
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
          ) : (
            <div style={{ width: "100%", height: "100%", background: "#EAE6DE", display: "flex" }} />
          )}
        </div>

        {/* Declaración Zen en Hanken Grotesk 800 */}
        <h1
          style={{
            fontSize: 52,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#181B1E",
            letterSpacing: "-0.03em",
            textAlign: "center",
            maxWidth: 780,
            margin: 0,
          }}
        >
          El software verdaderamente sólido opera en silencio.
        </h1>
      </div>

      {/* BASE: Ejes de Grilla Racional de Crouwel */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          gap: 16,
        }}
      >
        {/* Línea milimétrica de coordenadas */}
        <div
          style={{
            width: "100%",
            height: 1,
            background: "rgba(24, 27, 30, 0.15)",
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ width: 1, height: 8, background: "#181B1E", marginTop: -3, display: "flex" }} />
          <div style={{ width: 1, height: 8, background: "rgba(24, 27, 30, 0.3)", marginTop: -3, display: "flex" }} />
          <div style={{ width: 1, height: 8, background: "rgba(24, 27, 30, 0.3)", marginTop: -3, display: "flex" }} />
          <div style={{ width: 1, height: 8, background: "rgba(24, 27, 30, 0.3)", marginTop: -3, display: "flex" }} />
          <div style={{ width: 1, height: 8, background: "#181B1E", marginTop: -3, display: "flex" }} />
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, fontFamily: "Mono", color: "rgba(24, 27, 30, 0.5)", letterSpacing: "0.14em" }}>
            [X: 0.00] · MONTEVIDEO
          </span>
          <span style={{ fontSize: 12, fontFamily: "Mono", color: "rgba(24, 27, 30, 0.5)", letterSpacing: "0.14em" }}>
            ESPACIO ACTIVO · VACÍO & FORMA
          </span>
          <span style={{ fontSize: 12, fontFamily: "Mono", fontWeight: 700, color: "#181B1E", letterSpacing: "0.14em" }}>
            [X: 1.00]
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. EXPERIMENTAL JETSET: LA GRILLA DECONSTRUIDA
   Líneas estructurales visibles, cruces de registro (+), división modular
   rigurosa, tipografía negra en Hanken Grotesk 800 y lenguaje como materia.
   -------------------------------------------------------------------------- */
export function AltJetset() {
  const textura = cargarFotoSegura("alt-2-papelcrudo");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#EAE5DC",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "60px",
      }}
    >
      {/* TEXTURA DE PAPEL CRUDO DE FONDO */}
      {textura ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={textura}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
            opacity: 0.4,
          }}
        />
      ) : null}

      {/* MARCO MODULAR DE 4 CUADRANTES ESTRUCTURALES */}
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          border: "2px solid #0D1012",
          position: "relative",
        }}
      >
        {/* CRUCES DE REGISTRO EN ESQUINAS */}
        <div style={{ position: "absolute", top: -14, left: -14, display: "flex", fontSize: 20, fontFamily: "Mono", color: "#0D1012", fontWeight: 700 }}>+</div>
        <div style={{ position: "absolute", top: -14, right: -14, display: "flex", fontSize: 20, fontFamily: "Mono", color: "#0D1012", fontWeight: 700 }}>+</div>
        <div style={{ position: "absolute", bottom: -14, left: -14, display: "flex", fontSize: 20, fontFamily: "Mono", color: "#0D1012", fontWeight: 700 }}>+</div>
        <div style={{ position: "absolute", bottom: -14, right: -14, display: "flex", fontSize: 20, fontFamily: "Mono", color: "#0D1012", fontWeight: 700 }}>+</div>

        {/* FILA 1: CABECERA TÉCNICA (2 MÓDULOS) */}
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 160,
            borderBottom: "2px solid #0D1012",
          }}
        >
          {/* Módulo 1.1 */}
          <div
            style={{
              width: "55%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "24px",
              borderRight: "2px solid #0D1012",
            }}
          >
            <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: "#0D1012" }}>
              [SEC.01 / FICHA TÉCNICA]
            </span>
            <span style={{ fontSize: 22, fontFamily: "Cuerpo", fontWeight: 800, color: "#0D1012" }}>
              KALABS ESTUDIO DE SOFTWARE
            </span>
          </div>

          {/* Módulo 1.2 */}
          <div
            style={{
              width: "45%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "24px",
            }}
          >
            <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: BRASA }}>
              ESTRUCTURA VISIBLE
            </span>
            <span style={{ fontSize: 14, fontFamily: "Mono", color: "rgba(13, 16, 18, 0.7)" }}>
              PATENTE ARCH-2026-UY
            </span>
          </div>
        </div>

        {/* FILA 2: EL MANIFIESTO TIPOGRÁFICO CRUDO (Experimental Jetset Style) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "100%",
            flex: 1,
            padding: "48px 36px",
            borderBottom: "2px solid #0D1012",
            gap: 4,
          }}
        >
          <span style={{ fontSize: 94, lineHeight: 0.88, fontWeight: 800, fontFamily: "Cuerpo", color: "#0D1012", letterSpacing: "-0.04em" }}>
            CERO
          </span>
          <span style={{ fontSize: 94, lineHeight: 0.88, fontWeight: 800, fontFamily: "Cuerpo", color: "#0D1012", letterSpacing: "-0.04em" }}>
            ADORNOS.
          </span>
          <span style={{ fontSize: 94, lineHeight: 0.88, fontWeight: 800, fontFamily: "Cuerpo", color: BRASA, letterSpacing: "-0.04em" }}>
            PURA
          </span>
          <span style={{ fontSize: 94, lineHeight: 0.88, fontWeight: 800, fontFamily: "Cuerpo", color: "#0D1012", letterSpacing: "-0.04em" }}>
            ESTRUCTURA.
          </span>
        </div>

        {/* FILA 3: PIE EXPLICATIVO Y CÓDIGO DE IMPRENTA */}
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 180,
          }}
        >
          <div
            style={{
              width: "70%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              padding: "24px 32px",
              borderRight: "2px solid #0D1012",
            }}
          >
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.35,
                fontWeight: 700,
                fontFamily: "Cuerpo",
                color: "#0D1012",
                margin: 0,
              }}
            >
              Eliminamos toda capa innecesaria entre el dato y la pantalla. Cuando la lógica interna es impecable, el diseño emerge solo.
            </p>
          </div>

          <div
            style={{
              width: "30%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "16px",
              background: "#0D1012",
            }}
          >
            <span style={{ fontSize: 18, fontFamily: "Mono", fontWeight: 700, color: "#EAE5DC", letterSpacing: "0.1em" }}>
              KALABS
            </span>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: BRASA, letterSpacing: "0.12em", marginTop: 4 }}>
              AMSTERDAM/MVD
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. PETER SAVILLE x FACTORY RECORDS: EL ARTEFACTO CIENTÍFICO E INDUSTRIAL
   Códigos cromáticos industriales, numeración enigmática de catálogo,
   fotografía de laboratorio óptico y elegancia de culto británico.
   -------------------------------------------------------------------------- */
export function AltSaville() {
  const foto = cargarFotoSegura("alt-3-saville");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0a0c0e",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "60px",
        justifyContent: "space-between",
      }}
    >
      {/* CAPA 1: IMAGEN DE LABORATORIO ÓPTICO Y PRISMA */}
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
            opacity: 0.65,
          }}
        />
      ) : null}

      {/* Velo atmosférico oscuro de estudio */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(10,12,14,0.7) 0%, rgba(10,12,14,0.2) 40%, rgba(10,12,14,0.85) 100%)",
        }}
      />

      {/* CABECERA: Código de Catálogo de Culto (Estilo Factory Records) */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          borderBottom: "1px solid rgba(250, 247, 242, 0.15)",
          paddingBottom: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.2em", color: "#FAF7F2" }}>
            FAC · KALABS · 01
          </span>
          <span style={{ fontSize: 12, fontFamily: "Mono", color: BRASA, letterSpacing: "0.14em" }}>
            MUESTRA ESPECÍFICA
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.6)", letterSpacing: "0.14em" }}>
          REGISTRO CIENTÍFICO 2026
        </span>
      </div>

      {/* BARRA LATERAL / CÓDIGO CROMÁTICO INDUSTRIAL DE PETER SAVILLE */}
      <div
        style={{
          position: "absolute",
          top: 240,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div style={{ width: 14, height: 14, background: "#E35B27", display: "flex" }} />
        <div style={{ width: 14, height: 14, background: "#F7F2E7", display: "flex" }} />
        <div style={{ width: 14, height: 14, background: "#718096", display: "flex" }} />
        <div style={{ width: 14, height: 14, background: "#2D3748", display: "flex" }} />
        <div style={{ width: 14, height: 14, background: "#1A202C", display: "flex" }} />
        <span style={{ fontSize: 10, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.4)", transform: "rotate(90deg)", marginTop: 24, letterSpacing: "0.1em" }}>
          CODE.01
        </span>
      </div>

      {/* BLOQUE CENTRAL / INFERIOR: DECLARACIÓN & TABLA DE ESPECIFICACIÓN */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 32,
          position: "relative",
          maxWidth: 820,
        }}
      >
        <h1
          style={{
            fontSize: 64,
            lineHeight: 1.05,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Calibrado para operar sin fricción en el mundo real.
        </h1>

        {/* Tabla de laboratorio en celdas técnicas */}
        <div
          style={{
            display: "flex",
            width: "100%",
            border: "1px solid rgba(250, 247, 242, 0.15)",
            background: "rgba(14, 17, 20, 0.8)",
          }}
        >
          <div style={{ flex: 1, padding: "18px 24px", borderRight: "1px solid rgba(250, 247, 242, 0.15)", display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.5)", letterSpacing: "0.12em" }}>
              COMPACTACIÓN
            </span>
            <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
              TURBOPACK 16.4.3
            </span>
          </div>
          <div style={{ flex: 1, padding: "18px 24px", borderRight: "1px solid rgba(250, 247, 242, 0.15)", display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.5)", letterSpacing: "0.12em" }}>
              VERIFICACIÓN
            </span>
            <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
              SHA-256 INTEGRO
            </span>
          </div>
          <div style={{ flex: 1, padding: "18px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.5)", letterSpacing: "0.12em" }}>
              LOCALIDAD
            </span>
            <span style={{ fontSize: 15, fontFamily: "Mono", fontWeight: 700, color: "#FAF7F2" }}>
              MONTEVIDEO · UY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. MASSIMO VIGNELLI x OTL AICHER: EL DIAGRAMA MAESTRO
   Pensamiento claro hecho visible. Arquitectura esquemática de software,
   nodos vectoriales ortogonales, tipografía matemática y orden absoluto.
   -------------------------------------------------------------------------- */
export function AltVignelli() {
  const blueprint = cargarFotoSegura("alt-4-vignelli");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0c0f12",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "64px",
        justifyContent: "space-between",
      }}
    >
      {/* FONDO DE PLANO TÉCNICO MILIMÉTRICO */}
      {blueprint ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={blueprint}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
            opacity: 0.25,
          }}
        />
      ) : null}

      {/* CABECERA VIGNELLI / UNIGRID */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          borderBottom: "2px solid #FAF7F2",
          paddingBottom: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 22, fontFamily: "Cuerpo", fontWeight: 800, color: "#FAF7F2", letterSpacing: "-0.02em" }}>
            KALABS
          </span>
          <span style={{ fontSize: 14, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.6)", letterSpacing: "0.12em" }}>
            / ARQUITECTURA DE SISTEMAS
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: BRASA, letterSpacing: "0.14em" }}>
          TOPOLOGÍA PRIMARIA · 01
        </span>
      </div>

      {/* EL DIAGRAMA ESQUEMÁTICO CENTRAL (Información como Arte) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          gap: 24,
          position: "relative",
          margin: "auto 0",
        }}
      >
        {/* NODO 1: INGESTA */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(22, 26, 30, 0.85)",
            border: "1px solid rgba(250, 247, 242, 0.2)",
            padding: "24px 32px",
            borderRadius: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
              01
            </span>
            <span style={{ fontSize: 20, fontFamily: "Cuerpo", fontWeight: 800, color: "#FAF7F2" }}>
              NODO DE ENTRADA & VALIDACIÓN ESTRICTA
            </span>
          </div>
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "#10b981", letterSpacing: "0.1em" }}>
            TIEMPO CONSTANTE
          </span>
        </div>

        {/* LÍNEA DE CONEXIÓN VERTICAL */}
        <div style={{ width: 2, height: 28, background: "#FAF7F2", marginLeft: 44, display: "flex" }} />

        {/* NODO 2: NÚCLEO NATIVO */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(22, 26, 30, 0.95)",
            border: "2px solid #FAF7F2",
            padding: "24px 32px",
            borderRadius: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
              02
            </span>
            <span style={{ fontSize: 20, fontFamily: "Cuerpo", fontWeight: 800, color: "#FAF7F2" }}>
              MOTOR COMPUTACIONAL NATIVO (SIN INTERMEDIARIOS)
            </span>
          </div>
          <span style={{ fontSize: 13, fontFamily: "Mono", color: BRASA, letterSpacing: "0.1em", fontWeight: 700 }}>
            ALTA FRECUENCIA
          </span>
        </div>

        {/* LÍNEA DE CONEXIÓN VERTICAL */}
        <div style={{ width: 2, height: 28, background: "#FAF7F2", marginLeft: 44, display: "flex" }} />

        {/* NODO 3: DISTRIBUCIÓN */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(22, 26, 30, 0.85)",
            border: "1px solid rgba(250, 247, 242, 0.2)",
            padding: "24px 32px",
            borderRadius: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
              03
            </span>
            <span style={{ fontSize: 20, fontFamily: "Cuerpo", fontWeight: 800, color: "#FAF7F2" }}>
              DISTRIBUCIÓN EDGE GLOBAL & PERSISTENCIA
            </span>
          </div>
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "#10b981", letterSpacing: "0.1em" }}>
            ZERO LOSS
          </span>
        </div>
      </div>

      {/* PIE DE PÁGINA: LA MÁXIMA DE VIGNELLI */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          position: "relative",
          borderTop: "1px solid rgba(250, 247, 242, 0.2)",
          paddingTop: "24px",
        }}
      >
        <h2
          style={{
            fontSize: 38,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          El orden estructural es la mayor de todas las fuerzas.
        </h2>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(250, 247, 242, 0.5)" }}>
            INGENIERÍA VISIBLE · KALABS 2026
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", color: BRASA, fontWeight: 700 }}>
            DIAGRAMA 01-A
          </span>
        </div>
      </div>
    </div>
  );
}
