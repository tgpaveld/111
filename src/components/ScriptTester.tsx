import { useState, useMemo, useEffect, useRef } from "react";
import { Play, MessageSquare, Phone, RotateCcw, Send, Bot, User, GitBranch, Zap, Type, Layout, ZoomIn, SlidersHorizontal, Trash2, AlertCircle, Maximize2, Settings2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { cn } from "@/lib/utils";
import { useScripts } from "@/hooks/useScripts";
import { Script, ScriptBlock } from "@/types/script";
import { generateText } from "@/lib/ollama";
import { useSettings, FONTS } from "@/hooks/useSettings";

interface Message {
    role: 'agent' | 'customer';
    content: string;
    timestamp: string;
    blockId?: string;
}

export function ScriptTester() {
    const { scripts, loading } = useScripts();
    const { fontSize, setFontSize, fontFamily, setFontFamily } = useSettings();
    const [selectedScriptId, setSelectedScriptId] = useState<string | null>(null);
    const [chatWidth, setChatWidth] = useState(() => Number(localStorage.getItem('tester-chatWidth')) || 70);
    const [showCustomizer, setShowCustomizer] = useState(false);
    const [isResizing, setIsResizing] = useState(false);

    const [chatHistory, setChatHistory] = useState<Message[]>([]);
    const [currentBlockId, setCurrentBlockId] = useState<string | null>(null);
    const [userInput, setUserInput] = useState("");
    const [isAutoMode, setIsAutoMode] = useState(false);
    const [isThinking, setIsThinking] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        setTimeout(() => {
            if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
            } else {
                messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
            }
        }, 50);
    };

    useEffect(() => {
        if (chatHistory.length > 0) {
            scrollToBottom();
        }
    }, [chatHistory]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing) return;
            const percentage = (e.clientX / window.innerWidth) * 100;
            if (percentage > 20 && percentage < 85) {
                setChatWidth(percentage);
            }
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            document.body.style.cursor = 'default';
            document.body.style.userSelect = 'auto';
        };

        if (isResizing) {
            document.body.style.cursor = 'col-resize';
            document.body.style.userSelect = 'none';
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    useEffect(() => {
        localStorage.setItem('tester-chatWidth', chatWidth.toString());
    }, [chatWidth]);

    const selectedScript = useMemo(
        () => scripts.find((s) => s.id === selectedScriptId) || null,
        [scripts, selectedScriptId]
    );

    const handleAutoStep = async (blockId: string) => {
        if (!isAutoMode || !selectedScript) return;

        const block = selectedScript.blocks.find(b => b.id === blockId);
        if (!block || block.transitions.length === 0) {
            setIsAutoMode(false);
            return;
        }

        setIsThinking(true);
        // Wait a bit for "realism"
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            const customerPrompt = `
                ТЫ: Скептичный, занятой и слегка раздраженный клиент. 
                КОНТЕКСТ: Тебе звонит менеджер по продажам.
                ПОСЛЕДНЯЯ ФРАЗА АГЕНТА: "${block.content}"
                ТВОИ ВОЗМОЖНЫЕ ДЕЙСТВИЯ: ${block.transitions.map(t => t.label).join(', ')}.
                ЗАДАЧА: Ответь максимально реалистично. ОТВЕТЬ ТОЛЬКО ФРАЗОЙ КЛИЕНТА.
            `;

            const customerResponse = await generateText(customerPrompt, 'llama3');

            const selectionPrompt = `
                Фраза агента: "${block.content}"
                Ответ клиента: "${customerResponse}"
                Переходы: ${JSON.stringify(block.transitions.map(t => ({ id: t.id, label: t.label })))}
                ЗАДАЧА: Выбери ID перехода. ОТВЕТЬ ТОЛЬКО ID.
            `;

            const selectedId = await generateText(selectionPrompt, 'llama3');
            const transition = block.transitions.find(t => selectedId.includes(t.id)) || block.transitions[0];

            handleTransition(transition);
        } catch (error) {
            console.error("Auto-step failed", error);
            setIsAutoMode(false);
        } finally {
            setIsThinking(false);
        }
    };

    const startSimulation = () => {
        if (!selectedScript) return;
        const entryPoint = selectedScript.blocks.find(b => b.isEntryPoint) || selectedScript.blocks[0];
        if (!entryPoint) return;

        setChatHistory([{
            role: 'agent',
            content: entryPoint.content,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            blockId: entryPoint.id
        }]);
        setCurrentBlockId(entryPoint.id);
        if (isAutoMode) handleAutoStep(entryPoint.id);
    };

    const handleReset = () => {
        setChatHistory([]);
        setCurrentBlockId(null);
        setIsAutoMode(false);
    };

    const handleTransition = (transition: { label: string, targetBlockId: string }) => {
        if (!selectedScript) return;
        const nextBlock = selectedScript.blocks.find(b => b.id === transition.targetBlockId);
        if (!nextBlock) return;

        const newMessages: Message[] = [
            {
                role: 'customer',
                content: transition.label,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            },
            {
                role: 'agent',
                content: nextBlock.content,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                blockId: nextBlock.id
            }
        ];

        setChatHistory(prev => [...prev, ...newMessages]);
        setCurrentBlockId(nextBlock.id);
        if (isAutoMode) handleAutoStep(nextBlock.id);
    };

    const handleManualSend = () => {
        if (!userInput.trim() || !currentBlockId) return;
        const newMsg: Message = {
            role: 'customer',
            content: userInput,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatHistory(prev => [...prev, newMsg]);
        setUserInput("");
        if (currentBlock) {
            const bestMatch = currentBlock.transitions.find(t =>
                userInput.toLowerCase().includes(t.label.toLowerCase())
            ) || currentBlock.transitions[0];
            if (bestMatch) setTimeout(() => handleTransition(bestMatch), 1000);
        }
    };

    const currentBlock = useMemo(
        () => selectedScript?.blocks.find(b => b.id === currentBlockId) || null,
        [selectedScript, currentBlockId]
    );

    return (
        <div className="h-full flex flex-col p-4 space-y-4 animate-fade-in relative overflow-hidden" style={{ fontFamily, fontSize: `${fontSize}px` }}>
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-blue-600/5 blur-[100px] rounded-full -z-10" />
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-600/10 blur-[100px] rounded-full -z-10" />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-black tracking-tight text-white mb-0.5">
                        Симулятор <span className="text-blue-500">Диалога</span>
                    </h1>
                    <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest leading-none">Режим реального времени</p>
                </div>
                <div className="flex items-center gap-3 glass-light p-1 rounded-lg px-3">
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Авто</span>
                        <Switch
                            checked={isAutoMode}
                            onCheckedChange={setIsAutoMode}
                            className="scale-75 data-[state=checked]:bg-blue-500"
                        />
                    </div>
                    <div className="h-4 w-px bg-white/10" />
                    <select
                        className="bg-transparent border-none text-[10px] font-black text-white focus:ring-0 cursor-pointer min-w-[120px] px-1 uppercase"
                        value={selectedScriptId || ""}
                        onChange={(e) => setSelectedScriptId(e.target.value)}
                    >
                        <option value="" disabled className="bg-[#0f172a]">ВЫБРАТЬ СКРИПТ</option>
                        {scripts.map(s => (
                            <option key={s.id} value={s.id} className="bg-[#0f172a]">{s.name.toUpperCase()}</option>
                        ))}
                    </select>
                    <div className="h-4 w-px bg-white/10" />
                    <Button
                        size="sm"
                        className="rounded-lg h-7 gradient-primary shadow-glow-primary text-[10px] font-black uppercase tracking-widest px-4"
                        onClick={startSimulation}
                        disabled={!selectedScriptId || (!!currentBlockId && !isAutoMode)}
                    >
                        {isThinking ? <Zap className="w-3 h-3 mr-1.5 animate-pulse text-yellow-400" /> : <Play className="w-3 h-3 mr-1.5" />}
                        {isThinking ? "ДУМАЕТ..." : "ЗАПУСК"}
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn("h-7 w-7 rounded-lg", showCustomizer ? "text-blue-400 bg-blue-500/10" : "text-slate-500")}
                        onClick={() => setShowCustomizer(!showCustomizer)}
                    >
                        <SlidersHorizontal className="w-3 h-3" />
                    </Button>
                    <div className="h-4 w-px bg-white/10" />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-lg text-slate-500 hover:text-white"
                        onClick={handleReset}
                        disabled={!currentBlockId}
                    >
                        <RotateCcw className="w-3 h-3" />
                    </Button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden flex gap-4">
                {/* Chat Interface */}
                <div
                    className="flex flex-col glass rounded-[1.0rem] relative border-white/5 shadow-xl group/chat"
                    style={{
                        width: `${chatWidth}%`,
                        minWidth: '20%',
                        maxWidth: '85%',
                        overflow: 'hidden'
                    }}
                >
                    <div className="absolute top-0 right-0 p-1.5 opacity-0 group-hover/chat:opacity-30 pointer-events-none z-10">
                        <Maximize2 className="w-3 h-3 text-white rotate-90" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                    {/* Simulation Header */}
                    <div className="p-3 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                        <div className="flex items-center gap-2.5">
                            <div className="relative">
                                <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center shadow-glow-primary">
                                    <Phone className="w-3.5 h-3.5 text-white" />
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border-2 border-[#0f172a]" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-[10px] uppercase tracking-widest">ДИАЛОГ</h3>
                                <p className="text-[7px] font-black text-emerald-400 uppercase tracking-[0.2em] leading-none">АКТИВНОЕ ПОДКЛЮЧЕНИЕ</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <p className={cn(
                                "text-[9px] font-black uppercase tracking-widest",
                                isThinking ? "text-yellow-400 animate-pulse" : "text-slate-500"
                            )}>
                                {isThinking ? "AI ДУМАЕТ..." : chatHistory.length > 0 ? "В РАЗГОВОРЕ" : "ГОТОВ"}
                            </p>
                        </div>
                    </div>

                    {/* Message List */}
                    <div
                        ref={scrollContainerRef}
                        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide no-scrollbar flex flex-col"
                    >
                        {chatHistory.length === 0 ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-30">
                                <Bot className="w-10 h-10 text-slate-700 mb-3" />
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">ИНТЕРФЕЙС ОЖИДАНИЯ</p>
                            </div>
                        ) : (
                            <>
                                <div className="flex-1" />
                                {chatHistory.map((msg, idx) => (
                                    <div
                                        key={idx}
                                        className={cn(
                                            "flex flex-col space-y-1.5 group max-w-[90%]",
                                            msg.role === 'agent' ? "mr-auto" : "ml-auto items-end"
                                        )}
                                    >
                                        <div className={cn(
                                            "flex items-center gap-2 px-1",
                                            msg.role === 'customer' && "flex-row-reverse"
                                        )}>
                                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">
                                                {msg.role === 'agent' ? 'АГЕНТ' : 'КЛИЕНТ'}
                                            </span>
                                            <span className="text-[8px] text-slate-600 font-bold tracking-tight">{msg.timestamp}</span>
                                        </div>
                                        <div
                                            className={cn(
                                                "p-3 rounded-xl border",
                                                msg.role === 'agent'
                                                    ? "bg-white/5 text-slate-200 rounded-tl-none border-white/5"
                                                    : "gradient-primary text-white rounded-tr-none border-white/10 shadow-glow-primary/5"
                                            )}
                                            style={{ fontSize: `${fontSize}px` }}
                                        >
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </>
                        )}
                    </div>

                    {/* Action Footer */}
                    <div className="p-3 bg-white/[0.02] border-t border-white/5">
                        <div className="relative group">
                            <input
                                className="w-full bg-[#020617]/50 border border-white/10 rounded-lg pl-3 pr-9 py-2 font-medium text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all"
                                style={{ fontSize: `${Math.max(10, fontSize - 1)}px` }}
                                placeholder="Введите ваш ответ..."
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleManualSend()}
                                disabled={!currentBlockId}
                            />
                            <Button
                                onClick={handleManualSend}
                                size="icon"
                                className="absolute right-1 top-1 h-6 w-6 rounded-md gradient-primary shadow-glow hover:scale-105 transition-transform"
                                disabled={!currentBlockId || !userInput.trim()}
                            >
                                <Send className="w-2.5 h-2.5" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Info & Options Panel */}
                <div className="flex-1 flex flex-col gap-4 min-w-0">
                    <div className="flex-1 space-y-4 overflow-y-auto pr-1 scrollbar-hide no-scrollbar">
                        {showCustomizer && (
                            <section className="animate-in slide-in-from-top duration-300">
                                <h3 className="text-[9px] font-black text-blue-400 uppercase tracking-[0.2em] px-1 mb-2 flex items-center gap-2">
                                    <Settings2 className="w-3 h-3" /> НАСТРОЙКИ UI
                                </h3>
                                <div className="glass-morphism rounded-[1.0rem] p-3 border-white/5 space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-[9px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <Type className="w-3 h-3" /> РАЗМЕР ШРИФТА ({fontSize}px)
                                        </Label>
                                        <Slider
                                            value={[fontSize]}
                                            onValueChange={(vals) => setFontSize(vals[0])}
                                            min={8}
                                            max={24}
                                            step={1}
                                            className="py-1"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-[9px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <Layout className="w-3 h-3" /> ШИРИНА ПАНЕЛИ ({chatWidth}%)
                                        </Label>
                                        <Slider
                                            value={[chatWidth]}
                                            onValueChange={([v]) => setChatWidth(v)}
                                            min={30}
                                            max={85}
                                            step={1}
                                            className="py-1"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-[9px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <Type className="w-3 h-3" /> СЕМЕЙСТВО ШРИФТОВ
                                        </Label>
                                        <Select value={fontFamily} onValueChange={setFontFamily}>
                                            <SelectTrigger className="h-7 bg-white/5 border-white/5 text-[9px] font-black uppercase">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#0f172a] border-white/10">
                                                {FONTS.map(f => (
                                                    <SelectItem key={f.value} value={f.value} className="text-[9px] font-black uppercase text-white">
                                                        {f.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-full h-7 text-[8px] font-black uppercase tracking-widest border-white/5 bg-white/5"
                                        onClick={() => {
                                            setFontSize(12);
                                            setFontFamily('Inter, sans-serif');
                                            setChatWidth(70);
                                        }}
                                    >
                                        СБРОСИТЬ НАСТРОЙКИ
                                    </Button>
                                </div>
                            </section>
                        )}

                        {!currentBlock ? (
                            <div className="h-32 flex flex-col items-center justify-center glass rounded-[1.0rem] border-dashed border-white/10 p-4 text-center">
                                <MessageSquare className="text-slate-700 w-5 h-5 mb-2 opacity-10" />
                                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest leading-tight">ОЖИДАНИЕ ЗАПУСКА</p>
                            </div>
                        ) : (
                            <>
                                <section className="space-y-2">
                                    <h3 className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] px-1">КОНТЕКСТ БЛОКА</h3>
                                    <div
                                        className="glass-morphism rounded-[1.0rem] p-4 relative overflow-auto group border-white/5 shadow-lg flex flex-col"
                                        style={{ resize: 'vertical', minHeight: '80px', maxHeight: '300px' }}
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-6 h-6 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                                <GitBranch className="w-3 h-3 text-blue-400" />
                                            </div>
                                            <h4 className="font-black text-white text-[11px] leading-tight truncate uppercase tracking-tight">{currentBlock.title}</h4>
                                            <Badge variant="outline" className="ml-auto bg-white/5 border-white/10 text-[7px] text-blue-400 font-black px-1.5 h-4 uppercase tracking-tighter">
                                                {currentBlock.type}
                                            </Badge>
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                                            <p
                                                className="text-slate-400 italic leading-normal"
                                                style={{ fontSize: `${Math.max(8, fontSize - 2)}px` }}
                                            >
                                                «{currentBlock.content}»
                                            </p>
                                        </div>
                                    </div>
                                </section>

                                <section className="space-y-2">
                                    <h3 className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] px-1">ДОСТУПНЫЕ ПЕРЕХОДЫ</h3>
                                    <div className="grid gap-1.5">
                                        {currentBlock.transitions.length === 0 ? (
                                            <div className="p-4 border border-dashed border-white/10 rounded-[1.0rem] text-center">
                                                <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest italic opacity-30">КОНЕЦ ДИАЛОГА</p>
                                            </div>
                                        ) : (
                                            currentBlock.transitions.map((t) => (
                                                <Button
                                                    key={t.id}
                                                    variant="ghost"
                                                    className="h-auto p-2.5 rounded-lg bg-white/[0.02] hover:bg-blue-500/5 border border-white/5 hover:border-blue-500/20 transition-all text-left justify-start group"
                                                    onClick={() => handleTransition(t)}
                                                >
                                                    <div className="flex items-center gap-2.5 w-full">
                                                        <div className="w-6 h-6 rounded-lg bg-white/5 group-hover:bg-blue-500/10 flex items-center justify-center shrink-0">
                                                            <MessageSquare className="w-2.5 h-2.5 text-slate-500 group-hover:text-blue-500" />
                                                        </div>
                                                        <div className="flex-1 overflow-hidden">
                                                            <p
                                                                className="font-bold text-white truncate text-[10px]"
                                                                style={{ fontSize: `${Math.max(8, fontSize - 1)}px` }}
                                                            >
                                                                {t.label}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Button>
                                            ))
                                        )}
                                    </div>
                                </section>
                            </>
                        )}
                    </div>

                    {/* Analyzer Footer */}
                    <div className="glass-morphism rounded-[1.0rem] p-3 border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-5">
                            <Zap className="w-6 h-6 text-orange-400" />
                        </div>
                        <p className="text-[8px] font-black text-orange-500 uppercase tracking-[0.2em] mb-1">ANALYZER HUB</p>
                        <p className="text-[8px] text-slate-600 font-bold leading-relaxed">
                            Анализ переходов и логики разговора с использованием Llama 3 для проверки реалистичности сценария.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Label({ children, className }: { children: React.ReactNode, className?: string }) {
    return <span className={cn("inline-block", className)}>{children}</span>;
}
