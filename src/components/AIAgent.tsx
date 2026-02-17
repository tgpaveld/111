import { useState } from "react";
import { Bot, Play, Pause, Settings, Zap, Brain, Phone, Search, Users, Plus, Trash2, UserPlus, MoreVertical, Save, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import { generateText } from "@/lib/ollama";
import { toast } from "sonner";
import { useAgents } from "@/hooks/useAgents";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function AIAgent() {
  const { agents, selectedAgent, addAgent, updateAgent, deleteAgent, selectAgent } = useAgents();
  const [isRunning, setIsRunning] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [generation, setGeneration] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // New Agent Form State
  const [isAddingAgent, setIsAddingAgent] = useState(false);
  const [newName, setNewName] = useState("");
  const [newGender, setNewGender] = useState<any>("male");
  const [newBackstory, setNewBackstory] = useState("");

  // Edit Agent Form State
  const [isEditingAgent, setIsEditingAgent] = useState(false);
  const [editName, setEditName] = useState("");
  const [editGender, setEditGender] = useState<any>("male");
  const [editBackstory, setEditBackstory] = useState("");

  // Capability Changes State
  const [hasCapChanges, setHasCapChanges] = useState(false);
  const [stagedCaps, setStagedCaps] = useState<any[]>([]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneration("");

    try {
      const systemPrompt = `Ты — ${selectedAgent.name}, ${selectedAgent.gender === 'male' ? 'мужчина' : 'женщина'} AI-агент. Твоя история: ${selectedAgent.backstory}. Ответь на запрос клиента, придерживаясь своего образа и стиля общения.`;
      const fullPrompt = `${systemPrompt}\n\nКлиент: ${prompt}`;

      const response = await generateText(fullPrompt, selectedAgent.model);
      setGeneration(response);
      toast.success(`Ответ получен от ${selectedAgent.name}`);
    } catch (error) {
      toast.error("Ошибка генерации", {
        description: "Убедитесь, что Ollama запущена (ollama serve) и модель llama3 скачана."
      });
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateAgent = () => {
    if (!newName || !newBackstory) {
      toast.error("Заполните все поля");
      return;
    }
    const agent = addAgent({
      name: newName,
      gender: newGender,
      backstory: newBackstory,
      model: 'llama3',
    });
    setIsAddingAgent(false);
    setNewName("");
    setNewBackstory("");
    selectAgent(agent.id);
    toast.success(`Агент ${newName} создан`);
  };

  const toggleCapability = (capId: string) => {
    if (!stagedCaps.length) setStagedCaps(selectedAgent.capabilities);

    setStagedCaps(prev => prev.map(cap =>
      cap.id === capId ? { ...cap, enabled: !cap.enabled } : cap
    ));
    setHasCapChanges(true);
  };

  const saveCapabilities = () => {
    updateAgent(selectedAgent.id, { capabilities: stagedCaps });
    setHasCapChanges(false);
    toast.success("Навыки агента сохранены");
  };

  const handleEditAgent = () => {
    setEditName(selectedAgent.name);
    setEditGender(selectedAgent.gender);
    setEditBackstory(selectedAgent.backstory);
    setIsEditingAgent(true);
  };

  const handleSaveEdit = () => {
    if (!editName || !editBackstory) {
      toast.error("Заполните все поля");
      return;
    }
    updateAgent(selectedAgent.id, {
      name: editName,
      gender: editGender,
      backstory: editBackstory
    });
    setIsEditingAgent(false);
    toast.success("Данные агента обновлены");
  };

  if (!selectedAgent) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <Bot className="w-8 h-8 text-blue-500 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-fade-in relative overflow-hidden min-h-screen">
      {/* Background Mesh Glows */}
      <div className={cn(
        "absolute top-0 right-1/4 w-[600px] h-[400px] blur-[120px] rounded-full transition-all duration-1000 -z-10",
        isRunning ? "bg-blue-600/10" : "bg-slate-800/10"
      )} />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-indigo-500/5 blur-[100px] rounded-full -z-10" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tighter text-white">
            УПРАВЛЕНИЕ <span className="text-gradient">AI АГЕНТАМИ</span>
          </h1>
          <div className="flex items-center gap-2">
            <span className={cn(
              "w-2 h-2 rounded-full",
              isRunning ? "bg-emerald-500 animate-pulse-glow" : "bg-slate-600"
            )} />
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Neural Engine v4.2 • {isRunning ? 'Running' : 'Standby'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Dialog open={isAddingAgent} onOpenChange={setIsAddingAgent}>
            <DialogTrigger asChild>
              <Button variant="outline" className="rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-black uppercase tracking-widest px-5 h-10 group">
                <UserPlus className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                СОЗДАТЬ АГЕНТА
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#020617] border-white/10 text-white sm:max-w-[425px] glass-morphism">
              <DialogHeader>
                <DialogTitle className="text-xl font-black uppercase tracking-tighter">НОВЫЙ AI АГЕНТ</DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Идентификатор (Имя)</Label>
                  <Input id="name" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Александр..." className="bg-white/5 border-white/10 h-11 rounded-xl focus:ring-primary/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Биологический профиль</Label>
                  <Select value={newGender} onValueChange={setNewGender}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white h-11 rounded-xl">
                      <SelectValue placeholder="Выберите пол" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0f172a] border-white/10 text-white">
                      <SelectItem value="male">Мужчина</SelectItem>
                      <SelectItem value="female">Женщина</SelectItem>
                      <SelectItem value="other">Другое</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="backstory" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Нейронный бэкграунд</Label>
                  <Textarea
                    id="backstory"
                    value={newBackstory}
                    onChange={(e) => setNewBackstory(e.target.value)}
                    placeholder="Опишите характер, опыт и стиль общения..."
                    className="bg-white/5 border-white/10 min-h-[120px] rounded-xl focus:ring-primary/50"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleCreateAgent} className="gradient-primary w-full font-black uppercase tracking-widest py-6 rounded-xl shadow-glow-primary">ИНИЦИАЛИЗИРОВАТЬ</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            className={cn(
              "rounded-xl h-10 px-6 font-black uppercase tracking-widest transition-all duration-500 shadow-lg hover:scale-105 active:scale-95 text-xs",
              isRunning
                ? "bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20"
                : "gradient-primary shadow-glow-primary text-white"
            )}
            onClick={() => setIsRunning(!isRunning)}
          >
            {isRunning ? (
              <><Pause className="w-4 h-4 mr-2" /> СТОП</>
            ) : (
              <><Play className="w-4 h-4 mr-2" /> ПУСК</>
            )}
          </Button>
        </div>
      </div>

      {/* Agent Selector Carousel */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar border-b border-white/5">
        {agents.map((agent) => (
          <button
            key={agent.id}
            onClick={() => selectAgent(agent.id)}
            className={cn(
              "flex-shrink-0 flex items-center gap-3.5 px-5 py-3 rounded-2xl border transition-all duration-500 group/agent",
              selectedAgent.id === agent.id
                ? "bg-blue-600/10 border-blue-500/50 shadow-glow-primary/20 scale-105"
                : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.05]"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-500",
              selectedAgent.id === agent.id ? "gradient-primary text-white shadow-glow" : "bg-white/5 text-slate-500 group-hover/agent:text-slate-300"
            )}>
              <Bot className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className={cn("text-xs font-black uppercase tracking-tight transition-colors", selectedAgent.id === agent.id ? "text-white" : "text-slate-500 group-hover/agent:text-slate-300")}>
                {agent.name}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">
                  {agent.gender === 'male' ? 'Male' : agent.gender === 'female' ? 'Female' : 'Other'}
                </p>
                <span className="w-1 h-1 rounded-full bg-slate-700" />
                <p className="text-[8px] font-black text-blue-500/50 uppercase tracking-widest">L-MOD</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Main Chat Interface - Centered */}
        <div className="glass rounded-[2rem] p-8 relative overflow-hidden group shadow-premium border-white/5">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none group-hover:scale-125 transition-transform duration-1000" />

          <div className="flex items-start justify-between mb-8 relative z-10">
            <div className="flex items-center gap-6">
              <div className={cn(
                "w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-1000 relative overflow-hidden shadow-inner border border-white/5",
                isRunning
                  ? "gradient-primary shadow-glow-primary animate-float"
                  : "bg-slate-900 text-slate-700"
              )}>
                {isRunning && <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-20 animate-pulse" />}
                <Bot className={cn(
                  "w-10 h-10 transition-all duration-700 z-10",
                  isRunning ? "text-white scale-110" : "text-slate-700"
                )} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white mb-1.5 uppercase tracking-tighter">{selectedAgent.name}</h2>
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "flex items-center gap-2 px-3 py-1 rounded-full",
                    isRunning ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-slate-800/50 border border-white/5"
                  )}>
                    <div className={cn(
                      "w-2 h-2 rounded-full relative",
                      isRunning ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "bg-slate-600"
                    )}>
                      {isRunning && <span className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-40" />}
                    </div>
                    <span className={cn(
                      "text-[9px] font-black uppercase tracking-widest",
                      isRunning ? "text-emerald-400" : "text-slate-500"
                    )}>
                      {isRunning ? "Neural Active" : "Standby Mode"}
                    </span>
                  </div>
                  <Badge variant="outline" className="border-white/10 text-slate-500 text-[8px] py-0.5 px-2 rounded-full font-black uppercase tracking-widest">
                    ID: {selectedAgent.id.slice(-6).toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleEditAgent}
                className="w-10 h-10 text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-2xl transition-all"
              >
                <Settings className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteAgent(selectedAgent.id)}
                disabled={agents.length <= 1}
                className="w-10 h-10 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="mb-8 relative z-10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 ml-1">Персональный контекст</p>
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/10 shadow-inner group/text transition-all duration-500">
              <p className="text-sm text-slate-200 leading-relaxed font-bold italic group-hover/text:text-white transition-colors">
                "{selectedAgent.backstory}"
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {[
              { label: 'Dialogs', val: '247', color: 'text-white' },
              { label: 'Efficiency', val: '89%', color: 'text-emerald-400' },
              { label: 'Latency', val: '24ms', color: 'text-blue-400' },
              { label: 'Uptime', val: '99.9%', color: 'text-indigo-400' },
            ].map((s, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group/stat">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 shadow-sm">{s.label}</p>
                <p className={cn("text-xl font-black transition-transform group-hover/stat:translate-x-1 origin-left", s.color)}>{s.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat Interface - Centered */}
        <div className="glass rounded-[2rem] p-8 border-white/10 shadow-premium space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Диалоговый интерфейс</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Neural Conversation Engine</p>
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                className="w-full p-5 rounded-2xl bg-slate-950/80 border border-white/10 text-sm font-bold text-slate-200 placeholder:text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all min-h-[160px] shadow-inner"
                placeholder="Задайте вопрос агенту для имитации диалога..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full rounded-2xl h-14 gradient-primary shadow-glow shadow-glow-primary font-black uppercase tracking-widest text-sm hover:scale-[1.02] active:scale-95 transition-all group"
              >
                {isGenerating ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Zap className="w-5 h-5 mr-2 group-hover:scale-125 transition-transform" />
                )}
                ОТПРАВИТЬ В НЕЙРОСЕТЬ
              </Button>
            </div>

            {generation && (
              <div className="p-8 rounded-[2.5rem] glass-morphism border-indigo-500/20 mt-6 animate-fade-in relative group overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em]">{selectedAgent.name}:</p>
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-0.5">Neural Output</p>
                  </div>
                </div>
                <p className="text-slate-100 text-sm leading-relaxed font-black italic bg-white/[0.02] p-5 rounded-2xl border border-white/5">
                  "{generation}"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Capabilities and Logs - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass rounded-[2rem] p-8 border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className="space-y-1">
                <h3 className="text-base font-black text-white uppercase tracking-tight italic">Нейронные модули</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Capability Matrix</p>
              </div>
              <div className="flex items-center gap-3">
                {hasCapChanges && (
                  <Button
                    size="sm"
                    onClick={saveCapabilities}
                    className="h-8 px-4 text-[9px] font-black uppercase tracking-widest gradient-primary rounded-xl animate-pulse shadow-glow-primary"
                  >
                    <Save className="w-3 h-3 mr-2" /> ОБНОВИТЬ СУБД
                  </Button>
                )}
                <div className="bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  <span className="text-blue-400 font-bold text-[10px] uppercase tracking-widest">
                    {selectedAgent.capabilities.filter(c => c.enabled).length} ACTIVE
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 relative z-10">
              {(hasCapChanges ? stagedCaps : selectedAgent.capabilities).map((cap) => {
                const iconMap: any = {
                  'social_search': Search,
                  'messenger_search': Zap,
                  'voice_generation': Phone,
                  'conversation_ai': Brain
                };
                const Icon = iconMap[cap.id] || Bot;
                return (
                  <div
                    key={cap.id}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl transition-all duration-500 group/cap",
                      cap.enabled ? "bg-white/[0.03] border-white/10" : "bg-white/[0.01] border-white/5 opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover/cap:scale-110",
                        cap.enabled ? "bg-blue-500/10 text-blue-400 shadow-glow" : "bg-white/[0.02] text-slate-700"
                      )}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-black text-white text-xs uppercase tracking-tight mb-1">{cap.name}</p>
                        <p className="text-[10px] text-slate-500 font-bold leading-tight max-w-[280px]">{cap.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={cap.enabled}
                      onCheckedChange={() => toggleCapability(cap.id)}
                      className="data-[state=checked]:bg-blue-500 transition-all cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass rounded-[2rem] p-6 border-white/10 shadow-premium relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />

            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="space-y-1">
                <h3 className="text-sm font-black text-white uppercase tracking-tight italic">Лог терминала</h3>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">System Thread 01</p>
              </div>
              <div
                className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors border border-white/10"
                onClick={() => toast.info("Системный отладочный интерфейс")}
              >
                <Settings className="w-4 h-4 text-slate-500" />
              </div>
            </div>

            <div className="space-y-4 font-mono relative z-10">
              {[
                { time: '14:32', text: `OUTBOUND: Starting call as ${selectedAgent.name}`, status: 'success' },
                { time: '14:28', text: 'KERNEL: Neural context initialized', status: 'info' },
                { time: '14:25', text: 'ENGINE: Llama 3 model sync 100%', status: 'info' },
                { time: '14:20', text: 'SYSTEM: Enterprise Node boot sequence complete', status: 'success' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4 text-[9px] group/log">
                  <span className="font-bold text-slate-600 w-10 mt-1">{item.time}</span>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full mt-2 ring-2 ring-black transition-all group-hover/log:scale-150 shadow-lg",
                    item.status === 'success' && "bg-emerald-500 shadow-emerald-500/30",
                    item.status === 'warning' && "bg-orange-500",
                    item.status === 'info' && "bg-blue-500 shadow-blue-500/30"
                  )} />
                  <span className="text-slate-400 font-bold group-hover/log:text-white transition-colors leading-normal">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
              <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Local Server: Active</p>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[8px] font-black text-blue-500 uppercase tracking-widest">Ping 12ms</span>
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Edit Agent Dialog */}
      <Dialog open={isEditingAgent} onOpenChange={setIsEditingAgent}>
        <DialogContent className="bg-[#020617] border-white/10 text-white sm:max-w-[425px] glass-morphism">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase tracking-tighter">ПРАВКА НЕЙРОПРОФИЛЯ</DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 py-6 font-bold">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Имя</Label>
              <Input value={editName} onChange={(e) => setEditName(e.target.value)} className="bg-white/5 border-white/10 h-11 rounded-xl focus:ring-primary/50" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Пол</Label>
              <Select value={editGender} onValueChange={setEditGender}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#0f172a] border-white/10 text-white">
                  <SelectItem value="male">Мужчина</SelectItem>
                  <SelectItem value="female">Женщина</SelectItem>
                  <SelectItem value="other">Другое</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">История (Backstory)</Label>
              <Textarea
                value={editBackstory}
                onChange={(e) => setEditBackstory(e.target.value)}
                className="bg-white/5 border-white/10 min-h-[140px] shadow-inner rounded-xl"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSaveEdit} className="gradient-primary w-full font-black uppercase tracking-widest py-6 rounded-xl shadow-glow-primary">СОХРАНИТЬ КОНФИГУРАЦИЮ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
