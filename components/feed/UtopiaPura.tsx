import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/* ==========================================================================
   NUEVA ETAPA VISUAL DE KALABS — UTOPÍA SURREAL & SOLUCIONES CLARAS

   - 00. `kalabs-elevacion`: Post disruptivo de transición («Nos elevamos. /
     Nueva etapa visual.») que anuncia el cambio de dirección gráfica en redes.
   - 01..05: Cinco posts nuevos con esculturas utópicas de alto contraste y
     textos centrados en `Instrument Serif` (Romana + *Itálica*) + bajadas
     simples, directas y orientadas a las soluciones concretas del estudio.
   ========================================================================== */

function cargarFotoSegura(nombre: string): string | null {
  const baseDir = path.resolve(process.cwd(), "feed-fondos");
  for (const ext of ["png", "jpg", "jpeg", "webp"]) {
    const p = path.resolve(baseDir, `${nombre}.${ext}`);
    if (!p.startsWith(baseDir + path.sep)) return null;
    if (existsSync(p)) {
      const bytes = readFileSync(p);
      const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
      return `data:${mime};base64,${bytes.toString("base64")}`;
    }
  }
  return null;
}

interface EstiloEditorialProps {
  fotoNombre: string;
  renglon1Romana?: string;
  renglon1Italica?: string;
  renglon2Romana?: string;
  renglon2Italica?: string;
  solucion: string;
  firmaIzquierda: string;
}

function MarcoEditorialSerif({
  fotoNombre,
  renglon1Romana,
  renglon1Italica,
  renglon2Romana,
  renglon2Italica,
  solucion,
  firmaIzquierda,
}: EstiloEditorialProps) {
  const foto = cargarFotoSegura(fotoNombre);

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#05070a",
        overflow: "hidden",
      }}
    >
      {foto && (
        <img
          src={foto}
          alt={firmaIzquierda}
          style={{
            position: "absolute",
            top: -42,
            left: -42,
            width: 1164,
            height: 1434,
            objectFit: "cover",
          }}
        />
      )}

      {/* Velo superior graduado para contraste impecable del texto centrado */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 450,
          background:
            "linear-gradient(180deg, rgba(4,7,11,0.58) 0%, rgba(4,7,11,0.24) 56%, rgba(4,7,11,0) 100%)",
          display: "flex",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1080,
          height: 115,
          background: "linear-gradient(0deg, rgba(4,7,11,0.6) 0%, rgba(4,7,11,0) 100%)",
          display: "flex",
        }}
      />

      {/* Bloque centrado en el tercio superior */}
      <div
        style={{
          position: "absolute",
          top: 116,
          left: 86,
          right: 86,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Renglón 1 en Instrument Serif */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 16,
            fontFamily: "Editorial",
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: "#fcfaf5",
            textShadow: "0 4px 28px rgba(0,0,0,0.52)",
          }}
        >
          {renglon1Italica && <span style={{ fontStyle: "italic" }}>{renglon1Italica}</span>}
          {renglon1Romana && <span style={{ fontStyle: "normal" }}>{renglon1Romana}</span>}
        </div>

        {/* Renglón 2 en Instrument Serif */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 16,
            marginTop: 6,
            fontFamily: "Editorial",
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: "#fcfaf5",
            textShadow: "0 4px 28px rgba(0,0,0,0.52)",
          }}
        >
          {renglon2Romana && <span style={{ fontStyle: "normal" }}>{renglon2Romana}</span>}
          {renglon2Italica && <span style={{ fontStyle: "italic" }}>{renglon2Italica}</span>}
        </div>

        {/* Bajada simple, clara y orientada a la solución en Plus Jakarta Sans 400 */}
        <div
          style={{
            display: "flex",
            marginTop: 28,
            maxWidth: 720,
            fontFamily: "SansFina",
            fontWeight: 400,
            fontSize: 21,
            lineHeight: 1.46,
            letterSpacing: "0.005em",
            color: "rgba(252, 250, 245, 0.92)",
            textAlign: "center",
            textWrap: "balance",
            textShadow: "0 2px 18px rgba(0,0,0,0.68)",
          }}
        >
          {solucion}
        </div>
      </div>

      {/* Pie discreto */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "SansFina",
          fontWeight: 500,
          fontSize: 13,
          letterSpacing: "0.2em",
          color: "rgba(252, 250, 245, 0.8)",
        }}
      >
        <span>{firmaIzquierda}</span>
        <span>KALABS</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   00. POST DE TRANSICIÓN — Nos elevamos / Cambio de etapa gráfica en redes
   -------------------------------------------------------------------------- */
