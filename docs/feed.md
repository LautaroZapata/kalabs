# El feed de Instagram

**Leer entero antes de crear publicaciones nuevas.** Es la guía y a la vez el
registro de lo que ya se dijo. Al terminar una tanda, se actualiza el registro
de abajo.

## Antes de empezar

1. **Mirar qué se publicó.** En Drive, `J:\Mi unidad\IG Feed\Publicadas\` tiene
   lo que ya salió; lo que está suelto en `IG Feed\` está hecho pero no
   publicado. Ninguna pieza nueva repite el tema de una de las dos carpetas.
2. **Leer el registro de temas** de este archivo y elegir ángulos que no estén.
3. **Repartir por rubro.** Una tanda mezcla los cuatro rubros, no se queda en
   uno.

## El tono

- **Formal, de usted.** «Complete su perfil», «su empresa», «le indicamos».
  Nada de voseo («contanos», «tu web»), ni guiños, ni frases de folleto.
- **Claro antes que ingenioso.** El titular se entiende sin la bajada.
- **Sin cifras inventadas.** Un número entra sólo si es una condición real del
  estudio (las de `docs/comercial/contrato.html` o `lib/content.ts`) o lo
  confirmó el cliente. Los consejos no citan estadísticas.
- **Sin clientes inventados.** Las obras que se pueden nombrar son las de
  `PROYECTOS` en `lib/content.ts`.

## De qué hablar

Los servicios ya se presentaron: webs, automatizaciones, sistemas a medida e
identidad de marca, más las condiciones (consulta sin costo, presupuesto
cerrado, garantía, propiedad del cliente, proceso). Repetirlos no suma.

Lo que sigue es **aportar**: consejos, errores comunes, qué tener en cuenta
antes de contratar, cómo evaluar lo que uno ya tiene. Que la pieza le sirva al
que la lee aunque no nos escriba nunca. Eso es lo que se guarda y se comparte.

Cada rubro da para mucho. Ángulos sin usar, para arrancar:

- **Webs:** qué pedir en un presupuesto web, el dominio a nombre propio, sitio
  vs. solo redes, qué revisar en el celular, textos que responden lo que el
  cliente pregunta, preguntas frecuentes, formularios cortos, velocidad, fotos
  propias vs. de stock, qué medir, accesibilidad básica.
- **Automatizaciones:** cómo detectar una tarea automatizable, recordatorios
  de turnos, avisos de stock bajo, reportes que llegan solos, qué no conviene
  automatizar, respuestas frecuentes en WhatsApp, un paso a la vez.
- **Sistemas a medida:** planilla vs. sistema (cuándo conviene cada uno),
  empezar por una función, quién va a usarlo todos los días, permisos por
  usuario, historial de cambios, qué datos guardar de cada cliente.
- **Identidad de marca:** logo vs. identidad, manual de uso, tipografía
  legible, la marca en el local y en el vehículo, coherencia entre redes y
  web, cuándo renovar y cuándo no, el isotipo en la foto de perfil.
- **Transversales:** seguridad de cuentas, quién tiene las contraseñas, cómo
  elegir un proveedor, qué preguntar antes de firmar, qué pasa si el
  proveedor desaparece.

## El criterio de diseño (Actualizado 2026-10-28)

**Eje estético oficial: Cinematografía Documental + Tipografía Suiza / Editorial.**

Kalabs es un estudio digital de desarrollo, sistemas a medida e identidad de marca en Montevideo; no es una agencia genérica de IA. El criterio de diseño rompe de raíz con la estética comoditizada del nicho (fondos oscuros con degradados violeta/azul, renders 3D de esferas cromadas, tarjetas con blur de vidrio y robots).

### El choque de dos mundos

Cada pieza se compone de dos capas deliberadamente contrastadas:

1. **Capa visual de fondo (Táctil, humana y cinematográfica):**
   - Generada con **Google AI Pro (Imagen 3)** o con **AIAV en local** (Z-Image / ComfyUI + `revelado.py`).
   - Muestra **negocios reales y objetos físicos de trabajo**: talleres industriales, mostradores de madera, tableros de vehículos de logística, tickets de papel térmico, libretas de turnos, planillas reales, arquitectura urbana rioplatense.
   - Tratamiento de foto analógica en 35mm (Kodak Portra 400), grano visible, halación en altas luces y luz direccional rasante (tardecita, tungsteno o claraboya). Cero luz plana de mediodía, cero nitidez plástica digital.

2. **Capa gráfica superior (Rigor técnico y tipográfico suizo):**
   - Compuesta en código con **Satori / Next.js** (`app/feed/[pieza]`).
   - Tipografía pesada y de autor: **Bricolage Grotesque 800** para titulares monumentales y **Hanken Grotesk** para el texto técnico y bajadas.
   - Elementos de taller: sellos clasificadores de producción (`[ KALABS · SISTEMAS ] · REG. 01`), líneas de cota técnica, coordenadas geográficas (`MVD · UY`) y filetes limpios de 1px.
   - Paleta de la casa: Tinta profunda (`#0f1214`), Papel (`#f7f2e7`), Hueso (`#efe7d6`) y acentos en Brasa (`#ff6b1a`).

