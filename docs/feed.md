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

## El criterio de diseño (Actualizado 2026-10-29)

**Eje estético oficial: Utopía Surreal en 35mm de Alto Contraste + Editorial Centrado (`Instrument Serif`).**

Kalabs es un estudio digital de desarrollo, sistemas a medida e identidad de marca en Montevideo; no es una agencia genérica de IA. El criterio visual de nuestras redes sociales eleva la imagen del estudio hacia instalaciones utópicas, escultóricas y magnéticas fotografiadas en 35mm con contraste profundo, combinadas con una maquetación editorial centrada de alta factura y textos simples orientados a las soluciones reales que ofrecemos.

### La estructura de cada pieza

Cada publicación (`1080 × 1350 px`, formato 4:5 vertical) se compone de dos capas en armonía:

1. **Capa visual de fondo (Instalación utópica surreal en 35mm de alto contraste, sin letras en la imagen):**
   - Generada en local con **AIAV** (`Z-Image Turbo` en ComfyUI + `scripts/revelado.py`) o **Google AI Pro**, ejecutando `aiav/scripts/generar_utopia_pura.py`.
   - **Cero letras generadas dentro de la foto:** la imagen nunca contiene palabras escritas en 3D ni texto generado por el modelo de imagen.
   - **Encuadre con aire superior (Regla 50/50):** la mitad superior de la toma es cielo crepuscular o atmósfera oscura despejada (azul petróleo profundo, índigo nocturno, esmeralda oscuro) para que el texto centrado respire sin tocar la escultura.
   - **Sujeto en la mitad inferior:** esculturas cinéticas, pabellones de luz, lentes de cristal dicroico, esferas en gravedad cero, corrientes luminosas o formas orgánicas que **representan visualmente la solución** de la que habla el post (automatización sin fricción, umbral web, todo unido en un núcleo, claridad de datos, singularidad de marca).
   - **Revelado de Alto Contraste Obligatorio (`revelado.py`):**
     ```bash
     python aiav/scripts/revelado.py cruda.png final.png \
       --contraste 0.28 --pie 0.09 --negro 0.002 --hombro 0.15 --blanco 0.99 \
       --niebla 0.02 --claridad 0.05 --saturacion 1.14 --vibrancia 0.62 \
       --sombras_desat 0.22 --altas_desat 0.18 --bloom 0.32 --halacion 0.12 \
       --vineta 0.18 --grano 0.018
     ```
     Negros densos y profundos (`0.002`), sin velo lechoso (`--niebla 0.02`), colores vivos y luces doradas/bermellón que brillan sobre la penumbra.

2. **Capa editorial superior (Centrada, limpia y orientada a soluciones):**
   - Compuesta en código con **Satori / Next.js** (`components/feed/UtopiaPura.tsx` y `lib/fuentes-og.ts`).
   - **Titular centrado en el tercio superior (`top: 116px`) en `Instrument Serif` (`84px`, `lineHeight: 0.98`):** dos renglones cortos y contundentes que alternan **Romana** e ***Itálica*** en color marfil luminoso (`#fcfaf5`).
   - **Bajada centrada en `Plus Jakarta Sans 400` (`21px`, `maxWidth: 720px`):** una sola oración simple, directa, en registro formal («de usted») y **orientada a la solución concreta** para el cliente (qué resuelve Kalabs en su negocio real).
   - **Pie mínimo a los lados (`bottom: 42px`):** numeración y categoría a la izquierda (`01 · AUTOMATIZACIONES`) y `KALABS` a la derecha en `Plus Jakarta Sans 500` con `letter-spacing: 0.2em`. Sin etiquetas («eyebrows») ni puntitos arriba del titular.

---

### Pipeline de producción y herramientas

* **Dirección de arte y código (`components/feed/UtopiaPura.tsx`):**
  * Definir la metáfora visual utópica ligada a la solución del post.
  * Redactar el titular en 2 renglones (`Instrument Serif` Romana + *Itálica*) y la bajada simple orientada a la solución (`Plus Jakarta Sans 400`, formal, de usted, sin cifras inventadas).
* **AIAV Local (`aiav/scripts/generar_utopia_pura.py`):**
  * Generar en `896×1152` con Z-Image Turbo pidiendo explícitamente `full bleed frameless photograph, no text, no letters, vast dark twilight sky occupying the entire upper half of the frame` y revelar con los parámetros de alto contraste hacia `feed-fondos/`.
  * Escalar el `<img>` en Satori con `top: -42, left: -42, width: 1164, height: 1434` para asegurar sangre completa sin bordes de negativo.
* **Para Reels (Video):**
  * Videos de 3 a 5 segundos con **Wan2.2** en `aiav/` en loop perfecto (`revelado.py --vaiven`).
  * Movimiento sutil sobre la instalación utópica y tipografía centrada en `Instrument Serif`.

---

### Reglas estrictas de prompt

* **PROHIBIDO:**
  * Letras o palabras dentro de la imagen generada (`no text, no letters, no words anywhere`).
  * Estética cliché de agencia IA (`robot, cyberpunk, neon purple, 3d UI cards, laptops, dashboards flotantes`).
  * Esculturas que invadan el tercio superior del lienzo y pisen el texto.
* **OBLIGATORIO:**
  * `Surreal utopian 35mm film photograph, Kodak Portra 400, full bleed frameless photograph, no text, no letters, wide vertical composition with vast dark twilight sky occupying the entire upper half of the frame (clean negative space at top), high contrast, deep shadows, luminous highlights`.

---

### Lista de descarte (Lo que NO se usa más)

