import { SERVICIOS, UI } from "@/lib/content";

/* ==========================================================================
   El feed de Instagram.

   Las piezas se componen con Satori, fuera del documento: los tokens de
   `globals.css` no llegan hasta acá y se repiten a mano. Si cambia un color en
   el sitio, cambia también en esta lista.
   ========================================================================== */

export const PAPEL = "#f7f2e7";
export const HUESO = "#efe7d6";
export const TINTA = "#0f1214";
export const INK_4 = "#262c2f";
export const BONE_DIM = "#b9b2a4";
export const BRASA = "#ff6b1a";
export const TERRA = "#9c3f26";

/** El filete: lo mismo que `--linea`, pero sobre papel y sobre tinta. */
export const FILETE_TINTA = "1px solid rgba(15, 18, 20, 0.18)";
export const FILETE_PAPEL = "1px solid rgba(247, 242, 231, 0.2)";

/** El formato por defecto del feed: 4:5 vertical. */
export const LIENZO = { width: 1080, height: 1350 };

/** El margen de la casa dentro de la pieza. */
export const MARGEN = 90;

/**
 * Instagram recorta el 4:5 a cuadrado en la grilla del perfil: se come 135 px
 * arriba y 135 abajo. Lo que tiene que leerse en la miniatura vive entre esas
 * dos líneas. El pie de marca puede caer afuera —que la firma se corte en la
 * grilla no rompe nada—, el titular y el llamado no.
 */
export const RECORTE = 135;

/**
 * Los cinco servicios de las piezas.
 *
 * El sitio publica tres —`SERVICIOS`, en content.ts— porque identidad y diseño
 * todavía no tienen sección propia en la página. En el feed van los cinco: es
 * donde se capta y donde el trabajo de diseño tiene que aparecer. Cuando
 * entren al sitio, este arreglo se borra y se lee de `SERVICIOS` directamente.
 */
export const SERVICIOS_FEED: string[] = [
  ...SERVICIOS.map((s) => s.titulo),
  "Identidad de marca",
  "Diseño creativo",
];

/** Las tres promesas. La cuarta entrada del banner es la ciudad, no una promesa. */
export const PROMESAS = UI.banner.slice(0, 3);

/* --------------------------------------------------------------------------
   El catálogo
   -------------------------------------------------------------------------- */

/**
 * Una frase partida en tres para poder marcar el medio en color, igual que
 * `UI.portadaPregunta` y `UI.contactoTitulo`. Se parte acá y no con un
 * `split()` en el render porque Satori arma cada tramo como un ítem de flex y
 * los espacios de los bordes se pierden.
 */
export type Frase = [antes: string, marcada: string, despues: string];

