"use client";

import { markMessageRead, deleteMessage } from "@/app/action/contact";
import { Button } from "@/components/ui/button";
import { Check, Trash2, MailOpen, Mail } from "lucide-react";

export function MessagesManager({ initialData }: { initialData: any[] }) {
  
  async function handleMarkRead(id: string) {
    try {
      await markMessageRead(id);
    } catch (error) {
      console.error(error);
      alert("Failed to mark as read");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this message?")) return;
    try {
      await deleteMessage(id);
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  }

  return (
    <div className="space-y-4">
      {initialData.map((msg) => (
        <div key={msg.id} className={`p-6 rounded-2xl border shadow-sm transition-colors ${msg.isRead ? 'bg-white dark:bg-gray-900 border-border' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'}`}>
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start">
            <div className="space-y-2 flex-grow">
              <div className="flex items-center gap-3">
                {msg.isRead ? <MailOpen className="w-5 h-5 text-gray-400" /> : <Mail className="w-5 h-5 text-blue-500" />}
                <h3 className="text-lg font-bold">{msg.subject}</h3>
                {!msg.isRead && <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">NEW</span>}
              </div>
              <div className="text-sm font-medium">
                From: {msg.name} &lt;<a href={`mailto:${msg.email}`} className="text-primary hover:underline">{msg.email}</a>&gt;
              </div>
              <div className="text-xs text-muted-foreground">
                Received: {new Date(msg.createdAt).toLocaleString()}
              </div>
              <div className="pt-4 mt-4 border-t border-border/50 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {msg.message}
              </div>
            </div>
            
            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
              {!msg.isRead && (
                <Button variant="outline" size="sm" onClick={() => handleMarkRead(msg.id)} className="flex-1 sm:flex-none">
                  <Check className="w-4 h-4 mr-2" /> Mark Read
                </Button>
              )}
              <Button variant="destructive" size="sm" onClick={() => handleDelete(msg.id)} className="flex-1 sm:flex-none">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}
      
      {initialData.length === 0 && (
        <div className="text-center p-12 bg-white dark:bg-gray-900 rounded-2xl border border-border">
          <MailOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">No messages yet.</p>
        </div>
      )}
    </div>
  );
}
