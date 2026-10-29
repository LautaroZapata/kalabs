import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BRASA, HUESO, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   Serie Editorial — Cinematografía Documental + Tipografía Suiza
   ========================================================================== */

const fondos = new Map<string, string>();

function cargarFondo(nombre?: string): string | null {
  if (!nombre) return null;
  let url = fondos.get(nombre);
  if (url) return url;

  const baseDir = path.resolve(process.cwd(), "feed-fondos");
  for (const ext of ["png", "jpg", "jpeg", "webp"]) {
    const p = path.resolve(baseDir, `${nombre}.${ext}`);
    if (!p.startsWith(baseDir)) return null;
    if (existsSync(p)) {
      const bytes = readFileSync(p);
      const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
      url = `data:${mime};base64,${bytes.toString("base64")}`;
      fondos.set(nombre, url);
      return url;
    }
  }
  return null;
}

export function EditorialPieza({
  rubro,
  registro,
  renglones,
  bajada,
  sello,
  fondoNombre,
}: {
  rubro: string;
  registro: string;
  renglones: string[];
  bajada: string;
  sello?: string;
  fondoNombre?: string;
}) {
  const fotoData = cargarFondo(fondoNombre);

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
      {/* 1. Capa de Fondo (Foto de film o trama industrial de respaldo) */}
      {fotoData ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fotoData}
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
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background: "linear-gradient(180deg, #161b1e 0%, #0c0e10 100%)",
          }}
        />
      )}

      {/* 2. Revelado y gradiente de exposición para legibilidad implacable */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(180deg, rgba(15, 18, 20, 0.78) 0%, rgba(15, 18, 20, 0.42) 38%, rgba(15, 18, 20, 0.92) 85%)",
        }}
      />

      {/* 3. Contenedor de contenido con área segura de Instagram (135px) */}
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
        {/* Encabezado: Clasificador de taller suizo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 22,
            borderBottom: "1px solid rgba(247, 242, 231, 0.22)",
            marginBottom: 60,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: BRASA,
                display: "flex",
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: PAPEL,
                textTransform: "uppercase",
              }}
            >
              {`KALABS · ${rubro}`}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "rgba(247, 242, 231, 0.65)",
              textTransform: "uppercase",
            }}
          >
            {`REG. ${registro} · MVD / UY`}
          </div>
        </div>

        {/* Titular Monumental en Bricolage Grotesque */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Display",
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: PAPEL,
            marginBottom: 40,
          }}
        >
          {renglones.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>

        {/* Aire */}
        <div style={{ display: "flex", flexGrow: 1 }} />

        {/* Bloque inferior: Filete + Bajada + Sello de Producción */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            paddingTop: 28,
            borderTop: "1px solid rgba(247, 242, 231, 0.22)",
            marginBottom: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 600,
              lineHeight: 1.4,
              color: HUESO,
              maxWidth: 880,
              marginBottom: sello ? 24 : 0,
            }}
          >
            {bajada}
          </div>

          {sello ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  borderRadius: 2,
                  border: "1px solid rgba(255, 107, 26, 0.45)",
                  background: "rgba(255, 107, 26, 0.12)",
                  color: BRASA,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {sello}
              </div>
            </div>
          ) : null}
        </div>

        {/* Pie: Isotipo Kalabs + Datos del estudio */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iso(BRASA)} alt="" width={26} height={26} />
            <div
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 700,
                color: PAPEL,
                letterSpacing: "-0.01em",
              }}
            >
              Kalabs
            </div>
            <div style={{ display: "flex", fontSize: 20, color: "rgba(247, 242, 231, 0.55)" }}>·</div>
            <div style={{ display: "flex", fontSize: 20, color: "rgba(247, 242, 231, 0.75)" }}>
              Estudio digital en Montevideo
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 21,
              fontWeight: 700,
              color: PAPEL,
              letterSpacing: "0.04em",
            }}
          >
            kalabs.dev
          </div>
        </div>
      </div>
    </div>
  );
}
