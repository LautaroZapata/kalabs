import { BONE_DIM, BRASA, HUESO, INK_4, MARGEN, PAPEL, TINTA } from "@/lib/feed";
import { iso } from "@/lib/marca";

/* ==========================================================================
   5 PROPUESTAS DE CRITERIO DE DISEÑO PARA KALABS
   100% Hanken Grotesk (fuente="Cuerpo") + JetBrains Mono (fuente="Mono")
   Cero Bricolage. Cero fotos genéricas. Puro criterio de diseño y software.
   ========================================================================== */

/* --------------------------------------------------------------------------
   PROPUESTA 1: El Esquema de Arquitectura (Estilo Linear / Stripe)
   -------------------------------------------------------------------------- */
export function Propuesta1Arquitectura() {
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
      {/* Header técnico */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 20,
          borderBottom: "1px solid rgba(15, 18, 20, 0.12)",
          marginBottom: 44,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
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
              fontSize: 18,
              fontWeight: 700,
              fontFamily: "Mono",
              letterSpacing: "0.08em",
              color: TINTA,
            }}
          >
            [ KALABS · SISTEMAS A MEDIDA ]
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 18,
            fontWeight: 700,
            fontFamily: "Mono",
            color: "rgba(15, 18, 20, 0.5)",
          }}
        >
          ARQUITECTURA DE PROCESOS
        </div>
      </div>

      {/* Titular en Hanken Grotesk 800 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 800,
          fontSize: 72,
          lineHeight: 1.06,
          letterSpacing: "-0.03em",
          color: TINTA,
          marginBottom: 40,
        }}
      >
        <span>WhatsApp no es un sistema de gestión.</span>
        <span style={{ color: BRASA }}>Es sólo una bandeja de entrada.</span>
      </div>

      {/* Diagrama técnico de flujo (Linear style) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          borderRadius: 8,
          border: "1px solid rgba(15, 18, 20, 0.14)",
          padding: "32px 36px",
          gap: 24,
          marginBottom: 44,
        }}
      >
        {/* Flujo común roto */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            paddingBottom: 22,
            borderBottom: "1px dashed rgba(15, 18, 20, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontSize: 15,
                fontFamily: "Mono",
                fontWeight: 700,
                color: "#b02a1a",
                background: "rgba(176, 42, 26, 0.1)",
                padding: "3px 8px",
                borderRadius: 2,
              }}
            >
              EL ERROR COMÚN
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                background: HUESO,
                padding: "10px 18px",
                borderRadius: 4,
                fontSize: 20,
                fontWeight: 700,
                color: INK_4,
              }}
            >
              Chat de WhatsApp
            </div>
            <span style={{ fontSize: 20, color: BONE_DIM, fontWeight: 700 }}>──►</span>
            <div
              style={{
                display: "flex",
                background: HUESO,
                padding: "10px 18px",
                borderRadius: 4,
                fontSize: 20,
                fontWeight: 700,
                color: INK_4,
              }}
            >
              Memoria humana
            </div>
            <span style={{ fontSize: 20, color: BONE_DIM, fontWeight: 700 }}>──►</span>
            <div
              style={{
                display: "flex",
                background: "rgba(176, 42, 26, 0.12)",
                border: "1px solid rgba(176, 42, 26, 0.3)",
                padding: "10px 18px",
                borderRadius: 4,
                fontSize: 20,
                fontWeight: 700,
                color: "#b02a1a",
              }}
            >
              ✕ Pedido perdido / Turno duplicado
            </div>
          </div>
        </div>

        {/* Flujo Kalabs automatizado */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontSize: 15,
                fontFamily: "Mono",
                fontWeight: 700,
                color: "#1b7a43",
                background: "rgba(27, 122, 67, 0.12)",
                padding: "3px 8px",
                borderRadius: 2,
              }}
            >
              ESTÁNDAR KALABS · TIEMPO: 0.8s
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                background: TINTA,
                padding: "10px 18px",
                borderRadius: 4,
                fontSize: 20,
                fontWeight: 700,
                color: PAPEL,
              }}
            >
              Mensaje entrante
            </div>
            <span style={{ fontSize: 20, color: BRASA, fontWeight: 700 }}>──►</span>
            <div
              style={{
                display: "flex",
                background: TINTA,
                padding: "10px 18px",
                borderRadius: 4,
                fontSize: 20,
                fontWeight: 700,
                color: PAPEL,
              }}
            >
              Webhook + Supabase
            </div>
            <span style={{ fontSize: 20, color: BRASA, fontWeight: 700 }}>──►</span>
            <div
              style={{
                display: "flex",
                background: "rgba(27, 122, 67, 0.15)",
                border: "1px solid rgba(27, 122, 67, 0.4)",
                padding: "10px 18px",
                borderRadius: 4,
                fontSize: 20,
                fontWeight: 700,
                color: "#1b7a43",
              }}
            >
              ✓ Base de datos limpia + Confirmación
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada y pie */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 24,
          borderTop: "1px solid rgba(15, 18, 20, 0.12)",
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
          Cuando los pedidos de un negocio viven en audios y conversaciones sueltas, cada venta depende de que nadie se olvide de responder. Pasar el flujo a un sistema a medida elimina los errores y atiende a cualquier hora.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(15, 18, 20, 0.7)" }}>Estudio digital en Montevideo</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 2: Cartelismo Suizo de Alto Impacto (Massimo Vignelli)
   -------------------------------------------------------------------------- */
