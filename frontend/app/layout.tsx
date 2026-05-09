import "./globals.css"
import { ReactNode } from "react"
import { LayoutDashboard, Send, Users, Activity, Calendar, FileText, Settings } from "lucide-react"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b0f19] text-white font-sans antialiased selection:bg-indigo-500/30">

        <div className="flex min-h-screen relative overflow-hidden">
          {/* Ambient Background Effects */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/20 blur-[120px] pointer-events-none" />

          {/* Sidebar */}
          <aside className="w-72 bg-white/5 border-r border-white/10 backdrop-blur-xl p-8 flex flex-col z-10 shadow-[4px_0_24px_rgba(0,0,0,0.2)] transition-all duration-300">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Send className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                AutoMail.ai
              </h1>
            </div>

            <nav className="space-y-3 text-sm font-medium flex-1">
              <a href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 transition-all hover:bg-indigo-500/20">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </a>
              <a href="/campaigns" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <Send className="w-4 h-4" />
                Campaigns
              </a>
              <a href="/reminders" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <Calendar className="w-4 h-4" />
                Reminders
              </a>
              <a href="/templates" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <FileText className="w-4 h-4" />
                Templates
              </a>
              <a href="/contacts" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <Users className="w-4 h-4" />
                Contacts
              </a>
              <a href="/logs" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <Activity className="w-4 h-4" />
                Activity Logs
              </a>
              <a href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <Settings className="w-4 h-4" />
                Settings
              </a>
            </nav>

            <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 backdrop-blur-md">
              <p className="text-xs text-white/60 mb-2">System Status</p>
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Worker Active
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 p-10 z-10 overflow-y-auto custom-scrollbar">
            {children}
          </main>

        </div>

      </body>
    </html>
  )
}