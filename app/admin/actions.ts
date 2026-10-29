"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { tokenValido } from "@/lib/panel-acceso";

export async function loginAdmin(formData: FormData) {
  const token = ((formData.get("token") as string) ?? "").trim();
  if (tokenValido(token)) {
    const cookieStore = await cookies();
    cookieStore.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/admin",
      maxAge: 60 * 60 * 24 * 7, // 7 días
    });
    redirect("/admin");
  }
  redirect("/admin?error=1");
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_token");
  redirect("/admin");
}
