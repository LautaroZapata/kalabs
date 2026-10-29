import { BONE_DIM, BRASA, HUESO, INK_4, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   5 ALTERNATIVAS "MUNDO REAL" PARA KALABS
   Basadas en objetos, situaciones cotidianas y problemas tangibles.
   100% Hanken Grotesk 800 (recta) + JetBrains Mono. Cero abstracciones.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. EL CUADERNO DE TURNOS (El dolor del objeto físico roto)
   -------------------------------------------------------------------------- */
export function RealCuaderno() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: PAPEL,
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
          borderBottom: "1px solid rgba(15, 18, 20, 0.14)",
          marginBottom: 44,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ padding: "4px 10px", background: "#b02a1a", color: "#ffffff", fontSize: 16, fontWeight: 700, fontFamily: "Mono", borderRadius: 2 }}>
            PROBLEMA REAL
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: TINTA }}>
            TALLER MECÁNICO · MONTEVIDEO
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "rgba(15, 18, 20, 0.5)", fontFamily: "Mono" }}>
          PÉRDIDA: $ 45.000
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
          color: TINTA,
          marginBottom: 40,
        }}
      >
        <span>Este cuaderno le costó $45.000</span>
        <span style={{ color: "#b02a1a" }}>a un taller el mes pasado.</span>
      </div>

      {/* Recreación de hoja de libreta con anotaciones */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          borderRadius: 8,
          border: "1px solid rgba(15, 18, 20, 0.16)",
          padding: "30px 36px",
          gap: 16,
          boxShadow: "0 10px 24px rgba(15, 18, 20, 0.05)",
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid rgba(15, 18, 20, 0.1)", paddingBottom: 10 }}>
          <span style={{ fontSize: 17, fontFamily: "Mono", color: INK_4, fontWeight: 700 }}>AGENDA DE TALLER · JUEVES 16</span>
          <span style={{ fontSize: 16, fontFamily: "Mono", color: "#b02a1a", fontWeight: 700 }}>[ HOJA TRASPAPELADA ]</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 20, fontFamily: "Mono", color: INK_4 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>08:30 — Gol blanco · Cambio de pastillas</span>
            <span style={{ color: "#1b7a43", fontWeight: 700 }}>✓ ENTREGADO</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", background: "rgba(176, 42, 26, 0.08)", padding: "6px 10px", borderRadius: 4 }}>
            <span style={{ color: "#b02a1a", textDecoration: "line-through" }}>10:00 — Hilux gris · Service motor completo</span>
            <span style={{ color: "#b02a1a", fontWeight: 700 }}>✕ CLIENTE SE FUE</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>11:30 — Peugeot 208 · Alineación</span>
            <span style={{ color: "rgba(15, 18, 20, 0.4)" }}>Pendiente</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 24,
          borderTop: "1px solid rgba(15, 18, 20, 0.14)",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.38,
            color: INK_4,
            maxWidth: 880,
          }}
        >
          Una hoja suelta con un service que nadie pasó a la pizarra. El cliente esperó dos horas con el camión parado y se fue con la competencia. Pasar los turnos al celular lleva menos de una semana y no pierde un solo registro.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(15, 18, 20, 0.7)" }}>Sistemas a medida para talleres</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. EL AUDIO DE WHATSAPP (La fricción real de la noche)
   -------------------------------------------------------------------------- */
