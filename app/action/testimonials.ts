"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function createTestimonial(data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.testimonial.create({ data });
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  return { success: true };
}

export async function updateTestimonial(id: string, data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.testimonial.update({
    where: { id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  return { success: true };
}

export async function deleteTestimonial(id: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.testimonial.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  return { success: true };
}
