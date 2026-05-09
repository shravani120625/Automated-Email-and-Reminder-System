"use client";

import { useEffect, useState } from "react";
import { getContacts, createContact, deleteContact } from "@/lib/api";
import { Users, Plus, Trash2 } from "lucide-react";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "Jane Doe", email: "jane@demo.com" });

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading contacts:", error);
      setContacts([]);
    }
  };

  const handleAddContact = async (e: any) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    try {
      await createContact({ name: form.name, email: form.email, timezone: "Asia/Kolkata" });
      setForm({ name: "", email: "" });
      loadContacts();
    } catch (error) {
      alert("Failed to add contact. Email might already exist.");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this contact?")) {
      await deleteContact(id);
      loadContacts();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Contacts Directory</h1>
          <p className="text-white/60">Manage all your recipients.</p>
        </div>
      </header>

      {/* Add Contact Form */}
      <form onSubmit={handleAddContact} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row gap-4 items-center">
        <input 
          type="text" placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
          className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-emerald-500/50 transition-colors w-full"
        />
        <input 
          type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
          className="flex-1 bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 outline-none focus:border-emerald-500/50 transition-colors w-full"
        />
        <button type="submit" className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors flex items-center gap-2 w-full md:w-auto shadow-lg shadow-emerald-500/20">
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <div key={contact.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-4 group hover:bg-white/10 transition-all duration-300">
               <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <span className="text-emerald-400 font-bold">{contact.name?.[0]?.toUpperCase()}</span>
               </div>
               <div className="flex-1">
                <h2 className="text-lg font-semibold text-white">
                  {contact.name}
                </h2>
                <p className="text-white/50 text-sm">
                  {contact.email} • {contact.timezone}
                </p>
               </div>
               <button onClick={() => handleDelete(contact.id)} className="w-10 h-10 rounded-lg flex items-center justify-center text-rose-400 hover:bg-rose-500/20 border border-transparent hover:border-rose-500/30 transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
               </button>
            </div>
          ))
        ) : (
          <div className="p-12 text-center border border-white/10 border-dashed rounded-2xl bg-white/5 col-span-2">
             <p className="text-white/50">No contacts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}