"use client";

import { useEffect, useState } from "react";
import { getTemplates, createTemplate, deleteTemplate } from "@/lib/api";
import { FileText, Plus, Trash2 } from "lucide-react";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [form, setForm] = useState({ 
    name: "Project Sync Reminder", 
    subject: "Reminder: Our Sync is starting soon!", 
    body_md: "Hi {{name}},\n\nJust a quick note that our project sync is scheduled to start in 15 minutes. See you there!\n\nBest,\nAutomation Team" 
  });

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const data = await getTemplates();
      setTemplates(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading templates:", error);
      setTemplates([]);
    }
  };

  const handleAddTemplate = async (e: any) => {
    e.preventDefault();
    if (!form.name || !form.subject || !form.body_md) return;
    try {
      await createTemplate(form);
      setForm({ name: "", subject: "", body_md: "" });
      loadTemplates();
    } catch (error) {
      alert("Failed to create template.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this template?")) {
      await deleteTemplate(id);
      loadTemplates();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Email Templates</h1>
          <p className="text-white/60">Manage all your saved email templates.</p>
        </div>
      </header>

      {/* Add Template Form */}
      <form onSubmit={handleAddTemplate} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <input 
            type="text" placeholder="Template Name (e.g. Welcome Email)" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-colors"
          />
          <input 
            type="text" placeholder="Email Subject" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
            className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-colors"
          />
        </div>
        <textarea 
          placeholder="Email Body (Markdown supported, use {{name}} for personalization)" 
          value={form.body_md} onChange={e => setForm({...form, body_md: e.target.value})}
          className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-colors h-24"
        />
        <button type="submit" className="px-6 py-2.5 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20">
          <Plus className="w-4 h-4" /> Save Template
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {templates.length > 0 ? (
          templates.map((template) => (
            <div key={template.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-start gap-4 group hover:bg-white/10 transition-all duration-300">
               <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 flex-shrink-0">
                  <FileText className="w-6 h-6 text-purple-400" />
               </div>
               <div className="flex-1">
                <h2 className="text-lg font-semibold text-white">
                  {template.name}
                </h2>
                <p className="text-white/70 text-sm mt-1">
                  Subject: {template.subject}
                </p>
                <div className="mt-3 p-3 bg-black/20 rounded-lg text-xs text-white/50 font-mono whitespace-pre-wrap">
                  {template.body_md}
                </div>
               </div>
               <button onClick={() => handleDelete(template.id)} className="w-10 h-10 rounded-lg flex items-center justify-center text-rose-400 hover:bg-rose-500/20 border border-transparent hover:border-rose-500/30 transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
               </button>
            </div>
          ))
        ) : (
          <div className="p-12 text-center border border-white/10 border-dashed rounded-2xl bg-white/5 col-span-2">
             <p className="text-white/50">No templates found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
