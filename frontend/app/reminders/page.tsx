"use client";

import { useEffect, useState } from "react";
import { getReminders, getContacts, getCampaigns, createReminder, deleteReminder } from "@/lib/api";
import { Calendar, Plus, Trash2 } from "lucide-react";

export default function RemindersPage() {
  const [reminders, setReminders] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [form, setForm] = useState({ 
    title: "Weekly Update", 
    contact_id: "", 
    campaign_id: "", 
    start_at_utc: new Date().toISOString().slice(0, 16), 
    rrule: "FREQ=WEEKLY;BYDAY=MO" 
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [r, c, camp] = await Promise.all([getReminders(), getContacts(), getCampaigns()]);
      setReminders(Array.isArray(r) ? r : []);
      setContacts(Array.isArray(c) ? c : []);
      setCampaigns(Array.isArray(camp) ? camp : []);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleAddReminder = async (e: any) => {
    e.preventDefault();
    if (!form.title || !form.contact_id || !form.campaign_id || !form.start_at_utc) return;
    try {
      await createReminder(form);
      setForm({ title: "", contact_id: "", campaign_id: "", start_at_utc: "", rrule: "" });
      loadData();
    } catch (error) {
      alert("Failed to schedule reminder.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this reminder?")) {
      await deleteReminder(id);
      loadData();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Reminders & Schedule</h1>
          <p className="text-white/60">View all scheduled email tasks.</p>
        </div>
      </header>

      {/* Add Reminder Form */}
      <form onSubmit={handleAddReminder} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input 
            type="text" placeholder="Reminder Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-orange-500/50 transition-colors"
          />
          <input 
            type="datetime-local" value={form.start_at_utc} onChange={e => setForm({...form, start_at_utc: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-orange-500/50 transition-colors"
          />
          <select 
            value={form.contact_id} onChange={e => setForm({...form, contact_id: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-orange-500/50 transition-colors"
          >
            <option value="" className="bg-slate-900">Select Contact</option>
            {contacts.map(c => <option key={c.id} value={c.id} className="bg-slate-900">{c.name}</option>)}
          </select>
          <select 
            value={form.campaign_id} onChange={e => setForm({...form, campaign_id: e.target.value})}
            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-orange-500/50 transition-colors"
          >
            <option value="" className="bg-slate-900">Select Campaign</option>
            {campaigns.map(c => <option key={c.id} value={c.id} className="bg-slate-900">{c.name}</option>)}
          </select>
        </div>
        <input 
          type="text" placeholder="Recurrence Rule (Optional, e.g. FREQ=DAILY)" value={form.rrule} onChange={e => setForm({...form, rrule: e.target.value})}
          className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-orange-500/50 transition-colors"
        />
        <button type="submit" className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20">
          <Plus className="w-4 h-4" /> Schedule Reminder
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {reminders.length > 0 ? (
          reminders.map((reminder) => (
            <div key={reminder.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-4 group hover:bg-white/10 transition-all duration-300">
               <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center border border-orange-500/30 flex-shrink-0">
                  <Calendar className="w-6 h-6 text-orange-400" />
               </div>
               <div className="flex-1">
                <h2 className="text-lg font-semibold text-white">
                  {reminder.title}
                </h2>
                <p className="text-white/50 text-sm mt-1">
                  Start Time: {new Date(reminder.start_at_utc).toLocaleString()}
                </p>
                {reminder.rrule && (
                   <p className="text-pink-300 text-xs mt-1 font-mono">
                     Rules: {reminder.rrule}
                   </p>
                )}
               </div>
               <button onClick={() => handleDelete(reminder.id)} className="w-10 h-10 rounded-lg flex items-center justify-center text-rose-400 hover:bg-rose-500/20 border border-transparent hover:border-rose-500/30 transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
               </button>
            </div>
          ))
        ) : (
          <div className="p-12 text-center border border-white/10 border-dashed rounded-2xl bg-white/5 col-span-2">
             <p className="text-white/50">No reminders found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
