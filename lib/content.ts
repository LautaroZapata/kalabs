export const SITE = {
  nombre: "Kalabs",
  tagline: "Estudio digital",
  ciudad: "Montevideo",
  pais: "Uruguay",
  email: "hola@kalabs.dev",
  descripcion:
    "Estudio digital de Montevideo. Desarrollo web, automatizaciones y sistemas a medida.",
  /* Lo que muestra Google: el título y el resumen del resultado. Van aparte de
     `tagline` y `descripcion` porque esos los usa la imagen social, donde
     entran a 104px y a 720px de ancho, y acá lo que manda es nombrar lo que
     alguien escribe en el buscador —el oficio y la ciudad— dentro de los ~60
     y ~155 caracteres que Google muestra sin cortar. */
  tituloBuscador: "Kalabs — Desarrollo web y automatizaciones en Montevideo",
  resumenBuscador:
    "Estudio digital en Montevideo, Uruguay. Hacemos sitios web, bots de WhatsApp, automatizaciones y sistemas a medida para negocios. Primera consulta sin costo.",
  /* Con www: es el dominio que Vercel tiene como principal y al que redirige
     el apex. La canónica, el sitemap y la imagen OG tienen que nombrar el host
     que efectivamente sirve, no el que rebota. */
  url: "https://www.kalabs.dev",
};

/** Los datos del estudio, sueltos. Los usa la imagen social. */
export const PORTADA = {
  cintillo: ["Montevideo, Uruguay", "Est. 2025", "Estudio digital"],
};

export type Indice = { id: string; label: string };

/* Las secciones del sitio, en orden. Lo usa la barra de arriba.
   La obra va primero: la prueba antes que la promesa. Quien llega quiere ver
   qué hicimos, no leer qué decimos que hacemos. */
export const INDICE: Indice[] = [
  { id: "obra", label: "Obra" },
  { id: "servicios", label: "Servicios" },
  { id: "estudio", label: "Estudio" },
];

export type Proyecto = {
  num: string;
  nombre: string;
  nombreLargo?: string;
  pitch: string;
  detalle: string;
  /** El sitio en vivo. La ficha entera enlaza acá. */
  href: string;
  /** Dominio que se muestra en la ficha. */
  sitio: string;
  /** De qué es el proyecto, en tres palabras. Va al pie de la carta. */
  rubro: string;
  /** Captura real del proyecto en escritorio, en public/proyectos/. La
      sacan `scripts/capturas.mjs`, a densidad 2. */
  imagen: string;
  /** La misma portada en un celular. Es decorativa: el alt va en la otra. */
  imagenMovil: string;
  /** Qué se ve en la captura, para el alt. */
  imagenAlt: string;
};

