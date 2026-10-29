/**
 * QA del recorrido con scroll, en navegador real.
 *
 * Entra al bloque `.recorrido`, scrollea a puntos fijos del paseo (antes, justo en y
 * después de cada cambio de parada) y captura la cámara, en desktop y en celular
 * (390x844). Comprueba además que el clip activo está haciendo scrub de verdad: si el
 * currentTime no se mueve con el scroll, el recorrido no funciona.
 *
 * Playwright no es dependencia del sitio: se corre con
 *   pnpm dlx --package=playwright@latest node aiav/scripts/qa_recorrido.mjs <url> <salida>
 * usando el Chrome ya instalado (channel: "chrome"), sin bajar navegador.
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const url = process.argv[2] ?? "http://127.0.0.1:3210";
const salida = process.argv[3] ?? "aiav/outputs/pocitos-4a/qa/navegador";

const FORMATOS = [
  { sufijo: "desktop", viewport: { width: 1600, height: 900 }, isMobile: false },
  { sufijo: "movil", viewport: { width: 390, height: 844 }, isMobile: true },
];

mkdirSync(salida, { recursive: true });
const navegador = await chromium.launch({ channel: "chrome" });
const informe = [];

for (const formato of FORMATOS) {
  const contexto = await navegador.newContext({
    viewport: formato.viewport,
    deviceScaleFactor: 1,
    isMobile: formato.isMobile,
    hasTouch: formato.isMobile,
    locale: "es-UY",
  });
  const pagina = await contexto.newPage();
  const errores = [];
  pagina.on("console", (m) => {
    if (m.type() === "error") errores.push(m.text());
  });
  pagina.on("pageerror", (e) => errores.push(String(e)));
  await pagina.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await pagina.waitForTimeout(2500);

  const bloque = await pagina.evaluate(() => {
    const s = document.querySelector(".recorrido");
    if (!s) return null;
    const r = s.getBoundingClientRect();
    const paradas = Number(getComputedStyle(s).getPropertyValue("--paradas")) || 4;
    return { top: r.top + window.scrollY, alto: r.height, vh: window.innerHeight, paradas };
  });
  if (!bloque) {
    informe.push(`${formato.sufijo}: NO se encontro .recorrido`);
    await contexto.close();
    continue;
  }
  const recorrido = bloque.alto - bloque.vh;
  const n = bloque.paradas;

  /* Un punto antes, uno en y uno después de cada corte de parada. */
  const puntos = [];
  for (let i = 0; i <= n; i++) {
    const a = i / n;
    if (i > 0) puntos.push({ nombre: `corte-${i}-antes`, avance: Math.max(0, a - 0.035) });
    puntos.push({ nombre: `corte-${i}`, avance: a });
    if (i < n) puntos.push({ nombre: `corte-${i}-despues`, avance: Math.min(1, a + 0.035) });
  }

  for (const punto of puntos) {
    const y = bloque.top + punto.avance * recorrido;
    await pagina.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
    /* El scrub necesita que el clip se posicione: se espera a que el tiempo se asiente. */
    await pagina.waitForTimeout(1800);
    await pagina.screenshot({ path: path.join(salida, `${formato.sufijo}-${punto.nombre}.png`) });
  }

  /* El clip activo tiene que avanzar con el scroll. */
  const scrub = await pagina.evaluate(async () => {
    const s = document.querySelector(".recorrido");
    const r = s.getBoundingClientRect();
    const rango = r.height - window.innerHeight;
    const leer = () => {
      const v = document.querySelector(".recorrido-clip.recorrido-clip-activo");
      return v ? Number(v.currentTime.toFixed(3)) : null;
    };
    window.scrollTo({ top: r.top + window.scrollY + rango * 0.2, behavior: "instant" });
    await new Promise((z) => setTimeout(z, 1500));
    const t1 = leer();
    window.scrollTo({ top: r.top + window.scrollY + rango * 0.3, behavior: "instant" });
    await new Promise((z) => setTimeout(z, 1500));
    const t2 = leer();
    return { t1, t2, delta: t2 !== null && t1 !== null ? Number((t2 - t1).toFixed(3)) : null };
  });
  informe.push(
    `${formato.sufijo}: scrub ${scrub.t1}s -> ${scrub.t2}s (delta ${scrub.delta}s)` +
      (scrub.delta !== null && Math.abs(scrub.delta) > 0.05 ? "  OK" : "  NO AVANZA"),
  );

  /* Scroll rápido: el bloque es largo y en el celular la barra de la URL aparece y
     desaparece. Hay que ver que el lienzo no quede en negro. */
  await pagina.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), bloque.top);
  await pagina.waitForTimeout(500);
  for (let i = 0; i <= 40; i++) {
    await pagina.evaluate(
      ([y, i, r]) => window.scrollTo({ top: y + (i / 40) * r, behavior: "instant" }),
      [bloque.top, i, recorrido],
    );
    await pagina.waitForTimeout(30);
  }
  await pagina.waitForTimeout(2500);
  await pagina.screenshot({ path: path.join(salida, `${formato.sufijo}-09-scroll-rapido.png`) });

  const pixeles = await pagina.evaluate(() => {
    const c = document.querySelector(".recorrido-clip.recorrido-clip-activo");
    if (!c) return { error: "sin clip activo" };
    return { w: c.videoWidth, h: c.videoHeight, t: Number(c.currentTime.toFixed(2)), listo: c.readyState };
  });
  informe.push(`${formato.sufijo}: clip ${pixeles.w}x${pixeles.h} readyState=${pixeles.listo} t=${pixeles.t}`);
  if (errores.length) informe.push(`${formato.sufijo}: errores de consola: ${errores.slice(0, 3).join(" | ")}`);

  await contexto.close();
}

await navegador.close();
writeFileSync(path.join(salida, "informe.txt"), informe.join("\n") + "\n", "utf8");
console.log(informe.join("\n"));
