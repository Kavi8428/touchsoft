import { prisma } from "@/lib/prisma";
import { MessagesManager } from "./MessagesManager";

export const dynamic = 'force-dynamic';

export default async function MessagesAdminPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Contact Messages</h1>
      <MessagesManager initialData={messages} />
    </div>
  );
}