export function Propuesta2Cartelismo() {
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
          paddingBottom: 22,
          borderBottom: "1px solid rgba(247, 242, 231, 0.2)",
          marginBottom: 70,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 10, height: 10, background: BRASA, display: "flex" }} />
          <div style={{ display: "flex", fontSize: 20, fontWeight: 700, color: PAPEL, letterSpacing: "0.14em" }}>
            KALABS / CRITERIO 03
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: BONE_DIM, fontFamily: "Mono" }}>
          34°54&apos;S 56°11&apos;W · MVD
        </div>
      </div>

      {/* Titular Gigante en Hanken Grotesk 800 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 800,
          fontSize: 82,
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
          color: PAPEL,
          marginBottom: 40,
        }}
      >
        <span>Si su empresa depende</span>
        <span>de que una persona no falte</span>
        <span>para poder operar,</span>
        <span style={{ color: BONE_DIM, marginTop: 14 }}>usted no tiene una empresa:</span>
        <span style={{ color: BRASA }}>tiene una bomba de tiempo.</span>
      </div>

      <div style={{ display: "flex", flexGrow: 1 }} />

      {/* Bajada y pie */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingTop: 30,
          borderTop: "1px solid rgba(247, 242, 231, 0.2)",
          marginBottom: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 29,
            fontWeight: 600,
            lineHeight: 1.4,
            color: HUESO,
            maxWidth: 880,
          }}
        >
          La automatización no reemplaza personas: saca los procesos críticos de la cabeza de la gente y los pone en código. Si alguien se enferma o se va, el sistema sigue corriendo exactamente igual.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(BRASA)} alt="" width={26} height={26} />
          <div style={{ display: "flex", fontSize: 22, fontWeight: 700, color: PAPEL }}>Kalabs</div>
          <div style={{ display: "flex", fontSize: 20, color: BONE_DIM }}>·</div>
          <div style={{ display: "flex", fontSize: 20, color: "rgba(247, 242, 231, 0.75)" }}>
            Estudio digital en Montevideo
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 21, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>
          kalabs.dev
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 3: La Auditoría Cruda (Excel / Caso Real)
   -------------------------------------------------------------------------- */
