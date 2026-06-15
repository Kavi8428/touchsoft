import { prisma } from "@/lib/prisma";
import { HeroForm } from "./HeroForm";

export const dynamic = 'force-dynamic';

export default async function HeroAdminPage() {
  const data = await prisma.heroContent.findFirst();

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Edit Hero Section</h1>
      <HeroForm initialData={data} />
    </div>
  );
}

