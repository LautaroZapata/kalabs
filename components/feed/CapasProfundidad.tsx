import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   DISEÑO POR CAPAS DE PROFUNDIDAD REAL (DEPTH TYPOGRAPHY)
   
   La tipografía monumental (Hanken Grotesk 800) se sitúa FÍSICAMENTE en el
   espacio 3D de la imagen real:
     Capa 1: Fotografía de fondo real (cielo, horizonte, entorno).
     Capa 2: Tipografía monumental (Hanken Grotesk 800) en el espacio tridimensional.
     Capa 3: Sujeto u objeto físico en primer plano (PNG con transparencia alfa)
             que corta y tapa parcialmente las letras.
     Capa 4: Metadatos editoriales de Kalabs (Mono, sobriedad, coordenadas).
   ========================================================================== */

function cargarAsset(relPath: string): string | null {
  const baseDir = path.resolve(process.cwd(), "feed-fondos");
  const p = path.resolve(baseDir, relPath);
  if (!p.startsWith(baseDir)) return null;
  if (existsSync(p)) {
    const bytes = readFileSync(p);
    const ext = path.extname(p).toLowerCase();
    const mime = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
    return `data:${mime};base64,${bytes.toString("base64")}`;
  }
  return null;
}

/* --------------------------------------------------------------------------
   PROPUESTA 1: EL MONOLITO (Roca de basalto en paisaje volcánico)
   La palabra "HORIZONTE" atraviesa el cielo y queda cortada por el monolito.
   -------------------------------------------------------------------------- */
export function CapasMonolito() {
  const fondo = cargarAsset("capa-monolito.png");
  const sujeto = cargarAsset("capas/capa-monolito-sujeto.png");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0d1012",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* CAPA 1: FONDO REAL COMPLETO */}
      {fondo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fondo}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* Gradiente sutil para integrar luz superior e inferior sin tapar la foto */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(13,16,18,0.4) 0%, rgba(13,16,18,0) 35%, rgba(13,16,18,0.65) 100%)",
        }}
      />

      {/* CAPA 2: TIPOGRAFÍA MONUMENTAL EN EL ESPACIO (Detrás del monolito) */}
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 0,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 148,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#F7F2E7",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            textShadow: "0 10px 40px rgba(0,0,0,0.45)",
          }}
        >
          HORIZONTE
        </span>
      </div>

      {/* CAPA 3: SUJETO EN PRIMER PLANO (El monolito físico de basalto recortado) */}
      {sujeto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={sujeto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* CAPA 4: METADATOS Y ACENTOS EDITORIALES EN PRIMERÍSIMO PLANO */}
      {/* Cabecera técnica */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: "#F7F2E7" }}>
            KALABS · 01
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(247,242,231,0.6)" }}>
          MONTEVIDEO / 2026
        </span>
      </div>

      {/* Bloque editorial inferior */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ width: 40, height: 2, background: BRASA, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.16em", color: BRASA, fontWeight: 700 }}>
            TERRENO & ESTRUCTURA
          </span>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.3,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#F7F2E7",
              letterSpacing: "-0.02em",
              maxWidth: 900,
              margin: 0,
            }}
          >
            Construir software sólido es como erigir piedra sobre el terreno: sin atajos, respetando la carga y diseñado para durar.
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 2: EL PILAR (Monolito brutalista de hormigón en campo abierto)
   La palabra "SISTEMAS" queda parcialmente oculta tras la columna de hormigón.
   -------------------------------------------------------------------------- */
export function CapasPilar() {
  const fondo = cargarAsset("capa-pilar.png");
  const sujeto = cargarAsset("capas/capa-pilar-sujeto.png");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#111417",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* CAPA 1: FONDO COMPLETO */}
      {fondo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fondo}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(17,20,23,0.35) 0%, rgba(17,20,23,0) 40%, rgba(17,20,23,0.7) 100%)",
        }}
      />

      {/* CAPA 2: TIPOGRAFÍA MONUMENTAL DETRÁS DEL PILAR */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 0,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 165,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#FAF7F2",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            textShadow: "0 8px 30px rgba(0,0,0,0.5)",
          }}
        >
          SISTEMAS
        </span>
      </div>

      {/* CAPA 3: SUJETO (Pilar de hormigón real con encofrado y grano) */}
      {sujeto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={sujeto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* CAPA 4: METADATOS Y TEXTOS */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: "#FAF7F2" }}>
            KALABS · 02
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(250,247,242,0.6)" }}>
          HORMIGÓN VISTO & CÓDIGO
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ width: 40, height: 2, background: BRASA, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.16em", color: BRASA, fontWeight: 700 }}>
            ARQUITECTURA DE INFRAESTRUCTURA
          </span>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.3,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#FAF7F2",
              letterSpacing: "-0.02em",
              maxWidth: 900,
              margin: 0,
            }}
          >
            La robustez de una plataforma no se decora. Se calcula desde los cimientos y se sostiene con precisión.
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 3: LA PIEZA DE ACERO (Materia física y mecanizado de precisión)
   La palabra "PRECISIÓN" emerge detrás del bloque cilíndrico de acero.
   -------------------------------------------------------------------------- */
