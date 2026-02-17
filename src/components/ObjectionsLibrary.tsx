import { useState } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  TrendingUp,
  MessageSquare,
  DollarSign,
  Clock,
  Shield,
  Users,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Save,
  X,
  Brain,
  Zap,
  Target,
  Copy
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import { Objection, ObjectionCategory, ObjectionResponse } from "@/types/script";
import { useObjections } from "@/hooks/useObjections";

const categoryConfig: Record<ObjectionCategory, { icon: React.ElementType; label: string; color: string; glow: string }> = {
  price: { icon: DollarSign, label: 'Цена', color: 'text-rose-400', glow: 'bg-rose-500/10' },
  timing: { icon: Clock, label: 'Время', color: 'text-amber-400', glow: 'bg-amber-500/10' },
  need: { icon: HelpCircle, label: 'Потребность', color: 'text-blue-400', glow: 'bg-blue-500/10' },
  trust: { icon: Shield, label: 'Доверие', color: 'text-purple-400', glow: 'bg-purple-500/10' },
  competitor: { icon: Users, label: 'Конкурент', color: 'text-orange-400', glow: 'bg-orange-500/10' },
  authority: { icon: Target, label: 'Полномочия', color: 'text-indigo-400', glow: 'bg-indigo-500/10' },
  other: { icon: MessageSquare, label: 'Другое', color: 'text-slate-400', glow: 'bg-slate-500/10' },
};

const toneLabels: Record<ObjectionResponse['tone'], { label: string; color: string; glow: string }> = {
  empathetic: { label: 'Эмпатичный', color: 'text-emerald-400', glow: 'bg-emerald-500/10' },
  assertive: { label: 'Уверенный', color: 'text-blue-400', glow: 'bg-blue-500/10' },
  curious: { label: 'Любопытный', color: 'text-purple-400', glow: 'bg-purple-500/10' },
  neutral: { label: 'Нейтральный', color: 'text-slate-400', glow: 'bg-slate-500/10' },
};

interface ObjectionCardProps {
  objection: Objection;
  isExpanded: boolean;
  onToggle: () => void;
  onEdit: (objection: Objection) => void;
}

