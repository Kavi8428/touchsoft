"use client";

import { useState } from "react";
import { updateAboutContent } from "@/app/action/about";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function AboutForm({ initialData }: { initialData: any }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      imagePath: formData.get("imagePath") as string,
      yearsExperience: formData.get("yearsExperience") as string,
      badgeText: formData.get("badgeText") as string,
      heading: formData.get("heading") as string,
      description1: formData.get("description1") as string,
      description2: formData.get("description2") as string,
    };

    try {
      await updateAboutContent(data);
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
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Image Path</label>
          <input 
            name="imagePath" 
            defaultValue={initialData?.imagePath} 
            required 
            className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            placeholder="/image/about-us.png"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Years of Experience</label>
          <input 
            name="yearsExperience" 
            defaultValue={initialData?.yearsExperience} 
            required 
            className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            placeholder="3+"
          />
        </div>
      </div>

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
        <label className="block text-sm font-medium mb-2">Description Paragraph 1</label>
        <textarea 
          name="description1" 
          defaultValue={initialData?.description1} 
          required 
          rows={3}
          className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description Paragraph 2</label>
        <textarea 
          name="description2" 
          defaultValue={initialData?.description2} 
          required 
          rows={3}
          className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none resize-none"
        />
      </div>

      {success && (
        <div className="p-3 bg-green-50 text-green-600 rounded-lg text-sm font-medium">
          About section updated successfully!
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full py-6">
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save Changes"}
      </Button>
    </form>
  );
}
