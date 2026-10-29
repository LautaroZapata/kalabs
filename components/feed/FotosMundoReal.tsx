import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BONE_DIM, BRASA, HUESO, INK_4, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   5 CRITERIOS DE DISEÑO GRÁFICO BASADOS EN IMÁGENES DEL MUNDO REAL
   100% Hanken Grotesk (fuente="Cuerpo") + JetBrains Mono (fuente="Mono")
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
   1. EL RECORTE EDITORIAL (Swiss Photo Grid / Estilo Revista Monocle)
   60% foto arquitectónica limpia + 40% bloque de imprenta tipográfico
   -------------------------------------------------------------------------- */
export function FotoEstilo1Editorial() {
  const foto = cargarFoto("foto-1-arquitectura");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: PAPEL,
        padding: `70px ${MARGEN}px ${MARGEN}px`,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* 60% Foto limpia con marco */}
      <div
        style={{
          width: "100%",
          height: 660,
          position: "relative",
          display: "flex",
          borderRadius: 4,
          overflow: "hidden",
          border: "1px solid rgba(15, 18, 20, 0.14)",
          marginBottom: 36,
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
          <div style={{ width: "100%", height: "100%", background: "#e5dec9", display: "flex" }} />
        )}

        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            display: "flex",
            padding: "6px 12px",
            background: "rgba(15, 18, 20, 0.8)",
            color: PAPEL,
            fontSize: 15,
            fontFamily: "Mono",
            fontWeight: 700,
            borderRadius: 2,
          }}
        >
          [ KALABS · ARQUITECTURA DIGITAL ]
        </div>
      </div>

      {/* 40% Bloque Tipográfico de Imprenta */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 14,
          borderBottom: "1px solid rgba(15, 18, 20, 0.14)",
          marginBottom: 24,
        }}
      >
        <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, color: BRASA }}>
          CRITERIO 01 / ESTRUCTURA
        </span>
        <span style={{ fontSize: 16, fontFamily: "Mono", color: "rgba(15, 18, 20, 0.5)" }}>
          MONTEVIDEO · 2026
        </span>
      </div>

      {/* Titular en Hanken Grotesk 800 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.06,
          letterSpacing: "-0.03em",
          color: TINTA,
          marginBottom: 20,
        }}
      >
        <span>Una buena estructura no se nota.</span>
        <span style={{ color: BRASA }}>Se nota cuando no está.</span>
      </div>

      {/* Bajada */}
      <div
        style={{
          display: "flex",
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.38,
          color: INK_4,
          maxWidth: 880,
          marginBottom: 30,
        }}
      >
        Diseñamos sitios web y sistemas donde cada dato tiene un único lugar. Sin parches, sin pantallas de más y con código limpio que escala con su empresa.
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Pie */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={22} height={22} />
          <span style={{ fontSize: 19, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 16, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 16, color: "rgba(15, 18, 20, 0.7)" }}>Estudio digital</span>
        </div>
        <span style={{ fontSize: 18, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. FOTOGRAFÍA A SANGRE COMPLETA (Cinematic Poster / Estilo A24 o Apple)
   100% foto nocturna inmersiva con tipografía integrada en el espacio negativo
   -------------------------------------------------------------------------- */
export function FotoEstilo2Sangre() {
  const foto = cargarFoto("foto-2-noche");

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
      {/* Foto de fondo 100% */}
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
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "#111417" }} />
      )}

      {/* Revelado de exposición suave */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(180deg, rgba(15, 18, 20, 0.75) 0%, rgba(15, 18, 20, 0.25) 40%, rgba(15, 18, 20, 0.92) 80%)",
        }}
      />

      {/* Contenido */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `110px ${MARGEN}px ${MARGEN}px`,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 20,
            borderBottom: "1px solid rgba(247, 242, 231, 0.2)",
            marginBottom: 60,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, background: BRASA, display: "flex" }} />
            <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>
              [ KALABS · SISTEMAS 24/7 ]
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: BONE_DIM, fontFamily: "Mono" }}>
            REG. 02 · MVD
          </div>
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
            marginBottom: 36,
          }}
        >
          <span>La ciudad no se detiene</span>
          <span>a las ocho de la noche.</span>
          <span style={{ color: BRASA, marginTop: 10 }}>El software de su empresa tampoco.</span>
        </div>

        <div style={{ display: "flex", flexGrow: 1 }} />

        {/* Bajada */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            paddingTop: 24,
            borderTop: "1px solid rgba(247, 242, 231, 0.2)",
            marginBottom: 30,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1.38,
              color: HUESO,
              maxWidth: 880,
            }}
          >
            Sistemas de turnos, confirmación de pedidos y monitoreo de flotas que atienden, procesan y asignan solos mientras usted descansa. Automatizar el negocio es devolverle el tiempo a quien lo maneja.
          </div>
        </div>

        {/* Pie */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iso(BRASA)} alt="" width={24} height={24} />
            <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Kalabs</span>
            <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
            <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Sistemas en tiempo real</span>
          </div>
          <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. LA METÁFORA FÍSICA REAL (Conceptual Realism / Objetos con significado)
   Foto macro de llaves maestras sobre piedra + titular de alto impacto
   -------------------------------------------------------------------------- */