const ObjectionCard = ({ objection, isExpanded, onToggle, onEdit }: ObjectionCardProps) => {
  const config = categoryConfig[objection.category];
  const Icon = config.icon;

  return (
    <div className={cn(
      "glass rounded-[2rem] border-white/5 shadow-premium transition-all duration-500 overflow-hidden group/card relative",
      isExpanded && "ring-1 ring-blue-500/20 shadow-glow-primary/10"
    )}>
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-500/5 rounded-full blur-[60px] pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />

      <div
        className="p-6 flex items-center justify-between cursor-pointer relative z-10"
        onClick={onToggle}
      >
        <div className="flex items-center gap-5 min-w-0 flex-1">
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner border border-white/5",
            config.glow,
            "group-hover/card:scale-110"
          )}>
            <Icon className={cn("w-7 h-7", config.color)} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-black text-white text-sm mb-2 group-hover/card:text-blue-400 transition-colors uppercase tracking-tight italic">
              {objection.trigger}
            </h3>
            <div className="flex items-center gap-3 flex-wrap">
              <Badge variant="outline" className="text-[8px] px-2 py-0.5 h-5 bg-white/5 text-slate-500 border-white/5 font-black uppercase tracking-widest">
                {config.label}
              </Badge>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">{objection.successRate}% Success</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-blue-400" />
                <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{objection.usageCount} Uses</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden lg:flex flex-wrap gap-1.5 max-w-[200px]">
            {objection.keywords.slice(0, 3).map((keyword, i) => (
              <span key={i} className="px-2 py-1 rounded-lg bg-white/[0.02] border border-white/5 text-[8px] text-slate-500 uppercase font-black tracking-tight">
                {keyword}
              </span>
            ))}
          </div>
          <div className={cn("transition-transform duration-300", isExpanded && "rotate-180")}>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 border-t border-white/5 animate-accordion-down relative z-10">
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Рекомендуемые ответы</span>
              </div>
            </div>

            <div className="grid gap-4">
              {objection.responses.map((response) => {
                const toneConfig = toneLabels[response.tone];
                return (
                  <div
                    key={response.id}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all relative group/resp"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border border-white/5",
                          toneConfig.glow,
                          toneConfig.color
                        )}>
                          {toneConfig.label}
                        </span>
                        <span className="text-[8px] text-slate-600 font-bold uppercase tracking-widest">Neural Response</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover/resp:opacity-100 h-8 px-3 text-[8px] font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition-all"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigator.clipboard.writeText(response.text);
                          toast.success("Ответ скопирован в буфер обмена");
                        }}
                      >
                        <Copy className="w-3 h-3 mr-1.5" />
                        Копировать
                      </Button>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">{response.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex border-t border-white/5 pt-6 gap-3">
              <Button
                variant="outline"
                size="sm"
                className="h-10 px-4 text-[9px] font-black uppercase tracking-widest bg-white/5 border-white/5 hover:bg-white/10"
                onClick={() => onEdit(objection)}
              >
                <Edit2 className="w-3.5 h-3.5 mr-2" />
                Редактировать
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-10 px-4 text-[9px] font-black uppercase tracking-widest bg-white/5 border-white/5 hover:bg-white/10"
                onClick={() => toast.info("Функция добавления ответа скоро появится")}
              >
                <Plus className="w-3.5 h-3.5 mr-2" />
                Добавить вариант
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-10 px-4 text-[9px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 ml-auto"
                onClick={() => toast.error("Удаление возражения ограничено")}
              >
                <Trash2 className="w-3.5 h-3.5 mr-2" />
                Удалить
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export function ObjectionsLibrary() {
  const { objections, updateObjection, loading } = useObjections();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ObjectionCategory | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editingObjection, setEditingObjection] = useState<Objection | null>(null);
  const [editTrigger, setEditTrigger] = useState("");
  const [editResponses, setEditResponses] = useState<ObjectionResponse[]>([]);

  const handleEdit = (obj: Objection) => {
    setEditingObjection(obj);
    setEditTrigger(obj.trigger);
    setEditResponses([...obj.responses]);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editingObjection) return;

    updateObjection(editingObjection.id, {
      trigger: editTrigger,
      responses: editResponses,
    });

    toast.success("Изменения сохранены", {
      description: `Возражение "${editTrigger}" обновлено`
    });
    setIsEditing(false);
  };

  const filteredObjections = objections.filter((obj) => {
    const matchesSearch =
      obj.trigger.toLowerCase().includes(searchQuery.toLowerCase()) ||
      obj.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || obj.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: objections.length,
    avgSuccess: Math.round(objections.reduce((a, b) => a + b.successRate, 0) / objections.length),
    totalUsage: objections.reduce((a, b) => a + b.usageCount, 0),
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in max-w-7xl mx-auto relative min-h-screen">
      {/* Background Mesh Glows */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[400px] bg-purple-600/5 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full -z-10" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tighter text-white italic uppercase leading-none">
            OBJECTION <span className="text-gradient">MATRIX</span>
          </h1>
          <div className="flex items-center gap-2">
            <Brain className="w-3 h-3 text-purple-400 animate-pulse-glow" />
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Neural Response Database • Active Learning</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              placeholder="Поиск по триггерам и ключевым словам..."
              className="pl-12 bg-black/40 border-white/5 h-12 text-xs w-[200px] lg:w-[350px] rounded-2xl focus:ring-blue-500/20 placeholder:text-slate-700 font-bold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            className="h-12 w-12 p-0 bg-white/5 border-white/5 rounded-2xl hover:bg-white/10"
            onClick={() => toast.info("Функция добавления возражения скоро появится")}
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-[2rem] p-6 border-white/5 shadow-premium relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">База возражений</p>
              <p className="text-3xl font-black text-white tracking-tighter">{stats.total}</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="glass rounded-[2rem] p-6 border-white/5 shadow-premium relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Средняя конверсия</p>
              <p className="text-3xl font-black text-emerald-400 tracking-tighter">{stats.avgSuccess}%</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-emerald-400" />
            </div>
          </div>
        </div>
        <div className="glass rounded-[2rem] p-6 border-white/5 shadow-premium relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Всего использований</p>
              <p className="text-3xl font-black text-white tracking-tighter">{stats.totalUsage}</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory('all')}
          className={cn(
            "h-10 text-[10px] px-5 font-black uppercase tracking-widest rounded-2xl",
            selectedCategory === 'all' ? "gradient-primary border-none shadow-glow-primary" : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10"
          )}
        >
          Все категории
        </Button>
        {Object.entries(categoryConfig).map(([key, config]) => {
          const Icon = config.icon;
          const isActive = selectedCategory === key;
          return (
            <Button
              key={key}
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(key as ObjectionCategory)}
              className={cn(
                "h-10 text-[10px] px-5 font-black uppercase tracking-widest gap-2 rounded-2xl",
                isActive ? "gradient-primary border-none shadow-glow-primary" : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {config.label}
            </Button>
          );
        })}
      </div>

      {/* Objections List */}
      <div className="space-y-6">
        {filteredObjections.length > 0 ? (
          filteredObjections.map((objection) => (
            <ObjectionCard
              key={objection.id}
              objection={objection}
              isExpanded={expandedId === objection.id}
              onToggle={() => setExpandedId(expandedId === objection.id ? null : objection.id)}
              onEdit={handleEdit}
            />
          ))
        ) : (
          <div className="glass rounded-[2.5rem] p-12 border-white/5 shadow-premium text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-500/10 flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-sm text-slate-500 font-black uppercase tracking-widest mb-4">Возражения не найдены</p>
            <Button
              variant="outline"
              className="h-10 px-6 text-[10px] font-black uppercase bg-white/5 border-white/5 rounded-2xl"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Сбросить фильтры
            </Button>
          </div>
        )}
      </div>

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="bg-[#020617] border-white/10 text-white sm:max-w-[550px] rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase tracking-tight italic">Редактировать возражение</DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid gap-3">
              <Label htmlFor="trigger" className="text-[10px] font-black uppercase text-white tracking-widest">Триггер (фраза клиента)</Label>
              <Input
                id="trigger"
                value={editTrigger}
                onChange={(e) => setEditTrigger(e.target.value)}
                className="bg-black/40 border-white/5 h-12 text-xs rounded-2xl font-bold"
              />
            </div>
            {editingObjection && (
              <div className="space-y-4">
                <p className="text-[10px] text-white uppercase tracking-widest font-black">Варианты ответов</p>
                {editResponses.map((resp, idx) => {
                  const toneConfig = toneLabels[resp.tone];
                  return (
                    <div key={resp.id} className="grid gap-3 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full", toneConfig.color.replace('text-', 'bg-'))} />
                        <Label className={cn("text-[9px] uppercase font-bold tracking-wider", toneConfig.color)}>{toneConfig.label}</Label>
                      </div>
                      <Textarea
                        value={resp.text}
                        onChange={(e) => {
                          const newResponses = [...editResponses];
                          newResponses[idx] = { ...resp, text: e.target.value };
                          setEditResponses(newResponses);
                        }}
                        className="bg-transparent border-white/5 text-xs leading-relaxed resize-none min-h-[80px] font-medium rounded-xl"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button onClick={handleSave} className="gradient-primary w-full h-12 font-black uppercase tracking-widest rounded-2xl shadow-glow-primary">
              <Save className="w-4 h-4 mr-2" /> Сохранить изменения
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
