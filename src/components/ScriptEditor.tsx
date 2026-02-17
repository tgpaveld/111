import { useEffect, useMemo, useState } from "react";
import { FileText, Plus, Save, Trash2, Phone, Square, Loader2, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { TextScript, useTextScripts } from "@/hooks/useTextScripts";

export function ScriptEditor() {
  const { scripts, loading, error, saveScript } = useTextScripts();
  const [selectedScriptId, setSelectedScriptId] = useState<string | null>(null);
  const selectedScript = useMemo(
    () => scripts.find((s) => s.id === selectedScriptId) ?? scripts[0] ?? null,
    [scripts, selectedScriptId]
  );
  const [editedContent, setEditedContent] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    if (selectedScript && selectedScriptId !== selectedScript.id) {
      setSelectedScriptId(selectedScript.id);
    }
  }, [selectedScript, selectedScriptId]);

  useEffect(() => {
    if (selectedScript) {
      setEditedContent(selectedScript.content);
      setHasUnsavedChanges(false);
    }
  }, [selectedScript?.id]);

  // Use OpenAI TTS by default now
  const { speak, stop, isLoading, isPlaying } = useTextToSpeech({
    provider: "openai",
    openaiVoice: "onyx", // Male professional voice
    speed: 1.0
  });

  const handleTestCall = () => {
    // Заменяем переменные на тестовые значения
    const testText = editedContent
      .replace(/{имя}/g, "Иван")
      .replace(/{компания}/g, "ТестКомпани")
      .replace(/\[Имя агента\]/g, "Алексей")
      .replace(/\[Название компании\]/g, "AI Caller");

    speak(testText);
  };

  const handleSave = async () => {
    if (!selectedScript) return;
    setIsSaving(true);
    const success = await saveScript({
      ...selectedScript,
      content: editedContent,
    } as TextScript);
    setIsSaving(false);
    if (success) setHasUnsavedChanges(false);
  };

  const handleSelectScript = (script: TextScript) => {
    setSelectedScriptId(script.id);
  };

  return (
    <div className="p-6 space-y-8 animate-fade-in relative overflow-hidden min-h-screen">
      {/* Background Mesh Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-indigo-500/5 blur-[100px] rounded-full -z-10" />

      <div className="flex items-center justify-between relative z-10">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tighter text-white">
            РЕДАКТОР <span className="text-gradient">СКРИПТОВ</span>
          </h1>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse-glow" />
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Sequence Configuration • Active</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => toast.info("Функция создания нового скрипта будет доступна скоро")}
            className="rounded-xl h-10 px-6 border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-black uppercase tracking-widest group"
          >
            <Plus className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            НОВЫЙ СКРИПТ
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasUnsavedChanges || isSaving}
            className="rounded-xl h-10 px-6 gradient-primary shadow-glow shadow-glow-primary hover:scale-105 active:scale-95 transition-all duration-300 font-black text-xs uppercase tracking-widest group"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
            )}
            СОХРАНИТЬ
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10 h-[calc(100vh-180px)]">
        <div className="space-y-6 flex flex-col h-full overflow-hidden">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Моя библиотека</p>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pr-2">
            {loading ? (
              <div className="p-6 glass rounded-2xl flex items-center gap-4 text-slate-400 border-white/5 shadow-inner">
                <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                <span className="text-xs font-black uppercase tracking-widest">Инициализация...</span>
              </div>
            ) : error ? (
              <div className="p-6 glass rounded-2xl text-rose-400 border-rose-500/20 bg-rose-500/5 font-black text-[10px] uppercase tracking-widest">
                {error}
              </div>
            ) : scripts.length === 0 ? (
              <div className="p-6 glass rounded-2xl text-slate-500 text-[10px] font-black uppercase tracking-widest border-white/5 text-center">
                Библиотека пуста
              </div>
            ) : null}

            {scripts.map((script) => (
              <button
                key={script.id}
                onClick={() => handleSelectScript(script)}
                className={cn(
                  "w-full text-left p-5 rounded-[1.5rem] border transition-all duration-500 group/item relative overflow-hidden",
                  selectedScript?.id === script.id
                    ? "bg-blue-600/10 border-blue-500/40 shadow-glow-primary/20 scale-[1.02]"
                    : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.05]"
                )}
              >
                {selectedScript?.id === script.id && (
                  <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                )}
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500",
                      selectedScript?.id === script.id ? "gradient-primary text-white shadow-glow" : "bg-white/5 text-slate-500 group-hover/item:text-slate-300"
                    )}>
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={cn("text-xs font-black uppercase tracking-tight transition-colors", selectedScript?.id === script.id ? "text-white" : "text-slate-500 group-hover/item:text-slate-300")}>
                        {script.name}
                      </p>
                      <p className="text-[8px] text-slate-600 font-bold uppercase tracking-widest mt-1 line-clamp-1">
                        {script.content.slice(0, 30)}...
                      </p>
                    </div>
                  </div>
                  {script.isActive && (
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[7px] font-black uppercase tracking-widest text-emerald-400">Live</span>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 glass rounded-[2.5rem] p-8 border-white/5 shadow-premium relative overflow-hidden group h-full flex flex-col">
          {!selectedScript ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
              <FileText className="w-16 h-16 text-slate-500" />
              <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Выберите скрипт для начала работы</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex-1 max-w-xl">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1">Название конфигурации</p>
                  <Input
                    value={selectedScript.name}
                    className="bg-white/5 border-white/10 h-12 rounded-2xl text-lg font-black tracking-tight text-white focus:ring-primary/50 shadow-inner"
                    readOnly
                  />
                </div>
                <div className="flex items-center gap-3 self-end pb-1 ml-6">
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled
                    className="w-11 h-11 text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>

                  {isPlaying ? (
                    <Button
                      variant="destructive"
                      onClick={stop}
                      className="rounded-2xl h-11 px-6 font-black uppercase tracking-widest text-xs shadow-lg shadow-rose-500/20 animate-pulse-glow"
                    >
                      <Square className="w-4 h-4 mr-2" /> ОСТАНОВИТЬ
                    </Button>
                  ) : (
                    <Button
                      onClick={handleTestCall}
                      disabled={isLoading}
                      className="rounded-2xl h-11 px-6 bg-slate-100 hover:bg-white text-slate-950 font-black uppercase tracking-widest text-xs shadow-lg shadow-white/5 hover:scale-105 active:scale-95 transition-all group"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Phone className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                      )}
                      ТЕСТОВЫЙ ЗВОНОК
                    </Button>
                  )}
                </div>
              </div>

              <div className="flex-1 flex flex-col min-h-0 relative z-10">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 ml-1">Контент диалога</p>
                <div className="relative group/editor flex-1 flex flex-col min-h-0">
                  <Textarea
                    value={editedContent}
                    onChange={(e) => {
                      setEditedContent(e.target.value);
                      setHasUnsavedChanges(true);
                    }}
                    className="flex-1 bg-slate-950/50 border-white/10 p-6 rounded-[2rem] font-mono text-sm leading-relaxed text-slate-200 placeholder:text-slate-800 focus:ring-primary/30 shadow-inner resize-none no-scrollbar"
                    placeholder="Введите текст скрипта..."
                  />
                  {hasUnsavedChanges && (
                    <div className="absolute top-4 right-4 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full animate-fade-in shadow-lg">
                      <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest">Не сохранено</span>
                    </div>
                  )}
                </div>

                <div className="mt-8 p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 relative overflow-hidden group/vars transition-all duration-500 hover:bg-white/[0.04]">
                  <div className="absolute -right-16 -bottom-16 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover/vars:scale-150 transition-transform duration-1000" />
                  <div className="flex items-center gap-3 mb-3">
                    <Zap className="w-4 h-4 text-primary" />
                    <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Динамические переменные</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { code: '{имя}', label: 'Имя клиента' },
                      { code: '{компания}', label: 'Название компании' },
                      { code: '[Имя агента]', label: 'Профиль AI' },
                      { code: '[Дата]', label: 'Текущий таймштамп' },
                    ].map((v, i) => (
                      <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-white/5 group/v cursor-default hover:border-primary/30 transition-colors">
                        <code className="text-[10px] font-black text-primary uppercase tracking-tight">{v.code}</code>
                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{v.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
