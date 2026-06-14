"use client";

import { useState } from "react";
import { updateHeroContent } from "@/app/action/hero";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function HeroForm({ initialData }: { initialData: any }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      badgeText: formData.get("badgeText") as string,
      heading: formData.get("heading") as string,
      description: formData.get("description") as string,
      button1Text: formData.get("button1Text") as string,
      button2Text: formData.get("button2Text") as string,
    };

    try {
      await updateHeroContent(data);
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
      <div>
        <label className="block text-sm font-medium mb-2">Badge Text</label>
        <input 
          name="badgeText" 
          defaultValue={initialData?.badgeText} 
          required 
          className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Heading</label>
        <input 
          name="heading" 
          defaultValue={initialData?.heading} 
          required 
          className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description</label>
        <textarea 
          name="description" 
          defaultValue={initialData?.description} 
          required 
          rows={4}
          className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Primary Button Text</label>
          <input 
            name="button1Text" 
            defaultValue={initialData?.button1Text} 
            required 
            className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Secondary Button Text</label>
          <input 
            name="button2Text" 
            defaultValue={initialData?.button2Text} 
            required 
            className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
      </div>

      {success && (
        <div className="p-3 bg-green-50 text-green-600 rounded-lg text-sm font-medium">
          Hero section updated successfully!
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full py-6">
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save Changes"}
      </Button>
    </form>
  );
}
