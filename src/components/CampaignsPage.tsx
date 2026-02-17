import { useState, useEffect } from "react";
import { Plus, Play, Pause, MoreHorizontal, Users, Phone, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Save } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'completed';
  totalClients: number;
  calledClients: number;
  successfulCalls: number;
  scriptName: string;
  createdAt: string;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Январская кампания B2B',
    status: 'active',
    totalClients: 500,
    calledClients: 247,
    successfulCalls: 45,
    scriptName: 'Основной скрипт продаж',
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Ретаргет декабрь',
    status: 'paused',
    totalClients: 150,
    calledClients: 89,
    successfulCalls: 23,
    scriptName: 'Скрипт для повторного звонка',
    createdAt: '2024-01-05',
  },
  {
    id: '3',
    name: 'Новые лиды из рекламы',
    status: 'completed',
    totalClients: 200,
    calledClients: 200,
    successfulCalls: 52,
    scriptName: 'Основной скрипт продаж',
    createdAt: '2024-01-01',
  },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  active: { label: 'Активна', className: 'bg-success/20 text-success' },
  paused: { label: 'Пауза', className: 'bg-warning/20 text-warning' },
  completed: { label: 'Завершена', className: 'bg-muted text-muted-foreground' },
};

export function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    const saved = localStorage.getItem('callai_campaigns');
    return saved ? JSON.parse(saved) : mockCampaigns;
  });

  const [isAdding, setIsAdding] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    scriptName: 'Основной скрипт продаж',
    totalClients: 0
  });

  useEffect(() => {
    localStorage.setItem('callai_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  const handleSave = () => {
    if (!newCampaign.name || newCampaign.totalClients <= 0) {
      toast.error("Заполните название и количество клиентов");
      return;
    }
    const campaign: Campaign = {
      id: Date.now().toString(),
      name: newCampaign.name,
      status: 'active',
      totalClients: newCampaign.totalClients,
      calledClients: 0,
      successfulCalls: 0,
      scriptName: newCampaign.scriptName,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCampaigns(prev => [campaign, ...prev]);
    setIsAdding(false);
    setNewCampaign({ name: '', scriptName: 'Основной скрипт продаж', totalClients: 0 });
    toast.success("Кампания создана", {
      description: `Кампания "${campaign.name}" готова к запуску`
    });
  };

  return (
    <div className="p-4 space-y-4 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black tracking-tight text-white mb-0.5 uppercase">
            Управление <span className="text-gradient">Кампаниями</span>
          </h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest italic">Performance & Growth</p>
        </div>
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="rounded-xl h-10 px-6 gradient-primary shadow-glow-primary hover:scale-105 transition-all duration-300 font-bold uppercase tracking-widest text-xs group">
              <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
              Создать кампанию
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0f172a] border-white/10 text-white sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Параметры кампании</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="camp-name">Название кампании</Label>
                <Input
                  id="camp-name"
                  value={newCampaign.name}
                  onChange={e => setNewCampaign(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Напр: Активные продажи Февраль"
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="camp-script">Скрипт</Label>
                <Select value={newCampaign.scriptName} onValueChange={v => setNewCampaign(prev => ({ ...prev, scriptName: v }))}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1e293b] border-white/10 text-white">
                    <SelectItem value="Основной скрипт продаж">Основной скрипт продаж</SelectItem>
                    <SelectItem value="Скрипт для повторного звонка">Скрипт для повторного звонка</SelectItem>
                    <SelectItem value="Холодный обзвон B2B">Холодный обзвон B2B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="camp-targets">Количество клиентов</Label>
                <Input
                  id="camp-targets"
                  type="number"
                  value={newCampaign.totalClients}
                  onChange={e => setNewCampaign(prev => ({ ...prev, totalClients: parseInt(e.target.value) || 0 }))}
                  className="bg-white/5 border-white/10"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSave} className="gradient-primary w-full">
                <Save className="w-4 h-4 mr-2" /> Сохранить и запустить
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {campaigns.map((campaign) => {
          const progress = (campaign.calledClients / campaign.totalClients) * 100;
          const successRate = campaign.calledClients > 0
            ? ((campaign.successfulCalls / campaign.calledClients) * 100).toFixed(1)
            : 0;

          return (
            <div
              key={campaign.id}
              className="glass rounded-xl p-4 hover:shadow-glow transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="min-w-0 flex-1">
                  <h3 className="font-black text-sm text-white uppercase tracking-tight truncate">{campaign.name}</h3>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-bold uppercase truncate">{campaign.scriptName}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className={cn(
                    "px-1.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest",
                    statusConfig[campaign.status].className
                  )}>
                    {statusConfig[campaign.status].label}
                  </span>
                  <Button variant="ghost" size="icon" className="w-7 h-7" onClick={() => toast.info(`Настройки кампании: ${campaign.name}`)}>
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[10px] mb-1.5">
                    <span className="text-slate-500 font-black uppercase tracking-widest font-black">Прогресс</span>
                    <span className="text-white font-black">
                      {campaign.calledClients} / {campaign.totalClients}
                    </span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-primary rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <p className="text-base font-black text-white">{campaign.totalClients}</p>
                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Clients</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <p className="text-base font-black text-emerald-400">{campaign.successfulCalls}</p>
                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Succes</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <p className="text-base font-black text-blue-400">{successRate}%</p>
                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Conv.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  {campaign.status === 'active' ? (
                    <Button variant="outline" className="flex-1 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-[10px] font-black uppercase tracking-widest" onClick={() => {
                      setCampaigns(prev => prev.map(c => c.id === campaign.id ? { ...c, status: 'paused' } : c));
                      toast.warning(`Кампания "${campaign.name}" на паузе`);
                    }}>
                      <Pause className="w-3.5 h-3.5 mr-2" />
                      Пауза
                    </Button>
                  ) : campaign.status === 'paused' ? (
                    <Button className="flex-1 rounded-xl gradient-primary text-white text-[10px] font-black uppercase tracking-widest shadow-glow-primary" onClick={() => {
                      setCampaigns(prev => prev.map(c => c.id === campaign.id ? { ...c, status: 'active' } : c));
                      toast.success(`Кампания "${campaign.name}" запущена`);
                    }}>
                      <Play className="w-3.5 h-3.5 mr-2" />
                      Запустить
                    </Button>
                  ) : (
                    <div className="flex-1 text-center py-2 bg-white/5 rounded-xl border border-white/5">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">ЗАВЕРШЕНО</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
