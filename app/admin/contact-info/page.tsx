import { prisma } from "@/lib/prisma";
import { ContactInfoForm } from "./ContactInfoForm";

export const dynamic = 'force-dynamic';

export default async function ContactInfoAdminPage() {
  const data = await prisma.contactInfo.findFirst();

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Edit Contact Information</h1>
      <ContactInfoForm initialData={data} />
    </div>
  );
}

