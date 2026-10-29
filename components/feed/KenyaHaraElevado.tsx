import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   SERIE KENYA HARA ELEVADA — EL ARTE DEL VACÍO (*MA*) Y LA PRECISIÓN JAPONESA

   1. HaraHorizonte    -> El Horizonte Infinito (Inspiración MUJI Horizon 2003)
   2. HaraMateria      -> La Materia y la Sombra (Inspiración Takeo Paper Show "Subtle")
   3. HaraArquitectura -> El Silencio Arquitectónico (Inspiración Tadao Ando x Kenya Hara)
   4. HaraCilindro     -> El Objeto de Precisión (Inspiración Hara Design Institute)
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
   1. EL HORIZONTE INFINITO (Inspiración Directa MUJI Horizon 2003)
   La línea del horizonte está empujada al 18% inferior. El 80% superior es
   puro cielo brumoso nacarado, con la tipografía anclada como una respiración.
   -------------------------------------------------------------------------- */
export function HaraHorizonte() {
  const foto = cargarFotoSegura("hara-1-horizonte");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#F4F0E8",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL-BLEED DEL HORIZONTE */}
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

      {/* Velo atmosférico muy sutil para fundir la luz del cielo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          background: "linear-gradient(180deg, rgba(244,240,232,0.3) 0%, rgba(244,240,232,0) 40%, rgba(244,240,232,0.1) 100%)",
        }}
      />

      {/* CABECERA: Sello vermilion Inkan y anclaje tipográfico */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 72,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Sello bermellón tipo Hanko japonés */}
        <div
          style={{
            width: 24,
            height: 24,
            background: BRASA,
            borderRadius: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 8, height: 8, background: "#F4F0E8", borderRadius: 1, display: "flex" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontSize: 18, fontFamily: "Cuerpo", fontWeight: 800, letterSpacing: "0.18em", color: "#16191D" }}>
            KALABS
          </span>
          <span style={{ fontSize: 11, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(22, 25, 29, 0.55)" }}>
            ESTUDIO DIGITAL
          </span>
        </div>
      </div>

      {/* Coordenadas en la esquina superior derecha */}
      <div
        style={{
          position: "absolute",
          top: 76,
          right: 72,
          display: "flex",
          color: "rgba(22, 25, 29, 0.45)",
          fontFamily: "Mono",
          fontSize: 12,
          letterSpacing: "0.14em",
        }}
      >
        34.9011° S · 56.1645° W
      </div>

      {/* DECLARACIÓN MONUMENTAL SERENA EN EL CIELO VACÍO */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          maxWidth: 820,
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.2em", color: BRASA }}>
          [01 / EL HORIZONTE]
        </span>
        <h1
          style={{
            fontSize: 56,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#16191D",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Un sistema bien construido no necesita anunciarse: sostiene el horizonte en silencio.
        </h1>
      </div>

      {/* PIE DE PÁGINA DISCRETO AL BORDE DEL HORIZONTE */}
      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(22, 25, 29, 0.15)",
          paddingTop: "20px",
        }}
      >
        <span style={{ fontSize: 12, fontFamily: "Mono", color: "rgba(22, 25, 29, 0.6)", letterSpacing: "0.12em" }}>
          ARQUITECTURA DIGITAL DE AUTOR
        </span>
        <span style={{ fontSize: 12, fontFamily: "Mono", fontWeight: 700, color: "#16191D", letterSpacing: "0.14em" }}>
          MONTEVIDEO / 2026
        </span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. LA MATERIA Y LA SOMBRA (Inspiración Takeo Paper Show "Subtle")
   Cubo de travertino blanco tallado sobre plano de algodón hueso,
   sombra alargada y disposición asimétrica zen.
   -------------------------------------------------------------------------- */
export function HaraMateria() {
  const foto = cargarFotoSegura("hara-2-sombra");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#F6F3EB",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "72px",
        justifyContent: "space-between",
      }}
    >
      {/* CABECERA ASIMÉTRICA */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 18, height: 18, background: BRASA, borderRadius: 2, display: "flex" }} />
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.2em", color: "#1A1D21" }}>
            KALABS · MATERIA
          </span>
        </div>
        <span style={{ fontSize: 12, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(26, 29, 33, 0.5)" }}>
          TAKEO SUBTLE · ED. 2026
        </span>
      </div>

      {/* FOTOGRAFÍA ESCULTÓRICA CENTRAL (CUBO Y SOMBRA ELEGANTE) */}
      <div
        style={{
          display: "flex",
          width: "100%",
          height: 520,
          position: "relative",
          overflow: "hidden",
          borderRadius: 2,
          margin: "auto 0",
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

      {/* BLOQUE ASIMÉTRICO DE TEXTO: PESO Y CALMA DE LA MATERIA */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          maxWidth: 820,
        }}
      >
        <div style={{ width: 32, height: 2, background: BRASA, display: "flex" }} />
        <h2
          style={{
            fontSize: 48,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#1A1D21",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Tratamos el código con el mismo peso, densidad y calma de la piedra tallada.
        </h2>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(26, 29, 33, 0.12)",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(26, 29, 33, 0.6)" }}>
            SIN EFECTOS SUPERFICIALES
          </span>
          <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#1A1D21" }}>
            ESTRUCTURA EXACTA
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. EL SILENCIO ARQUITECTÓNICO (Inspiración Tadao Ando x Kenya Hara)
   Un interior de hormigón claro y limpio donde entra una sola ranura de luz.
   "El orden es la forma más alta de la belleza."
   -------------------------------------------------------------------------- */
export function HaraArquitectura() {
  const foto = cargarFotoSegura("hara-3-arquitectura");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#EDE9E1",
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* FOTOGRAFÍA FULL-BLEED DEL ESPACIO */}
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
          background: "linear-gradient(180deg, rgba(237,233,225,0.4) 0%, rgba(237,233,225,0) 40%, rgba(237,233,225,0.6) 100%)",
        }}
      />

      {/* CABECERA */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 8, height: 8, background: BRASA, borderRadius: 1, display: "flex" }} />
          <span style={{ fontSize: 14, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.2em", color: "#16191D" }}>
            KALABS ARCHITECTURE
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(22, 25, 29, 0.6)" }}>
          TADAO ANDO & HARA
        </span>
      </div>

      {/* CUERPO CENTRAL */}
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          maxWidth: 800,
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.18em", color: BRASA }}>
          [LUZ & ORDEN]
        </span>
        <h1
          style={{
            fontSize: 58,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#16191D",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          El orden estructural es la forma más alta de la belleza.
        </h1>
        <p
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            fontWeight: 400,
            fontFamily: "Cuerpo",
            color: "rgba(22, 25, 29, 0.75)",
            maxWidth: 680,
            margin: 0,
          }}
        >
          Cuando cada plano y cada flujo de datos están en su lugar exacto, la tecnología se vuelve invisible y la experiencia es pura.
        </p>
      </div>

      {/* PIE */}
      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(22, 25, 29, 0.15)",
          paddingTop: "20px",
        }}
      >
        <span style={{ fontSize: 13, fontFamily: "Mono", color: "rgba(22, 25, 29, 0.6)" }}>
          MONTEVIDEO / 2026
        </span>
        <span style={{ fontSize: 13, fontFamily: "Mono", fontWeight: 700, color: "#16191D" }}>
          KALABS.DEV
        </span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. EL OBJETO DE PRECISIÓN (Inspiración Hara Design Institute)
   Cilindro de aluminio cepillado sobre papel hueso + eje milimétrico de Crouwel.
   -------------------------------------------------------------------------- */
export function HaraCilindro() {
  const foto = cargarFotoSegura("hara-4-cilindro");

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#F4F1EA",
        fontFamily: "Cuerpo",
        overflow: "hidden",
        padding: "72px",
        justifyContent: "space-between",
      }}
    >
      {/* CABECERA */}
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, background: BRASA, borderRadius: 2, display: "flex" }} />
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, letterSpacing: "0.2em", color: "#16191C" }}>
            KALABS METROLOGÍA
          </span>
        </div>
        <span style={{ fontSize: 13, fontFamily: "Mono", letterSpacing: "0.14em", color: "rgba(22, 25, 28, 0.5)" }}>
          TOLERANCIA 0.001MM
        </span>
      </div>

      {/* OBJETO CENTRAL CON LUZ Y CONTACTO SUTIL */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          alignItems: "center",
          margin: "auto 0",
          gap: 36,
        }}
      >
        <div
          style={{
            width: 760,
            height: 480,
            display: "flex",
            position: "relative",
            overflow: "hidden",
            borderRadius: 2,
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

        {/* EJE MATEMÁTICO DE CROUWEL QUE CRUZA */}
        <div
          style={{
            width: "100%",
            height: 1,
            background: "rgba(22, 25, 28, 0.2)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(22, 25, 28, 0.5)", marginTop: -20 }}>
            [EJE X: 0.00]
          </span>
          <span style={{ fontSize: 11, fontFamily: "Mono", color: BRASA, fontWeight: 700, marginTop: -20 }}>
            CALIBRACIÓN NATIVA
          </span>
          <span style={{ fontSize: 11, fontFamily: "Mono", color: "rgba(22, 25, 28, 0.5)", marginTop: -20 }}>
            [EJE X: 1.00]
          </span>
        </div>
      </div>

      {/* PIE DE ESPECIFICACIÓN */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          maxWidth: 820,
        }}
      >
        <h2
          style={{
            fontSize: 46,
            lineHeight: 1.15,
            fontWeight: 800,
            fontFamily: "Cuerpo",
            color: "#16191C",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Exactitud milimétrica antes que velocidad descontrolada.
        </h2>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 16,
            borderTop: "1px solid rgba(22, 25, 28, 0.12)",
          }}
        >
          <span style={{ fontSize: 12, fontFamily: "Mono", color: "rgba(22, 25, 28, 0.6)" }}>
            DISEÑO INDUSTRIAL & SOFTWARE
          </span>
          <span style={{ fontSize: 12, fontFamily: "Mono", fontWeight: 700, color: "#16191C" }}>
            KALABS · 2026
          </span>
        </div>
      </div>
    </div>
  );
}