export function Propuesta3Auditoria() {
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
          marginBottom: 44,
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
            AUDITORÍA DE PROCESOS
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: INK_4 }}>
            CASO 08 / HOJAS DE CÁLCULO
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "rgba(15, 18, 20, 0.5)", fontFamily: "Mono" }}>
          ESTUDIO TÉCNICO
        </div>
      </div>

      {/* Titular */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: TINTA,
          marginBottom: 36,
        }}
      >
        <span>El Excel de su empresa</span>
        <span style={{ color: BRASA }}>ya no da para más.</span>
      </div>

      {/* Planilla de cálculo rota recreada */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          borderRadius: 6,
          border: "1px solid rgba(15, 18, 20, 0.18)",
          overflow: "hidden",
          marginBottom: 38,
        }}
      >
        {/* Cabecera tabla */}
        <div
          style={{
            display: "flex",
            background: "rgba(15, 18, 20, 0.06)",
            borderBottom: "1px solid rgba(15, 18, 20, 0.14)",
            padding: "12px 18px",
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "Mono",
            color: INK_4,
          }}
        >
          <span style={{ width: 120 }}>FECHA</span>
          <span style={{ width: 220 }}>CLIENTE</span>
          <span style={{ width: 240 }}>PEDIDO</span>
          <span style={{ width: 180 }}>ESTADO</span>
          <span style={{ flexGrow: 1, textAlign: "right" }}>MONTO</span>
        </div>

        {/* Fila 1 */}
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid rgba(15, 18, 20, 0.08)",
            padding: "14px 18px",
            fontSize: 18,
            fontFamily: "Mono",
            color: INK_4,
          }}
        >
          <span style={{ width: 120 }}>28/10</span>
          <span style={{ width: 220, fontWeight: 700 }}>Juan Pérez</span>
          <span style={{ width: 240 }}>4x Neumáticos</span>
          <span style={{ width: 180, color: "#b02a1a", fontWeight: 700 }}>#REF! (ERROR)</span>
          <span style={{ flexGrow: 1, textAlign: "right" }}>$ 18.400</span>
        </div>

        {/* Fila 2 (problema) */}
        <div
          style={{
            display: "flex",
            background: "rgba(176, 42, 26, 0.06)",
            borderBottom: "1px solid rgba(15, 18, 20, 0.08)",
            padding: "14px 18px",
            fontSize: 18,
            fontFamily: "Mono",
            color: INK_4,
          }}
        >
          <span style={{ width: 120 }}>28/10</span>
          <span style={{ width: 220, fontWeight: 700, color: "#b02a1a" }}>??? (AUDIO WP)</span>
          <span style={{ width: 240, color: "#b02a1a" }}>Sin confirmar</span>
          <span style={{ width: 180, color: "#b02a1a", fontWeight: 700 }}>DUPLICADO</span>
          <span style={{ flexGrow: 1, textAlign: "right", color: "#b02a1a" }}>----</span>
        </div>

        {/* Fila 3 */}
        <div
          style={{
            display: "flex",
            padding: "14px 18px",
            fontSize: 18,
            fontFamily: "Mono",
            color: INK_4,
          }}
        >
          <span style={{ width: 120 }}>29/10</span>
          <span style={{ width: 220, fontWeight: 700 }}>Taller Norte</span>
          <span style={{ width: 240 }}>1x Cilindro hidr.</span>
          <span style={{ width: 180, color: "rgba(15,18,20,0.5)" }}>Pendiente</span>
          <span style={{ flexGrow: 1, textAlign: "right" }}>$ 42.000</span>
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
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.38,
            color: INK_4,
            maxWidth: 880,
          }}
        >
          Las planillas sirven para arrancar. Cuando el negocio crece, una celda mal copiada frena la facturación de una semana. Un sistema a medida no permite errores de tipeo ni pedidos duplicados.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(15, 18, 20, 0.7)" }}>Sistemas a medida en Montevideo</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 4: Pantallas Reales en Escala 1:1 (Product as Hero)
   -------------------------------------------------------------------------- */
