import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   PAISAJES Y OBJETOS MONUMENTALES CON TEXTO INTEGRADO
   La imagen real predomina al 100%. El texto se integra en la composición.
   ========================================================================== */

function cargarFoto(nombre: string): string | null {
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
   OPCIÓN 1: EL HORIZONTE (Inmensidad de agua y cielo, texto cinematográfico)
   -------------------------------------------------------------------------- */
export function PaisajeHorizonte() {
  const foto = cargarFoto("paisaje-1-horizonte");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: TINTA,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* Paisaje 100% full bleed */}
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "#1c2429" }} />
      )}

      {/* Gradiente atmosférico ultra suave que no mata la foto */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(180deg, rgba(15,18,20,0.55) 0%, rgba(15,18,20,0.05) 40%, rgba(15,18,20,0.7) 100%)",
        }}
      />

      {/* Marcas de encuadre de cámara 35mm en esquinas */}
      <div style={{ position: "absolute", top: 40, left: 40, display: "flex", color: "rgba(247,242,231,0.4)", fontFamily: "Mono", fontSize: 16 }}>
        ⌜ 35MM
      </div>
      <div style={{ position: "absolute", top: 40, right: 40, display: "flex", color: "rgba(247,242,231,0.4)", fontFamily: "Mono", fontSize: 16 }}>
        KALABS ⌝
      </div>

      {/* Contenido integrado en el cielo y el horizonte */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `120px ${MARGEN}px 80px`,
        }}
      >
        {/* Tag sutil integrado */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 30 }}>
          <div style={{ width: 8, height: 8, borderRadius: 1, background: BRASA, display: "flex" }} />
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.16em", color: "rgba(247,242,231,0.85)" }}>
            ESTUDIO DIGITAL · MONTEVIDEO
          </span>
        </div>

        {/* Titular respirando en la inmensidad del cielo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: 800,
            fontSize: 78,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: PAPEL,
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          <span>Sistemas que perduran.</span>
          <span style={{ color: BRASA }}>Sin fecha de vencimiento.</span>
        </div>

        {/* El paisaje respira completamente */}
        <div style={{ display: "flex", flexGrow: 1 }} />

        {/* Cierre al pie sobre el agua */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 242, 231, 0.25)",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: 650 }}>
            <span style={{ fontSize: 24, fontWeight: 600, color: PAPEL, lineHeight: 1.35, textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>
              Desarrollo web, automatizaciones y arquitectura de software concebidos para durar años, no meses.
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iso(BRASA)} alt="" width={24} height={24} />
            <span style={{ fontSize: 20, fontWeight: 800, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   OPCIÓN 2: EL HORMIGÓN MONUMENTAL (Arquitectura Brutalista & Sombra)
   -------------------------------------------------------------------------- */
export function PaisajeHormigon() {
  const foto = cargarFoto("paisaje-2-hormigon");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: TINTA,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "#333" }} />
      )}

      {/* Sutil viñeta */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(180deg, rgba(15,18,20,0.6) 0%, rgba(15,18,20,0.1) 40%, rgba(15,18,20,0.85) 90%)",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `110px ${MARGEN}px 80px`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
          <span style={{ fontSize: 17, fontFamily: "Mono", fontWeight: 700, color: PAPEL, letterSpacing: "0.12em" }}>
            [ ARQUITECTURA SÓLIDA ]
          </span>
          <span style={{ fontSize: 16, fontFamily: "Mono", color: "rgba(247,242,231,0.6)" }}>
            ESTÁNDAR ESTRUCTURAL
          </span>
        </div>

        {/* Titular imponente proyectado sobre el hormigón */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: 800,
            fontSize: 82,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            color: PAPEL,
            textShadow: "0 3px 15px rgba(0,0,0,0.6)",
          }}
        >
          <span>La solidez</span>
          <span>no se improvisa.</span>
          <span style={{ color: BRASA }}>Se construye.</span>
        </div>

        <div style={{ display: "flex", flexGrow: 1 }} />

        {/* Bajada */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 242, 231, 0.25)",
            paddingTop: 24,
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 600, color: PAPEL, maxWidth: 660, lineHeight: 1.35 }}>
            Bases de datos confiables, interfaces sin fricción y código pensado para resistir el crecimiento real de una empresa.
          </span>
          <span style={{ fontSize: 20, fontWeight: 800, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   OPCIÓN 3: LA RUTA EN LA NIEBLA (Perspectiva, asfalto y horizonte)
   -------------------------------------------------------------------------- */
export function PaisajeRuta() {
  const foto = cargarFoto("paisaje-3-ruta");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: TINTA,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "#222" }} />
      )}

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(180deg, rgba(15,18,20,0.65) 0%, rgba(15,18,20,0.1) 45%, rgba(15,18,20,0.85) 90%)",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `110px ${MARGEN}px 80px`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, color: PAPEL, letterSpacing: "0.14em" }}>
            [ EN RUTA · LOGÍSTICA & FLUJOS ]
          </span>
          <span style={{ fontSize: 16, fontFamily: "Mono", color: "rgba(247,242,231,0.7)" }}>
            34°53&apos;S · 56°10&apos;W
          </span>
        </div>

        {/* Titular integrado en el horizonte y la niebla */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: 800,
            fontSize: 76,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: PAPEL,
            textShadow: "0 3px 20px rgba(0,0,0,0.7)",
          }}
        >
          <span>El camino más corto</span>
          <span style={{ color: BRASA }}>es un sistema claro.</span>
        </div>

        <div style={{ display: "flex", flexGrow: 1 }} />

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 242, 231, 0.25)",
            paddingTop: 24,
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 600, color: PAPEL, maxWidth: 660, lineHeight: 1.35 }}>
            Optimizamos procesos para que cada pedido, chofer y recurso llegue a destino sin vueltas ni pérdidas de tiempo.
          </span>
          <span style={{ fontSize: 20, fontWeight: 800, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   OPCIÓN 4: EL OBJETO ESCULTÓRICO (Bloque de Acero / Precisión Táctil)
   -------------------------------------------------------------------------- */
export function PaisajeAcero() {
  const foto = cargarFoto("paisaje-4-acero");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: TINTA,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={foto}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "#111" }} />
      )}

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(180deg, rgba(15,18,20,0.7) 0%, rgba(15,18,20,0.15) 40%, rgba(15,18,20,0.9) 85%)",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `110px ${MARGEN}px 80px`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, color: BRASA, letterSpacing: "0.14em" }}>
            [ MECÁNICA DIGITAL ]
          </span>
          <span style={{ fontSize: 16, fontFamily: "Mono", color: "rgba(247,242,231,0.6)" }}>
            TOLERANCIA CERO
          </span>
        </div>

        {/* Titular */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: 800,
            fontSize: 74,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: PAPEL,
            textShadow: "0 3px 20px rgba(0,0,0,0.7)",
          }}
        >
          <span>Lo que está bien hecho</span>
          <span style={{ color: BRASA }}>no se rompe.</span>
        </div>

        <div style={{ display: "flex", flexGrow: 1 }} />

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 242, 231, 0.25)",
            paddingTop: 24,
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 600, color: PAPEL, maxWidth: 660, lineHeight: 1.35 }}>
            En la industria o en el código, el oficio se mide en la precisión de los encajes. Hacemos software robusto y a medida.
          </span>
          <span style={{ fontSize: 20, fontWeight: 800, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
        </div>
      </div>
    </div>
  );
}
