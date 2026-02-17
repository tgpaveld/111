import { Users, Phone, TrendingUp, Activity } from "lucide-react";
import { StatsCard } from "./StatsCard";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";

const stats = [
  {
    title: 'Всего клиентов',
    value: '1,247',
    change: '+12% за неделю',
    changeType: 'positive' as const,
    icon: Users
  },
  {
    title: 'Звонков сегодня',
    value: '89',
    change: '+23 за час',
    changeType: 'positive' as const,
    icon: Phone
  },
  {
    title: 'Конверсия',
    value: '18.5%',
    change: '+2.3% за месяц',
    changeType: 'positive' as const,
    icon: TrendingUp
  },
  {
    title: 'Активные кампании',
    value: '3',
    change: '2 на паузе',
    changeType: 'neutral' as const,
    icon: Activity
  },
];

import { useClients } from "@/hooks/useClients";

const statusLabels: Record<string, { label: string; color: string }> = {
  interested: { label: 'Заинтересован', color: 'text-success' },
  callback: { label: 'Перезвонить', color: 'text-warning' },
  not_interested: { label: 'Не интересует', color: 'text-destructive' },
  called: { label: 'Позвонили', color: 'text-muted-foreground' },
  new: { label: 'Новый', color: 'text-primary' },
  na: { label: 'NA', color: 'text-slate-500' },
  ni: { label: 'NI', color: 'text-destructive/70' },
  cb: { label: 'CB', color: 'text-warning/70' },
  wn: { label: 'WN', color: 'text-orange-500' },
  deposit: { label: 'Deposit', color: 'text-emerald-400' },
};

export function Dashboard({ onTabChange }: { onTabChange?: (tab: string) => void }) {
  const { clients } = useClients();
  const { t } = useLanguage();

  const totalClients = clients.length;
  const calledToday = clients.filter(c => c.status !== 'new' && c.lastCallDate).length; // Simplified check
  const interested = clients.filter(c => c.status === 'interested').length;
  const successRate = totalClients > 0 ? (interested / totalClients) * 100 : 0;

  const dynamicStats = [
    {
      title: t('dashboard.totalClients'), // Changed from totalCalls to totalClients for consistency
      value: totalClients.toString(),
      change: `+ ${calledToday} ${t('common.today') || 'today'} `, // Using calledToday for change
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: t('dashboard.callsToday'),
      value: calledToday.toString(),
      change: `+ 23 ${t('common.perHour') || 'per hour'} `, // Placeholder, could be dynamic
      changeType: 'positive' as const,
      icon: Phone
    },
    {
      title: t('dashboard.successRate'),
      value: `${successRate.toFixed(1)}% `,
      change: `${interested} ${t('common.interested') || 'interested'} `,
      changeType: 'positive' as const,
      icon: TrendingUp
    },
    {
      value: '3',
      change: '2 на паузе',
      changeType: 'neutral' as const,
      icon: Activity
    },
  ];

  const recentCalls = clients
    .filter(c => c.status !== 'new')
    .sort((a, b) => (b.lastCallDate || '').localeCompare(a.lastCallDate || ''))
    .slice(0, 5)
    .map(c => ({
      name: `${c.firstName} ${c.lastName} `,
      status: c.status,
      time: 'Сегодня' // Placeholder for actual time logic
    }));

  // If no calls yet, use some mock ones for UI demo if needed, 
  // but let's stick to real ones for now to show it's working.
  const displayCalls = recentCalls.length > 0 ? recentCalls : [
    { name: t('dashboard.noActivity'), status: 'new', time: '—' }
  ];
  return (
    <div className="p-6 space-y-8 animate-fade-in relative overflow-hidden min-h-screen">
      {/* Background Mesh Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-purple-500/5 blur-[100px] rounded-full -z-10" />

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tighter text-white">
            {t('dashboard.title').split(' ').map((word, i) => (
              i === 1 ? <span key={i} className="text-gradient">{word}</span> : word + ' '
            ))}
          </h1>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
            <p className="text-[9px] uppercase tracking-[0.2em] font-black text-slate-500">
              {t('dashboard.subtitle')}
            </p>
          </div>
        </div>
        <Button
          onClick={() => onTabChange?.('campaigns')}
          className="rounded-xl h-10 px-6 gradient-primary shadow-glow-primary hover:scale-105 active:scale-95 transition-all duration-300 font-black text-xs uppercase tracking-widest group"
        >
          <Phone className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
          БЫСТРЫЙ СТАРТ
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-[2rem] p-6 border-white/10 shadow-premium overflow-hidden relative group">
          <div className="absolute -right-32 -top-32 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

          <div className="flex items-center justify-between mb-6 relative z-10">
            <div>
              <h2 className="text-base font-black uppercase tracking-tight text-white italic">Последние события</h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Contact Stream</p>
            </div>
            <Button
              onClick={() => onTabChange?.('clients')}
              variant="ghost"
              className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 font-black text-[10px] uppercase tracking-widest h-8 rounded-lg"
            >
              Весь список
            </Button>
          </div>

          <div className="space-y-2 relative z-10">
            {recentCalls.map((call, index) => (
              <div
                key={index}
                onClick={() => toast.info(`Детали контакта: ${call.name} `)}
                className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 group/item cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center relative overflow-hidden shadow-inner">
                    <div className="absolute inset-0 gradient-primary opacity-10 group-hover/item:opacity-30 transition-opacity" />
                    <span className="text-sm font-black text-blue-400 z-10">
                      {call.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-black text-xs text-white group-hover/item:text-blue-400 transition-colors uppercase tracking-tight">{call.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn("inline-block w-1.5 h-1.5 rounded-full",
                        call.status === 'callback' ? "bg-warning shadow-[0_0_8px_rgba(234,179,8,0.3)]" :
                          call.status === 'interested' ? "bg-success shadow-[0_0_8px_rgba(16,185,129,0.3)]" : "bg-slate-500"
                      )} />
                      <p className={cn("text-[9px] font-black uppercase tracking-wider", statusLabels[call.status].color)}>
                        {statusLabels[call.status].label}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-white">{call.time}</p>
                  <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-1 font-black">Call Duration: 2m 45s</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[2rem] p-6 border-white/10 shadow-premium flex flex-col items-center justify-between text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />

          <div className="space-y-1">
            <h2 className="text-sm font-black text-white uppercase tracking-tight italic">Аналитика недели</h2>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Precision Metrics</p>
          </div>

          <div className="relative my-8 group-hover:scale-105 transition-transform duration-700">
            <div className="w-40 h-40 rounded-full border-[6px] border-white/5 flex items-center justify-center relative shadow-inner">
              <div className="absolute inset-0 rounded-full border-[6px] border-blue-500 border-t-transparent border-r-transparent -rotate-45 shadow-glow" />
              <div className="text-center z-10">
                <p className="text-4xl font-black text-white tracking-tighter">523</p>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mt-1">SESSIONS</p>
              </div>
              <div className="absolute -bottom-3 bg-[#0f172a] border border-white/10 px-3 py-1 rounded-full shadow-lg">
                <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">↑ 18.5%</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
