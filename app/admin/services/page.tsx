import { prisma } from "@/lib/prisma";
import { ServicesManager } from "./ServicesManager";

export const dynamic = 'force-dynamic';

export default async function ServicesAdminPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: 'asc' }
  });

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Manage Services</h1>
      <ServicesManager initialData={services} />
    </div>
  );
}