export function FotoEstilo3Metafora() {
  const foto = cargarFoto("foto-3-llaves");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: TINTA,
        padding: `110px ${MARGEN}px ${MARGEN}px`,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 20,
          borderBottom: "1px solid rgba(247, 242, 231, 0.2)",
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 10, height: 10, background: BRASA, display: "flex" }} />
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>
            [ METÁFORAS DE OFICIO ]
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: BONE_DIM, fontFamily: "Mono" }}>
          SEGURIDAD & PROPIEDAD
        </div>
      </div>

      {/* Titular */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 800,
          fontSize: 70,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: PAPEL,
          marginBottom: 32,
        }}
      >
        <span>¿Quién tiene las llaves</span>
        <span style={{ color: BRASA }}>del software de su empresa?</span>
      </div>

      {/* Foto real del objeto (llaves de bronce) */}
      <div
        style={{
          width: "100%",
          height: 480,
          position: "relative",
          display: "flex",
          borderRadius: 6,
          overflow: "hidden",
          border: "1px solid rgba(247, 242, 231, 0.16)",
          marginBottom: 34,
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
          <div style={{ width: "100%", height: "100%", background: "#222", display: "flex" }} />
        )}
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 24,
          borderTop: "1px solid rgba(247, 242, 231, 0.2)",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            lineHeight: 1.38,
            color: HUESO,
            maxWidth: 880,
          }}
        >
          En muchas empresas, una sola persona tiene la contraseña del servidor, el dominio y las bases de datos. Desarrollamos con permisos auditables, sin ataduras y con el código siempre a nombre del cliente.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(BRASA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Software con código propio</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. MESA DE LUZ / COLLAGE DOCUMENTAL (Mixed Media de Fotógrafo)
   Fondo Hueso con fotos reveladas apoyadas y anotaciones técnicas
   -------------------------------------------------------------------------- */
export function FotoEstilo4Collage() {
  const fotoDetalle = cargarFoto("foto-4-detalle");
  const fotoArqui = cargarFoto("foto-1-arquitectura");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: HUESO,
        padding: `110px ${MARGEN}px ${MARGEN}px`,
        fontFamily: "Cuerpo",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 20,
          borderBottom: "1px solid rgba(15, 18, 20, 0.16)",
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              padding: "4px 10px",
              background: TINTA,
              color: PAPEL,
              fontSize: 15,
              fontWeight: 700,
              fontFamily: "Mono",
              borderRadius: 2,
            }}
          >
            MESA DE TRABAJO
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: INK_4 }}>
            HOJA DE PRUEBA · OFICIO
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "rgba(15, 18, 20, 0.5)", fontFamily: "Mono" }}>
          MVD · EST. 2025
        </div>
      </div>

      {/* Titular */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 800,
          fontSize: 70,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: TINTA,
          marginBottom: 34,
        }}
      >
        <span>El oficio y la diferencia</span>
        <span style={{ color: BRASA }}>están en el milímetro.</span>
      </div>

      {/* Dos fotos apoyadas estilo mesa de revelado */}
      <div style={{ display: "flex", gap: 24, marginBottom: 36 }}>
        {/* Foto 1 (Detalle macro) */}
        <div
          style={{
            flex: 1,
            height: 380,
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            padding: 10,
            borderRadius: 4,
            boxShadow: "0 8px 20px rgba(15, 18, 20, 0.08)",
            border: "1px solid rgba(15, 18, 20, 0.12)",
          }}
        >
          <div style={{ width: "100%", height: 320, overflow: "hidden", display: "flex", borderRadius: 2 }}>
            {fotoDetalle ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={fotoDetalle} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "#ccc", display: "flex" }} />
            )}
          </div>
          <span style={{ marginTop: 8, fontSize: 14, fontFamily: "Mono", color: "rgba(15, 18, 20, 0.6)" }}>
            TOMA #04 · MECÁNICA
          </span>
        </div>

        {/* Foto 2 (Contexto) */}
        <div
          style={{
            flex: 1,
            height: 380,
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            padding: 10,
            borderRadius: 4,
            boxShadow: "0 8px 20px rgba(15, 18, 20, 0.08)",
            border: "1px solid rgba(15, 18, 20, 0.12)",
          }}
        >
          <div style={{ width: "100%", height: 320, overflow: "hidden", display: "flex", borderRadius: 2 }}>
            {fotoArqui ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={fotoArqui} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "#ccc", display: "flex" }} />
            )}
          </div>
          <span style={{ marginTop: 8, fontSize: 14, fontFamily: "Mono", color: "rgba(15, 18, 20, 0.6)" }}>
            TOMA #01 · ESTRUCTURA
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 24,
          borderTop: "1px solid rgba(15, 18, 20, 0.16)",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            lineHeight: 1.38,
            color: INK_4,
            maxWidth: 880,
          }}
        >
          La diferencia entre un sistema que la gente usa todos los días y uno que abandonan no son las funciones: es el tiempo de carga, la claridad de pantalla y la precisión con la que resuelve el problema.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(15, 18, 20, 0.7)" }}>Precisión y desarrollo digital</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   5. BLANCO Y NEGRO ANALÓGICO + GOLPE DE BRASA
   Foto B&W documental de alto contraste + bloque puro en naranja Brasa
   -------------------------------------------------------------------------- */
