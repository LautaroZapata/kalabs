import type { Metadata } from "next";
import { cookies } from "next/headers";

import { COOKIE_PANEL, tokenValido } from "@/lib/panel-acceso";
import { loginAdmin } from "./actions";

import Panel from "./Panel";
import s from "./Panel.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

/* /admin es interno: no se enlaza del sitio ni sale en el sitemap.
   Se entra sólo con la cookie httpOnly que deja el login (Server Action POST).
   Ya no se acepta ?token= en la URL: queda en logs e historial. */
export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  const cookieStore = await cookies();
  const abierto = tokenValido(cookieStore.get(COOKIE_PANEL)?.value);
  const huboError = sp.error === "1";
  const muchosIntentos = sp.error === "2";

  return (
    <main id="contenido" className={`caja ${s.admin}`}>
      {abierto ? (
        <Panel />
      ) : (
        <>
          <header className={s.cabeza}>
            <h1 className={s.titulo}>Panel Kalabs</h1>
          </header>
          <form action={loginAdmin} className={s.acceso}>
            <label htmlFor="token">Clave del panel</label>
            <input
              id="token"
              name="token"
              type="password"
              autoComplete="current-password"
              required
            />
            {huboError && <p className={s.error}>La clave no es correcta.</p>}
            {muchosIntentos && <p className={s.error}>Demasiados intentos. Probá de nuevo en unos minutos.</p>}
            <button type="submit">Entrar</button>
          </form>
        </>
      )}
    </main>
  );
}