export function RealAudioWP() {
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
          marginBottom: 44,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ padding: "4px 10px", background: "#25D366", color: "#000000", fontSize: 16, fontWeight: 800, fontFamily: "Mono", borderRadius: 2 }}>
            WHATSAPP BUSINESS
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL }}>
            FRICCIÓN DIARIA
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "#25D366", fontFamily: "Mono" }}>
          DOMINGO · 23:42 HS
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
          marginBottom: 40,
        }}
      >
        <span>Domingo, 23:42 hs.</span>
        <span style={{ color: BRASA }}>O contestás vos, o contesta el sistema.</span>
      </div>

      {/* Burbuja hiperrealista de audio de WhatsApp */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#1f2c34",
          borderRadius: "8px 18px 18px 18px",
          padding: "24px 28px",
          gap: 14,
          maxWidth: 680,
          border: "1px solid rgba(255, 255, 255, 0.08)",
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              background: "#25D366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#000000",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            ▶
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, flexGrow: 1 }}>
            <div style={{ display: "flex", height: 8, background: "rgba(255, 255, 255, 0.2)", borderRadius: 4, overflow: "hidden" }}>
              <div style={{ width: "45%", background: "#25D366" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontFamily: "Mono", color: "rgba(255, 255, 255, 0.6)" }}>
              <span>01:14</span>
              <span>02:48</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.8)", fontStyle: "italic", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: 10 }}>
          «Hola, buenas noches. Quería saber si me podés agendar para mañana lunes a primera hora o el martes...»
        </div>
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 26,
          borderTop: "1px solid rgba(247, 242, 231, 0.2)",
          marginBottom: 32,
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
          El cliente que manda un mensaje a la medianoche no espera al lunes a las nueve. Si nadie confirma, abre Google y le escribe al de la vuelta. Automatizar la respuesta inmediata y la reserva salva ventas todos los fines de semana.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(BRASA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Bots y automatizaciones en WhatsApp</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. CÓDIGO REAL / BEHIND THE SCENES (La cocina del estudio)
   -------------------------------------------------------------------------- */
export function RealCodigo() {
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
          marginBottom: 44,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 10, height: 10, background: BRASA, display: "flex" }} />
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>
            KALABS / TALLER DE CÓDIGO
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "#4ade80", fontFamily: "Mono" }}>
          STATUS: EN PRODUCCIÓN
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
        <span>Menos reuniones de dos horas.</span>
        <span style={{ color: BRASA }}>Más código que resuelve cosas.</span>
      </div>

      {/* Ventana de código real */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#080a0b",
          borderRadius: 8,
          border: "1px solid rgba(247, 242, 231, 0.15)",
          overflow: "hidden",
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#14171a", padding: "12px 18px", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: "#ff5f56" }} />
          <div style={{ width: 10, height: 10, borderRadius: 5, background: "#ffbd2e" }} />
          <div style={{ width: 10, height: 10, borderRadius: 5, background: "#27c93f" }} />
          <span style={{ marginLeft: 12, fontSize: 14, fontFamily: "Mono", color: "rgba(255, 255, 255, 0.5)" }}>
            api/reservas/webhook.ts
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", padding: "20px 24px", fontFamily: "Mono", fontSize: 17, lineHeight: 1.5, color: "#e2e8f0" }}>
          <div style={{ display: "flex", gap: 8 }}><span style={{ color: "#f43f5e" }}>export async function</span> <span style={{ color: "#38bdf8" }}>POST</span><span>(req: Request) &#123;</span></div>
          <div style={{ display: "flex", paddingLeft: 24 }}><span style={{ color: "#94a3b8" }}>// Procesa el mensaje de WhatsApp sin demoras</span></div>
          <div style={{ display: "flex", paddingLeft: 24, gap: 8 }}><span style={{ color: "#f43f5e" }}>const</span> <span>&#123; cliente, telefono, turno &#125; =</span> <span style={{ color: "#f43f5e" }}>await</span> <span>req.json();</span></div>
          <div style={{ display: "flex", paddingLeft: 24, gap: 8 }}><span style={{ color: "#f43f5e" }}>await</span> <span>supabase.from(</span><span style={{ color: "#a3e635" }}>&apos;turnos&apos;</span><span>).insert(&#123; cliente, turno &#125;);</span></div>
          <div style={{ display: "flex", paddingLeft: 24, gap: 8 }}><span style={{ color: "#f43f5e" }}>await</span> <span>confirmarWhatsApp(telefono, turno);</span></div>
          <div style={{ display: "flex", paddingLeft: 24, gap: 8 }}><span style={{ color: "#f43f5e" }}>return</span> <span>Response.json(&#123; ok:</span> <span style={{ color: "#38bdf8" }}>true</span><span>, latencia:</span> <span style={{ color: "#a3e635" }}>&apos;140ms&apos;</span> <span>&#125;);</span></div>
          <div style={{ display: "flex" }}>&#125;</div>
        </div>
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
          No vendemos consultorías eternas de PowerPoint ni humo de inteligencia artificial. Nos sentamos, entendemos dónde se le traba el trabajo a su empresa y entregamos software probado que corre en producción.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(BRASA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Ingeniería de software en Montevideo</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. LA GRÚA EN LA RUTA / CASO VIAGRÚA (Logística real en la calle)
   -------------------------------------------------------------------------- */
export function RealAuxilioRuta() {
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
          marginBottom: 44,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ padding: "4px 10px", background: BRASA, color: TINTA, fontSize: 16, fontWeight: 800, fontFamily: "Mono", borderRadius: 2 }}>
            SISTEMAS EN VIVO
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL }}>
            CASO REAL: VIAGRÚA
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: BONE_DIM, fontFamily: "Mono" }}>
          FLOTAS · MVD / RUTA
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
        <span>Lluvia, 02:30 AM en la ruta.</span>
        <span style={{ color: BRASA }}>El chofer no puede atender el teléfono.</span>
      </div>

      {/* Widget de rastreo satelital real */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: INK_4,
          borderRadius: 8,
          border: "1px solid rgba(247, 242, 231, 0.16)",
          padding: "24px 28px",
          gap: 16,
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>UNIDAD 04 · EN RUTA (GPS ACTIVO)</span>
          <span style={{ fontSize: 14, fontFamily: "Mono", color: "#4ade80", background: "rgba(74, 222, 128, 0.12)", padding: "4px 10px", borderRadius: 2 }}>
            ● TRASLADO ASIGNADO
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", background: "rgba(15, 18, 20, 0.6)", padding: "16px 20px", borderRadius: 4 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: PAPEL }}>Ruta Interbalnearia Km 34</span>
            <span style={{ fontSize: 16, color: BONE_DIM }}>Chofer: R. Méndez · Auxilio mecánico pesado</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            <span style={{ fontSize: 17, fontFamily: "Mono", color: BRASA, fontWeight: 700 }}>LLEGADA EN 12 MIN</span>
            <span style={{ fontSize: 14, fontFamily: "Mono", color: "rgba(247, 242, 231, 0.5)" }}>0 LLAMADAS HECHAS</span>
          </div>
        </div>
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
          ViaGrúa ubica cada grúa y cada servicio en una sola pantalla en tiempo real. La central sabe quién está libre y quién va en camino, y el cliente sigue el auxilio desde el celular sin llamar cada cinco minutos para preguntar por dónde vienen.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(BRASA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>ViaGrúa</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Software desarrollado por Kalabs</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>via-grua.vercel.app</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   5. EL TORNO INDUSTRIAL / CASO OLEO CÁCERES (Oficio pesado vs. web vieja)
   -------------------------------------------------------------------------- */
export function RealIndustria() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: PAPEL,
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
          borderBottom: "1px solid rgba(15, 18, 20, 0.14)",
          marginBottom: 44,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ padding: "4px 10px", background: TINTA, color: PAPEL, fontSize: 16, fontWeight: 700, fontFamily: "Mono", borderRadius: 2 }}>
            CASO REAL
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: TINTA }}>
            OLEOHIDRÁULICA CÁCERES
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "rgba(15, 18, 20, 0.5)", fontFamily: "Mono" }}>
          ANCAP · UTE · ARMADA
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
          color: TINTA,
          marginBottom: 40,
        }}
      >
        <span>Veinte años de oficio</span>
        <span style={{ color: BRASA }}>no pueden mostrarse en una web de 2008.</span>
      </div>

      {/* Ficha de planta industrial */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: HUESO,
          borderRadius: 6,
          border: "1px solid rgba(15, 18, 20, 0.18)",
          padding: "26px 30px",
          gap: 16,
          marginBottom: 36,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(15, 18, 20, 0.12)", paddingBottom: 10 }}>
          <span style={{ fontSize: 17, fontFamily: "Mono", color: INK_4, fontWeight: 700 }}>FABRICACIÓN Y REPARACIÓN HIDRÁULICA</span>
          <span style={{ fontSize: 16, fontFamily: "Mono", color: BRASA, fontWeight: 700 }}>ESTÁNDAR MILIMÉTRICO</span>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 15, fontFamily: "Mono", color: "rgba(15, 18, 20, 0.6)" }}>CLIENTES REGULARES</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: TINTA }}>ANCAP · UTE · Armada Nacional</span>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 15, fontFamily: "Mono", color: "rgba(15, 18, 20, 0.6)" }}>CAPACIDAD EN PLANTA</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: TINTA }}>Torno 4m · Banco de prueba 350 bar</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 24,
          borderTop: "1px solid rgba(15, 18, 20, 0.14)",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.38,
            color: INK_4,
            maxWidth: 880,
          }}
        >
          En la fábrica de Cáceres no hay humo: hay tornos pesados, soldadura de precisión y cilindros para remolcadores navales. Diseñamos su sitio para que cualquier gerente o jefe de compras entienda el peso de la empresa antes del primer clic.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(15, 18, 20, 0.7)" }}>Desarrollo web industrial en Montevideo</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>oleocaceres.uy</span>
      </div>
    </div>
  );
}