export const PROYECTOS: Proyecto[] = [
  /* Primero porque es el producto propio del estudio, en producción en su
     dominio. «cupo» va en minúscula: así lo escribe su marca. */
  {
    num: "01",
    nombre: "cupo",
    pitch: "Reservas online para cualquier negocio con turnos.",
    detalle:
      "Barberías, consultorios, canchas y clases. El cliente elige el horario y confirma en un minuto desde el celular; la reserva entra a la agenda del negocio y el recordatorio sale solo. Sin comisión por reserva, y los datos de los clientes son del negocio.",
    href: "https://cupo.uy",
    sitio: "cupo.uy",
    rubro: "Reservas online",
    imagen: "/proyectos/cupo.webp",
    imagenMovil: "/proyectos/cupo-movil.webp",
    imagenAlt:
      "Portada de cupo: el titular «Buscamos 10 negocios para usar Cupo gratis, para siempre.» junto a las reservas del día de una barbería, una cancha de pádel y un estudio de yoga.",
  },
  {
    num: "02",
    nombre: "Oleo Cáceres",
    nombreLargo: "Oleohidráulica Cáceres",
    pitch: "Sitio institucional industrial.",
    detalle:
      "Veinte años de oficio contados en una página: qué fabrican, qué reparan y para quién trabajan. Con ANCAP, UTE y la Armada entre los clientes, la web tenía que estar a esa altura.",
    href: "https://oleocaceres-web.vercel.app",
    sitio: "oleocaceres-web.vercel.app",
    rubro: "ANCAP · UTE · Armada",
    imagen: "/proyectos/oleocaceres.webp",
    imagenMovil: "/proyectos/oleocaceres-movil.webp",
    imagenAlt:
      "Portada de Oleohidráulica Cáceres: el nombre de la empresa a gran tamaño y la fila de logos de los clientes con los que trabaja.",
  },
  {
    num: "03",
    nombre: "ViaGrúa",
    pitch: "Flotas de grúas en tiempo real.",
    detalle:
      "Choferes, servicios y unidades en una sola vista. Quién está libre y quién está en camino, sin un solo llamado.",
    href: "https://via-grua.vercel.app",
    sitio: "via-grua.vercel.app",
    rubro: "Flotas en tiempo real",
    imagen: "/proyectos/viagrua.webp",
    imagenMovil: "/proyectos/viagrua-movil.webp",
    imagenAlt:
      "Portada de ViaGrúa: el titular «Sabé qué hace cada chofer sin tener que llamarlo» junto al panel de traslados en un celular.",
  },
  {
    num: "04",
    nombre: "Censo Celeste",
    pitch: "Censo nacional de hinchas del fútbol uruguayo.",
    detalle:
      "Treinta clubes de Primera y Segunda, tabla en vivo y estadísticas por departamento y edad. Cada hincha vota en segundos sin registrarse, puede jugar en el arco y cualquier streamer puede sumar el marcador en vivo a su transmisión.",
    href: "https://censo.kalabs.dev",
    sitio: "censo.kalabs.dev",
    rubro: "Censo en vivo",
    imagen: "/proyectos/censo.webp",
    imagenMovil: "/proyectos/censo-movil.webp",
    imagenAlt:
      "Portada de Censo Celeste: el titular «¿De qué cuadro sos?» y el botón para votar junto al marcador del estadio con el Capitán y el total de hinchas contados.",
  },
  {
    num: "05",
    nombre: "DB Arquitectura",
    pitch: "Estudio de arquitectura y diseño de interiores.",
    detalle:
      "El portfolio de Daniela Bentancor armado como un juego de láminas de proyecto: cada obra con su rótulo técnico, galería de vistas, muestrario de materiales y ficha de encargo directo por WhatsApp.",
    href: "https://db.com.uy",
    sitio: "db.com.uy",
    rubro: "Arquitectura e interiores",
    imagen: "/proyectos/dbarquitectura.webp",
    imagenMovil: "/proyectos/dbarquitectura-movil.webp",
    imagenAlt:
      "Portada de DB Arquitectura de Interiores: el titular «Espacios con identidad propia, pensados para ser habitados.» junto a la fotografía acotada de un departamento de 45 m² en Montevideo.",
  },
];

export type Servicio = {
  num: string;
  /** Nombre del servicio. Lo usa el desplegable del formulario. */
  titulo: string;
  cuerpo: string;
  entregables: string[];
  /** Cuál de las tres láminas lo dibuja. El dibujo vive en `Lamina.tsx`. */
  lamina: "sitio" | "flujo" | "grilla";
  /** Qué se ve en la lámina, para quien no la ve. */
  laminaAlt: string;
};

export const SERVICIOS: Servicio[] = [
  {
    num: "01",
    titulo: "Desarrollo web",
    cuerpo:
      "Sitios para negocios que necesitan que los encuentren. Rápidos en el celular, sin plantillas y con la medición configurada desde el primer día. Se entregan en producción, con el dominio andando y soporte del otro lado.",
    entregables: ["Institucional", "Tienda o catálogo", "Panel de administración", "Medición"],
    lamina: "sitio",
    laminaAlt:
      "Una página web armándose bloque por bloque dentro de un navegador.",
  },
  {
    num: "02",
    titulo: "Automatizaciones",
    cuerpo:
      "Las tareas manuales que se repiten todas las semanas pasan a ejecutarse solas. Empezamos por la que más horas consume.",
    entregables: ["Bots de WhatsApp y Telegram", "Reportes", "Integraciones", "Alertas"],
    lamina: "flujo",
    laminaAlt:
      "Tres pasos encadenados con un dato que los recorre solo, una y otra vez.",
  },
  {
    num: "03",
    titulo: "Sistemas a medida",
    cuerpo:
      "Turnos, pedidos o control de stock. Una función bien resuelta antes que un sistema entero que después nadie abre.",
    entregables: ["Turnos y agenda", "Pedidos", "Control de stock", "Fichas de clientes"],
    lamina: "grilla",
    laminaAlt:
      "Una grilla de turnos que se va ocupando casillero por casillero.",
  },
];

export type Persona = {
  nombre: string;
  /** A qué se dedica, en una línea. Sin biografía y sin cargo: lo que hace
      dice más que el título, y quien quiera más entra al LinkedIn. */
  rol: string;
  linkedin: string;
};