export type Pieza =
  | { slug: string; titulo: string; plantilla: "campo"; consulta: string }
  | { slug: string; titulo: string; plantilla: "idea"; frase: Frase; fondo: "papel" | "brasa" }
  | {
      slug: string;
      titulo: string;
      plantilla: "dato";
      cifra: string;
      unidad: string;
      pie: string;
      fondo: "brasa" | "tinta";
    }
  | {
      slug: string;
      titulo: string;
      plantilla: "servicios-tinta" | "servicios-sangre" | "promesas" | "equipo";
    }
  | { slug: string; titulo: string; plantilla: "servicio"; indice: number }
  | { slug: string; titulo: string; plantilla: "cupo-vitrina" | "cupo-detalle" | "cupo-panel" | "cupo-ficha" }
  | { slug: string; titulo: string; plantilla: "cupo-carrusel"; lamina: number }
  | {
      slug: string;
      titulo: string;
      plantilla: "repeticion" | "diagonal" | "isotipo" | "terminal" | "capas";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "trama"
        | "barras"
        | "silabas"
        | "circulo"
        | "franjas"
        | "modular"
        | "pregunta"
        | "tachado"
        | "rayas";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "cartel"
        | "sustitucion"
        | "globo"
        | "discos"
        | "torre"
        | "escala"
        | "negativo";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "recibo"
        | "llaves"
        | "mitades"
        | "cambio-chico"
        | "garantia"
        | "planilla"
        | "celular"
        | "vuelta"
        | "mapa"
        | "manometro";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "semicirculo"
        | "columnas"
        | "escalera"
        | "cuadrante"
        | "arcos"
        | "cruz"
        | "candado"
        | "fichas"
        | "triangulo"
        | "puntos";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "pin"
        | "sobre"
        | "circulos"
        | "diagrama"
        | "luna"
        | "embudo"
        | "copia"
        | "reduccion"
        | "muestras"
        | "eslabones";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "palotes"
        | "stock"
        | "optotipo"
        | "puerta"
        | "dominio"
        | "huella"
        | "lunes"
        | "formulario"
        | "excepcion"
        | "recorte";
    }
  | {
      slug: string;
      titulo: string;
      plantilla:
        | "propuesta-1"
        | "propuesta-2"
        | "propuesta-3"
        | "propuesta-4"
        | "propuesta-5"
        | "real-cuaderno"
        | "real-audio-wp"
        | "real-codigo"
        | "real-auxilio-ruta"
        | "real-industria"
        | "foto-estilo-1"
        | "foto-estilo-2"
        | "foto-estilo-3"
        | "foto-estilo-4"
        | "foto-estilo-5"
        | "paisaje-1"
        | "paisaje-2"
        | "paisaje-3"
        | "paisaje-4"
        | "capas-monolito"
        | "capas-pilar"
        | "capas-acero"
        | "capas-hormigon"
        | "capas-geometria"
        | "ref-borsche"
        | "ref-actualsource"
        | "ref-collins"
        | "ref-basicagency"
        | "alt-kenyahara"
        | "alt-jetset"
        | "alt-saville"
        | "alt-vignelli"
        | "hara-horizonte"
        | "hara-materia"
        | "hara-arquitectura"
        | "hara-cilindro"
        | "wade-pradera"
        | "wade-costa"
        | "wade-dunas"
        | "wade-bosque"
        | "wade-int-agua"
        | "wade-int-roca"
        | "wade-int-flores"
        | "wade-int-arena"
        | "wade-tem-codigo"
        | "wade-tem-sistemas"
        | "wade-tem-data"
        | "wade-tem-flujo"
        | "wade-tem-bots"
        | "wade-uto-flujo"
        | "wade-uto-sistemas"
        | "wade-uto-bots"
        | "wade-uto-codigo"
        | "wade-sur-macro"
        | "wade-sur-aerea"
        | "wade-sur-telefoto"
        | "wade-sur-holandes"
        | "kalabs-elevacion"
        | "kalabs-automatizar"
        | "kalabs-web"
        | "kalabs-sistemas"
        | "kalabs-datos"
        | "kalabs-marca"
        | "kalabs-propia"
        | "kalabs-respuestas"
        | "kalabs-clientes"
        | "kalabs-calle"
        | "kalabs-contratar"
        | "kalabs-velocidad"
        | "kalabs-pedido"
        | "kalabs-renovar"
        | "kalabs-resenas"
        | "kalabs-medir";
    }
  | {
      slug: string;
      titulo: string;
      plantilla: "editorial";
      rubro: string;
      registro: string;
      renglones: string[];
      bajada: string;
      sello?: string;
      fondoNombre?: string;
    };

/**
 * Cada servicio con un ejemplo concreto y lo que incluye.
 *
 * Los tres primeros salen de `SERVICIOS` —cuerpo y entregables ya estaban
 * escritos—; los dos últimos se escriben acá hasta que entren al sitio.
 *
 * Ojo con los ejemplos: los de Oleohidráulica Cáceres y ViaGrúa son trabajos
 * hechos y se pueden nombrar. Los otros tres están redactados en genérico a
 * propósito, porque todavía no hay un caso propio que mostrar. Cuando lo haya,
 * se cambian por el nombre del cliente.
 */
export const SERVICIOS_DETALLE: {
  titulo: string;
  ejemplo: string;
  incluye: string[];
}[] = [
  {
    titulo: SERVICIOS[0].titulo,
    ejemplo:
      "Oleohidráulica Cáceres: qué fabrican, qué reparan y para quién trabajan, en una sola página.",
    incluye: SERVICIOS[0].entregables,
  },
  {
    titulo: SERVICIOS[1].titulo,
    ejemplo: "Un bot de WhatsApp que toma el pedido y lo deja anotado solo.",
    incluye: SERVICIOS[1].entregables,
  },
  {
    titulo: SERVICIOS[2].titulo,
    ejemplo: "ViaGrúa: quién está libre y quién está en camino, sin un solo llamado.",
    incluye: SERVICIOS[2].entregables,
  },
  {
    titulo: "Identidad de marca",
    ejemplo: "El logo, los colores y la tipografía, para que todo se vea de la misma familia.",
    incluye: ["Logo e isotipo", "Paleta y tipografía", "Manual de uso", "Papelería"],
  },
  {
    titulo: "Diseño creativo",
    ejemplo: "Las piezas de todos los meses, con la misma cara y sin improvisar cada vez.",
    incluye: ["Piezas para redes", "Catálogos", "Packaging", "Cartelería"],
  },
];

