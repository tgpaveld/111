import { useState, useCallback, useRef, useEffect } from "react";
import {
  Plus,
  Minus,
  Trash2,
  Save,
  Play,
  ZoomIn,
  ZoomOut,
  Maximize2,
  MessageSquare,
  HelpCircle,
  Target,
  Phone,
  AlertTriangle,
  Settings2,
  Check,
  Loader2,
  Brain,
  ChevronRight,
  Zap
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { cn } from "@/lib/utils";
import { Script, ScriptBlock } from "@/types/script";
import { useScripts } from "@/hooks/useScripts";
import { toast } from "sonner";

const blockTypeConfig = {
  greeting: { icon: MessageSquare, color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-400', label: 'Приветствие' },
  pitch: { icon: Target, color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400', label: 'Презентация' },
  question: { icon: HelpCircle, color: 'from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400', label: 'Вопрос' },
  objection_handler: { icon: AlertTriangle, color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400', label: 'Возражение' },
  closing: { icon: Phone, color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400', label: 'Закрытие' },
  custom: { icon: Settings2, color: 'from-slate-500/20 to-slate-700/20 border-slate-500/30 text-slate-400', label: 'Кастомный' },
};

export function ScriptFlowEditor({ onTabChange }: { onTabChange?: (tab: string) => void }) {
  const { scripts, loading, saveScript } = useScripts();
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [scale, setScale] = useState(0.8);
  const [offset, setOffset] = useState({ x: 100, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [draggedBlock, setDraggedBlock] = useState<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scripts.length > 0 && !selectedScript) {
      setSelectedScript(scripts[0]);
    }
  }, [scripts, selectedScript]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }

    if (draggedBlock && selectedScript) {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left - offset.x) / scale;
      const y = (e.clientY - rect.top - offset.y) / scale;

      setSelectedScript(prev => prev ? ({
        ...prev,
        blocks: prev.blocks.map(b => b.id === draggedBlock ? { ...b, position: { x, y } } : b)
      }) : null);
      setHasUnsavedChanges(true);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDraggedBlock(null);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey) {
      const delta = -e.deltaY * 0.001;
      setScale(s => Math.min(Math.max(s + delta, 0.2), 2));
    } else {
      setOffset(prev => ({
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY
      }));
    }
  };

  const handleSaveScript = async () => {
    if (!selectedScript) return;
    setIsSaving(true);
    const success = await saveScript(selectedScript);
    setIsSaving(false);
    if (success) {
      setHasUnsavedChanges(false);
      toast.success("Flow configuration deployed", {
        description: selectedScript.name,
        icon: <Zap className="w-4 h-4 text-emerald-400" />,
      });
    }
  };

  const handleAddBlock = (type: ScriptBlock['type']) => {
    if (!selectedScript) return;
    const newBlock: ScriptBlock = {
      id: `node-${Date.now()}`,
      type,
      title: blockTypeConfig[type].label,
      content: 'Neural processing sequence initialized...',
      position: { x: (400 - offset.x) / scale, y: (200 - offset.y) / scale },
      transitions: [],
    };
    setSelectedScript(prev => prev ? ({ ...prev, blocks: [...prev.blocks, newBlock] }) : null);
    setSelectedBlockId(newBlock.id);
    setHasUnsavedChanges(true);
  };

  const handleDeleteBlock = (blockId: string) => {
    setSelectedScript(prev => prev ? ({
      ...prev,
      blocks: prev.blocks.filter(b => b.id !== blockId)
    }) : null);
    setSelectedBlockId(null);
    setHasUnsavedChanges(true);
  };

  const updateBlock = (blockId: string, updates: Partial<ScriptBlock>) => {
    setSelectedScript(prev => prev ? ({
      ...prev,
      blocks: prev.blocks.map(b => b.id === blockId ? { ...b, ...updates } : b)
    }) : null);
    setHasUnsavedChanges(true);
  };

  if (loading) {
    return (
      <div className="flex-1 h-screen bg-[#020617] items-center justify-center flex">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-b-2 border-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Brain className="w-8 h-8 text-primary/50 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!selectedScript) return null;

  return (
    <div className="flex h-screen bg-[#020617] text-white overflow-hidden relative font-['Inter']">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-1/4 w-[800px] h-[500px] bg-blue-600/5 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[400px] bg-indigo-600/5 blur-[120px] rounded-full -z-10" />

      {/* Workspace Sidebar */}
      <div className="w-72 border-r border-white/5 glass-morphism p-6 flex flex-col z-50">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow shadow-glow-primary">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter italic leading-none">NEURAL FLOW</h1>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Logic Architect</p>
          </div>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto no-scrollbar">
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Active Scripts</p>
            <div className="space-y-2">
              {scripts.map(script => (
                <button
                  key={script.id}
                  onClick={() => { setSelectedScript(script); setSelectedBlockId(null); setHasUnsavedChanges(false); }}
                  className={cn(
                    "w-full p-4 rounded-2xl flex items-center justify-between transition-all group",
                    selectedScript.id === script.id ? "bg-white/5 border border-blue-500/20" : "hover:bg-white/5 border border-transparent"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      selectedScript.id === script.id ? "bg-blue-400 shadow-glow" : "bg-slate-600"
                    )} />
                    <span className={cn(
                      "text-xs font-bold transition-colors",
                      selectedScript.id === script.id ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                    )}>{script.name}</span>
                  </div>
                  <ChevronRight className={cn("w-3 h-3 transition-transform", selectedScript.id === script.id ? "text-blue-500 translate-x-0" : "text-slate-700 -translate-x-2 group-hover:translate-x-0 group-hover:text-slate-500")} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Library Components</p>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(blockTypeConfig).map(([type, config]) => (
                <Button
                  key={type}
                  variant="ghost"
                  onClick={() => handleAddBlock(type as any)}
                  className="h-auto py-4 px-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 flex flex-col items-center gap-2 transition-all hover:scale-[1.05]"
                >
                  <config.icon className="w-5 h-5 opacity-50" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{config.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <Button
          onClick={handleSaveScript}
          disabled={!hasUnsavedChanges || isSaving}
          className={cn(
            "w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] mt-6 transition-all",
            hasUnsavedChanges ? "gradient-primary shadow-glow shadow-glow-primary" : "bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed"
          )}
        >
          {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-4 h-4 mr-2" /> Save Sequence</>}
        </Button>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 relative overflow-hidden bg-[radial-gradient(circle_at_center,_#1e293b_1px,_transparent_1px)] bg-[size:40px_40px]">
        {/* Grid Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundPosition: `${offset.x}px ${offset.y}px`,
            backgroundImage: `linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)`,
            backgroundSize: `${40 * scale}px ${40 * scale}px`
          }}
        />

        <div
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div
            className="absolute transition-transform duration-75"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: '0 0'
            }}
          >
            {/* SVG Connections */}
            <svg className="absolute inset-0 pointer-events-none overflow-visible">
              <defs>
                <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
                </linearGradient>
                <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {selectedScript.blocks.flatMap((block) =>
                block.transitions.map((t) => {
                  const target = selectedScript.blocks.find(b => b.id === t.targetBlockId);
                  if (!target) return null;

                  const startX = block.position.x + 220;
                  const startY = block.position.y + 60;
                  const endX = target.position.x;
                  const endY = target.position.y + 60;

                  const midX = (startX + endX) / 2;

                  return (
                    <g key={`${block.id}-${t.id}`}>
                      <path
                        d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                        stroke="url(#flow-grad)"
                        strokeWidth="2"
                        fill="none"
                        filter="url(#neon-glow)"
                        className="transition-all hover:stroke-blue-400 hover:stroke-[3px]"
                      />
                      <circle cx={startX} cy={startY} r="4" fill="#3b82f6" />
                      <circle cx={endX} cy={endY} r="4" fill="#8b5cf6" />
                    </g>
                  );
                })
              )}
            </svg>

            {/* Nodes */}
            {selectedScript.blocks.map(block => {
              const config = blockTypeConfig[block.type];
              return (
                <div
                  key={block.id}
                  className={cn(
                    "absolute w-56 rounded-[2rem] p-[1px] transition-all duration-300 group/node",
                    selectedBlockId === block.id
                      ? "bg-gradient-to-br from-blue-500 to-indigo-500 shadow-glow-primary scale-[1.05] z-40"
                      : "bg-white/5 hover:bg-white/10 z-30"
                  )}
                  style={{ left: block.position.x, top: block.position.y }}
                  onClick={(e) => { e.stopPropagation(); setSelectedBlockId(block.id); }}
                  onMouseDown={(e) => { e.stopPropagation(); setDraggedBlock(block.id); }}
                >
                  <div className="bg-[#0f172a] rounded-[1.95rem] overflow-hidden">
                    <div className={cn("px-5 py-4 flex items-center justify-between border-b border-white/5 bg-gradient-to-br", config.color)}>
                      <div className="flex items-center gap-2">
                        <config.icon className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{config.label}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-6 h-6 rounded-full hover:bg-black/20 text-white/50 hover:text-rose-400"
                        onClick={(e) => { e.stopPropagation(); handleDeleteBlock(block.id); }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                    <div className="p-5 space-y-4">
                      <div className="space-y-1">
                        <Label className="text-[8px] font-black uppercase tracking-widest text-slate-500 ml-1">Identity</Label>
                        <Input
                          value={block.title}
                          onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                          className="h-8 bg-white/5 border-white/5 rounded-xl text-xs font-bold focus:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[8px] font-black uppercase tracking-widest text-slate-500 ml-1">Neural Output</Label>
                        <textarea
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                          className="w-full bg-slate-900/50 border border-white/5 rounded-xl p-3 text-[10px] font-medium text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary/20 min-h-[60px] resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Anchor points */}
                  <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#020617] shadow-glow" />
                  <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-indigo-500 border-2 border-[#020617] shadow-glow" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 p-2 glass-morphism rounded-3xl border-white/10 flex items-center gap-2 shadow-2xl z-50">
          <div className="flex items-center gap-1 px-4 border-r border-white/10">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Zoom</span>
            <span className="text-xs font-black text-white ml-2">{Math.round(scale * 100)}%</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setScale(s => Math.max(0.2, s - 0.1))} className="w-10 h-10 rounded-2xl hover:bg-white/5 text-slate-400 hover:text-white">
            <ZoomOut className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => { setScale(0.8); setOffset({ x: 100, y: 50 }); }} className="w-10 h-10 rounded-2xl hover:bg-white/5 text-slate-400 hover:text-white">
            <Maximize2 className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setScale(s => Math.min(2, s + 0.1))} className="w-10 h-10 rounded-2xl hover:bg-white/5 text-slate-400 hover:text-white">
            <ZoomIn className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Properties Sidebar */}
      <div className="w-80 border-l border-white/5 glass-morphism p-6 z-50 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-sm font-black text-white uppercase tracking-widest italic">Core Properties</h2>
          <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[8px] font-black px-2">V 2.1.0</Badge>
        </div>

        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Flow Parameters</p>
            <div className="space-y-6 p-6 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/10 shadow-inner">
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-widest text-slate-600 ml-2">Name Pattern</Label>
                <Input
                  value={selectedScript.name}
                  onChange={(e) => setSelectedScript(s => s ? ({ ...s, name: e.target.value }) : null)}
                  className="bg-black/20 border-white/5 h-12 rounded-2xl font-bold text-xs px-5 focus:ring-blue-500/20"
                />
              </div>
              <div className="flex items-center justify-between px-2">
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-slate-500 uppercase">Blocks</p>
                  <p className="text-xl font-black text-white italic">{selectedScript.blocks.length}</p>
                </div>
                <div className="h-10 w-px bg-white/5" />
                <div className="space-y-1 text-right">
                  <p className="text-[8px] font-black text-slate-500 uppercase">Transmissions</p>
                  <p className="text-xl font-black text-blue-500 italic">
                    {selectedScript.blocks.reduce((acc, b) => acc + b.transitions.length, 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">AI Intelligence</p>
            <div className="p-6 rounded-[2.5rem] bg-white/[0.02] border border-white/5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Check className="w-4 h-4" />
                </div>
                <p className="text-[10px] font-bold text-slate-400 leading-tight">Flow integrity verified by neural core.</p>
              </div>
              <div className="h-px bg-white/5 w-full" />
              <Button variant="ghost" className="w-full justify-start text-[9px] font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/5 px-2">
                <Brain className="w-4 h-4 mr-3" /> Analyze Potential Leaks
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-auto p-6 rounded-[2.5rem] bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-500/10">
          <p className="text-[10px] font-black text-white uppercase tracking-widest mb-2 flex items-center gap-2">
            <Zap className="w-3 h-3 text-blue-400" /> Neural Sync Active
          </p>
          <p className="text-[9px] text-slate-500 font-medium leading-relaxed uppercase">
            Real-time processing synchronization is active for this workspace.
          </p>
        </div>
      </div>
    </div>
  );
}