export function FotoEstilo5Monocromo() {
  const foto = cargarFoto("foto-5-byn");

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
      {/* Foto B&W completa */}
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
            filter: "grayscale(100%)",
          }}
        />
      ) : (
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "#111" }} />
      )}

      {/* Gradiente de exposición */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(180deg, rgba(15, 18, 20, 0.82) 0%, rgba(15, 18, 20, 0.3) 45%, rgba(15, 18, 20, 0.95) 85%)",
        }}
      />

      {/* Contenedor */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `110px ${MARGEN}px ${MARGEN}px`,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 20,
            borderBottom: "1px solid rgba(247, 242, 231, 0.25)",
            marginBottom: 50,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, background: BRASA, display: "flex" }} />
            <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>
              [ KALABS · DOCUMENTAL ]
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: BONE_DIM, fontFamily: "Mono" }}>
            SERIE 05 · MVD
          </div>
        </div>

        {/* Titular sobre la foto */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: 800,
            fontSize: 74,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: PAPEL,
            marginBottom: 36,
          }}
        >
          <span>En un mercado</span>
          <span>lleno de ruido...</span>
        </div>

        <div style={{ display: "flex", flexGrow: 1 }} />

        {/* Bloque sólido de color Brasa */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: BRASA,
            borderRadius: 6,
            padding: "32px 36px",
            marginBottom: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              fontWeight: 800,
              fontSize: 48,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: TINTA,
              marginBottom: 14,
            }}
          >
            ...la sobriedad es la única ventaja.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 23,
              fontWeight: 600,
              lineHeight: 1.35,
              color: TINTA,
            }}
          >
            No hacemos sitios que parecen plantillas ni agregamos tecnología por moda. Hacemos desarrollo web, automatizaciones y sistemas que perduran.
          </div>
        </div>

        {/* Pie */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iso(PAPEL)} alt="" width={24} height={24} />
            <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Kalabs</span>
            <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
            <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Estudio digital en Montevideo</span>
          </div>
          <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
        </div>
      </div>
    </div>
  );
}
