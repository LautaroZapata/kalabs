# Kalabs — Reglas e Instrucciones para Agentes

## 💎 Filosofía Kalabs: Experiencia Digital Única y Prohibición de Repetir Interfaces

**REGLA FUNDAMENTAL DE KALABS:**
En Kalabs **no hacemos sitios genéricos con IA ni plantillas predecibles**. La misión y promesa de Kalabs es ofrecer siempre una **experiencia digital**: interfaces artesanales, memorables, interactivas y pensadas exclusivamente para cada prospecto. Va mucho más allá de un template generado por IA; es diseño digital de autor enfocado en conversión e impacto.

### 1. Inspección obligatoria de prospectos creados (Prohibido repetir interfaces)
- **Antes de diseñar o maquetar cualquier prospecto nuevo**, es **estricta y obligatoriamente mandatorio inspeccionar la carpeta `prospectos/`** y revisar los prospectos ya creados (layouts, componentes, esquemas de color, tipografías, estructuras de héroe y sus archivos `CLAUDE.md`).
- **PROHIBIDO REPETIR DISEÑOS:** Ningún prospecto nuevo puede reutilizar, clonar o calcar la estructura de interfaz, el layout del héroe ni la disposición de secciones de un prospecto anterior.
- Cada prospecto debe tener una propuesta gráfica y de interacción **única**, concebida exclusivamente para el rubro, la historia y la personalidad del cliente específico.

### 2. El Hero siempre debe ser lo más atractivo (100vh obligatorio)
- El **Hero** es la carta de presentación y la pieza reina de todo el sitio: **tiene que ser visualmente lo más atractivo, impactante y magnético de toda la web**.
- **Regla innegociable de altura:** El Hero **SIEMPRE debe quedar con `100vh`** (`100dvh` / `min-h-screen` / `h-screen` asegurando que cubra el 100 % del alto de la ventana tanto en desktop como en mobile).
- Debe atrapar al usuario desde el segundo cero con una composición cautivadora, tipografía potente con identidad, contrastes cuidados y una atmósfera visual inmersiva antes de invitar al scroll.

---

## 🔒 Auditoría de Seguridad Obligatoria: Cloudflare security-audit-skill

**REGLA CRÍTICA Y OBLIGATORIA (SIEMPRE):**
Al terminar **cualquier prospecto o implementación nueva** que hagamos en el repositorio, es **estricta y obligatoriamente mandatorio** ejecutar la skill **`security-audit` de Cloudflare** (`cloudflare/security-audit-skill`) para auditar y comprobar **todas las vulnerabilidades** del código.

1. **Descarga y disponibilidad:**
   - La skill debe estar descargada y disponible en el entorno (ya ubicada en `.agents/skills/security-audit`, `~/.claude/skills/security-audit` y `~/.gemini/config/skills/security-audit`).
   - Si se inicializa en un entorno nuevo o máquina remota donde no esté presente, es obligatorio descargarla inmediatamente antes de continuar (`pnpm dlx skills add cloudflare/security-audit-skill -g -s security-audit` o clonando el repo en `.agents/skills/security-audit`).

2. **Uso sistemático en cada cierre:**
   - **SIEMPRE**, sin excepciones, al concluir el desarrollo de un prospecto, una landing page, un endpoint, un panel administrativo, una integración o cualquier nueva funcionalidad, se debe invocar `security-audit`.
   - Se debe inspeccionar y comprobar exhaustivamente todo vector de ataque: Server Actions, formularios, endpoints de API, inyecciones de código/SQL, Cross-Site Scripting (XSS), Server-Side Request Forgery (SSRF), Insecure Direct Object References (IDOR), exposición de API keys, credenciales o secretos en cliente/git, y políticas de autorización/autenticación.

3. **Criterio de no conformidad y cierre:**
   - **NINGÚN prospecto ni implementación se considera terminado, cerrado o listo para entrega sin haber completado la auditoría de seguridad y haber resuelto o remediado todas las vulnerabilidades detectadas.**

---

## 🚀 Despliegue de Prospectos en Vercel: Prohibido Vincular a Git

**REGLA CRÍTICA:**
La carpeta `prospectos/` está excluida en `.gitignore` y **no existe en GitHub**. Por lo tanto:

1. **NUNCA vincular un proyecto de prospecto al repositorio de GitHub (`kalabs` ni ningún otro):**
   - Si un prospecto se conecta al repo de GitHub en Vercel, cualquier commit o push a la rama `main` de Kalabs disparará un despliegue automático que compilará la raíz del repositorio (la web de Kalabs) y **pisará la web del prospecto con la de Kalabs**.
2. **Despliegue exclusivo vía CLI:**
   - Desplegar siempre desde el directorio local del prospecto (`prospectos/<nombre>`) con la CLI de Vercel:
     `pnpm dlx vercel --prod`
   - Si la CLI pregunta:
     `? Connect to Git repository LautaroZapata/kalabs? (y/N)`
     Responder siempre **NO (`N`)**.
   - En despliegues no interactivos (`--yes`), comprobar que el proyecto no quede con conexión git activa (`link: null`). Si llegara a conectarse, desconectar de inmediato con:
     `pnpm dlx vercel git disconnect -y`

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
