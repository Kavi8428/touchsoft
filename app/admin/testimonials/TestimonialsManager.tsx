"use client";

import { useState } from "react";
import { createTestimonial, updateTestimonial, deleteTestimonial } from "@/app/action/testimonials";
import { Button } from "@/components/ui/button";
import { Loader2, Pencil, Trash2 } from "lucide-react";

export function TestimonialsManager({ initialData }: { initialData: any[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const defaultForm = {
    quote: "",
    name: "",
    role: "",
    initials: "",
    bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    order: 1,
  };
  
  const [formData, setFormData] = useState(defaultForm);

  function handleEdit(testimonial: any) {
    setEditingId(testimonial.id);
    setFormData({
      quote: testimonial.quote,
      name: testimonial.name,
      role: testimonial.role,
      initials: testimonial.initials,
      bgColor: testimonial.bgColor || "",
      order: testimonial.order,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const dataToSave = {
      ...formData,
      order: Number(formData.order),
    };

    try {
      if (editingId) {
        await updateTestimonial(editingId, dataToSave);
      } else {
        await createTestimonial(dataToSave);
      }
      setEditingId(null);
      setFormData(defaultForm);
    } catch (error) {
      console.error(error);
      alert("Failed to save testimonial");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      await deleteTestimonial(id);
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form Area */}
      <div className="lg:col-span-1">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-border shadow-sm sticky top-8">
          <h2 className="text-xl font-bold mb-6">{editingId ? "Edit Testimonial" : "Add New Testimonial"}</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Quote</label>
              <textarea 
                required 
                rows={4}
                value={formData.quote}
                onChange={e => setFormData({...formData, quote: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none resize-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Client Name</label>
              <input 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Client Role / Company</label>
              <input 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                placeholder="CEO, FinCorp"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Initials</label>
                <input 
                  required
                  value={formData.initials}
                  onChange={e => setFormData({...formData, initials: e.target.value})}
                  className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                  maxLength={3}
                  placeholder="AS"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Order</label>
                <input 
                  type="number"
                  required 
                  value={formData.order}
                  onChange={e => setFormData({...formData, order: parseInt(e.target.value) || 0})}
                  className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Avatar Background Classes</label>
              <input 
                value={formData.bgColor}
                onChange={e => setFormData({...formData, bgColor: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                placeholder="bg-blue-100 text-blue-700"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (editingId ? "Update" : "Create")}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={() => { setEditingId(null); setFormData(defaultForm); }}>
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* List Area */}
      <div className="lg:col-span-2 space-y-4">
        {initialData.map((t) => (
          <div key={t.id} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-border shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center font-bold text-lg ${t.bgColor}`}>
                {t.initials}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-bold">{t.name}</h3>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-2">{t.role}</p>
                <p className="text-sm italic text-muted-foreground line-clamp-2">"{t.quote}"</p>
                <div className="text-xs text-muted-foreground mt-2">Order: {t.order}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center mt-4 sm:mt-0">
              <Button variant="outline" size="sm" onClick={() => handleEdit(t)}>
                <Pencil className="w-4 h-4 mr-2" /> Edit
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(t.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
        {initialData.length === 0 && (
          <div className="text-center p-12 bg-white dark:bg-gray-900 rounded-2xl border border-border">
            <p className="text-muted-foreground">No testimonials found. Add one to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
