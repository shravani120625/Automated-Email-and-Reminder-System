"use client";

import { useState, useEffect } from "react";
import { createCampaign, createContact, createTemplate, createReminder, getContacts, getTemplates, getCampaigns, getReminders, getMessages, setupFullDemo } from "@/lib/api";
import { PlusCircle, Save, Mail, Calendar, UserPlus, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, LineChart, Line, CartesianGrid } from "recharts";

export default function DashboardPage() {
  const [status, setStatus] = useState<string>("");
  const [stats, setStats] = useState({ contacts: 0, templates: 0, campaigns: 0, reminders: 0 });
  const [chartData, setChartData] = useState<any[]>([]);
  const [trendData, setTrendData] = useState<any[]>([]);

  const loadStats = async () => {
    try {
      const [c, t, camp, r, msgs] = await Promise.all([getContacts(), getTemplates(), getCampaigns(), getReminders(), getMessages()]);
      setStats({ contacts: c.length, templates: t.length, campaigns: camp.length, reminders: r.length });
      
      // Compute Chart Data
      const counts = { sent: 0, failed: 0, scheduled: 0 };
      (Array.isArray(msgs) ? msgs : []).forEach((m: any) => {
         if (counts[m.status] !== undefined) counts[m.status]++;
      });
      
      setChartData([
        { name: "Scheduled", value: counts.scheduled, color: "#8b5cf6" }, // Violet
        { name: "Sent", value: counts.sent, color: "#10b981" }, // Emerald
        { name: "Failed", value: counts.failed, color: "#f43f5e" } // Rose
      ]);

      // Generate Simulated Trend Data
      setTrendData([
        { day: 'Mon', count: Math.floor(Math.random() * 20) + 10 },
        { day: 'Tue', count: Math.floor(Math.random() * 20) + 15 },
        { day: 'Wed', count: Math.floor(Math.random() * 20) + 12 },
        { day: 'Thu', count: Math.floor(Math.random() * 20) + 25 },
        { day: 'Fri', count: Math.floor(Math.random() * 20) + 18 },
        { day: 'Sat', count: Math.floor(Math.random() * 20) + 5 },
        { day: 'Sun', count: Math.floor(Math.random() * 20) + 8 },
      ]);

    } catch (e) {
      console.error("Failed to load stats", e);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  async function createDemo() {
    try {
      setStatus("Generating Comprehensive Demo Data...");
      await setupFullDemo();
      setStatus("✅ Full Demo Data Generated! Charts updating...");
      await loadStats();
      setTimeout(() => setStatus(""), 3000);
    } catch (e) {
      console.error(e);
      setStatus("❌ Error creating demo. Check console.");
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Overview Dashboard</h1>
          <p className="text-white/60">Monitor and manage your email automation workflows.</p>
        </div>
        <button 
          onClick={createDemo}
          className="group relative px-6 py-3 bg-white text-indigo-900 font-semibold rounded-xl hover:bg-indigo-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center gap-2 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]" />
          <PlusCircle className="w-5 h-5" />
          <span>Quick Setup Demo</span>
        </button>
      </header>

      {status && (
        <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-200 backdrop-blur-md flex items-center gap-3 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          {status}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Contacts", value: stats.contacts, icon: UserPlus, color: "from-blue-500 to-cyan-400" },
          { label: "Templates", value: stats.templates, icon: FileText, color: "from-fuchsia-500 to-purple-500" },
          { label: "Campaigns", value: stats.campaigns, icon: Mail, color: "from-emerald-400 to-teal-500" },
          { label: "Active Reminders", value: stats.reminders, icon: Calendar, color: "from-orange-400 to-rose-400" },
        ].map((stat, i) => (
          <div key={i} className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden group hover:bg-white/10 transition-all duration-300">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity`} />
            <div className="relative z-10 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                <stat.icon className="w-6 h-6 text-white/80" />
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-white/50">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Bar Chart */}
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
          <h2 className="text-lg font-bold text-white mb-6">Delivery Statistics</h2>
          <div className="h-64 w-full">
            {chartData.length > 0 && chartData.some(d => d.value > 0) ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#1e1e2d', border: 'none', borderRadius: '8px', color: 'white' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/40">
                No activity data available yet.
              </div>
            )}
          </div>
        </div>

        {/* Breakdown Pie Chart */}
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col">
          <h2 className="text-lg font-bold text-white mb-6">Activity Breakdown</h2>
          <div className="h-64 w-full relative">
            {chartData.length > 0 && chartData.some(d => d.value > 0) ? (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e1e2d', border: 'none', borderRadius: '8px', color: 'white' }} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center Total Count */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-bold text-white">
                    {chartData.reduce((acc, curr) => acc + curr.value, 0)}
                  </span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-medium">Total</span>
                </div>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/40">
                No activity data available.
              </div>
            )}
          </div>
          <div className="flex justify-center gap-6 mt-2">
            {chartData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-white/60">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Trend Chart */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-md mt-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-white">System Pulse</h2>
            <p className="text-white/40 text-sm">7-day activity engagement trend.</p>
          </div>
          <div className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20">
            LIVE TREND
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="day" stroke="#ffffff30" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
              <YAxis stroke="#ffffff30" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e1e2d', border: 'none', borderRadius: '12px', color: 'white', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                itemStyle={{ color: '#818cf8' }}
              />
              <Line 
                type="monotone" 
                dataKey="count" 
                stroke="#818cf8" 
                strokeWidth={4} 
                dot={{ fill: '#818cf8', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 8, strokeWidth: 0 }}
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <h2 className="text-xl font-bold text-white mb-4 relative z-10">Email Reminders</h2>
          <p className="text-indigo-200 mb-6 relative z-10 leading-relaxed">
            Set up automatic email reminders that send on specific dates or repeat on a regular schedule.
          </p>
          <a href="/reminders" className="relative z-10 px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2 text-sm shadow-lg shadow-indigo-500/25">
            <Calendar className="w-4 h-4" /> Go to Reminders
          </a>
        </div>

        <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-900/40 to-teal-900/40 border border-emerald-500/20 backdrop-blur-xl relative overflow-hidden group">
           <div className="absolute right-[-10%] bottom-[-20%] w-64 h-64 bg-emerald-500/20 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-700" />
           <h2 className="text-xl font-bold text-white mb-4 relative z-10">Email Templates</h2>
           <p className="text-emerald-200 mb-6 relative z-10 leading-relaxed">
             Create reusable email designs. Use placeholders like {"{{name}}"} to automatically insert your contact's information when the email is sent.
           </p>
           <a href="/templates" className="relative z-10 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2 text-sm shadow-lg shadow-emerald-500/25">
             <FileText className="w-4 h-4" /> View Templates
           </a>
        </div>
      </div>
    </div>
  );
}