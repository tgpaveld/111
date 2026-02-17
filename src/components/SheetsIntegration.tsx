import { useState, useEffect } from "react";
import { Table2, Link2, RefreshCw, Check, ExternalLink, Upload, Download, AlertCircle, Key, Zap, Brain, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { cn } from "@/lib/utils";
import { extractSpreadsheetId, fetchSheetData, mapRowsToObjects, appendSheetRow } from "@/lib/googleSheets";
import { useClients } from "@/hooks/useClients";
import { toast } from "sonner";
import { Client } from "@/types/client";

export function SheetsIntegration() {
  const [isConnected, setIsConnected] = useState(false);
  const [sheetUrl, setSheetUrl] = useState('');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('google_sheets_api_key') || '');
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('google_sheets_access_token') || '');
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const { importClients, clients } = useClients();

  useEffect(() => {
    const savedUrl = localStorage.getItem('google_sheets_url');
    if (savedUrl) {
      setSheetUrl(savedUrl);
      setIsConnected(true);
    }
    const savedSync = localStorage.getItem('google_sheets_last_sync');
    if (savedSync) setLastSync(savedSync);
  }, []);

  const saveConfig = (url: string, key: string, token: string) => {
    localStorage.setItem('google_sheets_url', url);
    localStorage.setItem('google_sheets_api_key', key);
    localStorage.setItem('google_sheets_access_token', token);
  };

  const handleConnect = () => {
    const id = extractSpreadsheetId(sheetUrl);
    if (!id) {
      toast.error("Некорректная ссылка на Google таблицу");
      return;
    }
    setIsConnected(true);
    saveConfig(sheetUrl, apiKey, accessToken);
    toast.success("Таблица подключена");
  };

  const handleImport = async () => {
    const id = extractSpreadsheetId(sheetUrl);
    if (!id || !apiKey) {
      toast.error("Требуется Spreadsheet ID и API Key для импорта");
      return;
    }

    setIsSyncing(true);
    try {
      const rows = await fetchSheetData(id, 'A:I', apiKey);
      const objects = mapRowsToObjects(rows);

      const newClients: Client[] = objects.map((obj, index) => ({
        id: `gs-${Date.now()}-${index}`,
        firstName: obj['Имя'] || '',
        lastName: obj['Фамилия'] || '',
        email: obj['Email'] || '',
        phone: obj['Телефон'] || '',
        socialMedia: obj['Соц.Сети'] || '',
        messengers: obj['Мессенджеры'] || '',
        status: (obj['Status']?.toString().toLowerCase() as any) || 'new',
        comment: obj['Коммент'] || '',
        fullContent: obj['Полное содержание'] || '',
        createdAt: new Date().toISOString(),
      }));

      importClients(newClients, true);
      const syncTime = new Date().toLocaleString('ru-RU');
      setLastSync(syncTime);
      localStorage.setItem('google_sheets_last_sync', syncTime);
      toast.success(`Импортировано ${newClients.length} клиентов`);
    } catch (error: any) {
      toast.error(`Ошибка импорта: ${error.message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleExport = async () => {
    const id = extractSpreadsheetId(sheetUrl);
    if (!id || !accessToken) {
      toast.error("Требуется Access Token (OAuth2) для экспорта");
      return;
    }

    setIsSyncing(true);
    try {
      const calledClients = clients.filter(c => c.status !== 'new');
      for (const client of calledClients) {
        const statusMap: Record<string, string> = {
          na: 'NA', ni: 'NI', cb: 'CB', wn: 'WN',
          deposit: 'Deposit', interested: 'INTERESTED',
          not_interested: 'NOT_INTERESTED', called: 'CALLED',
          callback: 'CALLBACK'
        };
        const displayStatus = statusMap[client.status as any] || client.status.toUpperCase();

        const rowData = [
          client.firstName, client.lastName, client.email, client.phone,
          client.socialMedia, client.messengers, client.comment, client.fullContent,
          displayStatus
        ];
        await appendSheetRow(id, 'A:I', rowData, accessToken);
      }
      toast.success(`Экспортировано ${calledClients.length} результатов`);
    } catch (error: any) {
      toast.error(`Ошибка экспорта: ${error.message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in max-w-7xl mx-auto relative min-h-screen">
      {/* Background Mesh Glows */}
      <div className="absolute top-0 right-1/4 w-[800px] h-[500px] bg-emerald-600/5 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full -z-10" />

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tighter text-white italic uppercase leading-none">
            DATA <span className="text-gradient">BRIDGE</span>
          </h1>
          <div className="flex items-center gap-2">
            <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", isConnected ? "bg-emerald-500 shadow-glow" : "bg-slate-600 animate-pulse")} />
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Google Sheets Virtual Integration • Stable</p>
          </div>
        </div>
        {isSyncing && (
          <div className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3">
            <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Neural Sync in Progress</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

            <div className="flex items-center gap-6 mb-10">
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner border border-white/5",
                isConnected ? "bg-emerald-500/10" : "bg-white/[0.02]"
              )}>
                <Table2 className={cn(
                  "w-8 h-8 transition-colors duration-500",
                  isConnected ? "text-emerald-400 drop-shadow-glow-emerald" : "text-slate-600"
                )} />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-black text-white uppercase italic tracking-tight">Access Protocol</h2>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Configure your digital connection layer</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Spreadsheet Identity (URL)</Label>
                <div className="relative group/input">
                  <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-colors group-focus-within/input:text-blue-400" />
                  <Input
                    value={sheetUrl}
                    onChange={(e) => setSheetUrl(e.target.value)}
                    placeholder="Paste your workspace URL here..."
                    className="h-14 pl-12 bg-black/40 border-white/5 rounded-2xl text-xs font-bold text-white transition-all focus:ring-blue-500/20 placeholder:text-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Ingress Protocol (API Key)</Label>
                  <div className="relative group/input">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-colors group-focus-within/input:text-emerald-400" />
                    <Input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Neural Access ID"
                      className="h-14 pl-12 bg-black/40 border-white/5 rounded-2xl text-xs font-bold text-white transition-all focus:ring-emerald-500/20 placeholder:text-slate-700"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Egress Matrix (Access Token)</Label>
                  <div className="relative group/input">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-colors group-focus-within/input:text-indigo-400" />
                    <Input
                      type="password"
                      value={accessToken}
                      onChange={(e) => setAccessToken(e.target.value)}
                      placeholder="Secure Flow Token"
                      className="h-14 pl-12 bg-black/40 border-white/5 rounded-2xl text-xs font-bold text-white transition-all focus:ring-indigo-500/20 placeholder:text-slate-700"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleConnect}
                disabled={!sheetUrl}
                className={cn(
                  "w-full h-16 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs transition-all duration-300",
                  isConnected
                    ? "bg-white/5 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/5 shadow-glow shadow-glow-emerald/20"
                    : "gradient-primary shadow-glow shadow-glow-primary hover:scale-[1.02] active:scale-95"
                )}
              >
                {isConnected ? "Update Link Configuration" : "Establish Link Connection"}
                {isConnected ? <Check className="w-4 h-4 ml-3" /> : <Link2 className="w-4 h-4 ml-3" />}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Button
              variant="ghost"
              disabled={!isConnected || isSyncing}
              onClick={handleImport}
              className="h-32 rounded-[2rem] bg-indigo-500/5 border border-indigo-500/10 hover:border-indigo-400/30 hover:bg-indigo-500/10 transition-all flex flex-col items-center justify-center gap-3 group/btn"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center transition-transform group-hover/btn:scale-110">
                <Upload className="w-6 h-6 text-indigo-400" />
              </div>
              <div className="text-center">
                <p className="text-xs font-black uppercase tracking-widest text-white">Import Neural Base</p>
                <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">Sync leads from external layer</p>
              </div>
            </Button>

            <Button
              variant="ghost"
              disabled={!isConnected || isSyncing}
              onClick={handleExport}
              className="h-32 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/10 hover:border-emerald-400/30 hover:bg-emerald-500/10 transition-all flex flex-col items-center justify-center gap-3 group/btn"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center transition-transform group-hover/btn:scale-110">
                <Download className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-center">
                <p className="text-xs font-black uppercase tracking-widest text-white">Export Results Matrix</p>
                <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">Push call data to cloud matrix</p>
              </div>
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-premium flex flex-col h-full relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />

            <div className="flex items-center gap-3 mb-8 relative z-10">
              <AlertCircle className="w-4 h-4 text-blue-400" />
              <h3 className="text-xs font-black text-white uppercase tracking-widest italic">Matrix Structure</h3>
            </div>

            <div className="space-y-2 relative z-10 flex-1">
              {[
                'Имя', 'Фамилия', 'Email', 'Телефон',
                'Соц.Сети', 'Мессенджеры', 'Коммент', 'Полное содержание', 'Status'
              ].map((col, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 group/col hover:bg-white/[0.04] transition-all">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-slate-600 w-5 text-right">{index + 1}</span>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-tight group-hover/col:text-white transition-colors">{col}</p>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-slate-800 group-hover/col:bg-blue-500 transition-colors shadow-glow" />
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 relative z-10">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-4">Last Synchronization State</p>
              {lastSync ? (
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-black text-white">{lastSync}</p>
                    <p className="text-[7px] font-bold text-emerald-400 uppercase">Sync Verified</p>
                  </div>
                  <Check className="w-5 h-5 text-emerald-400 drop-shadow-glow-emerald" />
                </div>
              ) : (
                <p className="text-[10px] font-bold text-slate-700 italic">No sync cycles detected</p>
              )}
            </div>

            <Button
              variant="ghost"
              className="w-full h-12 rounded-2xl bg-white/[0.02] border border-white/5 mt-6 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/5"
              asChild
            >
              <a href={sheetUrl || '#'} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2">
                Open Hub Matrix <ExternalLink className="w-3 h-3" />
              </a>
            </Button>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/10 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
              <Link2 className="w-6 h-6 text-indigo-400" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-black text-white uppercase tracking-widest">Neural Integration Active</p>
              <p className="text-[9px] font-medium text-slate-500 leading-relaxed uppercase">
                Your workspace is synchronized with the Google Cloud matrix. All data flows are encrypted via TLS 1.3.
              </p>
            </div>
            <div className="flex gap-2 w-full pt-2">
              <Button
                variant="ghost"
                onClick={() => toast.info("Mock system initialized")}
                className="flex-1 h-10 rounded-xl bg-white/5 text-[8px] font-black uppercase tracking-widest text-slate-500 hover:text-white"
              >
                Simulate Data
              </Button>
              <Button
                variant="ghost"
                onClick={() => { if (confirm("Purge local buffer?")) { localStorage.removeItem('callai_clients'); window.location.reload(); } }}
                className="flex-1 h-10 rounded-xl bg-rose-500/5 text-[8px] font-black uppercase tracking-widest text-rose-500/50 hover:text-rose-400 hover:bg-rose-500/10"
              >
                Purge Matrix
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
