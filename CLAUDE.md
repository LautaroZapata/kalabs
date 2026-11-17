# Kalabs

## Identidad visual: ritual obligatorio antes de cada prospecto

**SIEMPRE, SIN EXCEPCIONES.** Ningún prospecto nuevo empieza a escribirse hasta
completar estos seis pasos. Un prospecto que parece hecho por IA no vende: la
identidad visual es lo único que separa un negocio del de al lado. En Kalabs buscamos crear una **experiencia digital única y memorable**, no algo genérico armado con IA y listo: va mucho más allá.

### Los seis pasos obligatorios

1. **Inspeccionar los prospectos ya creados en `prospectos/` (PROHIBIDO REPETIR INTERFACES).**
   Abrir y revisar la carpeta `prospectos/` (analizar sus `CLAUDE.md`, layouts, estructuras de héroe, tipografías y recursos utilizados). **Está terminantemente prohibido repetir o clonar diseños de interfaces.** Cada prospecto debe ser único, con una propuesta visual y de interacción pensada exclusivamente para ese cliente.
2. **Leer el rubro y el material del cliente** (fotos, logo, local, competencia).
   Sin eso no hay decisión estética posible.
3. **Elegir un eje estético fuerte y nombrarlo.** Una sola dirección, declarada
   en una frase. Ejemplo: "carnicería de barrio, papel de envolver y tipografía
   de cartel pintado a mano". Si el eje no se puede nombrar, todavía no existe.
4. **Recorrer la tabla de recursos de abajo y elegir.** Máximo **un** recurso de
   identidad, **uno** de motion y **uno** de componentes. Más que eso infla el
   bundle y diluye el eje.
5. **Diseñar el Hero como la sección más atractiva del sitio (100vh obligatorio) y dejar la decisión escrita** en el `CLAUDE.md` del prospecto: eje estético, recursos elegidos, por qué la interfaz es distinta a los otros prospectos y estructura del hero. Sirve para que el próximo cambio no rompa la dirección.
6. **Pasar la lista negra anti-genérico, QA y la auditoría obligatoria de seguridad con `security-audit` de Cloudflare** antes de dar por cerrado cualquier prospecto o implementación.

### Filosofía Kalabs: Experiencia Digital y el Hero de 100vh

#### Una verdadera Experiencia Digital (Más allá de la IA genérica)
Kalabs no entrega sitios web comoditizados ni plantillas de IA clonadas. La misión es brindar una **experiencia digital inmersiva y de autor**:
- Cada interfaz debe responder fielmente al oficio, producto o servicio del cliente.
- Ritmo de lectura cuidado, micro-interacciones con sentido, texturas o detalles gráficos propios.
- Si un diseño podría pertenecer a cualquier otro negocio cambiando solo el logo, **no es Kalabs**.

#### El Hero: La pieza reina y más atractiva (Siempre 100vh)
- **Máxima atracción visual:** El Hero es el ancla y la carta de presentación: **debe ser visualmente la sección más atractiva, impactante y magnética de todo el sitio**.
- **100vh estricto e innegociable:** El Hero **SIEMPRE debe medir `100vh`** (`100dvh` / `min-h-screen` / `h-screen`, cubriendo el 100 % del alto de pantalla tanto en escritorio como en móviles).
- **Impacto inicial:** Debe atrapar al visitante al instante con una atmósfera cautivadora, contrastes precisos, tipografía de carácter y elementos visuales potentes, antes de proponer cualquier desplazamiento.

### Tabla de recursos

Las skills de la columna "Skill instalada" ya están en `~/.claude/skills` y se
invocan por nombre: no hay que instalar nada antes de empezar. Si alguna falta,
se agrega con `pnpm dlx skills add <owner/repo> -g -a claude-code -s <skill>`,
nunca con `npx`. Son skills de terceros y corren con permisos completos del
agente: leer el `SKILL.md` antes de confiar en una nueva.

#### Identidad y dirección estética

