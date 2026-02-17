import {
  LayoutDashboard,
  Users,
  Phone,
  FileText,
  Settings,
  Bot,
  Table2,
  GitBranch,
  Play,
  MessageSquareWarning
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const { t } = useLanguage();

  const menuItems = [
    { id: 'dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
    { id: 'clients', labelKey: 'nav.clients', icon: Users },
    { id: 'campaigns', labelKey: 'nav.campaigns', icon: Phone },
    { id: 'scripts', labelKey: 'nav.scripts', icon: FileText },
    { id: 'script-editor', labelKey: 'nav.flow', icon: GitBranch },
    { id: 'script-test', labelKey: 'nav.tester', icon: Play },
    { id: 'objections', labelKey: 'nav.objections', icon: MessageSquareWarning },
    { id: 'ai-agent', labelKey: 'nav.agents', icon: Bot },
    { id: 'sheets', labelKey: 'nav.sheets', icon: Table2 },
    { id: 'settings', labelKey: 'nav.settings', icon: Settings },
  ];

  return (
    <aside className="w-52 h-screen bg-[#020617]/95 backdrop-blur-3xl border-r border-white/5 flex flex-col z-50 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -left-20 -top-20 w-40 h-40 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="p-6 relative">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow-primary group-hover:scale-110 transition-all duration-500 ease-out">
            <Phone className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-black text-lg tracking-tighter text-white group-hover:text-blue-400 transition-colors leading-none">
              CALL<span className="text-blue-500">AI</span>
            </h1>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-glow" />
              <p className="text-[9px] uppercase tracking-[0.2em] font-black text-blue-500/80">Digital Agent</p>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 overflow-y-auto no-scrollbar">
        <ul className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-[10px] font-black transition-all duration-500 relative group overflow-hidden uppercase tracking-wider",
                    isActive
                      ? "bg-white/5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                      : "text-slate-500 hover:text-white hover:bg-white/[0.03] hover:translate-x-1"
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 gradient-primary shadow-glow animate-fade-in" />
                  )}
                  <Icon className={cn(
                    "w-4 h-4 transition-all duration-500",
                    isActive ? "text-blue-400 scale-110" : "group-hover:text-white group-hover:scale-110"
                  )} />
                  {t(item.labelKey)}
                  {isActive && (
                    <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Neural Node Status */}
      <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/5 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
            <span className="text-[8px] font-black text-white uppercase tracking-widest">Neural Node</span>
          </div>
          <p className="text-[9px] text-slate-400 font-bold leading-relaxed">
            System operational • All clusters synchronized
          </p>
        </div>
      </div>
    </aside>
  );
}