export function Propuesta4Producto() {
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
          <div
            style={{
              padding: "4px 10px",
              background: BRASA,
              color: TINTA,
              fontSize: 16,
              fontWeight: 800,
              fontFamily: "Mono",
              borderRadius: 2,
            }}
          >
            CASO EN PRODUCCIÓN
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: PAPEL }}>
            CUPO · GESTIÓN DE TURNOS
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: BONE_DIM, fontFamily: "Mono" }}>
          PRODUCTO KALABS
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
        <span>Así se ve un negocio</span>
        <span style={{ color: BRASA }}>que no pierde un solo turno.</span>
      </div>

      {/* Simulación de panel de Cupo real */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: INK_4,
          borderRadius: 8,
          border: "1px solid rgba(247, 242, 231, 0.16)",
          padding: "26px 30px",
          gap: 16,
          marginBottom: 38,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Agenda de hoy · 14 reservas</div>
          <div style={{ fontSize: 15, fontFamily: "Mono", color: "#4ade80", background: "rgba(74, 222, 128, 0.12)", padding: "4px 10px", borderRadius: 2 }}>
            ● EN VIVO
          </div>
        </div>

        {/* Reserva 1 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(15, 18, 20, 0.6)",
            padding: "16px 20px",
            borderRadius: 4,
            border: "1px solid rgba(247, 242, 231, 0.1)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: PAPEL }}>09:00 — Corte y Barba</span>
            <span style={{ fontSize: 16, color: BONE_DIM }}>Marcelo Rodríguez · Pagado online</span>
          </div>
          <div style={{ fontSize: 15, fontFamily: "Mono", color: "#4ade80" }}>
            Confirmado 02:14 AM
          </div>
        </div>

        {/* Reserva 2 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(15, 18, 20, 0.6)",
            padding: "16px 20px",
            borderRadius: 4,
            border: "1px solid rgba(247, 242, 231, 0.1)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: PAPEL }}>10:30 — Service Mecánico</span>
            <span style={{ fontSize: 16, color: BONE_DIM }}>Matías Sosa · Recordatorio enviado</span>
          </div>
          <div style={{ fontSize: 15, fontFamily: "Mono", color: "#4ade80" }}>
            Confirmado 23:40 PM
          </div>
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
          El cliente que busca turno a la noche no espera a que abra el local a las nueve de la mañana. Cupo atiende solo, cobra la seña y manda el recordatorio por WhatsApp sin que nadie toque un botón.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(BRASA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: PAPEL }}>Cupo</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(247, 242, 231, 0.7)" }}>Producto propio de Kalabs</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: PAPEL, fontFamily: "Mono" }}>cupo.uy</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PROPUESTA 5: El Manifiesto Anti-Hype (Ficha Técnica)
   -------------------------------------------------------------------------- */
export function Propuesta5Manifiesto() {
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
          <div
            style={{
              padding: "4px 10px",
              background: TINTA,
              color: PAPEL,
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "Mono",
              borderRadius: 2,
            }}
          >
            ESTÁNDAR TÉCNICO
          </div>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: TINTA }}>
            CRITERIO 04 / 50
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "rgba(15, 18, 20, 0.5)", fontFamily: "Mono" }}>
          KALABS VS. MERCADO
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
        <span>¿Qué es una web rápida?</span>
        <span style={{ color: BRASA }}>Y por qué casi ninguna lo es.</span>
      </div>

      {/* Comparativa 2 columnas */}
      <div style={{ display: "flex", gap: 20, marginBottom: 40 }}>
        {/* Columna 1: Lo que vende el mercado */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: HUESO,
            borderRadius: 6,
            border: "1px solid rgba(15, 18, 20, 0.12)",
            padding: "26px 26px",
            gap: 14,
          }}
        >
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, color: "#b02a1a" }}>
            ✕ LO QUE LE VENDEN
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 20, fontWeight: 600, color: INK_4 }}>
            <span>– Animaciones 3D pesadas</span>
            <span>– Plantillas de $50 infladas</span>
            <span>– 40 plugins instalados</span>
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 15,
              fontFamily: "Mono",
              color: "#b02a1a",
              background: "rgba(176, 42, 26, 0.1)",
              padding: "6px 10px",
              borderRadius: 2,
              fontWeight: 700,
            }}
          >
            CARGA EN 7.8s · PIERDE CLIENTES
          </div>
        </div>

        {/* Columna 2: Lo que hace Kalabs */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: TINTA,
            borderRadius: 6,
            border: "1px solid rgba(15, 18, 20, 0.2)",
            padding: "26px 26px",
            gap: 14,
          }}
        >
          <span style={{ fontSize: 16, fontFamily: "Mono", fontWeight: 700, color: "#4ade80" }}>
            ✓ ESTÁNDAR KALABS
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 20, fontWeight: 600, color: PAPEL }}>
            <span>– Código nativo en Next.js</span>
            <span>– Cero plugins innecesarios</span>
            <span>– Medición real desde día 1</span>
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 15,
              fontFamily: "Mono",
              color: "#4ade80",
              background: "rgba(74, 222, 128, 0.15)",
              padding: "6px 10px",
              borderRadius: 2,
              fontWeight: 700,
            }}
          >
            CARGA EN 0.8s · 100/100 LIGHTHOUSE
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
          Una web lenta en el celular de un cliente en la calle es una web que no existe. Optimizamos para que cargue antes de que el usuario parpadee. Todo lo demás es adorno que le cuesta ventas.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iso(TINTA)} alt="" width={24} height={24} />
          <span style={{ fontSize: 20, fontWeight: 700, color: TINTA }}>Kalabs</span>
          <span style={{ fontSize: 18, color: BONE_DIM }}>·</span>
          <span style={{ fontSize: 18, color: "rgba(15, 18, 20, 0.7)" }}>Desarrollo web en Montevideo</span>
        </div>
        <span style={{ fontSize: 19, fontWeight: 700, color: TINTA, fontFamily: "Mono" }}>kalabs.dev</span>
      </div>
    </div>
  );
}