export const FEED: Pieza[] = [
  /* La serie del campo: un solo diseño, una consulta distinta en cada pieza.
     Son las de captación —llevan el problema del cliente escrito con sus
     palabras y el llamado abajo—. */
  {
    slug: "campo-whatsapp",
    titulo: "Consulta · bot de WhatsApp",
    plantilla: "campo",
    consulta: "Un bot de WhatsApp para pedidos.",
  },
  {
    slug: "campo-turnos",
    titulo: "Consulta · turnos del taller",
    plantilla: "campo",
    consulta: "Un sistema de turnos para el taller.",
  },
  {
    slug: "campo-google",
    titulo: "Consulta · aparecer en Google",
    plantilla: "campo",
    consulta: "Una web que aparezca en Google.",
  },
  {
    slug: "campo-tienda",
    titulo: "Consulta · vender online",
    plantilla: "campo",
    consulta: "Una tienda para vender online.",
  },
  {
    slug: "campo-marca",
    titulo: "Consulta · identidad de marca",
    plantilla: "campo",
    consulta: "Una identidad para mi marca.",
  },
  {
    slug: "campo-reporte",
    titulo: "Consulta · reporte semanal",
    plantilla: "campo",
    consulta: "Automatizar un reporte semanal.",
  },

  /* Los cinco servicios, en dos registros distintos. */
  { slug: "servicios-tinta", titulo: "Servicios · sobre tinta", plantilla: "servicios-tinta" },
  { slug: "servicios-sangre", titulo: "Servicios · a sangre", plantilla: "servicios-sangre" },

  /* Las tres promesas: el único plano pleno de brasa de la serie. */
  { slug: "promesas", titulo: "Las tres promesas", plantilla: "promesas" },

  /* Una idea por pieza. Se alternan papel y brasa para que la grilla respire. */
  {
    slug: "idea-repite",
    titulo: "Idea · lo que se repite",
    plantilla: "idea",
    /* El punto va pegado a la palabra marcada: Satori arma cada tramo como un
       ítem de flex, y un punto suelto se iba solo a la línea de abajo. */
    frase: ["Si se repite todas las semanas, ", "no lo hagas a mano.", ""],
    fondo: "papel",
  },
  {
    slug: "idea-funcion",
    titulo: "Idea · una función bien resuelta",
    plantilla: "idea",
    frase: ["Una función ", "bien resuelta", " antes que un sistema entero que nadie abre."],
    fondo: "brasa",
  },
  {
    slug: "idea-folleto",
    titulo: "Idea · el folleto en el cajón",
    plantilla: "idea",
    frase: ["Una web que no aparece en Google es ", "un folleto en un cajón.", ""],
    fondo: "papel",
  },

  /* El equipo, con iniciales y sin fotos de perfil: dos fotos recortadas en
     círculo es lo que hace que un estudio parezca plantilla de agencia. */
  { slug: "equipo", titulo: "El equipo", plantilla: "equipo" },

  /* Una pieza por servicio, con un ejemplo concreto y lo que incluye. Son las
     que explican; las de arriba son las que frenan el scroll. */
  ...SERVICIOS_DETALLE.map((s, i) => ({
    slug: `servicio-${i + 1}`,
    titulo: `Servicio · ${s.titulo}`,
    plantilla: "servicio" as const,
    indice: i,
  })),

  /* --------------------------------------------------------------------
     Las que rompen el molde.

     Acá se sale del sistema a propósito: hay rotación, hay tipografía
     monoespaciada, hay repetición y hay el isotipo deformado por el encuadre.
     Nada de esto entra en el sitio —el sitio se sostiene con las reglas—, pero
     el feed compite contra otros mil posts y ahí gana lo que frena el pulgar.
     -------------------------------------------------------------------- */
  {
    slug: "dato-24",
    titulo: "Dato · 24 horas",
    plantilla: "dato",
    cifra: "24",
    unidad: "horas",
    pie: "Es lo que tardamos en contestarte. No es una promesa de folleto: es el plazo.",
    fondo: "brasa",
  },
  {
    slug: "dato-cero",
    titulo: "Dato · la primera consulta",
    plantilla: "dato",
    cifra: "$0",
    unidad: "la primera consulta",
    pie: "Contanos el problema. Si no amerita un desarrollo, te lo decimos y listo.",
    fondo: "tinta",
  },
  { slug: "repeticion", titulo: "Suelta · la repetición", plantilla: "repeticion" },
  { slug: "diagonal", titulo: "Suelta · la diagonal", plantilla: "diagonal" },
  { slug: "isotipo", titulo: "Suelta · el isotipo de cerca", plantilla: "isotipo" },
  { slug: "terminal", titulo: "Suelta · la consola", plantilla: "terminal" },
  { slug: "capas", titulo: "Suelta · las capas", plantilla: "capas" },

  /* --------------------------------------------------------------------
     Formas y tramas.

     Acá el dibujo no es tipografía: es una grilla, una barra, un círculo o
     un campo de líneas. La tipografía sigue estando, pero deja de ser el
     único recurso. Son las que mejor funcionan mezcladas entre piezas de
     texto: la grilla del perfil necesita algo que no sea una letra.
     -------------------------------------------------------------------- */
  { slug: "trama", titulo: "Forma · la trama", plantilla: "trama" },
  { slug: "barras", titulo: "Forma · las barras", plantilla: "barras" },
  { slug: "silabas", titulo: "Forma · las sílabas", plantilla: "silabas" },
  { slug: "circulo", titulo: "Forma · el círculo", plantilla: "circulo" },
  { slug: "franjas", titulo: "Forma · las franjas", plantilla: "franjas" },
  { slug: "modular", titulo: "Forma · la grilla modular", plantilla: "modular" },
  { slug: "pregunta", titulo: "Forma · el signo", plantilla: "pregunta" },
  { slug: "tachado", titulo: "Forma · el tachado", plantilla: "tachado" },
  { slug: "rayas", titulo: "Forma · el campo de líneas", plantilla: "rayas" },

  /* --------------------------------------------------------------------
     De referencia concreta.

     Cada una roba el mecanismo de un estudio que se puede ir a mirar. El
     de dónde sale está anotado arriba de cada componente en
     `components/feed/Referencias.tsx`.
     -------------------------------------------------------------------- */
  { slug: "cartel", titulo: "Ref · el cartel apilado (Paula Scher)", plantilla: "cartel" },
  { slug: "sustitucion", titulo: "Ref · la sustitución (&Walsh)", plantilla: "sustitucion" },
  { slug: "globo", titulo: "Ref · el globo (Hey Studio)", plantilla: "globo" },
  { slug: "discos", titulo: "Ref · los discos (Studio Feixen)", plantilla: "discos" },
  { slug: "torre", titulo: "Ref · la torre (Studio Dumbar)", plantilla: "torre" },
  { slug: "escala", titulo: "Ref · la escala (Ragged Edge)", plantilla: "escala" },
  { slug: "negativo", titulo: "Ref · el negativo (Wolff Olins)", plantilla: "negativo" },

  /* --------------------------------------------------------------------
     Las del oficio.

     Cómo se trabaja —las condiciones de `docs/comercial/contrato.html`— y
     dos obras que se pueden ir a ver. Ninguna lleva rótulo sobre el título.
     Viven en `components/feed/Oficio.tsx`.
     -------------------------------------------------------------------- */
  { slug: "recibo", titulo: "Oficio · el ticket (presupuesto cerrado)", plantilla: "recibo" },
  { slug: "llaves", titulo: "Oficio · la llave (todo queda tuyo)", plantilla: "llaves" },
  { slug: "mitades", titulo: "Oficio · las mitades (forma de pago)", plantilla: "mitades" },
  { slug: "cambio-chico", titulo: "Oficio · qué es un cambio chico", plantilla: "cambio-chico" },
  { slug: "garantia", titulo: "Oficio · el calendario (garantía)", plantilla: "garantia" },
  { slug: "planilla", titulo: "Oficio · la planilla (automatizaciones)", plantilla: "planilla" },
  { slug: "celular", titulo: "Oficio · el celular (desarrollo web)", plantilla: "celular" },
  { slug: "vuelta", titulo: "Oficio · la vuelta (turnos)", plantilla: "vuelta" },
  { slug: "mapa", titulo: "Oficio · el mapa (ViaGrúa)", plantilla: "mapa" },
  { slug: "manometro", titulo: "Oficio · el manómetro (Oleo Cáceres)", plantilla: "manometro" },

  /* --------------------------------------------------------------------
     Las institucionales.

     La línea de las formas con el texto en registro formal: de usted, sin
     voseo. Viven en `components/feed/Institucional.tsx`.
     -------------------------------------------------------------------- */
  { slug: "semicirculo", titulo: "Inst · el semicírculo (el estudio)", plantilla: "semicirculo" },
  { slug: "columnas", titulo: "Inst · las columnas (tres servicios)", plantilla: "columnas" },
  { slug: "escalera", titulo: "Inst · la escalera (el proceso)", plantilla: "escalera" },
  { slug: "cuadrante", titulo: "Inst · el cuadrante (presupuesto cerrado)", plantilla: "cuadrante" },
  { slug: "arcos", titulo: "Inst · los arcos (identidad de marca)", plantilla: "arcos" },
  { slug: "cruz", titulo: "Inst · la cruz (integraciones)", plantilla: "cruz" },
  { slug: "candado", titulo: "Inst · el candado (propiedad)", plantilla: "candado" },
  { slug: "fichas", titulo: "Inst · las fichas (sistemas a medida)", plantilla: "fichas" },
  { slug: "triangulo", titulo: "Inst · el triángulo (primera consulta)", plantilla: "triangulo" },
  { slug: "puntos", titulo: "Inst · los puntos (automatizaciones)", plantilla: "puntos" },

  /* --------------------------------------------------------------------
     Los consejos.

     Lo que conviene saber aunque no nos contraten, por rubro. Antes de
     sumar uno, leer `docs/feed.md`. Viven en `components/feed/Consejos.tsx`.
     -------------------------------------------------------------------- */
  { slug: "pin", titulo: "Consejo web · el perfil de Google", plantilla: "pin" },
  { slug: "sobre", titulo: "Consejo web · correo con dominio propio", plantilla: "sobre" },
  { slug: "circulos", titulo: "Consejo web · una acción por pantalla", plantilla: "circulos" },
  { slug: "diagrama", titulo: "Consejo auto · escribir el proceso", plantilla: "diagrama" },
  { slug: "luna", titulo: "Consejo auto · fuera de horario", plantilla: "luna" },
  { slug: "embudo", titulo: "Consejo sistemas · un solo lugar por dato", plantilla: "embudo" },
  { slug: "copia", titulo: "Consejo sistemas · respaldos", plantilla: "copia" },
  { slug: "reduccion", titulo: "Consejo marca · el logo en chico", plantilla: "reduccion" },
  { slug: "muestras", titulo: "Consejo marca · paleta acotada", plantilla: "muestras" },
  { slug: "eslabones", titulo: "Consejo seguridad · verificación en dos pasos", plantilla: "eslabones" },

  /* --------------------------------------------------------------------
     Las demostraciones.

     Consejos donde la forma hace lo que dice el texto, con el titular en
     Hanken. En el orden en que entran a la cola: alternan rubro y fondo.
     Viven en `components/feed/Demostraciones.tsx`.
     -------------------------------------------------------------------- */
  { slug: "palotes", titulo: "Demo web · preguntas frecuentes", plantilla: "palotes" },
  { slug: "stock", titulo: "Demo auto · aviso de stock bajo", plantilla: "stock" },
  { slug: "optotipo", titulo: "Demo marca · tipografía legible", plantilla: "optotipo" },
  { slug: "puerta", titulo: "Demo sistemas · quién lo usa", plantilla: "puerta" },
  { slug: "dominio", titulo: "Demo web · dominio a nombre propio", plantilla: "dominio" },
  { slug: "huella", titulo: "Demo sistemas · historial de cambios", plantilla: "huella" },
  { slug: "lunes", titulo: "Demo auto · el reporte que llega solo", plantilla: "lunes" },
  { slug: "formulario", titulo: "Demo web · formularios cortos", plantilla: "formulario" },
  { slug: "excepcion", titulo: "Demo auto · qué no automatizar", plantilla: "excepcion" },
  { slug: "recorte", titulo: "Demo marca · el logo en la foto de perfil", plantilla: "recorte" },

  /* --------------------------------------------------------------------
     Los productos.

     Lo que el estudio ofrece hecho, con capturas reales del producto
     (`feed-capturas/`). Viven en `components/feed/Productos.tsx`.
     -------------------------------------------------------------------- */
  { slug: "cupo-vitrina", titulo: "Producto · Cupo, la vitrina", plantilla: "cupo-vitrina" },
  { slug: "cupo-detalle", titulo: "Producto · Cupo, los horarios de cerca", plantilla: "cupo-detalle" },
  { slug: "cupo-panel", titulo: "Producto · Cupo, panel y celular", plantilla: "cupo-panel" },
  { slug: "cupo-ficha", titulo: "Producto · Cupo, la ficha", plantilla: "cupo-ficha" },
  ...[1, 2, 3, 4, 5].map(
    (lamina): Pieza => ({
      slug: `cupo-carrusel-${lamina}`,
      titulo: `Producto · Cupo, carrusel ${lamina} de 5`,
      plantilla: "cupo-carrusel",
      lamina,
    }),
  ),

  /* --------------------------------------------------------------------
     Serie Editorial (Cinematografía Documental + Tipografía Suiza)
     -------------------------------------------------------------------- */
  {
    slug: "web-de-plantilla",
    titulo: "Editorial · Desarrollo web: oficio vs. plantillas de agencia",
    plantilla: "editorial",
    rubro: "DESARROLLO WEB",
    registro: "01",
    renglones: [
      "Una web de plantilla",
      "dice más de la agencia",
      "que de su empresa.",
    ],
    bajada:
      "Si su empresa tiene dos décadas de oficio, su sitio no puede verse como una copia de Silicon Valley. Diseñamos para que quien entra entienda su peso antes de scrollear.",
    sello: "EXP. 20 AÑOS · FABRICACIÓN & SERVICIOS",
    fondoNombre: "taller-industrial",
  },

  /* --------------------------------------------------------------------
     Las 5 propuestas de nuevo criterio de diseño (Hanken Grotesk 800)
     -------------------------------------------------------------------- */
  {
    slug: "propuesta-1",
    titulo: "Propuesta 1 · Esquema de Arquitectura (Linear / Stripe)",
    plantilla: "propuesta-1",
  },
  {
    slug: "propuesta-2",
    titulo: "Propuesta 2 · Cartelismo Suizo (Massimo Vignelli)",
    plantilla: "propuesta-2",
  },
  {
    slug: "propuesta-3",
    titulo: "Propuesta 3 · La Auditoría Cruda (Excel / Caso Real)",
    plantilla: "propuesta-3",
  },
  {
    slug: "propuesta-4",
    titulo: "Propuesta 4 · Pantallas Reales 1:1 (Product as Hero)",
    plantilla: "propuesta-4",
  },
  {
    slug: "propuesta-5",
    titulo: "Propuesta 5 · El Manifiesto Anti-Hype (Ficha Técnica)",
    plantilla: "propuesta-5",
  },

  /* --------------------------------------------------------------------
     5 Alternativas "Mundo Real" (Objetos, situaciones cotidianas, casos)
     -------------------------------------------------------------------- */
  {
    slug: "real-cuaderno",
    titulo: "Mundo Real 1 · El Cuaderno de Turnos del Taller",
    plantilla: "real-cuaderno",
  },
  {
    slug: "real-audio-wp",
    titulo: "Mundo Real 2 · El Audio de WhatsApp a las 23:42 hs",
    plantilla: "real-audio-wp",
  },
  {
    slug: "real-codigo",
    titulo: "Mundo Real 3 · Código Real en el Taller (Behind the Scenes)",
    plantilla: "real-codigo",
  },
  {
    slug: "real-auxilio-ruta",
    titulo: "Mundo Real 4 · La Grúa en la Ruta de Noche (ViaGrúa)",
    plantilla: "real-auxilio-ruta",
  },
  {
    slug: "real-industria",
    titulo: "Mundo Real 5 · El Torno de 4 Metros y la Web Vieja (Cáceres)",
    plantilla: "real-industria",
  },

  /* --------------------------------------------------------------------
     5 Criterios de diseño gráfico basados en imágenes del mundo real
     -------------------------------------------------------------------- */
  {
    slug: "foto-estilo-1",
    titulo: "Foto 1 · El Recorte Editorial (Swiss Photo Grid)",
    plantilla: "foto-estilo-1",
  },
  {
    slug: "foto-estilo-2",
    titulo: "Foto 2 · Fotografía a Sangre Completa (Cinematic Poster)",
    plantilla: "foto-estilo-2",
  },
  {
    slug: "foto-estilo-3",
    titulo: "Foto 3 · La Metáfora Física Real (Llaves & Seguridad)",
    plantilla: "foto-estilo-3",
  },
  {
    slug: "foto-estilo-4",
    titulo: "Foto 4 · Mesa de Luz (Collage Documental)",
    plantilla: "foto-estilo-4",
  },
  {
    slug: "foto-estilo-5",
    titulo: "Foto 5 · Blanco y Negro Analógico + Golpe de Brasa",
    plantilla: "foto-estilo-5",
  },

  /* --------------------------------------------------------------------
     4 Opciones de paisaje y objeto con texto integrado
     -------------------------------------------------------------------- */
  {
    slug: "paisaje-1",
    titulo: "Paisaje 1 · El Horizonte (Agua y Cielo)",
    plantilla: "paisaje-1",
  },
  {
    slug: "paisaje-2",
    titulo: "Paisaje 2 · El Hormigón Monumental (Arquitectura)",
    plantilla: "paisaje-2",
  },
  {
    slug: "paisaje-3",
    titulo: "Paisaje 3 · La Ruta en la Niebla (Perspectiva)",
    plantilla: "paisaje-3",
  },
  {
    slug: "paisaje-4",
    titulo: "Paisaje 4 · El Objeto Escultórico (Acero)",
    plantilla: "paisaje-4",
  },

  /* --------------------------------------------------------------------
     5 Propuestas de integración por capas reales (Depth Typography)
     -------------------------------------------------------------------- */
  {
    slug: "capas-monolito",
    titulo: "Capas 1 · El Monolito (Roca Basáltica en el Horizonte)",
    plantilla: "capas-monolito",
  },
  {
    slug: "capas-pilar",
    titulo: "Capas 2 · El Pilar (Hormigón Brutalista en Perspectiva)",
    plantilla: "capas-pilar",
  },
  {
    slug: "capas-acero",
    titulo: "Capas 3 · La Pieza de Acero (Mecanizado y Tolerancia)",
    plantilla: "capas-acero",
  },
  {
    slug: "capas-hormigon",
    titulo: "Capas 4 · La Estructura Diagonal (Hormigón Visto)",
    plantilla: "capas-hormigon",
  },
  {
    slug: "capas-geometria",
    titulo: "Capas 5 · El Corte Arquitectónico (Fachada Angular)",
    plantilla: "capas-geometria",
  },

  /* --------------------------------------------------------------------
     4 Prototipos basados en Referencias de Estudios Top Mundiales
     -------------------------------------------------------------------- */
  {
    slug: "ref-borsche",
    titulo: "Top 1 · Bureau Borsche (El Archivo Editorial / Portada de Culto)",
    plantilla: "ref-borsche",
  },
  {
    slug: "ref-actualsource",
    titulo: "Top 2 · Actual Source (El Artefacto Físico / Manual en Estudio)",
    plantilla: "ref-actualsource",
  },
  {
    slug: "ref-collins",
    titulo: "Top 3 · COLLINS (El Cartelismo Urbano / Afiche en la Calle)",
    plantilla: "ref-collins",
  },
  {
    slug: "ref-basicagency",
    titulo: "Top 4 · Basic/Agency (Materia Oscura & Lujo Tecnológico)",
    plantilla: "ref-basicagency",
  },

  /* --------------------------------------------------------------------
     4 Nuevas Alternativas de Grandes Escuelas del Diseño Gráfico
     -------------------------------------------------------------------- */
  {
    slug: "alt-kenyahara",
    titulo: "Maestro 1 · Kenya Hara & Crouwel (El Vacío Zen & Grilla Racional)",
    plantilla: "alt-kenyahara",
  },
  {
    slug: "alt-jetset",
    titulo: "Maestro 2 · Experimental Jetset (La Grilla Deconstruida)",
    plantilla: "alt-jetset",
  },
  {
    slug: "alt-saville",
    titulo: "Maestro 3 · Peter Saville (Artefacto Científico & Industrial)",
    plantilla: "alt-saville",
  },
  {
    slug: "alt-vignelli",
    titulo: "Maestro 4 · Massimo Vignelli (El Diagrama Maestro & Arquitectura)",
    plantilla: "alt-vignelli",
  },

  /* --------------------------------------------------------------------
     4 Prototipos Serie Kenya Hara Elevada (El Arte del Vacío y la Materia)
     -------------------------------------------------------------------- */
  {
    slug: "hara-horizonte",
    titulo: "Hara 1 · El Horizonte Infinito (MUJI Horizon 2003)",
    plantilla: "hara-horizonte",
  },
  {
    slug: "hara-materia",
    titulo: "Hara 2 · La Materia y la Sombra (Takeo Paper Show)",
    plantilla: "hara-materia",
  },
  {
    slug: "hara-arquitectura",
    titulo: "Hara 3 · El Silencio Arquitectónico (Tadao Ando & Hara)",
    plantilla: "hara-arquitectura",
  },
  {
    slug: "hara-cilindro",
    titulo: "Hara 4 · El Objeto de Precisión (Hara Design Institute)",
    plantilla: "hara-cilindro",
  },

  /* --------------------------------------------------------------------
     4 Prototipos Serie Wade & Leta (Esculturas 3D en la Naturaleza)
     -------------------------------------------------------------------- */
  {
    slug: "wade-pradera",
    titulo: "Wade & Leta 1 · La Pradera (Letras 3D en Colinas Verdes)",
    plantilla: "wade-pradera",
  },
  {
    slug: "wade-costa",
    titulo: "Wade & Leta 2 · La Costa (Esculturas en Acantilado Marino)",
    plantilla: "wade-costa",
  },
  {
    slug: "wade-dunas",
    titulo: "Wade & Leta 3 · Las Dunas (Equilibrio Escultórico en la Arena)",
    plantilla: "wade-dunas",
  },
  {
    slug: "wade-bosque",
    titulo: "Wade & Leta 4 · El Bosque (Instalación Mística entre Pinos)",
    plantilla: "wade-bosque",
  },

  /* --------------------------------------------------------------------
     4 Prototipos Serie Wade & Leta Integración Radical (Sin texto explicativo)
     -------------------------------------------------------------------- */
  {
    slug: "wade-int-agua",
    titulo: "Wade Integrado 1 · Laguna Cristalina (Agua & Inmersión)",
    plantilla: "wade-int-agua",
  },
  {
    slug: "wade-int-roca",
    titulo: "Wade Integrado 2 · Cañón de Roca Roja (Incrustación Geológica)",
    plantilla: "wade-int-roca",
  },
  {
    slug: "wade-int-flores",
    titulo: "Wade Integrado 3 · Pradera Salvaje (Flora Entrelazada)",
    plantilla: "wade-int-flores",
  },
  {
    slug: "wade-int-arena",
    titulo: "Wade Integrado 4 · Dunas Vivas (Arena & Escultura Semienterrada)",
    plantilla: "wade-int-arena",
  },

  /* --------------------------------------------------------------------
     5 Prototipos Serie Wade & Leta Temáticos (Servicios Kalabs en 3D)
     -------------------------------------------------------------------- */
  {
    slug: "wade-tem-codigo",
    titulo: "Wade Temático 1 · CÓDIGO (Laguna Alpina Cristalina)",
    plantilla: "wade-tem-codigo",
  },
  {
    slug: "wade-tem-sistemas",
    titulo: "Wade Temático 2 · SISTEMAS (Pradera Verde & Flores)",
    plantilla: "wade-tem-sistemas",
  },
  {
    slug: "wade-tem-data",
    titulo: "Wade Temático 3 · DATA (Cañón de Arenisca Roja)",
    plantilla: "wade-tem-data",
  },
  {
    slug: "wade-tem-flujo",
    titulo: "Wade Temático 4 · FLUJO (Rápidos de Río de Montaña)",
    plantilla: "wade-tem-flujo",
  },
  {
    slug: "wade-tem-bots",
    titulo: "Wade Temático 5 · BOTS (Dunas de Desierto Dorado)",
    plantilla: "wade-tem-bots",
  },

  /* --------------------------------------------------------------------
     4 Prototipos Serie Wade & Leta Utópicos (Morfologías Biomórficas & Disruptivas)
     -------------------------------------------------------------------- */
  {
    slug: "wade-uto-flujo",
    titulo: "Wade Utópico 1 · FLUJO (Tipografía Líquida de Vidrio & Cromo)",
    plantilla: "wade-uto-flujo",
  },
  {
    slug: "wade-uto-sistemas",
    titulo: "Wade Utópico 2 · SISTEMAS (Biomórfica Inflada con Zarcillos)",
    plantilla: "wade-uto-sistemas",
  },
  {
    slug: "wade-uto-bots",
    titulo: "Wade Utópico 3 · BOTS (Aerodinámica Paramétrica en Desierto)",
    plantilla: "wade-uto-bots",
  },
  {
    slug: "wade-uto-codigo",
    titulo: "Wade Utópico 4 · CODIGO (Monolítica Estratificada de Cañón)",
    plantilla: "wade-uto-codigo",
  },

  /* --------------------------------------------------------------------
     4 Prototipos Serie Wade & Leta Surrealista (Fantasía, Ópticas & Escalas)
     -------------------------------------------------------------------- */
  {
    slug: "wade-sur-macro",
    titulo: "Wade Surreal 1 · CODIGO (Macro f/1.4 · Vidrio & Mercurio)",
    plantilla: "wade-sur-macro",
  },
  {
    slug: "wade-sur-aerea",
    titulo: "Wade Surreal 2 · FLUJO (Aérea 60° · Titanio en Playa Volcánica)",
    plantilla: "wade-sur-aerea",
  },
  {
    slug: "wade-sur-telefoto",
    titulo: "Wade Surreal 3 · SISTEMAS (Telefoto 135mm · Bulbos en Cresta Alpina)",
    plantilla: "wade-sur-telefoto",
  },
  {
    slug: "wade-sur-holandes",
    titulo: "Wade Surreal 4 · BOTS (Ángulo Holandés 15° · Obsidiana & Ámbar)",
    plantilla: "wade-sur-holandes",
  },

  /* --------------------------------------------------------------------
     Nueva Etapa Visual de Kalabs (Post de Transición + 5 Soluciones)
     -------------------------------------------------------------------- */
  {
    slug: "kalabs-elevacion",
    titulo: "00 · Transición — Nos elevamos. Nueva etapa visual.",
    plantilla: "kalabs-elevacion",
  },
  {
    slug: "kalabs-automatizar",
    titulo: "01 · Automatizaciones — Menos tareas a mano, más tiempo libre.",
    plantilla: "kalabs-automatizar",
  },
  {
    slug: "kalabs-web",
    titulo: "02 · Desarrollo Web — Una web pensada para que le escriban.",
    plantilla: "kalabs-web",
  },
  {
    slug: "kalabs-sistemas",
    titulo: "03 · Sistemas a Medida — Todo su negocio en un solo lugar.",
    plantilla: "kalabs-sistemas",
  },
  {
    slug: "kalabs-datos",
    titulo: "04 · Control & Datos — Números claros para decidir hoy.",
    plantilla: "kalabs-datos",
  },
  {
    slug: "kalabs-marca",
    titulo: "05 · Identidad de Marca — No parecerse al de al lado.",
    plantilla: "kalabs-marca",
  },

  /* Utopía Pura, segunda tanda: consejos (06–15) */
  {
    slug: "kalabs-propia",
    titulo: "06 · Web — Las redes se alquilan, su web es propia.",
    plantilla: "kalabs-propia",
  },
  {
    slug: "kalabs-respuestas",
    titulo: "07 · Automatizaciones — Las mismas preguntas, respondidas al instante.",
    plantilla: "kalabs-respuestas",
  },
  {
    slug: "kalabs-clientes",
    titulo: "08 · Sistemas — Cada cliente, con su historia.",
    plantilla: "kalabs-clientes",
  },
  {
    slug: "kalabs-calle",
    titulo: "09 · Marca — Su marca también está en la calle.",
    plantilla: "kalabs-calle",
  },
  {
    slug: "kalabs-contratar",
    titulo: "10 · Antes de contratar — Pregunte qué pasa después.",
    plantilla: "kalabs-contratar",
  },
  {
    slug: "kalabs-velocidad",
    titulo: "11 · Web — Una web que tarda pierde la consulta.",
    plantilla: "kalabs-velocidad",
  },
  {
    slug: "kalabs-pedido",
    titulo: "12 · Automatizaciones — Su cliente sabe dónde está su pedido.",
    plantilla: "kalabs-pedido",
  },
  {
    slug: "kalabs-renovar",
    titulo: "13 · Marca — Renovar la marca sin perder lo ganado.",
    plantilla: "kalabs-renovar",
  },
  {
    slug: "kalabs-resenas",
    titulo: "14 · Automatizaciones — Después de cada venta, una reseña más.",
    plantilla: "kalabs-resenas",
  },
  {
    slug: "kalabs-medir",
    titulo: "15 · Web — No mida visitas, mida consultas.",
    plantilla: "kalabs-medir",
  },
];
