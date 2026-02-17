import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
}

export function StatsCard({ title, value, change, changeType = 'neutral', icon: Icon }: StatsCardProps) {
  return (
    <div className="card-premium group/stat relative overflow-hidden">
      {/* Dynamic Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-3xl group-hover/stat:bg-primary/10 transition-all duration-700" />

      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1.5 group-hover/stat:text-slate-400 transition-colors">{title}</p>
          <p className="text-2xl font-black text-white group-hover/stat:scale-105 transition-transform duration-500 origin-left">{value}</p>
          {change && (
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className={cn(
                "w-1 h-1 rounded-full animate-pulse",
                changeType === 'positive' && "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]",
                changeType === 'negative' && "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.5)]",
                changeType === 'neutral' && "bg-slate-500"
              )} />
              <p className={cn(
                "text-[9px] font-black uppercase tracking-wider",
                changeType === 'positive' && "text-emerald-400",
                changeType === 'negative' && "text-rose-400",
                changeType === 'neutral' && "text-slate-500"
              )}>
                {change}
              </p>
            </div>
          )}
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover/stat:bg-primary group-hover/stat:border-primary transition-all duration-500 shadow-lg">
          <Icon className="w-5 h-5 text-primary group-hover/stat:text-white transition-colors duration-500" />
        </div>
      </div>
    </div>
  );
}
