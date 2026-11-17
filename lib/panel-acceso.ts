import { createHash, timingSafeEqual } from "node:crypto";

/* SHA-256 del token del panel. El mismo hash vive en kalabs_config
   (supabase/kalabs-panel.sql): kalabs_stats lo vuelve a chequear, así
   que si se cambia el token hay que cambiarlo en los dos lados. */
const TOKEN_SHA256 =
  "b114646494649f67a0484fa41517052a3af1edf4372d0be5cc92c7583686252f";

const sha = (s: string) => createHash("sha256").update(s).digest();

export function tokenValido(dado: string | null | undefined): boolean {
  if (!dado) return false;
  return timingSafeEqual(sha(dado), Buffer.from(TOKEN_SHA256, "hex"));
}

export const COOKIE_PANEL = "admin_token";

/* Orden: header Bearer (clientes externos), cookie httpOnly (el panel web) y,
   por compatibilidad con la app de escritorio, ?token=. El panel web ya no lo
   manda por URL: en la query queda en logs, historial y proxies. */
export function tokenDeRequest(req: Request): string | null {
  const auth = req.headers.get("authorization") ?? "";
  if (auth.startsWith("Bearer ")) return auth.slice(7);
  const cookie = req.headers.get("cookie") ?? "";
  for (const parte of cookie.split(";")) {
    const [k, ...v] = parte.trim().split("=");
    if (k === COOKIE_PANEL && v.length) return decodeURIComponent(v.join("="));
  }
  return new URL(req.url).searchParams.get("token");
}

/* Freno de intentos para el login del panel. En memoria de la instancia: con
   Fluid Compute las instancias se reutilizan, así que alcanza para cortar un
   barrido desde una IP; no reemplaza un token largo y aleatorio. */
const intentos = new Map<string, { n: number; desde: number }>();
export function permitirIntento(clave: string, max = 5, ventanaMs = 5 * 60_000): boolean {
  const ahora = Date.now();
  const r = intentos.get(clave);
  if (!r || ahora - r.desde > ventanaMs) {
    intentos.set(clave, { n: 1, desde: ahora });
    if (intentos.size > 5000) intentos.clear();
    return true;
  }
  r.n += 1;
  return r.n <= max;
}
