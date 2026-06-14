"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function updateAboutContent(data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const existing = await prisma.aboutContent.findFirst();
  
  if (existing) {
    await prisma.aboutContent.update({
      where: { id: existing.id },
      data,
    });
  } else {
    await prisma.aboutContent.create({
      data,
    });
  }

  revalidatePath("/");
  revalidatePath("/admin/about");
  return { success: true };
}
