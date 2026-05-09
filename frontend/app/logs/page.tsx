"use client";

import { useEffect, useState } from "react";
import { getMessages, clearMessages } from "@/lib/api";
import { Activity, CheckCircle2, XCircle, Clock, Trash2 } from "lucide-react";

export default function LogsPage() {
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const data = await getMessages();
      setMessages(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading messages:", error);
      setMessages([]);
    }
  };

  const handleClear = async () => {
    if (confirm("Are you sure you want to clear all activity logs?")) {
      await clearMessages();
      setMessages([]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Activity Logs</h1>
          <p className="text-white/60">Monitor scheduled, sent, and failed email dispatches.</p>
        </div>
        {messages.length > 0 && (
          <button 
            onClick={handleClear}
            className="px-4 py-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg flex items-center gap-2 transition-colors text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" /> Clear Logs
          </button>
        )}
      </header>

      {/* Instructional Banner */}
      <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex flex-col gap-2">
        <h3 className="text-indigo-300 font-semibold flex items-center gap-2">
          <Activity className="w-4 h-4" /> How this works
        </h3>
        <p className="text-sm text-indigo-200/70 leading-relaxed">
          The background worker calculates when an email needs to be sent and creates a log here. 
          <br/>• <b>SCHEDULED:</b> Queued and waiting for the right time. 
          <br/>• <b>SENT:</b> Successfully dispatched. 
          <br/>• <b>FAILED:</b> Encountered an error (e.g. invalid email).
        </p>
        <p className="text-xs text-indigo-300/50 mt-1">
          <em>Note: If no real SMTP credentials are provided, the system defaults to <strong>[DRY-RUN] mode</strong>. It marks the email as SENT here, but only prints the output safely to your terminal.</em>
        </p>
      </div>

      <div className="grid gap-4">
        {messages.length > 0 ? (
          messages.reverse().map((msg) => (
            <div key={msg.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex justify-between items-center group hover:bg-white/10 transition-all duration-300">
              <div className="flex gap-4 items-center">
                 <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                   msg.status === 'sent' ? 'bg-emerald-500/20 border-emerald-500/30' : 
                   msg.status === 'failed' ? 'bg-rose-500/20 border-rose-500/30' : 
                   'bg-blue-500/20 border-blue-500/30'
                 }`}>
                    {msg.status === 'sent' ? <CheckCircle2 className="w-6 h-6 text-emerald-400" /> :
                     msg.status === 'failed' ? <XCircle className="w-6 h-6 text-rose-400" /> :
                     <Clock className="w-6 h-6 text-blue-400" />}
                 </div>
                 <div>
                  <h2 className="text-lg font-semibold text-white">
                    Status: <span className="uppercase tracking-wider text-sm">{msg.status}</span>
                  </h2>
                  <p className="text-white/50 text-sm">
                    Scheduled for: {new Date(msg.scheduled_at_utc).toLocaleString()}
                  </p>
                  {msg.error && (
                    <p className="text-rose-400 text-sm mt-1 bg-rose-500/10 p-2 rounded border border-rose-500/20">
                      Error: {msg.error}
                    </p>
                  )}
                 </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center border border-white/10 border-dashed rounded-2xl bg-white/5">
             <div className="flex justify-center mb-4"><Activity className="w-8 h-8 text-white/30" /></div>
             <p className="text-white/50">No activity logs found. Create a campaign to start sending!</p>
          </div>
        )}
      </div>
    </div>
  );
}
