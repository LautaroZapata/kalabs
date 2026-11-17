/**
 * Las fuentes de las imágenes que compone Satori.
 *
 * Google Fonts contesta WOFF2 a los navegadores modernos y TTF a los que no lo
 * declaran. Satori sólo lee TTF, OTF y WOFF, así que se pide la hoja con un
 * User-Agent viejo para que conteste con el TTF.
 */

type Peso = 300 | 400 | 500 | 600 | 700 | 800;

export type Corte = {
  name:
    | "Display"
    | "Cuerpo"
    | "Mono"
    | "Editorial"
    | "Syne"
    | "Fraunces"
    | "SansFina";
  data: ArrayBuffer;
  weight: Peso;
  style: "normal" | "italic";
};

async function ttf(consulta: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${consulta}`, {
      headers: { "User-Agent": "Mozilla/4.0" },
    }).then((r) => r.text());
    const url = css.match(/src:\s*url\((https:[^)]+)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

let cacheFuentes: Corte[] | null = null;

export async function fuentes(): Promise<Corte[]> {
  if (cacheFuentes) return cacheFuentes;

  const [
    display,
    cuerpo,
    cuerpoFuerte,
    cuerpoNegro,
    mono,
    editorialNormal,
    editorialItalic,
    syneBold,
    syneExtra,
    frauncesNormal,
    frauncesItalic,
    sansFinaRegular,
    sansFinaMedium,
  ] = await Promise.all([
    ttf("Bricolage+Grotesque:opsz,wght@96,800"),
    ttf("Hanken+Grotesk:wght@600"),
    ttf("Hanken+Grotesk:wght@700"),
    ttf("Hanken+Grotesk:wght@800"),
    ttf("JetBrains+Mono:wght@700"),
    ttf("Instrument+Serif:ital@0"),
    ttf("Instrument+Serif:ital@1"),
    ttf("Syne:wght@700"),
    ttf("Syne:wght@800"),
    ttf("Fraunces:ital,opsz,wght@0,9..144,400"),
    ttf("Fraunces:ital,opsz,wght@1,9..144,400"),
    ttf("Plus+Jakarta+Sans:wght@400"),
    ttf("Plus+Jakarta+Sans:wght@500"),
  ]);

  if (
    !display ||
    !cuerpo ||
    !cuerpoFuerte ||
    !cuerpoNegro ||
    !mono ||
    !editorialNormal ||
    !editorialItalic ||
    !syneBold ||
    !syneExtra ||
    !frauncesNormal ||
    !frauncesItalic ||
    !sansFinaRegular ||
    !sansFinaMedium
  ) {
    throw new Error(
      "No se pudieron bajar las fuentes de Google. Revisá la conexión y volvé a intentar.",
    );
  }

  cacheFuentes = [
    { name: "Display", data: display, weight: 800, style: "normal" },
    { name: "Cuerpo", data: cuerpo, weight: 600, style: "normal" },
    { name: "Cuerpo", data: cuerpoFuerte, weight: 700, style: "normal" },
    { name: "Cuerpo", data: cuerpoNegro, weight: 800, style: "normal" },
    { name: "Mono", data: mono, weight: 700, style: "normal" },
    { name: "Editorial", data: editorialNormal, weight: 400, style: "normal" },
    { name: "Editorial", data: editorialItalic, weight: 400, style: "italic" },
    { name: "Syne", data: syneBold, weight: 700, style: "normal" },
    { name: "Syne", data: syneExtra, weight: 800, style: "normal" },
    { name: "Fraunces", data: frauncesNormal, weight: 400, style: "normal" },
    { name: "Fraunces", data: frauncesItalic, weight: 400, style: "italic" },
    { name: "SansFina", data: sansFinaRegular, weight: 400, style: "normal" },
    { name: "SansFina", data: sansFinaMedium, weight: 500, style: "normal" },
  ];

  return cacheFuentes;
}
