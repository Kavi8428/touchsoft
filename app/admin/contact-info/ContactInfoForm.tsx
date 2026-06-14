"use client";

import { useState } from "react";
import { updateContactInfo } from "@/app/action/contact";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function ContactInfoForm({ initialData }: { initialData: any }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      phone1: formData.get("phone1") as string,
      phone2: formData.get("phone2") as string,
      email1: formData.get("email1") as string,
      email2: formData.get("email2") as string,
      addressLine1: formData.get("addressLine1") as string,
      addressLine2: formData.get("addressLine2") as string,
      workingHours1: formData.get("workingHours1") as string,
      workingHours2: formData.get("workingHours2") as string,
    };

    try {
      await updateContactInfo(data);
      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Failed to update");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-900 p-8 rounded-2xl border border-border shadow-sm">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Phone Numbers</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Primary Phone</label>
            <input 
              name="phone1" 
              defaultValue={initialData?.phone1} 
              required 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Secondary Phone</label>
            <input 
              name="phone2" 
              defaultValue={initialData?.phone2} 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Email Addresses</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Primary Email</label>
            <input 
              name="email1" 
              type="email"
              defaultValue={initialData?.email1} 
              required 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Secondary Email</label>
            <input 
              name="email2" 
              type="email"
              defaultValue={initialData?.email2} 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Address</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Address Line 1</label>
            <input 
              name="addressLine1" 
              defaultValue={initialData?.addressLine1} 
              required 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Address Line 2</label>
            <input 
              name="addressLine2" 
              defaultValue={initialData?.addressLine2} 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Working Hours</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Weekdays</label>
            <input 
              name="workingHours1" 
              defaultValue={initialData?.workingHours1} 
              required 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Weekends</label>
            <input 
              name="workingHours2" 
              defaultValue={initialData?.workingHours2} 
              className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>
      </div>

      {success && (
        <div className="p-3 bg-green-50 text-green-600 rounded-lg text-sm font-medium">
          Contact info updated successfully!
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full py-6 mt-4">
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save Changes"}
      </Button>
    </form>
  );
}