export const EQUIPO: Persona[] = [
  {
    nombre: "Lautaro Zapata",
    rol: "Desarrollo y sistemas",
    linkedin: "https://www.linkedin.com/in/lautarozc/",
  },
  {
    nombre: "Matías Sosa",
    rol: "Diseño gráfico e identidad",
    linkedin: "https://www.linkedin.com/in/matiassxsa/",
  },
];

/* Sin WhatsApp hasta que haya un número del estudio. Estaba, pero apuntaba a
   un `mailto:`: quien lo clickeaba esperando WhatsApp se encontraba con el
   cliente de correo abriéndose. Un canal que no es el que dice ser hace dudar
   del resto del sitio. Cuando haya número, vuelve como `https://wa.me/…`. */
export const ENLACES = [
  { label: "Correo", valor: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Instagram", valor: "@kalabs.dev", href: "https://www.instagram.com/kalabs.dev" },
];

/**
 * El texto del correo que dispara el formulario.
 *
 * Vive acá y no en `correos.ts` por la misma regla que el resto del sitio: el
 * texto en un solo archivo, el markup en otro.
 *
 * Era plural: había también un acuse automático para quien escribía. Se fue con
 * Brevo, porque mandarle un correo autenticado a un desconocido pide un DKIM
 * del dominio propio y el dominio dejó de mandar. La confirmación la da la
 * pantalla (`UI.form.okTitulo`) y la respuesta la escribe una persona, con las
 * plantillas de `docs/plantillas-correo.md`.
 */
export const CORREO = {
  /* El que te llega a vos con la consulta. Va sin título ni cintillo: el asunto
     ya dice qué es y de quién, y todo lo demás era decoración que lo mandaba a
     Promociones. */
  aviso: {
    pie: "Respondé este correo y le llega directo a quien escribió.",
  },
} as const;

/** Microcopy de interfaz. Todo el texto del sitio vive en este archivo. */
export const UI = {
  /* barra */
  barraCta: "Escribinos",

  /* portada
     No titula: pregunta. Quien llega no viene a leer lo que el estudio dice de
     sí mismo, viene con un problema; el campo de abajo es para escribirlo, y
     lo que escriba viaja al formulario de contacto. */
  portadaPregunta: ["Contanos qué hay que ", "resolver", "."],
  /* La misma idea sobre el video del héroe: la entrada va en itálica, chica,
     y "resolver" se arma alrededor de la esfera de la toma (la O es ella). */
  escenaEntrada: "Lo que necesitás es",
  /* El placeholder de arranque y el que queda cuando el campo está enfocado o
     el sistema pide movimiento reducido. Es también el que ve quien entra sin
     JavaScript, así que tiene que funcionar solo. */
  portadaPh: "Una web, un bot, un sistema…",
  /* El nombre accesible del campo, fijo: el placeholder cambia solo y un
     lector de pantalla no puede quedar atado a un texto que se está
     escribiendo y borrando. */
  portadaLabel: "Qué necesitás resolver",
  /* Lo que el campo se escribe solo, en la voz del que consulta. Consultas
     reales del rubro, no ejemplos de manual: quien llega se tiene que
     reconocer en alguna.
     Ninguna pasa los 37 caracteres: el campo mide 307px en un celular de
     390px y ahí una frase larga se corta contra el borde justo cuando se está
     terminando de escribir, que es el único momento en que importa. */
  portadaEjemplos: [
    "Una web que aparezca en Google.",
    "Un bot de WhatsApp para pedidos.",
    "Un sistema de turnos para el taller.",
    "Automatizar un reporte semanal.",
    "Una tienda para vender online.",
    "Rehacer mi web, que quedó vieja.",
  ],
  portadaEnviar: "Ir al formulario con lo que escribiste",
  portadaNota: "Estudio digital en Montevideo.",
  portadaNotaFuerte: "La primera consulta no tiene costo.",

  /* obra */
  proyectosCierreTitulo: "Tu proyecto acá",
  proyectosCierreAccion: "Escribinos",

  /* servicios */
  serviciosAntetitulo: "Lo que hacemos",
  serviciosTitulo: "Nos ajustamos a lo que necesitás.",
  serviciosEntregables: "Incluye",
  /* El nombre de la lista de servicios para el lector de pantalla: anuncia de
     qué son las tres pestañas antes de leer la primera. */
  serviciosLista: "Servicios",

  /* Las promesas sueltas. Las usa el feed; en el sitio van como tres frases,
     en `promesas`. */
  banner: [
    "Primera consulta sin costo",
    "Presupuesto cerrado antes de empezar",
    "Respuesta en 24 horas",
    "Montevideo, Uruguay",
  ],

  /* La banda que parte la página: las mismas promesas, una por paso del
     sitio que se construye en el monitor. Cada una es [antes, marcado,
     después]; lo marcado va en brasa. */
  promesas: [
    ["La primera consulta ", "no se cobra", "."],
    ["El presupuesto ", "se cierra antes de empezar", "."],
    ["Y te contestamos ", "en 24 horas", "."],
  ] as [string, string, string][],
  /* El banner: el puesto de trabajo de noche, y en el monitor esta misma
     portada construyéndose. La foto sale del lab (aiav/outputs/puesto). */
  puesto: {
    /* El contador del riel: «1 de 3». */
    de: "de",
    descripcion:
      "Un escritorio de noche, con la pantalla y una lámpara de esfera naranja como únicas luces. En el monitor se construye la portada de Kalabs en tres pasos: el boceto, la estructura y la portada terminada, con el lago y la esfera.",
  },

  /* estudio */
  equipoAntetitulo: "Equipo",
  estudioTitulo: "Quiénes se encargan de Kalabs.",
  estudioCuerpo: "Conocé más acerca de los integrantes del estudio.",

  /* contacto */
  contactoTitulo: ["Preguntanos ", "lo que sea", "."],
  contactoCuerpo:
    "Contanos qué necesitás resolver y lo evaluamos juntos. Si no amerita un desarrollo, te lo decimos.",
  contactoAntetitulo: "Escribinos",
  volver: "Volver al inicio",
  form: {
    titulo: "Formulario de contacto",
    respuesta: "Respuesta en 24 horas",
    nombre: "Nombre",
    nombrePh: "Nombre y apellido",
    /* El correo no estaba mientras el formulario armaba un `mailto:`: lo ponía
       el cliente de correo. Ahora que manda el servidor, sin este campo llegan
       consultas que no se pueden contestar. */
    correo: "Correo",
    /* Un ejemplo con arroba y no «donde te contestamos»: la forma del dato
       dice más rápido qué va acá que una frase explicándolo. */
    correoPh: "nombre@empresa.com",
    negocio: "Empresa (opcional)",
    negocioPh: "Nombre o rubro",
    servicio: "Servicio de interés",
    servicioOtro: "Todavía no lo tengo definido",
    mensaje: "Mensaje",
    mensajePh: "Contanos brevemente qué necesitás.",
    enviar: "Enviar mensaje",
    enviando: "Enviando…",

    /* Acuse de recibo. Reemplaza al formulario una vez enviado: dejar los
       campos llenos invita a apretar de nuevo y mandar todo por duplicado. */
    okFicha: "Acuse de recibo",
    okTitulo: "Tu mensaje está en camino.",
    okCuerpo: "Te contestamos dentro de las 24 horas al correo que dejaste.",

    /* Los errores dicen qué campo y qué hacer. «Error en el formulario» no le
       sirve a nadie. */
    errorNombre: "Falta tu nombre.",
    errorCorreo: "Revisá el correo: no parece una dirección válida.",
    errorMensaje: "Contanos un poco más: al menos una línea.",
    errorLargo: "El mensaje es muy largo. Resumilo y lo charlamos por correo.",
    errorServidor:
      "No pudimos enviarlo. Probá de nuevo en un minuto o escribinos directo a " +
      SITE.email +
      ".",
  },

  /* Lo que no estaba en los planes: una dirección que no existe y una falla
     nuestra. Las dos dicen qué pasó, de quién es la culpa y por dónde seguir;
     ninguna deja al visitante en un callejón. */
  noExiste: {
    titulo: ["Esta página ", "no existe", "."],
    cuerpo:
      "Puede que el enlace esté mal escrito o que la página se haya movido. Lo que buscabas seguramente está en el inicio.",
    pedida: "Dirección pedida",
    escribir: "Escribinos",
  },
  falla: {
    titulo: ["Algo ", "falló", " de nuestro lado."],
    cuerpo:
      "No es nada que hayas hecho. Probá de nuevo en un momento; si sigue pasando, escribinos a " +
      SITE.email +
      " y lo revisamos.",
    reintentar: "Probar de nuevo",
    codigo: "Código de la falla",
  },
};
