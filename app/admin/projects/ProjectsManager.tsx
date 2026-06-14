"use client";

import { useState } from "react";
import { createProject, updateProject, deleteProject } from "@/app/action/projects";
import { Button } from "@/components/ui/button";
import { Loader2, Pencil, Trash2 } from "lucide-react";

export function ProjectsManager({ initialData }: { initialData: any[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const defaultForm = {
    title: "",
    description: "",
    iconName: "Image",
    tags: "",
    imageBg: "bg-blue-200 dark:bg-blue-900/40",
    projectUrl: "",
    isLinkEnabled: false,
    order: 1,
    isPublished: true,
  };
  
  const [formData, setFormData] = useState(defaultForm);

  function handleEdit(project: any) {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      iconName: project.iconName || "",
      tags: project.tags.join(", "),
      imageBg: project.imageBg || "",
      projectUrl: project.projectUrl || "",
      isLinkEnabled: project.isLinkEnabled || false,
      order: project.order,
      isPublished: project.isPublished,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const dataToSave = {
      ...formData,
      tags: formData.tags.split(",").map((t: string) => t.trim()).filter(Boolean),
      order: Number(formData.order),
    };

    try {
      if (editingId) {
        await updateProject(editingId, dataToSave);
      } else {
        await createProject(dataToSave);
      }
      setEditingId(null);
      setFormData(defaultForm);
    } catch (error) {
      console.error(error);
      alert("Failed to save project");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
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
          <h2 className="text-xl font-bold mb-6">{editingId ? "Edit Project" : "Add New Project"}</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input 
                required 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea 
                required 
                rows={3}
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Lucide Icon Name</label>
              <input 
                value={formData.iconName}
                onChange={e => setFormData({...formData, iconName: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                placeholder="e.g. Landmark"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
              <input 
                value={formData.tags}
                onChange={e => setFormData({...formData, tags: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                placeholder="React, Node.js, Next.js"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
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
              <div>
                <label className="block text-sm font-medium mb-1">Published</label>
                <div className="flex items-center h-10">
                  <input 
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={e => setFormData({...formData, isPublished: e.target.checked})}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Project Link (URL)</label>
              <input 
                value={formData.projectUrl}
                onChange={e => setFormData({...formData, projectUrl: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                placeholder="https://example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Enable Link?</label>
              <div className="flex items-center h-10">
                <input 
                  type="checkbox"
                  checked={formData.isLinkEnabled}
                  onChange={e => setFormData({...formData, isLinkEnabled: e.target.checked})}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="ml-2 text-sm text-muted-foreground">Make the project card clickable</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Image Background Classes</label>
              <input 
                value={formData.imageBg}
                onChange={e => setFormData({...formData, imageBg: e.target.value})}
                className="w-full px-3 py-2 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                placeholder="bg-blue-200 dark:bg-blue-900/40"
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
        {initialData.map((project) => (
          <div key={project.id} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-border shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-lg font-bold">{project.title}</h3>
                {!project.isPublished && (
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500">Draft</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{project.description}</p>
              <div className="text-xs text-muted-foreground">Order: {project.order} • Icon: {project.iconName}</div>
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" onClick={() => handleEdit(project)}>
                <Pencil className="w-4 h-4 mr-2" /> Edit
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(project.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
        {initialData.length === 0 && (
          <div className="text-center p-12 bg-white dark:bg-gray-900 rounded-2xl border border-border">
            <p className="text-muted-foreground">No projects found. Add one to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
