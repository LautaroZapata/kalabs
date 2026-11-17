/**
 * Renderiza piezas de `UtopiaPura.tsx` sin levantar `pnpm dev`.
 *
 * `next dev` pesa: con ComfyUI abierto al lado, la PC se quedó sin memoria
 * (2026-11-16). Esto transpila el componente y las fuentes con TypeScript a
 * `feed-out/_render/` y compone con el mismo `ImageResponse` de next/og.
 *
 *   node scripts/feed-sin-servidor.mjs kalabs-medir=KalabsMedir kalabs-web=KalabsWeb
 *
 * Cada argumento es `<slug>=<Componente exportado>`. Sale a FEED_OUT o a
 * «J:/Mi unidad/IG Feed», igual que `pnpm feed`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const raiz = process.cwd();
const tmp = path.join(raiz, "feed-out", "_render");
mkdirSync(tmp, { recursive: true });

function transpilar(src, out) {
  const js = ts.transpileModule(readFileSync(path.join(raiz, src), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const destino = path.join(tmp, out);
  writeFileSync(destino, js);
  return pathToFileURL(destino).href;
}

const piezas = await import(transpilar("components/feed/UtopiaPura.tsx", "UtopiaPura.mjs"));
const { fuentes } = await import(transpilar("lib/fuentes-og.ts", "fuentes-og.mjs"));
const { ImageResponse } = await import("next/og.js");
const { createElement } = await import("react");

const pedidas = process.argv.slice(2);
if (!pedidas.length) {
  console.error("Uso: node scripts/feed-sin-servidor.mjs <slug>=<Componente> …");
  process.exit(1);
}

const fonts = await fuentes();
const salida = process.env.FEED_OUT ?? "J:/Mi unidad/IG Feed";
mkdirSync(salida, { recursive: true });

for (const par of pedidas) {
  const [slug, nombre] = par.split("=");
  if (!slug || typeof piezas[nombre] !== "function") {
    console.error(`✗ ${par}: no hay un componente «${nombre}» en UtopiaPura.tsx`);
    process.exitCode = 1;
    continue;
  }
  const r = new ImageResponse(createElement(piezas[nombre]), { width: 1080, height: 1350, fonts });
  writeFileSync(path.join(salida, `${slug}.png`), Buffer.from(await r.arrayBuffer()));
  console.log(`✓ ${salida}/${slug}.png`);
}
