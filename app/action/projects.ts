"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function createProject(data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.project.create({ data });
  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function updateProject(id: string, data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.project.update({
    where: { id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function deleteProject(id: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { success: true };
}
