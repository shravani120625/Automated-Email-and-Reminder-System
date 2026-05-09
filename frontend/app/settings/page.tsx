"use client";

import { useState } from "react";
import { Settings, ShieldCheck, Mail, Server, Database, Save, Trash2 } from "lucide-react";

export default function SettingsPage() {
  const [smtp, setSmtp] = useState({
    host: "smtp.gmail.com",
    port: "465",
    user: "user@gmail.com",
    pass: "••••••••••••"
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">System Settings</h1>
        <p className="text-white/60">Configure your automation engine and mailer preferences.</p>
      </header>

      <div className="grid gap-8">
        {/* SMTP Configuration */}
        <section className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
              <Server className="w-5 h-5 text-indigo-400" />
            </div>
            <h2 className="text-xl font-bold text-white">SMTP Configuration</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">SMTP Host</label>
              <input 
                type="text" value={smtp.host} onChange={e => setSmtp({...smtp, host: e.target.value})}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">Port</label>
              <input 
                type="text" value={smtp.port} onChange={e => setSmtp({...smtp, port: e.target.value})}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">Username</label>
              <input 
                type="text" value={smtp.user} onChange={e => setSmtp({...smtp, user: e.target.value})}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">App Password</label>
              <input 
                type="password" value={smtp.pass} onChange={e => setSmtp({...smtp, pass: e.target.value})}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
          </div>
          
          <button className="mt-8 px-8 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </section>

        {/* System Health */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <h3 className="font-bold text-white">Automation Engine</h3>
            </div>
            <p className="text-sm text-emerald-100/60 mb-4">Worker status: <span className="text-emerald-400 font-bold">Online & Ticking</span></p>
            <div className="w-full h-1 bg-emerald-500/20 rounded-full overflow-hidden">
               <div className="w-full h-full bg-emerald-400 animate-[shimmer_2s_infinite]" />
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-amber-500/5 border border-amber-500/10 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-amber-400" />
              <h3 className="font-bold text-white">Database Reset</h3>
            </div>
            <p className="text-sm text-amber-100/60 mb-4">Wipe all contacts, campaigns, and reminders.</p>
            <button className="px-4 py-2 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20 rounded-lg text-xs font-bold transition-all flex items-center gap-2">
               <Trash2 className="w-4 h-4" /> Reset Factory Settings
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
