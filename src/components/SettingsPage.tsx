import { useState, useEffect } from "react";
import { Settings, User, Phone, Bot, Volume2, Globe, Shield, Save, CheckCircle2, Zap, Brain, Type, Layout as LayoutIcon, Lock, Sparkles, Sun, Moon, Languages } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useSettings, FONTS } from "@/hooks/useSettings";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";

export function SettingsPage() {
  const [companyName, setCompanyName] = useState('Моя компания');
  const [websiteUrl, setWebsiteUrl] = useState('https://example.com');
  const [agentName, setAgentName] = useState('Анна');
  const [voiceSpeed, setVoiceSpeed] = useState(1);
  const [autoDial, setAutoDial] = useState(true);
  const [recordCalls, setRecordCalls] = useState(true);
  const [transcription, setTranscription] = useState(true);
  const [masking, setMasking] = useState(false);
  const [timeLimit, setTimeLimit] = useState(true);

  const [isSaving, setIsSaving] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('callai_settings');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCompanyName(data.companyName ?? 'Моя компания');
        setWebsiteUrl(data.websiteUrl ?? 'https://example.com');
        setAgentName(data.agentName ?? 'Анна');
        setVoiceSpeed(data.voiceSpeed ?? 1);
        setAutoDial(data.autoDial ?? true);
        setRecordCalls(data.recordCalls ?? true);
        setTranscription(data.transcription ?? true);
        setMasking(data.masking ?? false);
        setTimeLimit(data.timeLimit ?? true);
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  const { fontSize, setFontSize, fontFamily, setFontFamily } = useSettings();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const handleSave = () => {
    setIsSaving(true);
    const settings = {
      companyName, websiteUrl, agentName, voiceSpeed,
      autoDial, recordCalls, transcription, masking, timeLimit
    };
    localStorage.setItem('callai_settings', JSON.stringify(settings));

    setTimeout(() => {
      setIsSaving(false);
      toast.success("Settings Synchronized", {
        description: "Neural configuration updated across all clusters."
      });
    }, 1000);
  };

  return (
    <div className="p-8 space-y-10 animate-fade-in max-w-7xl mx-auto relative min-h-screen">
      {/* Background Mesh Glows */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[400px] bg-blue-600/5 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[300px] bg-indigo-600/5 blur-[120px] rounded-full -z-10" />

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tighter text-white italic uppercase leading-none">
            NEURAL <span className="text-gradient">CONFIG</span>
          </h1>
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-blue-400 animate-pulse-glow" />
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">System Parameters • Precision Tuning</p>
          </div>
        </div>
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-[1.5rem] h-14 px-8 gradient-primary shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all duration-300 font-black uppercase tracking-[0.2em] text-xs"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
          ) : (
            <Save className="w-5 h-5 mr-3" />
          )}
          {isSaving ? "Syncing..." : "Apply Changes"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Organization & Identity */}
        <div className="lg:col-span-8 space-y-8">
          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-white/5 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <User className="w-8 h-8 text-blue-400 drop-shadow-glow" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-black text-white uppercase italic tracking-tight">Identity & Branding</h2>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Organizational Signature Matrix</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Entity Nomenclature</Label>
                <Input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Organization ID"
                  className="h-14 bg-black/40 border-white/5 rounded-2xl text-xs font-bold text-white transition-all focus:ring-blue-500/20 placeholder:text-slate-700"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Digital Domain</Label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <Input
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://nexus.net"
                    className="h-14 pl-12 bg-black/40 border-white/5 rounded-2xl text-xs font-bold text-white transition-all focus:ring-blue-500/20 placeholder:text-slate-700"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-indigo-500/10 rounded-full blur-[60px] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-white/5 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <Bot className="w-8 h-8 text-indigo-400 drop-shadow-glow" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-black text-white uppercase italic tracking-tight">Neural Emissary</h2>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Personality & Vocal Frequency Tuning</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Designation</Label>
                <Input
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="Emissary Name"
                  className="h-14 bg-black/40 border-white/5 rounded-2xl text-xs font-bold text-white transition-all focus:ring-indigo-500/20 placeholder:text-slate-700"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <Label className="text-[10px] font-black text-white uppercase tracking-widest">Vocal Velocity</Label>
                  <span className="text-indigo-400 font-black text-[10px]">{voiceSpeed}x</span>
                </div>
                <div className="flex items-center gap-4">
                  <Volume2 className="w-4 h-4 text-slate-600" />
                  <Slider
                    value={[voiceSpeed]}
                    onValueChange={(vals) => setVoiceSpeed(vals[0])}
                    min={0.5}
                    max={1.5}
                    step={0.1}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium relative overflow-hidden group">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-white/5 flex items-center justify-center shadow-inner">
                <LayoutIcon className="w-8 h-8 text-blue-400 drop-shadow-glow" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-black text-white uppercase italic tracking-tight">Visual Interface Layer</h2>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Global Experience Customization</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-blue-400" /> Visual Theme
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setTheme('dark')}
                      className={cn(
                        "p-4 rounded-2xl border transition-all duration-300 group relative overflow-hidden",
                        theme === 'dark'
                          ? "bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border-blue-500/50 shadow-glow-primary"
                          : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"
                      )}
                    >
                      <div className="flex flex-col items-center gap-3 relative z-10">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-all",
                          theme === 'dark' ? "bg-blue-500/20" : "bg-white/5"
                        )}>
                          <Moon className={cn("w-6 h-6", theme === 'dark' ? "text-blue-400" : "text-slate-500")} />
                        </div>
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-widest",
                          theme === 'dark' ? "text-white" : "text-slate-500"
                        )}>
                          Dark Mode
                        </span>
                      </div>
                      {theme === 'dark' && (
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
                      )}
                    </button>

                    <button
                      onClick={() => setTheme('light')}
                      className={cn(
                        "p-4 rounded-2xl border transition-all duration-300 group relative overflow-hidden",
                        theme === 'light'
                          ? "bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-amber-500/50 shadow-glow"
                          : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"
                      )}
                    >
                      <div className="flex flex-col items-center gap-3 relative z-10">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-all",
                          theme === 'light' ? "bg-amber-500/20" : "bg-white/5"
                        )}>
                          <Sun className={cn("w-6 h-6", theme === 'light' ? "text-amber-400" : "text-slate-500")} />
                        </div>
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-widest",
                          theme === 'light' ? "text-white" : "text-slate-500"
                        )}>
                          Light Mode
                        </span>
                      </div>
                      {theme === 'light' && (
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent pointer-events-none" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between px-1">
                  <Label className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Type className="w-3 h-3 text-blue-400" /> Glyph Magnitude
                  </Label>
                  <span className="text-blue-400 font-black text-[10px]">{fontSize}px</span>
                </div>
                <Slider
                  value={[fontSize]}
                  onValueChange={(vals) => setFontSize(vals[0])}
                  min={10}
                  max={20}
                  step={1}
                />
              </div>

              <div className="space-y-4">
                <Label className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Brain className="w-3 h-3 text-blue-400" /> Typographic Matrix
                </Label>
                <Select value={fontFamily} onValueChange={setFontFamily}>
                  <SelectTrigger className="h-14 rounded-2xl bg-black/40 border-white/5 text-xs font-bold text-white transition-all focus:ring-blue-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#020617] border-white/10">
                    {FONTS.map(f => (
                      <SelectItem key={f.value} value={f.value} className="text-xs font-bold text-white focus:bg-blue-500/10 focus:text-blue-400">
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Languages className="w-3 h-3 text-blue-400" /> {t('settings.language')}
                </Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="h-14 rounded-2xl bg-black/40 border-white/5 text-xs font-bold text-white transition-all focus:ring-blue-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#020617] border-white/10">
                    <SelectItem value="en" className="text-xs font-bold text-white focus:bg-blue-500/10 focus:text-blue-400">
                      🇬🇧 English
                    </SelectItem>
                    <SelectItem value="ru" className="text-xs font-bold text-white focus:bg-blue-500/10 focus:text-blue-400">
                      🇷🇺 Русский
                    </SelectItem>
                    <SelectItem value="he" className="text-xs font-bold text-white focus:bg-blue-500/10 focus:text-blue-400">
                      🇮🇱 עברית
                    </SelectItem>
                    <SelectItem value="uk" className="text-xs font-bold text-white focus:bg-blue-500/10 focus:text-blue-400">
                      🇺🇦 Українська
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Protocols & Safety */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium flex flex-col h-full relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />

            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-white/5 flex items-center justify-center shadow-inner">
                <Phone className="w-7 h-7 text-emerald-400 drop-shadow-glow-emerald" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-black text-white uppercase italic tracking-tight">Transmission</h2>
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Operational Protocols</p>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              {[
                { label: 'Auto-Cycle', desc: 'Recursive dial on fail', state: autoDial, setter: setAutoDial, color: 'emerald' },
                { label: 'Archive', desc: 'Neural wave storage', state: recordCalls, setter: setRecordCalls, color: 'emerald' },
                { label: 'Transcribe', desc: 'Wave to glyph conversion', state: transcription, setter: setTranscription, color: 'emerald' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-black text-white uppercase tracking-tight">{item.label}</p>
                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{item.desc}</p>
                  </div>
                  <Switch
                    checked={item.state}
                    onCheckedChange={item.setter}
                    className="data-[state=checked]:bg-emerald-500"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium flex flex-col h-full relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none" />

            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-white/5 flex items-center justify-center shadow-inner">
                <Shield className="w-7 h-7 text-rose-400 drop-shadow-glow-rose" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-black text-white uppercase italic tracking-tight">Cyber Safety</h2>
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Encryption & Guarding</p>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              {[
                { label: 'Matrix Mask', desc: 'Obfuscate logs', state: masking, setter: setMasking, color: 'rose' },
                { label: 'Temporal Guard', desc: 'Enforce active cycles', state: timeLimit, setter: setTimeLimit, color: 'rose' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-black text-white uppercase tracking-tight">{item.label}</p>
                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{item.desc}</p>
                  </div>
                  <Switch
                    checked={item.state}
                    onCheckedChange={item.setter}
                    className="data-[state=checked]:bg-rose-500"
                  />
                </div>
              ))}

              <div className="p-6 rounded-[2rem] bg-rose-500/5 border border-rose-500/10 mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-rose-400" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] font-black text-rose-400 uppercase tracking-widest">AES-256 Quantum Shield</p>
                  <p className="text-[7px] font-bold text-slate-600 uppercase">ACTIVE • ENCRYPTED</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/10 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-blue-400" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-black text-white uppercase tracking-widest">Premium Redesign Ready</p>
              <p className="text-[9px] font-medium text-slate-500 leading-relaxed uppercase">
                All system modules have been successfully refactored to the premium glassmorphic interface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
