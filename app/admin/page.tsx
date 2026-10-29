import type { Metadata } from "next";
import { cookies } from "next/headers";

import { tokenValido } from "@/lib/panel-acceso";
import { loginAdmin } from "./actions";

import Panel from "./Panel";
import s from "./Panel.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

/* /admin es interno: no se enlaza del sitio ni sale en el sitemap.
   Se autentica vía cookie HTTP-only (vía Server Action POST) o ?token=
   como fallback para clientes externos / scripts. */
export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get("admin_token")?.value;
  const tokenUrl = sp.token ?? "";

  const tokenEfectivo = tokenValido(tokenCookie) ? tokenCookie : tokenUrl;
  const abierto = tokenValido(tokenEfectivo);
  const huboError = sp.error === "1" || (Boolean(tokenUrl) && !abierto);

  return (
    <main id="contenido" className={`caja ${s.admin}`}>
      {abierto ? (
        <Panel token={tokenEfectivo!} />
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
            <button type="submit">Entrar</button>
          </form>
        </>
      )}
    </main>
  );
}