export function KalabsElevacion() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-0-elevacion"
      renglon1Italica="Nos elevamos."
      renglon2Romana="Nueva etapa visual."
      solucion="Cambiamos por completo el diseño gráfico de nuestras redes. La misma ingeniería en sitios web, sistemas y automatizaciones, llevada a otra dimensión."
      firmaIzquierda="00 · NUEVA ETAPA"
    />
  );
}

/* --------------------------------------------------------------------------
   01. AUTOMATIZACIONES — Menos tareas a mano, más tiempo libre
   -------------------------------------------------------------------------- */
export function KalabsAutomatizar() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-1-automatizar"
      renglon1Italica="Menos tareas a mano,"
      renglon2Romana="más tiempo libre."
      solucion="Automatizamos pedidos, recordatorios y cobros para que su operación corra sola todos los días, sin depender de copiar y pegar."
      firmaIzquierda="01 · AUTOMATIZACIONES"
    />
  );
}

/* --------------------------------------------------------------------------
   02. DESARROLLO WEB — Una web pensada para que le escriban
   -------------------------------------------------------------------------- */
export function KalabsWeb() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-2-web"
      renglon1Romana="Una web pensada"
      renglon2Italica="para que le escriban."
      solucion="Diseñamos sitios rápidos, claros en el teléfono y hechos a medida para transformar las visitas en consultas reales."
      firmaIzquierda="02 · DESARROLLO WEB"
    />
  );
}

/* --------------------------------------------------------------------------
   03. SISTEMAS A MEDIDA — Todo su negocio en un solo lugar
   -------------------------------------------------------------------------- */
export function KalabsSistemas() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-3-sistemas"
      renglon1Italica="Todo su negocio"
      renglon2Romana="en un solo lugar."
      solucion="Reemplazamos las planillas sueltas por un sistema propio donde turnos, stock, clientes y cuentas conviven conectados."
      firmaIzquierda="03 · SISTEMAS A MEDIDA"
    />
  );
}

/* --------------------------------------------------------------------------
   04. DATOS & PANELES — Números claros para decidir hoy
   -------------------------------------------------------------------------- */
export function KalabsDatos() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-4-datos"
      renglon1Romana="Números claros"
      renglon2Italica="para decidir hoy."
      solucion="Ordenamos el movimiento diario de su empresa en un panel simple: qué se vendió, qué falta entregar y cómo cierra el mes."
      firmaIzquierda="04 · CONTROL & DATOS"
    />
  );
}

/* --------------------------------------------------------------------------
   05. IDENTIDAD DE MARCA — No parecerse al de al lado
   -------------------------------------------------------------------------- */
export function KalabsMarca() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-5-marca"
      renglon1Italica="No parecerse"
      renglon2Romana="al de al lado."
      solucion="Creamos identidades visuales con carácter propio para que su empresa se distinga al instante en la calle, en su web y en redes."
      firmaIzquierda="05 · IDENTIDAD DE MARCA"
    />
  );
}

/* ==========================================================================
   SEGUNDA TANDA (06–15) — CONSEJOS

   Los servicios ya se presentaron en 01–05; acá cada pieza deja algo útil
   aunque quien la lea no escriba nunca. Fondos de
   `aiav/scripts/generar_utopia_consejos.py` (E:\development\aiav).
   ========================================================================== */

/* 06. WEB — Sitio propio vs. sólo redes */
export function KalabsPropia() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-06-propia"
      renglon1Romana="Las redes se alquilan,"
      renglon2Italica="su web es propia."
      solucion="Una plataforma puede cambiar sus reglas o cerrar una cuenta. En su propio sitio, los contenidos y los contactos siguen siendo de su empresa."
      firmaIzquierda="06 · DESARROLLO WEB"
    />
  );
}

