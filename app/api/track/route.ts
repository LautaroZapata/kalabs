import { NextResponse } from "next/server";

import { supabaseServidor } from "@/lib/supabase";
import { PANEL_PROJECTS } from "@/lib/panel";
import { permitirIntento } from "@/lib/panel-acceso";

const VALIDOS = new Set(PANEL_PROJECTS.map((p) => p.slug));

/* sendBeacon con Blob application/json sale en modo CORS con credenciales:
   pide preflight y no acepta "*", hay que devolver el origin. No filtra por
   origin porque el endpoint igual es público; valida el slug. */
function cors(req: Request): Record<string, string> {
  const origin = req.headers.get("origin");
  if (!origin) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

export function OPTIONS(req: Request) {
  return new Response(null, { status: 204, headers: cors(req) });
}

/* Entrada única de analítica. Los sitios externos (ViaGrúa, Oleo, Cupo)
   pegan contra este endpoint: no necesitan clave de Supabase. */
export async function POST(req: Request) {
  const headers = cors(req);
  let dato: {
    project?: string;
    path?: string;
    referrer?: string;
    session?: string;
    evento?: string;
  };
  try {
    dato = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers });
  }
  /* Los dev servers locales de cualquier sitio no cuentan visitas. */
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(req.headers.get("origin") ?? ""))
    return NextResponse.json({ ok: true }, { headers });
  const project = String(dato.project ?? "").slice(0, 40);
  if (!VALIDOS.has(project as never))
    return NextResponse.json({ ok: false }, { status: 400, headers });
  /* Tope por IP: el beacon manda un ping cada 25 s, así que 60 por minuto deja
     margen para varias pestañas y corta el relleno masivo de la tabla. */
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sin-ip";
  if (!permitirIntento(`track:${ip}`, 60, 60_000))
    return NextResponse.json({ ok: false }, { status: 429, headers });
  /* Algunas rutas de los sitios llevan credenciales en la URL (token de una
     reserva de Cupo, código de invitación de ViaGrúa): no se guardan. */
  const sinSecretos = (t: string) =>
    t.replace(/\/(gestionar|unirse)\/[^/?#]+/g, "/$1/:token").replace(/([?&](token|codigo|code|token_hash)=)[^&#]*/gi, "$1:oculto");
  const path = sinSecretos(String(dato.path ?? "/")).slice(0, 300) || "/";
  const referrer = sinSecretos(String(dato.referrer ?? "")).slice(0, 300);
  const session = String(dato.session ?? "").slice(0, 64) || "anon";
  const evento = dato.evento === "ping" ? "ping" : "view";

  let ua = "";
  try {
    ua = (req.headers.get("user-agent") ?? "").slice(0, 300);
  } catch {}

  try {
    const { error } = await supabaseServidor().rpc("kalabs_track", {
      p_project: project,
      p_path: path,
      p_session: session,
      p_ua: ua,
      p_referrer: referrer,
      p_evento: evento,
    });
    if (error) throw error;
  } catch (falla) {
    console.error("[track] supabase falló", falla);
    return NextResponse.json({ ok: false }, { status: 500, headers });
  }
  return NextResponse.json({ ok: true }, { headers });
}
