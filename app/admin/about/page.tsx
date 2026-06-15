import { prisma } from "@/lib/prisma";
import { AboutForm } from "./AboutForm";

export const dynamic = 'force-dynamic';

export default async function AboutAdminPage() {
  const data = await prisma.aboutContent.findFirst();

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Edit About Section</h1>
      <AboutForm initialData={data} />
    </div>
  );
}
