import { prisma } from "@/lib/prisma";
import { TestimonialsManager } from "./TestimonialsManager";

export const dynamic = 'force-dynamic';

export default async function TestimonialsAdminPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { order: 'asc' }
  });

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Manage Testimonials</h1>
      <TestimonialsManager initialData={testimonials} />
    </div>
  );
}