| Recurso | Skill instalada | Qué aporta | Cuándo elegirlo |
| --- | --- | --- | --- |
| **Genjutsu** | `paint` | Pipeline anti-AI-slop completo: brainstorm de dirección de arte → sistema de diseño → implementación → auditoría. Se suma `css-native` para animación sin dependencias. | Punto de partida por defecto cuando el cliente no tiene marca y hay que inventar el universo visual entero. |
| **Design DNA** | `design-dna` | Analiza screenshots o URLs de referencia y devuelve un JSON con tres dimensiones: tokens, estilo cualitativo y efectos visuales (canvas, WebGL, shaders, scroll). Después genera diseño desde ese JSON. | El cliente ya tiene marca, local pintado o packaging, o trae una referencia que le gusta. |
| **Skeudesign** | `skeuomorphic-ui`, `high-contrast-skeuomorphic-clean` | Superficies con relieve: gradientes apilados, sombras internas y externas, bordes reflectantes, microtextura, texto grabado. | Oficios y productos físicos: barbería, panadería, taller, cerrajería. Hace que el sitio se sienta tocable. |
| **Retro UI** | `vintage` (skill) + registro `retroui.dev` | Nostalgia 50s-90s con textura granulada y tipografía pixel; el registro suma 50+ componentes neobrutalistas (bordes gruesos, sombras duras, color fuerte, 7 temas). | Marcas con historia o con ganas de ser ruidosas. El neobrutalismo es el opuesto exacto del look IA. |
| **Anatomy** | `anatomy` | Explica una idea construyéndola como un objeto real que funciona: figura isométrica interactiva en SVG, con muchas piezas chicas y precisas (tornillos, resortes, perillas moleteadas, reglas con marcas), lectura en vivo y movimiento calmo. Shaders WebGL opcionales (fuego, agua, luz) y modo 3D en beta. Sale como HTML suelto, SVG o componente React/Next. | El rubro tiene un mecanismo o un proceso que contar: taller, cerrajería, automotora, un servicio que se entiende mejor viéndolo andar. Una figura por sitio, nunca decoración; una Figure lleva 30-90 min, una Hero 2-4 h. |
| **Spline** | `spline-interactive` | Escena 3D hecha en editor visual y exportada a React. | Un solo héroe 3D, nunca decoración. Pesa: justificarlo o descartarlo. |
| **Flair.ai** | — (servicio web) | Fotos de producto y escenas de marca generadas. | El cliente no tiene fotos usables y el rubro las necesita sí o sí. |

#### Motion

Elegir **una sola librería**. Convivir dos es deuda, no diseño. Los dos skills de
principios se suman a la elegida y no cuentan contra el cupo.