---

### Pipeline de producción y herramientas

* **Claude:**
  * Dirección de arte conceptual de cada tanda.
  * Redacción del titular y bajada (en registro formal, de usted, sin cifras inventadas).
  * Redacción del prompt fotográfico estricto con especificaciones de lente, luz y escena.
  * Armado del componente Satori (`components/feed/`).
* **Google AI Pro / AIAV (Local):**
  * Generación de la imagen base con la composición y luz exacta.
  * Para AIAV local: Z-Image Turbo / ComfyUI, revelado con `revelado.py` (curva de film, grano, bloom).
* **Para Reels (Video):**
  * Videos de 3 a 5 segundos con **Wan2.2** en `aiav/` en loop perfecto (`revelado.py --vaiven`).
  * Planos lentos y calmos (humo, lluvia en el vidrio, luz rasante en un escritorio).
  * Texto tipográfico fijo y sobrio en el centro. Sin subtítulos parpadeantes estilo Hormozi.

---

### Reglas estrictas de prompt (Anti-AI-Slop)

* **PROHIBIDO:** `ai, robot, futuristic, cyberpunk, glowing neon, purple gradient, glassmorphism, 3d render, abstract floating spheres, 8k, ultra-detailed, crisp, trending on artstation`.
* **OBLIGATORIO:** `35mm film photograph, Kodak Portra 400, late afternoon warm directional light, raking light, soft shadows with natural falloff, shallow depth of field, real textures (raw wood, thermal paper, brushed steel), documentary style`.

---

### Lista de descarte (Lo que NO se usa más)

- ❌ **Tarjetas 3D flotantes con sombras esmeriladas:** Se descartan de videos y piezas; eran la firma de plantilla genérica.
- ❌ **Formas geométricas planas abstractas repetitivas:** Discos, arcos y candados planos aislados que no demostraban nada del negocio real.
- ❌ **Degradados oscuros con neón o fondos de pantalla estilo tech-startup.**
- ❌ **Cualquier gráfico que no demuestre un proceso concreto del estudio.**

### Productos: la excepción a «nada de UI»

Para presentar un producto propio (Cupo) sí va interfaz, pero **sólo
capturas reales** del sitio en línea, nunca pantallas dibujadas. Viven en
`feed-capturas/<producto>/`, se sacan con Chrome por CDP a densidad 2 y se
recortan sin el aviso de demostración. Los negocios que se ven son los de
muestra del producto, y cada pieza lo aclara («Pantallas reales de Cupo, con
negocios de muestra»). Nunca texto encima de una captura.

El carrusel se compone como una sola tira de 5 × 1080 y cada lámina es una
ventana sobre ella (`CupoCarrusel`). **Sólo la banda de fondo cruza de una
lámina a otra**; titular, bajada y pantalla viven enteros en su lámina y en el
mismo lugar en todas. Un celular partido entre dos láminas se ve roto en cada
una (se probó y se descartó). Antes de darlo por bueno, medir que la última
columna de cada lámina coincida con la primera de la siguiente. Se sube como
carrusel, en orden del 1 al 5.

## Cómo se produce

1. Componente nuevo en `components/feed/` (o en el archivo de la serie).
2. Entrada en `FEED` y en el tipo `Pieza` de `lib/feed.ts`, y el `case` en
   `pieza()` de `components/feed/Piezas.tsx`.