- ❌ **Letras 3D o palabras formadas con elementos dentro de la foto generada:** el texto va exclusivamente maquetado arriba con `Instrument Serif` y `Plus Jakarta Sans`.
- ❌ **Titulares bicolor partidos con naranja estridente o etiquetas con puntito arriba («eyebrows»).**
- ❌ **Revelado lavado o con neblina alta (`--niebla 0.08`) que apague los negros:** siempre usar el perfil de alto contraste (`--contraste 0.28 --negro 0.002 --niebla 0.02`).
- ❌ **Tarjetas 3D flotantes con sombras esmeriladas y formas geométricas planas sueltas de la etapa anterior.**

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

El escenario «IG Feed: una publicación cada 3 días» (Make, zona us2, equipo
My Team, id 6781225) publica en @kalabs.dev **cada 3 días a las 19:00** desde
el 2026-11-16. Corre todos los días a las 19:00, pero el módulo de Instagram
tiene el filtro «Sólo cada 3 días»: publica cuando
`floor(epoch/86400) − 1` es múltiplo de 3 (la fórmula se probó en Make antes
de aplicarla). Para correr el arranque un día, cambiar el `− 1` por `− 0` o
`− 2`. Toma de la data store «IG Feed: cola de publicaciones» (id 183862) el
registro con `publicada` en falso y menor `orden`, lo sube con su
`descripcion` y lo marca como publicado con el id del post y la fecha.

- El plan de Make permite **dos escenarios activos** (este y el de Cupo): para
  probar otro hay que apagar uno.
- Desde la mudanza de aiav a E:, las piezas se pueden renderizar sin
  `pnpm dev` con `node scripts/feed-sin-servidor.mjs <slug>=<Componente>…`
  (transpila `UtopiaPura.tsx` y usa el mismo `ImageResponse`).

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

## Videos y Loops Animados

Viven en dos frentes complementarios:

1. **Loops Animados Utopía Surreal en 2K (`aiav/scripts/generar_video_utopia.py`):**
   - **Formato:** **2K vertical (`1728×2160`, 4:5)** a `30 fps`, ciclo infinito sin costuras (`7.5 s`, 225 cuadros).
   - **Master fotográfico 2K sin pérdida de calidad:** Se amplía la imagen base (`feed-fondos/kalabs-*_cruda.png`) a `4x` con **Real-ESRGAN x4plus** (`realesrgan-ncnn-vulkan.exe`) y se funde al `45 %` con Lanczos (`55 %`) en `1728×2160` antes de aplicar el revelado 35mm de alto contraste (`revelar()`). La escultura conserva el 100 % de su nitidez fotográfica sin deformaciones bruscas de IA.
   - **Movimiento natural en loop continuo (Corriente suave de agua + Brisa):**
     - **Corriente suave del agua:** 36 componentes de ondas horizontales orgánicas en perspectiva con armónicos temporales enteros ($\theta, 2\theta, 3\theta$) que fluyen de forma continua hacia la derecha sobre la laguna crepuscular, ondulando el reflejo cálido ámbar de la escultura y del cielo sin cortes ni rebote en el cierre del loop.
     - **Viento suave:** Capas periódicas de bruma atmosférica rasante que derivan suavemente con la brisa e iluminan su paso cerca de la escultura, acompañadas de una flotación levitante mínima (`~3 px` en 2K) de los anillos.
   - **Tipografía animada en 2K (Typewriter + Fade):** En el tercio superior, el titular en **Instrument Serif** (`134 px`, *Itálica* + Romana) se escribe letra por letra con un cursor cálido ámbar (`#ff8237`), seguido de la aparición escalonada por renglón de la bajada en **Plus Jakarta Sans 400** (`34 px`) y desvanecimiento suave para cerrar el loop infinito.
   - **Salida directa:** `J:\Mi unidad\IG Feed\kalabs-<slug>-loop.mp4`.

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

**Nueva Etapa Visual — Utopía Surreal** (serie `UtopiaPura.tsx`, esculturas utópicas 35mm de alto contraste + `Instrument Serif` centrado y textos orientados a soluciones)
- Transición: del plano geométrico a la nueva dimensión escultórica (`kalabs-elevacion`)
- Automatizaciones: menos tareas a mano, más tiempo libre (`kalabs-automatizar`)
- Desarrollo web: una web pensada para que le escriban (`kalabs-web`)
- Sistemas a medida: todo su negocio en un solo lugar (`kalabs-sistemas`)
- Control y datos: números claros para decidir hoy (`kalabs-datos`)
- Identidad de marca: no parecerse al de al lado (`kalabs-marca`)

**Utopía Pura, segunda tanda: consejos 06–15** (2026-11-16; fondos de
`E:\development\aiav\scripts\generar_utopia_consejos.py` en `feed-fondos/`)
- Web: las redes se alquilan, su web es propia (`kalabs-propia`)
- Automatizaciones: respuestas frecuentes en WhatsApp (`kalabs-respuestas`)
- Sistemas: qué guardar de cada cliente (`kalabs-clientes`)
- Marca: la marca en la fachada, el vehículo y el equipo (`kalabs-calle`)
- Transversal: qué preguntar antes de contratar (`kalabs-contratar`)
- Web: velocidad en el celular (`kalabs-velocidad`)
- Automatizaciones: avisos del estado del pedido (`kalabs-pedido`)
- Marca: renovar sin perder lo ganado (`kalabs-renovar`)
- Automatizaciones: pedir la reseña después de la venta (`kalabs-resenas`)
- Web: medir consultas, no visitas (`kalabs-medir`)
- Descartado: «fotos propias vs. de banco» — sobre una imagen generada se
  contradice.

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