export function CapasAcero() {
  const fondo = cargarAsset("paisaje-4-acero.png");
  const sujeto = cargarAsset("capas/acero-sujeto.png");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#0f1214",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* CAPA 1: FONDO REAL */}
      {fondo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fondo}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(15,18,20,0.5) 0%, rgba(15,18,20,0) 35%, rgba(15,18,20,0.8) 100%)",
        }}
      />

      {/* CAPA 2: TIPOGRAFÍA MONUMENTAL DETRÁS DEL ACERO */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 155,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#F4F4F6",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            textShadow: "0 10px 40px rgba(0,0,0,0.6)",
          }}
        >
          PRECISIÓN
        </span>
      </div>

      {/* CAPA 3: SUJETO (Pieza cilíndrica de acero torneado en primer plano) */}
      {sujeto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={sujeto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* CAPA 4: METADATOS TÉCNICOS */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: "#F4F4F6" }}>
            KALABS · 03
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(244,244,246,0.6)" }}>
          TOLERANCIA CERO · MATERIA
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ width: 40, height: 2, background: BRASA, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.16em", color: BRASA, fontWeight: 700 }}>
            METROLOGÍA & DESARROLLO
          </span>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.3,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#F4F4F6",
              letterSpacing: "-0.02em",
              maxWidth: 900,
              margin: 0,
            }}
          >
            Cada milímetro cuenta en un motor; cada milisegundo en una plataforma crítica. Desarrollamos con rigor industrial.
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 4: LA ESTRUCTURA (Monolito brutalista diagonal)
   La palabra "ESTRUCTURA" queda cortada en diagonal por la masa de hormigón.
   -------------------------------------------------------------------------- */
export function CapasHormigon() {
  const fondo = cargarAsset("paisaje-2-hormigon.png");
  const sujeto = cargarAsset("capas/hormigon-sujeto.png");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#121517",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* CAPA 1: FONDO REAL */}
      {fondo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fondo}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(18,21,23,0.4) 0%, rgba(18,21,23,0) 40%, rgba(18,21,23,0.75) 100%)",
        }}
      />

      {/* CAPA 2: TIPOGRAFÍA MONUMENTAL */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 0,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 140,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#F7F2E7",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          }}
        >
          ESTRUCTURA
        </span>
      </div>

      {/* CAPA 3: PARED DE HORMIGÓN EN PRIMER PLANO */}
      {sujeto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={sujeto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* CAPA 4: METADATOS */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: "#F7F2E7" }}>
            KALABS · 04
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(247,242,231,0.6)" }}>
          MONTEVIDEO / 2026
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ width: 40, height: 2, background: BRASA, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.16em", color: BRASA, fontWeight: 700 }}>
            FORMA Y RESISTENCIA
          </span>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.3,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#F7F2E7",
              letterSpacing: "-0.02em",
              maxWidth: 900,
              margin: 0,
            }}
          >
            La belleza de un sistema nace de su lógica interna. Cuando la arquitectura es sólida, la experiencia es fluida.
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 5: EL CORTE ARQUITECTÓNICO (Fachada angular contrapicada)
   La palabra "INGENIERÍA" queda cortada en ángulo por el edificio brutalista.
   -------------------------------------------------------------------------- */
export function CapasGeometria() {
  const fondo = cargarAsset("foto-1-arquitectura.png");
  const sujeto = cargarAsset("capas/arquitectura-sujeto.png");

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
      }}
    >
      {/* CAPA 1: FONDO REAL */}
      {fondo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fondo}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(12,15,18,0.4) 0%, rgba(12,15,18,0) 40%, rgba(12,15,18,0.75) 100%)",
        }}
      />

      {/* CAPA 2: TIPOGRAFÍA MONUMENTAL */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 0,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 145,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#F7F2E7",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            textShadow: "0 10px 40px rgba(0,0,0,0.6)",
          }}
        >
          INGENIERÍA
        </span>
      </div>

      {/* CAPA 3: EDIFICIO BRUTALISTA EN PRIMER PLANO */}
      {sujeto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={sujeto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1350,
            objectFit: "cover",
          }}
        />
      ) : null}

      {/* CAPA 4: METADATOS */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.14em", color: "#F7F2E7" }}>
            KALABS · 05
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.12em", color: "rgba(247,242,231,0.6)" }}>
          DISEÑO DE AUTOR
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ width: 40, height: 2, background: BRASA, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 14, fontFamily: "Mono", letterSpacing: "0.16em", color: BRASA, fontWeight: 700 }}>
            RIGOR & FUNCIONALIDAD
          </span>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.3,
              fontWeight: 800,
              fontFamily: "Cuerpo",
              color: "#F7F2E7",
              letterSpacing: "-0.02em",
              maxWidth: 900,
              margin: 0,
            }}
          >
            No creamos envoltorios vacíos. Diseñamos plataformas donde cada plano y cada interacción tienen un propósito exacto.
          </p>
        </div>
      </div>
    </div>
  );
}