| Recurso | Skill instalada | Qué aporta | Cuándo elegirlo |
| --- | --- | --- | --- |
| **GSAP** | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react` | Skills oficiales de GreenSock. Timelines, ScrollTrigger, pinning, scrub, `useGSAP` con limpieza en React. | El sitio cuenta una historia mientras se baja. Coreografías largas y encadenadas. |
| **Motion.dev** | `motion-framer` | Motion (ex Framer Motion): componentes declarativos, variants, gestos, layout animations, `AnimatePresence`. | Default razonable en Next. Transiciones de entrada, layout y presencia. |
| **Anime.js** | `animejs` | Motor liviano, fuerte en SVG: morphing, animación de trazo, stagger, keyframes. | Animar un logo o un trazo SVG sin arrastrar GSAP entero. |
| **React Spring** | `react-spring-physics` | Física de resortes y gestos, inercia. | Interacciones que responden al dedo o al mouse: drag, swipe, arrastre. |
| **Principios** | `motion-design` (LottieFiles), `motion-principles` (genjutsu) | Duraciones, easings, stagger, patrones de entrada y salida, accesibilidad y performance. | Siempre, junto a la librería elegida. |

#### Componentes

Ninguno es un paquete: todos son registros estilo shadcn. Se copia **el
componente que se usa**, con `pnpm dlx shadcn@latest add <url>`, nunca la
librería entera.

| Recurso | Skill instalada | Qué aporta | Cuándo elegirlo |
| --- | --- | --- | --- |
| **Magic UI** | `magic-ui` (oficial), `animated-component-libraries` | 150+ componentes TypeScript/Tailwind/Motion. La skill cubre selección, instalación por registro `@magicui/*` y chequeos de accesibilidad. | Héroe y secciones de impacto cuando falta tiempo. |
| **Kokonut UI** | `building-components` (de kokonut-labs) | Guía para construir componentes accesibles y componibles, con tokens de diseño propios. Es método, no catálogo. | Rubros que piden seriedad: estudios jurídicos, salud, contables. |
| **Smooth UI** | — (registro `smoothui.dev`) | 75+ componentes animados con Motion, MIT, respeta `prefers-reduced-motion`. | Pulir botones, inputs y tarjetas ya construidos. |
| **Skiper UI** | — (registro `skiper-ui.com`) | Componentes poco comunes sobre shadcn: card swipers, efectos de scroll (sus marquees quedan fuera: ver excluyentes). 24 gratis, el resto pago. | Cuando el eje pide un gesto raro que Magic UI no tiene. Verificar que el componente sea de los gratis. |
| **unlumen UI** | — (registro `ui.unlumen.com`) | 132 componentes cuya premisa es movimiento que responde a la página, no a un temporizador: scroll reveal, count-up, scramble text, matriz de LEDs. | Cuando el scroll tiene que sentirse vivo sin montar GSAP. |
| **beUI** | — (registro `beui.dev`) | Componentes con Motion y Tailwind 4 para React 19. Lo gratis es MIT; Pro (220+) es pago único. | Alternativa a Magic UI cuando el proyecto ya eligió Motion. |
| **Arc UI** | — (registro `uiarc.dev`) | 159 componentes animados y 91 bloques sobre shadcn, con `llms.txt` y MCP. Pro USD 199 pago único: lo animado fuerte y los bloques enteros son Pro. | Lo gratis, pieza por pieza. Los bloques enteros traen su propia composición: chocan con el eje. |
| **Kobra** | — (registro `@kobra`, `kobra.systems`) | 81 componentes sobre shadcn con Motion; sólo 10 gratis, el resto con `KOBRA_TOKEN`. Fuerte en controles: input OTP, menús, carrusel. | Un control de formulario puntual que shadcn resuelve pobre. Verificar que sea de los gratis. |
| **affectUI** | — (registro `affectui.com/r/<slug>.json`) | 96 piezas, cada una un `.tsx` con estilos adentro: sin Tailwind ni librería de motion. 39 gratis (MIT), Pro pago único; tiene MCP. Pensada para productos con IA y SaaS. | Paneles admin y piezas de datos (Change Summary, Cover Flow). Al no traer Motion, no rompe el cupo de librería de motion. |
| **BoardUI** | — (`boardui.com`, GitHub MIT) | 85 componentes, gráficos, plantillas y tokens para React 19 + Tailwind, orientado a interfaces de agentes y dashboards. Pro €149-349; MCP para instalar desde CLI. | Paneles admin densos. No para la cara pública del prospecto. |
| **transitions.dev** | — (`transitions.dev`) | 43+ transiciones listas (página lado a lado, abrir y cerrar modal) en CSS y React. Gratis lo esencial, Pro el resto. Su "Motion Agent" se instala con `npx transitions-agent`: no se usa hasta revisarlo, y si se usa es con `pnpm dlx`. | Transiciones entre vistas del panel o del catálogo. Tomar la versión CSS cuando el proyecto no eligió Motion. |

#### Gráficos

No es parte del ritual: entra sólo si el proyecto tiene datos reales que
mostrar (un panel, precios, evolución de algo que el cliente lleva). Nunca como
adorno ni para inventar cifras: ver métricas de relleno en excluyentes.

| Recurso | Skill instalada | Qué aporta | Cuándo elegirlo |
| --- | --- | --- | --- |
| **TanStack Charts** | — (`pnpm add @tanstack/charts`, docs en `tanstack.com/charts/latest`) | Gramática de gráficos tipada y tree-shakable, estilo Observable Plot: marcas, escalas, transformaciones, interacción y motion. Headless, SVG por defecto y Canvas cuando hay muchos puntos. v1 estable en React; ~29 kB gzip un gráfico de línea básico. | Paneles de administración o secciones que necesitan un gráfico de verdad. Se diseña con los tokens del prospecto, no con el look por defecto. |
| **EvilCharts** | — (registro `@evilcharts`, `evilcharts.com`) | Gráficos animados sobre shadcn, open source, con dos motores a elegir: Recharts (SVG) o Apache ECharts. Se copia el componente, pero arrastra el motor como dependencia. | Panel con shadcn que necesita gráficos lindos ya. Cuenta como la librería de gráficos del proyecto: no se suma a Chart.js ni a TanStack Charts. |

#### Herramientas externas

| Recurso | Qué es | Cómo usarlo |
| --- | --- | --- |
| **Manus.im** | Agente generalista: bocetos, variantes, assets sueltos. | Explorar direcciones antes del paso 2. Nunca para producir el sitio final. |
| **10Web.io** | Generador de sitios del mundo WordPress. | Solo como referencia de rubro y de qué hace la competencia. No se entrega nada suyo. |
| **Neurosinc.com** | No es un recurso de diseño: es un producto de audio de neuro-sincronización. Su sitio es una landing one-page minimalista, fondo claro, titulares grandes, mucho aire, narrativa de scroll por secciones numeradas. | Referencia de landing de producto premium y de ritmo de scroll. Mirarlo, no copiarlo. |

#### Referencias

Sirven para los pasos 1 y 2: mirar qué existe antes de nombrar el eje. No
cuentan contra el cupo del paso 3 y nada sale de acá tal cual: una referencia
copiada entera es un sitio de otro rubro con el logo cambiado.

| Recurso | Qué es | Cómo usarlo |
| --- | --- | --- |
| **minimal.gallery** | Galería curada de sitios reales desde 2013, por categoría (estudios, tiendas, portfolios). Gratis. | Buscar dirección cuando el cliente no trae referencia. Las capturas que convencen pasan a `design-dna`. |
| **Mobbin** | 600K+ pantallas y flujos de apps y webs publicadas. Gratis limitado; MCP desde el plan Pro+. | Cómo resuelven otros un flujo concreto: reserva, checkout, filtros, alta en un panel. Patrón de UX, no estética. |
| **Kage** | 490+ interfaces de productos reales y 2.500+ componentes, por componente, industria y estilo; cada uno se convierte en prompt. | Ver cómo se resolvió una pieza puntual (precios, navegación). El prompt generado se lee, no se pega: trae la estética del original. |
| **Refero Styles** | 2.000+ sistemas de diseño extraídos de sitios de producto, con colores, tipografía, espaciado y componentes, exportables como `DESIGN.md`. | Atajo de `design-dna` cuando la referencia ya está ahí. El `DESIGN.md` se adapta al eje y se resume en el `CLAUDE.md` del prospecto, no se adopta entero. |
| **designmd.ai** | Comunidad de sistemas de diseño en formato `DESIGN.md`, gratis; tiene CLI y MCP. | Igual que Refero. Si se usa la CLI, con `pnpm dlx`. |
| **Iconography Encyclopedia** | Glosario de diseño de iconos de The Iconography Company (`encyclopedia.iconography.co`): 150+ entradas sobre grilla, peso de trazo, pixel snapping, iconos compuestos, coherencia de familia. No vende ni descarga iconos. | Consultarlo siempre que el prospecto lleve iconos: elegir **una** familia, un peso de trazo y una grilla, y dibujar los que falten con esas reglas. Es la defensa contra "iconos de librería sin criterio" de la lista negra. |
| **VibePrompt** | 286 prompts de layout Tailwind en 15 categorías (auth, precios, dashboards). | Sólo para piezas funcionales sin identidad: login del panel, tablas, formularios internos. Nunca héroe ni secciones de venta: es exactamente el look que la lista negra prohíbe. |

### Lista negra anti-genérico

Si el prospecto tiene alguna de estas, el diseño no está terminado:

- **Repetir layouts, estructuras de héroe, grillas o patrones de interfaces ya usados en otros prospectos de `prospectos/`.**
- **Hero que no mida 100vh / 100dvh o que no sea la sección visualmente más atractiva e impactante de toda la web.**
- Degradado violeta o azul sobre fondo oscuro.
- Héroe centrado + tres tarjetas iguales + CTA, en ese orden.
- Inter, Geist o la tipografía por defecto del framework en todo el sitio. Tampoco caer en el comodín perezoso de agencia IA: repetir siempre la dupla Switzer (cuerpo) + Chillax (titulares) sin importar el rubro del negocio.
- Fotos de stock genéricas cuando el cliente tiene fotos reales del local.
- Iconos de librería sin criterio, uno por tarjeta.
- Bordes redondeados iguales en absolutamente todo.
- Cero decisiones propias: si el sitio funciona igual con otro rubro encima, no
  hay identidad.

#### Excluyentes

Estas no se discuten ni se justifican por el eje estético. Si aparece
alguna, el prospecto se rehace antes de mostrarse:

- **Repetir el diseño o estructura de otro prospecto.** Cada prospecto es una experiencia digital única. Si comparte la misma estructura de interfaz o layout que otro prospecto de la carpeta, se rediseña por completo.
- **Hero menor a 100vh o sin impacto visual.** El Hero es el punto más magnético de la experiencia; si no ocupa el alto completo del viewport (100vh / 100dvh) o parece una plantilla genérica, queda excluido.
- **Nada de tags sobre los títulos.** Ni la barrita, ni el guion, ni el puntito,
  ni la palabrita en mayúsculas espaciadas que va arriba de un título a modo de
  "eyebrow". Es la firma más evidente de un sitio hecho con IA. El título
  arranca solo.
- **Nada de métricas de relleno.** Ni la fila de cuatro cajitas con números
  ("+500 clientes", "10 años", "98 % satisfacción"), ni cifras que aparecen de la
  nada sin que el cliente las haya dado. Un número entra sólo si es real, lo
  confirmó el cliente y cuenta algo que el texto no puede contar.
- **Nada de marquesinas automáticas.** Ni la cinta de logos, palabras o rubros
  que corre sola en loop. Si algo tiene que moverse, que responda al scroll o a
  la mano del usuario, no a un temporizador.

### Base fija, al margen de lo elegido

Se revisan **siempre**: `frontend-design` (dirección estética, anti-look-genérico),
`better-typography` y `landing-page-design` (una oferta, un público, una acción:
estructura, secciones, copy de conversión y SEO) al empezar;
`web-design-guidelines` y `web-design-reviewer` al cerrar el diseño;
y **`security-audit` de Cloudflare de forma obligatoria e ineludible al terminar cualquier prospecto o implementación nueva** para auditar y comprobar todas las vulnerabilidades antes de darlo por finalizado. Las reglas visuales de
`landing-page-design` ceden ante el eje estético del prospecto y ante este
archivo: si chocan, gana Kalabs. El catálogo largo de skills y recursos vive en
`docs/skills-diseno.md`.

### Tipografías: criterio y familias predilectas

Ni Inter, ni Geist, ni clavar siempre **Switzer + Chillax** por inercia: la tipografía se define por el rubro y el material del cliente. El catálogo completo y comentado vive en [`docs/skills-diseno.md`](docs/skills-diseno.md).

| Rubro / Tono | Titulares predilectos | Cuerpo predilecto | Criterio |
| --- | --- | --- | --- |
| **Estudio / Agencia digital** | **Bricolage Grotesque** (con `opsz`) | **Hanken Grotesk** | Expresiva arriba, calma y espaciosa abajo (como Kalabs). |
| **Taller / Automotora / Deporte** | **Archivo** (variable `wdth`, mayúsculas) | **Instrument Sans** o **Barlow** | Potencia industrial, números tabulares, cero firuletes. |
| **Salud / Clínica / Psicología** | **Fraunces** (serif cálida) | **Plus Jakarta Sans** o **Albert Sans** | Humanidad, confianza y legibilidad serena. |
| **Jurídico / Escribanía** | **Newsreader** (serif prensa) | **Instrument Sans** | Sobriedad institucional, lectura corrida impecable. |
| **Moda / Belleza / Alta gama** | **Instrument Serif** o **Bodoni Moda** | **Instrument Sans** o **Nunito** | Contraste editorial fino y distinción de revista. |
| **SaaS / Tecnología / Datos** | **Space Grotesk** | **Plus Jakarta Sans** (+ **IBM Plex Mono** datos) | Técnica, moderna y limpia sin sentirse genérica. |

**Reglas tipográficas:**
- **Máximo dos familias** (o una sola variable como Archivo o Bricolage que cubra títulos y cuerpo con sus ejes).
- **Contraste deliberado**: nunca dos sans casi iguales.
- **En Next.js**: usar siempre `next/font/google` (self-hosted automático en build, sin layout shift). Fontsource para lo que no sea Next.

## QA y Auditoría de Seguridad

### Flujos y E2E
Todo lo que es QA de un prospecto o de este sitio pasa por **e2e** de
TesterArmy (`github.com/tester-army/e2e`, Apache-2.0). No es una skill: es un
framework de tests end-to-end donde el test se escribe como objetivo en lenguaje
natural ("pedir una cita y ver la confirmación") y un agente maneja la app hasta
cumplirlo. Corre sobre Playwright (Chromium, Firefox, WebKit) y también en
simuladores iOS/Android.

- Se arranca con `pnpm dlx e2e init`, nunca con `npx`: elige motor (web o
  mobile) y proveedor de modelos, y deja configuración y tests de ejemplo.
- Necesita API key de un proveedor de modelos. La primera corrida de cada test
  gasta tokens; después la repite grabada sin llamar al modelo hasta que la app
  cambia.
- Qué se prueba siempre: los flujos que venden (contacto, pedido por WhatsApp o
  correo, formularios), los filtros y buscadores de catálogo, y el panel admin
  cuando lo hay. Un prospecto no se muestra con un flujo de esos sin probar.

### Auditoría de Seguridad Obligatoria: `security-audit` de Cloudflare

**SIEMPRE, SIN EXCEPCIONES: Al terminar cualquier prospecto o implementación nueva que hagamos, es OBLIGATORIO usar la skill `security-audit` de Cloudflare (`cloudflare/security-audit-skill`) para comprobar exhaustivamente todas las vulnerabilidades.**

- **Descarga e instalación**: La skill debe estar descargada y lista para usarse. Si no está en el entorno local (`.agents/skills/security-audit`, `~/.claude/skills/security-audit` o `~/.gemini/config/skills/security-audit`), se debe descargar de inmediato antes de dar por cerrada la tarea con:
  `pnpm dlx skills add cloudflare/security-audit-skill -g -s security-audit`
  o clonando el repositorio oficial en `.agents/skills/security-audit`.
- **Obligatoriedad en cada cierre**: Aplica a **TODO** prospecto o funcionalidad nueva que se desarrolle (no solo paneles o apps complejas, sino landings, endpoints, Server Actions, formularios, manejo de cookies y headers).
- **Qué audita y comprueba**: Lee el código fuente y audita todas las vulnerabilidades:
  - Fugas de credenciales, API keys o tokens de servicio expuestos en el frontend o bundles cliente.
  - Vulnerabilidades de inyección (SQL, HTML/XSS, comandos).
  - Autorización rota, IDOR y control de acceso (quién puede leer o escribir qué).
  - Validación y saneamiento de datos en Server Actions, rutas API y formularios.
  - Server-Side Request Forgery (SSRF) y llamadas externas no restringidas.
  - Seguridad en dependencias y headers HTTP.
- **Criterio de finalización**: Ningún prospecto ni código nuevo se da por finalizado, aprobado o desplegado sin haber ejecutado la auditoría con `security-audit` y haber resuelto con el arreglo mínimo y efectivo cada vulnerabilidad confirmada.

## Bibliotecas de cabecera

Cuando el proyecto tiene la necesidad, se usa esta y no otra. Se instala sólo lo
que el proyecto usa de verdad, con `pnpm add`; nada se suma "por si acaso".

| Necesidad | Librería | Paquete | Nota |
| --- | --- | --- | --- |
| Validaciones | **Zod** | `zod` | Formularios, server actions, datos de entrada. Un esquema, tipos inferidos. |
| Fechas | **Temporal** | nativo; `temporal-polyfill` donde falte | Turnos, horarios, reservas. Nada de `Date` a mano ni Moment. |
| Tablas | **TanStack Table** | `@tanstack/react-table` | Headless: paneles admin, listados con orden y filtro. |
| Auth | **Better Auth** | `better-auth` | Login de paneles admin. |
| Animaciones | **Motion** | `motion` | Es la misma de la tabla de motion: sigue valiendo una sola librería de motion por proyecto. |
| Tipografías | **Fontsource** | `@fontsource-variable/<fuente>` | En Next manda `next/font`; Fontsource para lo que no es Next (Remotion en `videos/`, Vite). |
| Gráficos simples | **Chart.js** | `chart.js` | Canvas, rápido de armar. Si el gráfico pide diseño propio o tipado fino, TanStack Charts. Uno solo por proyecto. |
| Estado global | **Zustand** | `zustand` | Sólo si el estado cruza componentes lejanos; antes, estado local o URL. |
| Drag & drop | **Pragmatic drag and drop** | `@atlaskit/pragmatic-drag-and-drop` | Reordenar fotos o ítems en el panel. |
| Estado en la URL | **nuqs** | `nuqs` | Filtros y buscadores de catálogo: la búsqueda queda en el link y se comparte. |

## Feed de Instagram

**Antes de crear publicaciones nuevas, leer `docs/feed.md` entero.** Tiene el
tono (formal, de usted, simple y orientado a las soluciones), la línea de diseño oficial (**Utopía Surreal en 35mm de Alto Contraste + Editorial Centrado en `Instrument Serif` y `Plus Jakarta Sans 400`**, sin letras dentro de la imagen generada y con la mitad superior despejada para el bloque tipográfico centrado), el pipeline con AIAV (`aiav/scripts/generar_utopia_pura.py` + `revelado.py` en alto contraste) y Satori (`components/feed/UtopiaPura.tsx`), el registro de temas ya usados y dónde quedan las publicadas en Drive. Al terminar una tanda, se suman los temas nuevos a ese registro.

## Gestor de paquetes

**Siempre pnpm.** Nunca `npm` ni `yarn`, en ningún comando ni en documentación.

| En vez de | Usar |
| --- | --- |
| `npm install` | `pnpm install` |
| `npm install <pkg>` | `pnpm add <pkg>` |
| `npm install -D <pkg>` | `pnpm add -D <pkg>` |
| `npm uninstall <pkg>` | `pnpm remove <pkg>` |
| `npm run <script>` | `pnpm <script>` |
| `npx <bin>` | `pnpm dlx <bin>` |

El único lockfile válido es `pnpm-lock.yaml`; `package-lock.json` y `yarn.lock`
están en `.gitignore`. La versión de pnpm queda fijada en el campo
`packageManager` del `package.json`.

## Despliegue de Prospectos en Vercel: Prohibido Vincular a Git

**REGLA CRÍTICA:** La carpeta `prospectos/` está en `.gitignore` y **no existe en GitHub**.
1. **NUNCA vincular un proyecto de prospecto al repositorio de GitHub (`kalabs` ni ningún otro)**: si se conecta en Vercel, cualquier commit o push a la rama `main` de Kalabs disparará un despliegue automático que compilará la raíz del repositorio y **pisará el sitio del prospecto con la web de Kalabs**.
2. **Despliegue exclusivo vía CLI**: desplegar siempre desde la carpeta del prospecto (`prospectos/<nombre>`) con:
   ```bash
   pnpm dlx vercel --prod
   ```
   Si la CLI pregunta `? Connect to Git repository LautaroZapata/kalabs? (y/N)`, responder siempre **NO (`N`)**.
3. **Verificación**: si por alguna razón el proyecto queda vinculado, desconectar de inmediato con:
   ```bash
   pnpm dlx vercel git disconnect -y
   ```

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
