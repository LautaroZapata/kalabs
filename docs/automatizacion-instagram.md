# Guía: Automatización de Publicaciones en Instagram con Make.com

Esta guía documenta el paso a paso para programar y automatizar publicaciones del feed de **Kalabs** en Instagram usando Make.com y la API oficial de Meta.

---

## 1. ¿Cómo funciona la automatización?

Instagram (Meta) no puede leer archivos directamente desde tu disco local (`J:\Mi unidad\...`). El flujo técnico funciona así:

```
[ Tu PC / Drive ] 
       │
       ▼ (Conversión a JPEG y subida a la nube)
[ URL Pública de la Imagen ] 
       │
       ▼ (Make toma la URL y el texto)
[ Make.com (Escenario) ] 
       │
       ▼ (Llamada oficial a la API de Meta)
[ Instagram Feed (@kalabs.dev) ]
```

---

## 2. Requisitos de la imagen para Instagram

* **Formato:** Exclusivamente **JPEG (`.jpg` / `.jpeg`)**. Si tienes un `.png`, debe convertirse antes.
* **Proporción:** Ideal vertical **4:5** (1080 × 1350 px).
* **Zona segura:** El contenido clave (texto, titular y gráfica) debe estar dentro del recorte cuadrado central (1080 × 1080 px), ya que el feed de perfil recorta 135 px arriba y abajo.
* **Peso máximo:** 8 MB.

---

## 3. Dónde alojar las imágenes (Photo URL)

Instagram necesita descargar la foto desde una URL directa y accesible por internet. Opciones recomendadas:

1. **Supabase Storage (Recomendado para el estudio):**
   * Usar el bucket de Supabase ya configurado en el proyecto.
   * Subes la imagen en `.jpg` y copias su URL pública (`https://[proyecto].supabase.co/storage/v1/object/public/...`).
2. **Dropbox:**
   * Subes la foto a Dropbox y generas un enlace público compartido.
   * Al final del enlace, reemplazas `dl=0` por `raw=1` para que Instagram lo descargue directamente.
3. **Servicios de Hosting de Imágenes:**
   * Hosts directos como Cloudinary, Imgur o Catbox.

---

## 4. Paso a paso para crear un Post en Make.com

### Paso A: Entrar al Escenario
1. En [Make.com](https://www.make.com), entra a tu panel y ve a **Scenarios**.
2. Abre tu escenario existente o haz clic en **Create a new scenario**.

### Paso B: Configurar el módulo de Instagram
1. Agrega el módulo **Instagram for Business** > **Create a Photo Post**.
2. Completa los campos:
   * **Page:** Selecciona tu página vinculada (`/kalabs.dev`).
   * **Photo URL:** Pega la URL pública directa que termina en `.jpg`.
   * **Caption:** Pega el texto descriptivo con los hashtags.
   * **User Tags / Location ID:** Dejar vacíos a menos que quieras etiquetar usuarios o ubicar geográficamente el post.
3. Haz clic en **OK**.

### Paso C: Programar la fecha y hora
1. Haz clic en el **relojito** que está abajo a la izquierda del módulo.
2. En **Run scenario**, selecciona:
   * `On a specific date` (Para un día y hora exactos).
   * O `At regular intervals` (Para que se repita cada X horas/días).
3. Define la fecha y hora deseada y pulsa **OK**.

### Paso D: Guardar y Activar (¡Crítico!)
1. Haz clic en el ícono del **Disquete (Save)** en la barra inferior para guardar los cambios.
2. Asegúrate de mover la perilla inferior a **`ON`** (debe quedar en color morado). Si queda en `OFF`, no se disparará automáticamente.

---

## 5. Buenas prácticas del estudio (docs/feed.md)

* **Tono editorial:** Formal, de usted, sin voseo (`complete`, `su empresa`, `le indicamos`), claro antes que ingenioso, aportando valor de oficio.
* **Emojis:** Máximo 1 o 2 emojis sobrios y funcionales (ej. 📋, ⚙️). Evitar emojis estridentes (🚀, 🔥, etc.).
* **Gestión de archivos:** Una vez programada o publicada la pieza, mover el archivo original de `J:\Mi unidad\IG Feed\` a `J:\Mi unidad\IG Feed\Publicadas\` para mantener el control de lo emitido.
