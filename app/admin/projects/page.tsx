import { prisma } from "@/lib/prisma";
import { ProjectsManager } from "./ProjectsManager";

export const dynamic = 'force-dynamic';

export default async function ProjectsAdminPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' }
  });

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Manage Projects</h1>
      <ProjectsManager initialData={projects} />
    </div>
  );
}

