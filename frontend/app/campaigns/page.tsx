"use client";

import { useEffect, useState } from "react";
import { getCampaigns, getTemplates, createCampaign, deleteCampaign } from "@/lib/api";
import { Mail, Plus, Trash2 } from "lucide-react";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [templates, setTemplates] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "Demo Outreach", template_id: "", sender_name: "Assistant", sender_email: "noreply@demo.com" });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [c, t] = await Promise.all([getCampaigns(), getTemplates()]);
      setCampaigns(Array.isArray(c) ? c : []);
      setTemplates(Array.isArray(t) ? t : []);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleAddCampaign = async (e: any) => {
    e.preventDefault();
    if (!form.name || !form.template_id || !form.sender_email) return;
    try {
      await createCampaign(form);
      setForm({ name: "", template_id: "", sender_name: "", sender_email: "" });
      loadData();
    } catch (error) {
      alert("Failed to create campaign.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this campaign?")) {
      await deleteCampaign(id);
      loadData();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Campaigns</h1>
          <p className="text-white/60">View all configured email campaigns.</p>
        </div>
      </header>

      {/* Add Campaign Form */}
      <form onSubmit={handleAddCampaign} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input 
            type="text" placeholder="Campaign Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-indigo-500/50 transition-colors"
          />
          <select 
            value={form.template_id} onChange={e => setForm({...form, template_id: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-indigo-500/50 transition-colors"
          >
            <option value="" className="bg-slate-900">Select Template</option>
            {templates.map(t => <option key={t.id} value={t.id} className="bg-slate-900">{t.name}</option>)}
          </select>
          <input 
            type="text" placeholder="Sender Name" value={form.sender_name} onChange={e => setForm({...form, sender_name: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-indigo-500/50 transition-colors"
          />
          <input 
            type="email" placeholder="Sender Email" value={form.sender_email} onChange={e => setForm({...form, sender_email: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-indigo-500/50 transition-colors"
          />
        </div>
        <button type="submit" className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
          <Plus className="w-4 h-4" /> Create Campaign
        </button>
      </form>

      <div className="grid gap-4">
        {campaigns.length > 0 ? (
          campaigns.map((campaign) => (
            <div key={campaign.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex justify-between items-center group hover:bg-white/10 transition-all duration-300">
              <div className="flex gap-4 items-center">
                 <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <Mail className="w-6 h-6 text-indigo-400" />
                 </div>
                 <div className="flex-1">
                  <h2 className="text-xl font-semibold text-white">
                    {campaign.name || "Unnamed Campaign"}
                  </h2>
                  <p className="text-white/50 text-sm">
                    Sender: {campaign.sender_name} ({campaign.sender_email})
                  </p>
                 </div>
               </div>
               <button onClick={() => handleDelete(campaign.id)} className="w-10 h-10 rounded-lg flex items-center justify-center text-rose-400 hover:bg-rose-500/20 border border-transparent hover:border-rose-500/30 transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
               </button>
            </div>
          ))
        ) : (
          <div className="p-12 text-center border border-white/10 border-dashed rounded-2xl bg-white/5">
             <p className="text-white/50">No campaigns found. Go to Dashboard to create a demo campaign.</p>
          </div>
        )}
      </div>
    </div>
  );
}