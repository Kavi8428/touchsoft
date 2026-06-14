"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";

export async function updateContactInfo(data: any) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const existing = await prisma.contactInfo.findFirst();
  
  if (existing) {
    await prisma.contactInfo.update({
      where: { id: existing.id },
      data,
    });
  } else {
    await prisma.contactInfo.create({
      data,
    });
  }

  revalidatePath("/");
  revalidatePath("/admin/contact-info");
  return { success: true };
}

export async function submitContactForm(data: any) {
  await prisma.contactMessage.create({
    data: {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    }
  });
  revalidatePath("/admin/messages");
  return { success: true };
}

export async function markMessageRead(id: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.contactMessage.update({
    where: { id },
    data: { isRead: true },
  });
  revalidatePath("/admin/messages");
  return { success: true };
}

export async function deleteMessage(id: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
  return { success: true };
}
