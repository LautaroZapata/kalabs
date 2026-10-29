import { BONE_DIM, BRASA, HUESO, INK_4, PAPEL, TINTA } from "@/lib/feed";
import { iso, ISO_RATIO } from "@/lib/marca";
import { Aire, Firma } from "@/components/feed/comunes";
import { Dibujo } from "@/components/feed/Consejos";
import { Base, Plano, Texto, Titulo } from "@/components/feed/Institucional";

/* ==========================================================================
   Las demostraciones.

   Siguen siendo consejos, con el mismo registro formal, pero la forma ya no
   acompaña al texto: hace lo que el consejo dice. Los palotes cuentan la
   pregunta repetida, el formulario pierde campos, la tabla de la óptica mide
   si una letra se lee. Si la forma funcionaría igual con otro titular, no es
   una demostración.

   Es también el primer paso del cambio de imagen: el titular pasa a Hanken,
   la recta que predomina en el sitio. Bricolage queda sólo en la firma, que
   es la marca.
   ========================================================================== */

function Pie({
  renglones,
  texto,
  tinta,
  bajada,
  marca,
  cuerpo = 92,
}: {
  renglones: string[];
  texto: string;
  tinta: string;
  bajada: string;
  marca?: string;
  cuerpo?: number;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
      <Aire />
      <div style={{ display: "flex", marginBottom: 30 }}>
        <Titulo renglones={renglones} color={tinta} cuerpo={cuerpo} fuente="Cuerpo" />
      </div>
      <Texto texto={texto} color={bajada} ancho={820} />
      <Firma tinta={tinta} marca={marca} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Los palotes — web: preguntas frecuentes

   La misma pregunta, contada como se cuenta a mano. Cada atado de cinco es
   una vez más que alguien escribió para saber el horario.
   -------------------------------------------------------------------------- */

export function Palotes() {
  const atado = (x: number, y: number, palos: number, cerrado: boolean) => {
    let svg = "";
    for (let i = 0; i < palos; i++) {
      svg += `<line x1="${x + i * 56}" y1="${y}" x2="${x + i * 56}" y2="${y + 210}" stroke="${TINTA}" stroke-width="22" stroke-linecap="round"/>`;
    }
    if (cerrado) {
      svg += `<line x1="${x - 34}" y1="${y + 178}" x2="${x + 202}" y2="${y + 32}" stroke="${BRASA}" stroke-width="22" stroke-linecap="round"/>`;
    }
    return svg;
  };

  return (
    <Base fondo={PAPEL}>
      <Dibujo
        svg={[
          atado(150, 120, 4, true),
          atado(450, 120, 4, true),
          atado(750, 120, 4, true),
          atado(150, 420, 4, true),
          atado(450, 420, 4, true),
          atado(750, 420, 2, false),
        ].join("")}
      />
      <Pie
        renglones={["Lo que le preguntan", "siempre, respóndalo", "en su web."]}
        texto="Horarios, precios, zonas de envío y formas de pago. Una sección de preguntas frecuentes ahorra mensajes y responde a cualquier hora."
        tinta={TINTA}
        bajada={INK_4}
        cuerpo={88}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   El stock — automatizaciones: aviso de stock bajo

   Las existencias bajan día a día. Las que cruzan el mínimo se encienden:
   ése es el aviso.
   -------------------------------------------------------------------------- */

export function Stock() {
  const piso = 660;
  const minimo = 200;
  const alturas = [540, 470, 400, 330, 260, 170, 100];

  return (
    <Base fondo={TINTA}>
      {alturas.map((h, i) => (
        <Plano key={i} x={90 + i * 128} y={piso - h} w={96} h={h} color={h < minimo ? BRASA : INK_4} />
      ))}
      <Dibujo
        svg={`<line x1="60" y1="${piso - minimo}" x2="1020" y2="${piso - minimo}" stroke="${PAPEL}" stroke-width="5" stroke-dasharray="22 16"/>`}
      />
      <Pie
        renglones={["Que el stock avise", "antes de faltar."]}
        texto="Defina un mínimo para cada producto y reciba un aviso al llegar a él. Se repone a tiempo, sin contar estantes."
        tinta={PAPEL}
        bajada={BONE_DIM}
        cuerpo={96}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   El optotipo — identidad: tipografía legible

   La tabla del oculista, en la letra del estudio. La pieza se prueba sola:
   hasta qué renglón se lee en el teléfono es justo lo que pregunta.
   -------------------------------------------------------------------------- */

export function Optotipo() {
  const renglones = [
    { texto: "E", cuerpo: 190 },
    { texto: "F P", cuerpo: 118 },
    { texto: "T O Z", cuerpo: 82 },
    { texto: "L P E D", cuerpo: 58 },
    { texto: "P E C F D", cuerpo: 40 },
    { texto: "E D F C Z P", cuerpo: 27 },
  ];

  return (
    <Base fondo={HUESO}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "absolute",
          left: 0,
          top: 96,
          width: 1080,
        }}
      >
        {renglones.map((r, i) => (
          <div
            key={r.texto}
            style={{
              display: "flex",
              fontFamily: "Cuerpo",
              fontWeight: 800,
              fontSize: r.cuerpo,
              lineHeight: 1,
              letterSpacing: "0.12em",
              marginBottom: 22,
              color: i === 3 ? BRASA : TINTA,
            }}
          >
            {r.texto}
          </div>
        ))}
      </div>
      <Pie
        renglones={["Su letra tiene que", "leerse de lejos."]}
        texto="En un cartel, un vehículo o una pantalla chica, la letra de su marca debe leerse antes que lucirse."
        tinta={TINTA}
        bajada={INK_4}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   La puerta — sistemas: quién lo usa todos los días

   Una puerta lisa con el picaporte gastado. El desgaste dice quién pasa por
   ahí todos los días.
   -------------------------------------------------------------------------- */

export function Puerta() {
  return (
    <Base fondo={BRASA}>
      <Plano x={300} y={0} w={480} h={700} color={TINTA} />
      <Plano x={316} y={0} w={448} h={684} color={INK_4} />
      <Plano x={590} y={330} w={130} h={130} color="rgba(247, 242, 231, 0.16)" radio={9999} />
      <Plano x={620} y={360} w={70} h={70} color={PAPEL} radio={9999} />
      <Pie
        renglones={["Diseñe el sistema", "con quien lo usa", "todos los días."]}
        texto="No sólo con quien lo encarga. Quien carga los datos cada mañana sabe qué pasos sobran y qué le falta."
        tinta={TINTA}
        bajada={TINTA}
        marca={TINTA}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   El dominio — web: el dominio a nombre propio

   La terminación del dominio, tan grande que no entra. La dirección es lo
   que el cliente escribe; tiene que ser de la empresa.
   -------------------------------------------------------------------------- */

export function Dominio() {
  return (
    <Base fondo={PAPEL}>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 40,
          top: -150,
          fontFamily: "Cuerpo",
          fontWeight: 800,
          fontSize: 700,
          lineHeight: 1,
          letterSpacing: "-0.05em",
          color: BRASA,
        }}
      >
        .uy
      </div>
      <Pie
        renglones={["Su dominio, a nombre", "de su empresa."]}
        texto="Si un proveedor lo registró a su nombre, la dirección de su web no le pertenece. Pida figurar como titular."
        tinta={TINTA}
        bajada={INK_4}
        cuerpo={88}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   La huella — sistemas: historial de cambios

   Un registro: cada punto es un cambio, con su largo. El último, encendido.
   -------------------------------------------------------------------------- */

export function Huella() {
  const largos = [620, 410, 700, 300, 520, 450];

  return (
    <Base fondo={TINTA}>
      <Plano x={117} y={120} w={6} h={560} color={INK_4} />
      {/* Planos sueltos y no envueltos: un contenedor los posicionaría
          respecto de sí mismo y ocuparía lugar en el flujo del pie. */}
      {largos.flatMap((l, i) => {
        const y = 120 + i * 104;
        const ultimo = i === 0;
        return [
          <Plano key={`p${i}`} x={100} y={y - 20} w={40} h={40} color={ultimo ? BRASA : PAPEL} radio={9999} />,
          <Plano key={`b${i}`} x={180} y={y - 13} w={l} h={26} color={ultimo ? BRASA : INK_4} radio={13} />,
        ];
      })}
      <Pie
        renglones={["Que el sistema", "recuerde quién", "cambió qué."]}
        texto="Un historial con fecha y usuario aclara en minutos quién modificó un precio o un pedido, sin discusiones."
        tinta={PAPEL}
        bajada={BONE_DIM}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   El lunes — automatizaciones: el reporte que llega solo

   Un mes visto de lejos. Todos los lunes, el mismo casillero encendido.
   -------------------------------------------------------------------------- */

export function Lunes() {
  const celda = 96;
  const paso = 124;
  const dias = ["L", "M", "M", "J", "V", "S", "D"];

  return (
    <Base fondo={HUESO}>
      {dias.map((d, c) => (
        <div
          key={c}
          style={{
            display: "flex",
            justifyContent: "center",
            position: "absolute",
            left: 90 + c * paso,
            top: 92,
            width: celda,
            fontWeight: 800,
            fontSize: 34,
            color: c === 0 ? BRASA : INK_4,
          }}
        >
          {d}
        </div>
      ))}
      {Array.from({ length: 35 }).map((_, i) => {
        const c = i % 7;
        const f = Math.floor(i / 7);
        const lunes = c === 0;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              position: "absolute",
              left: 90 + c * paso,
              top: 160 + f * paso,
              width: celda,
              height: celda,
              background: lunes ? BRASA : "transparent",
              border: lunes ? "none" : `4px solid rgba(15, 18, 20, 0.16)`,
            }}
          />
        );
      })}
      <Pie
        renglones={["El reporte del lunes,", "sin armarlo a mano."]}
        texto="Ventas, turnos o pedidos: los números que revisa cada semana pueden llegarle solos al correo, siempre con el mismo formato."
        tinta={TINTA}
        bajada={INK_4}
        cuerpo={88}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   El formulario — web: formularios cortos

   Ocho campos; quedan los tres que se usan. Los otros se ven apenas, para
   que se note lo que se sacó.
   -------------------------------------------------------------------------- */

export function Formulario() {
  const quedan = new Set([0, 3, 6]);

  return (
    <Base fondo={BRASA}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Plano
          key={i}
          x={90}
          y={110 + i * 76}
          w={quedan.has(i) ? 900 : 900 - ((i * 137) % 260)}
          h={quedan.has(i) ? 26 : 10}
          color={quedan.has(i) ? TINTA : "rgba(15, 18, 20, 0.2)"}
          radio={13}
        />
      ))}
      <Pie
        renglones={["Pida sólo los datos", "que va a usar."]}
        texto="Cada campo de más es un motivo para abandonar. Un nombre y una forma de contacto suelen alcanzar."
        tinta={TINTA}
        bajada={TINTA}
        marca={TINTA}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   La excepción — automatizaciones: qué no conviene automatizar

   Una grilla que se repite igual, y una pieza que no encaja. Ésa es la que
   necesita a una persona.
   -------------------------------------------------------------------------- */

export function Excepcion() {
  const lado = 110;
  const paso = 152;

  return (
    <Base fondo={PAPEL}>
      {/* En SVG y no con cajas: un `transform` en un div tira abajo el
          servidor de desarrollo al componer la pieza. */}
      <Dibujo
        svg={Array.from({ length: 24 })
          .map((_, i) => {
            const c = i % 6;
            const f = Math.floor(i / 6);
            const x = 90 + c * paso;
            const y = 110 + f * paso;
            return c === 4 && f === 1
              ? `<rect x="${x + 18}" y="${y + 26}" width="${lado}" height="${lado}" fill="${BRASA}" transform="rotate(17 ${x + 18 + lado / 2} ${y + 26 + lado / 2})"/>`
              : `<rect x="${x}" y="${y}" width="${lado}" height="${lado}" fill="${TINTA}"/>`;
          })
          .join("")}
      />
      <Pie
        renglones={["No todo conviene", "automatizar."]}
        texto="Automatice lo que se repite igual. Un reclamo o una decisión con matices merecen una persona."
        tinta={TINTA}
        bajada={INK_4}
        cuerpo={96}
      />
    </Base>
  );
}

/* --------------------------------------------------------------------------
   El recorte — identidad: el logo en la foto de perfil

   Dos fotos de perfil. En una, el logo completo achicado hasta entrar; en la
   otra, el isotipo, que llena el círculo.
   -------------------------------------------------------------------------- */

export function Recorte() {
  const d = 420;
  const k = 230;

  return (
    <Base fondo={TINTA}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          left: 90,
          top: 150,
          width: d,
          height: d,
          borderRadius: 9999,
          background: INK_4,
        }}
      >
        {/* El logo completo, achicado hasta entrar: así queda en la foto de
            perfil, chico y difícil de leer. */}
        <span
          style={{
            fontFamily: "Display",
            fontWeight: 800,
            fontSize: 84,
            letterSpacing: "-0.03em",
            color: BONE_DIM,
          }}
        >
          Kalabs
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          left: 570,
          top: 150,
          width: d,
          height: d,
          borderRadius: 9999,
          background: BRASA,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={iso(TINTA)} alt="" width={k} height={Math.round(k / ISO_RATIO)} />
      </div>
      <Pie
        renglones={["Su logo también", "tiene que entrar", "en un círculo."]}
        texto="La foto de perfil recorta en redondo. Use el isotipo o una versión compacta, no el logo completo achicado."
        tinta={PAPEL}
        bajada={BONE_DIM}
      />
    </Base>
  );
}
