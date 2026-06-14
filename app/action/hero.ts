"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function updateHeroContent(data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const existing = await prisma.heroContent.findFirst();
  
  if (existing) {
    await prisma.heroContent.update({
      where: { id: existing.id },
      data,
    });
  } else {
    await prisma.heroContent.create({
      data,
    });
  }

  revalidatePath("/");
  revalidatePath("/admin/hero");
  return { success: true };
}
