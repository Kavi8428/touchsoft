"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function createService(data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.service.create({ data });
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function updateService(id: string, data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.service.update({
    where: { id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function deleteService(id: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.service.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { success: true };
}
