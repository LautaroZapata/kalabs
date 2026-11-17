"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_PANEL, permitirIntento, tokenValido } from "@/lib/panel-acceso";

export async function loginAdmin(formData: FormData) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sin-ip";
  if (!permitirIntento(`login:${ip}`)) redirect("/admin?error=2");

  const token = ((formData.get("token") as string) ?? "").trim();
  if (tokenValido(token)) {
    const cookieStore = await cookies();
    // path "/" para que las rutas /api/* del panel la reciban: así el token
    // no tiene que viajar en la URL ni pasar por JavaScript.
    cookieStore.set(COOKIE_PANEL, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 días
    });
    redirect("/admin");
  }
  redirect("/admin?error=1");
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete({ name: COOKIE_PANEL, path: "/" });
  cookieStore.delete({ name: COOKIE_PANEL, path: "/admin" });
  redirect("/admin");
}
