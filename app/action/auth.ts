"use server";

import { login as libLogin, logout as libLogout } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function loginAction(prevState: any, formData: FormData) {
  const success = await libLogin(formData);
  if (success) {
    redirect("/admin");
  }
  return { error: "Invalid credentials" };
}

export async function logoutAction() {
  await libLogout();
  redirect("/admin/login");
}