3. `pnpm dev` y en otra terminal `pnpm feed <slug> <slug>…`: los PNG van
   directo a `J:\Mi unidad\IG Feed\`.
4. Mirar cada PNG antes de darlo por bueno: renglones sueltos, formas que
   pisan el texto, huecos.
5. Anotar los temas en el registro de acá abajo.

## Publicación automática (Make)

El escenario «IG Feed: una publicación por día» (Make, zona us2, equipo My
Team, id 6781225) publica en @kalabs.dev todos los días a las 19:00. Toma de
la data store «IG Feed: cola de publicaciones» (id 183862) el registro con
`publicada` en falso y menor `orden`, lo sube con su `descripcion` y lo marca
como publicado con el id del post y la fecha.

- Instagram exige un JPEG en URL pública y no acepta Drive: cada pieza se
  convierte a JPEG y se sube a catbox.moe. Catbox guarda a veces el archivo
  cortado y, como deduplica por contenido, resubir los mismos bytes devuelve
  la misma URL rota: cambiar un byte (comentario JPEG) y **comparar la
  descarga con el original antes de cargarla en la cola**.
- La automatización no mueve los PNG a `Publicadas\`: hacerlo a mano al ver
  que salieron, o el registro de abajo deja de reflejar lo publicado.
- Pieza nueva a la cola: JPEG verificado en catbox y un registro nuevo con el
  `orden` siguiente, la URL, la descripción (de usted, sin cifras nuevas) y
  `cuenta: kalabs`.

### Cupo (@cupo.uy)

El escenario «IG Cupo: una publicación por día» (id 6794362) publica en
@cupo.uy todos los días a las 11:00 con la misma conexión de Facebook, que ve las dos cuentas.
El plan de Make no tiene espacio para otra data store, así que comparte la
cola 183862: el campo `cuenta` separa las piezas. Kalabs toma las que no dicen
`cupo` y Cupo, sólo las que dicen `cupo`. Cada escenario tiene la cuenta de
Instagram fija en el módulo. Las piezas de Cupo salen de
`J:\Mi unidad\Cupo\marca\redes\posts` y sus textos van con voseo, como la
marca, no de usted.
- Formato de la descripción, en bloques separados por una línea en blanco:
  la idea en una frase con **un** emoji al final (temático y sobrio: 🔐 🎨
  🗂️ 🔗, nunca 🚀 🔥 💯), el desarrollo (si enumera, lista con «–»), la línea
  `✉️ Consultas: hola@kalabs.dev` y los hashtags. Dos emojis por pieza como
  máximo, contando el del correo.

## Videos (Reels)

Viven en dos frentes complementarios:

1. **Micro-cápsulas de video cinematográfico (con AIAV / Wan2.2):**
   - Clips de 3 a 5 segundos generados con **Wan2.2** y tratados con `scripts/revelado.py` (`--vaiven 1.3`).
   - Movimiento calmo: humo de café, lluvia en una ventana, viento en un taller, luces de ciudad en un trayecto nocturno.
   - Tipografía estática y sobria en el centro con un mensaje de oficio en Bricolage / Hanken. Cero subtítulos parpadeantes amarillos/verdes.

2. **Demostraciones funcionales y de producto (Remotion en `videos/`):**
   - Formato 1080×1920 a 30 cuadros. Área segura: entre 240 px de arriba y 470 px de abajo.
   - *Descartadas las tarjetas 3D flotantes genéricas:* ahora las animaciones muestran flujos reales de sistemas (diagramas que se conectan, un dato viajando en un tablero, o capturas reales de producto como Cupo).
   - Textos en tono formal, de usted, sin frases de folleto.
  como resultado. Sin métricas de relleno.
- Dos series, catalogadas en `src/escenas.tsx`: **promocionales** (`PROMOS`)
  y **consejos** (`CONSEJOS`: pregunta, demostración, consejo, firma). Las
  escenas nuevas viven en `src/promos.tsx` y `src/consejos.tsx`. Las piezas
  —`Escenario` (con `claves` de cámara y `oscuro`), `Panel` (con `vuelta`,
  `respira`, `desnudo`), `Telefono`, `Navegador`, `Portatil`, `Enlaces`,
  `LogoMuestra`, íconos, píldoras— están en `src/paneles.tsx`; las
  estructuras, en `src/comun.tsx`. La marca de muestra («Su marca») es un
  molinete de dos cuartos de círculo: no es la marca de nadie.
- Posproducción en `src/taller.tsx` (grano fino, viñeta leve, destello en los
  golpes) y desenfoque de movimiento promediando 8 subcuadros (`muestras`, 1
  para mirar cuadros sueltos rápido).
- `cd videos`, `pnpm studio` para verlos en el navegador y `pnpm render
  [id…]` para bajarlos. El MP4 y su portada en PNG van a
  `J:\Mi unidad\IG Feed\Videos\`.
- Sin música en el archivo: se elige al subir, de la biblioteca de Instagram.
- Descartadas el 2026-09-29, en orden: versión calma, tipografía cinética
  sola, y la «chispa» (un punto que dibujaba las formas con un trazo tipo
  láser; no gustó el efecto).

## Registro de temas ya usados

No repetir estos temas (con otra forma o con otras palabras sigue siendo el
mismo tema).

**Servicios y estudio**
- Qué es el estudio: tecnología a la medida (`semicirculo`)
- Los tres servicios juntos (`columnas`, `franjas`, `discos`, `torre`)
- Empezar por una sola función (`circulo`)
- Automatizar lo que se repite (`trama`, `puntos`, `planilla`)
- Sistemas: turnos, pedidos, stock (`fichas`)
- Identidad coherente en cada pieza (`arcos`)
- Integraciones entre herramientas (`cruz`)
- Diferenciarse de la web de todos (`trama`)

**Condiciones**
- Respuesta en 24 horas (`dato-24`)
- Primera consulta sin costo (`triangulo`)
- Presupuesto cerrado (`cuadrante`)
- Proceso consulta → entrega (`escalera`)
- Garantía de 30 días (`garantia`)
- Cuentas y código a nombre del cliente (`llaves`, `candado`)

**Consejos** (serie `Consejos.tsx`)
- Web: perfil de empresa en Google (`pin`)
- Web: correo con dominio propio (`sobre`)
- Web: una acción principal por pantalla (`circulos`)
- Automatizaciones: escribir el proceso antes de automatizar (`diagrama`)
- Automatizaciones: respuesta automática fuera de horario (`luna`)
- Sistemas: un solo lugar para cada dato (`embudo`)
- Sistemas: respaldos fuera del equipo (`copia`)
- Marca: el logo tiene que funcionar en chico (`reduccion`)
- Marca: paleta acotada y constante (`muestras`)
- Seguridad: verificación en dos pasos (`eslabones`)

**Demostraciones** (serie `Demostraciones.tsx`, titular en Hanken)
- Web: preguntas frecuentes en la web (`palotes`)
- Web: dominio a nombre de la empresa (`dominio`)
- Web: formularios cortos (`formulario`)
- Automatizaciones: aviso de stock bajo (`stock`)
- Automatizaciones: el reporte semanal que llega solo (`lunes`)
- Automatizaciones: qué no conviene automatizar (`excepcion`)
- Sistemas: diseñar con quien lo usa todos los días (`puerta`)
- Sistemas: historial de cambios (`huella`)
- Marca: tipografía legible de lejos (`optotipo`)
- Marca: el logo en la foto de perfil redonda (`recorte`)

**Productos** (serie `Productos.tsx`, en `IG Feed\Cupo\`)
- Cupo, la agenda en línea: vitrina de tres negocios (`cupo-vitrina`),
  horarios de cerca (`cupo-detalle`), panel y celular (`cupo-panel`), ficha
  técnica (`cupo-ficha`) y carrusel de cinco láminas (`cupo-carrusel-1…5`)

**Videos** (`videos/src/`)
- Promos: sistemas (`promo-sistemas`), automatizaciones
  (`promo-automatizaciones`), web (`promo-web`), identidad
  (`promo-identidad`)
- Sistemas: planilla o sistema (`consejo-planilla`)
- Sistemas: permisos por usuario (`consejo-permisos`)
- Web: revisar la web en el teléfono (`consejo-celular`)
- Web: qué debe incluir un presupuesto (`consejo-presupuesto`)
- Automatizaciones: recordatorio de turnos (`consejo-recordatorios`)
- Marca: manual de uso del logo (`consejo-manual`)
- Automatizaciones: qué conviene automatizar, y marca: logo o identidad —
  hechos en la línea «chispa» y descartados; se pueden rehacer en paneles.