/* 07. AUTOMATIZACIONES — Respuestas frecuentes en WhatsApp */
export function KalabsRespuestas() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-07-respuestas"
      renglon1Italica="Las mismas preguntas,"
      renglon2Romana="respondidas al instante."
      solucion="Horarios, precios y ubicación pueden contestarse solos en WhatsApp. Las consultas que necesitan a una persona le llegan a usted."
      firmaIzquierda="07 · AUTOMATIZACIONES"
    />
  );
}

/* 08. SISTEMAS — Qué guardar de cada cliente */
export function KalabsClientes() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-08-clientes"
      renglon1Romana="Cada cliente,"
      renglon2Italica="con su historia."
      solucion="Registrar qué compró, cuándo volvió y cómo prefiere que lo contacten permite atenderlo mejor la próxima vez, aunque lo atienda otra persona."
      firmaIzquierda="08 · SISTEMAS A MEDIDA"
    />
  );
}

/* 09. MARCA — La marca en el local, el vehículo y el equipo */
export function KalabsCalle() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-09-calle"
      renglon1Italica="Su marca también"
      renglon2Romana="está en la calle."
      solucion="La fachada, el vehículo y la ropa del equipo son lo primero que ve un cliente. Que todos muestren la misma marca."
      firmaIzquierda="09 · IDENTIDAD DE MARCA"
    />
  );
}

/* 10. TRANSVERSAL — Qué preguntar antes de contratar */
export function KalabsContratar() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-10-contratar"
      renglon1Romana="Antes de contratar,"
      renglon2Italica="pregunte qué pasa después."
      solucion="Consulte quién mantiene el sitio, cuánto cuesta cada cambio y cómo recupera sus datos si un día decide cambiar de proveedor."
      firmaIzquierda="10 · ANTES DE CONTRATAR"
    />
  );
}

/* 11. WEB — Velocidad en el celular */
export function KalabsVelocidad() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-11-velocidad"
      renglon1Italica="Una web que tarda"
      renglon2Romana="pierde la consulta."
      solucion="Revise cuánto demora su sitio en abrir desde el celular y con datos móviles. Las fotos sin optimizar suelen ser la primera causa."
      firmaIzquierda="11 · DESARROLLO WEB"
    />
  );
}

/* 12. AUTOMATIZACIONES — Avisos del estado del pedido */
export function KalabsPedido() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-12-pedido"
      renglon1Romana="Su cliente sabe"
      renglon2Italica="dónde está su pedido."
      solucion="Un aviso automático cuando el pedido se confirma, se prepara y sale evita llamadas y le da tranquilidad a quien compra."
      firmaIzquierda="12 · AUTOMATIZACIONES"
    />
  );
}

/* 13. MARCA — Cuándo renovar y cuándo no */
export function KalabsRenovar() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-13-renovar"
      renglon1Romana="Renovar la marca"
      renglon2Italica="sin perder lo ganado."
      solucion="Si sus clientes ya la reconocen, conviene actualizarla de a poco: ajustar trazo, color y tipografía antes que empezar de cero."
      firmaIzquierda="13 · IDENTIDAD DE MARCA"
    />
  );
}

/* 14. AUTOMATIZACIONES — Pedir la reseña después de la venta */
export function KalabsResenas() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-14-resenas"
      renglon1Romana="Después de cada venta,"
      renglon2Italica="una reseña más."
      solucion="Un mensaje automático unos días después de la compra invita al cliente a opinar en Google, cuando la experiencia todavía está fresca."
      firmaIzquierda="14 · AUTOMATIZACIONES"
    />
  );
}

/* 15. WEB — Qué medir */
export function KalabsMedir() {
  return (
    <MarcoEditorialSerif
      fotoNombre="kalabs-15-medir"
      renglon1Romana="No mida visitas,"
      renglon2Italica="mida consultas."
      solucion="Más que cuántas personas entran, importa cuántas le escriben, llaman o piden presupuesto desde su web. Ese es el número a mirar."
      firmaIzquierda="15 · DESARROLLO WEB"
    />
  );
}
