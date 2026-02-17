import { useState } from "react";
import { Search, Plus, Phone, Mail, MessageCircle, MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Client } from "@/types/client";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Save } from "lucide-react";

import { useClients } from "@/hooks/useClients";
import { toast } from "sonner";

const statusConfig: Record<string, { label: string; className: string }> = {
  new: { label: 'Новый', className: 'bg-primary/20 text-primary' },
  called: { label: 'Позвонили', className: 'bg-muted text-muted-foreground' },
  callback: { label: 'Перезвонить', className: 'bg-warning/20 text-warning' },
  interested: { label: 'Заинтересован', className: 'bg-success/20 text-success' },
  not_interested: { label: 'Не интересует', className: 'bg-destructive/20 text-destructive' },
  na: { label: 'Не ответил (NA)', className: 'bg-slate-500/20 text-slate-400' },
  ni: { label: 'Не заинтер. (NI)', className: 'bg-destructive/10 text-destructive/80' },
  cb: { label: 'Перезвонить (CB)', className: 'bg-warning/10 text-warning/80' },
  wn: { label: 'Непр. номер (WN)', className: 'bg-orange-500/20 text-orange-400' },
  deposit: { label: 'Депозит', className: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' },
};

export function ClientsTable() {
  const [searchQuery, setSearchQuery] = useState('');
  const { clients, loading, addClient, deleteClient } = useClients();
  const [isAdding, setIsAdding] = useState(false);
  const [newClient, setNewClient] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    socialMedia: '',
    messengers: '',
    comment: '',
    status: 'new' as const
  });

  const filteredClients = clients.filter(client =>
    `${client.firstName} ${client.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.phone.includes(searchQuery)
  );

  const handleSave = () => {
    if (!newClient.firstName || !newClient.phone) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    addClient({
      ...newClient,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      fullContent: ''
    });

    toast.success("Клиент добавлен", {
      description: `${newClient.firstName} ${newClient.lastName} сохранен в базу`
    });
    setIsAdding(false);
    setNewClient({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      socialMedia: '',
      messengers: '',
      comment: '',
      status: 'new'
    });
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight text-white mb-0.5">
            База <span className="text-gradient">Клиентов</span>
          </h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest italic">Management & Leads</p>
        </div>
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="rounded-xl h-10 px-6 gradient-primary shadow-glow-primary hover:scale-105 transition-all duration-300 font-bold uppercase tracking-widest text-xs group">
              <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
              Добавить клиента
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0f172a] border-white/10 text-white sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Новый клиент</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first-name">Имя</Label>
                  <Input
                    id="first-name"
                    value={newClient.firstName}
                    onChange={e => setNewClient(prev => ({ ...prev, firstName: e.target.value }))}
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Фамилия</Label>
                  <Input
                    id="last-name"
                    value={newClient.lastName}
                    onChange={e => setNewClient(prev => ({ ...prev, lastName: e.target.value }))}
                    className="bg-white/5 border-white/10"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newClient.email}
                  onChange={e => setNewClient(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Телефон</Label>
                <Input
                  id="phone"
                  value={newClient.phone}
                  onChange={e => setNewClient(prev => ({ ...prev, phone: e.target.value }))}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="social" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Соц. Сети</Label>
                  <Input
                    id="social"
                    value={newClient.socialMedia}
                    onChange={e => setNewClient(prev => ({ ...prev, socialMedia: e.target.value }))}
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="messengers" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Мессенджеры</Label>
                  <Input
                    id="messengers"
                    value={newClient.messengers}
                    onChange={e => setNewClient(prev => ({ ...prev, messengers: e.target.value }))}
                    className="bg-white/5 border-white/10"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="comment" className="text-[10px] font-black uppercase tracking-widest text-slate-500">Комментарий</Label>
                <Input
                  id="comment"
                  value={newClient.comment}
                  onChange={e => setNewClient(prev => ({ ...prev, comment: e.target.value }))}
                  className="bg-white/5 border-white/10"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSave} className="gradient-primary w-full">
                <Save className="w-4 h-4 mr-2" /> Сохранить клиента
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="glass rounded-xl p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Поиск по имени, email или телефону..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Имя</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Контакты</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Соц.сети</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Мессенджеры</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Статус</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Комментарий</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-border/50 hover:bg-secondary/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {client.firstName[0]}{client.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {client.firstName} {client.lastName}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        {client.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        {client.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-muted-foreground">
                      {client.socialMedia || '—'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {client.messengers || '—'}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium",
                      statusConfig[client.status].className
                    )}>
                      {statusConfig[client.status].label}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-muted-foreground max-w-[200px] truncate block">
                      {client.comment || '—'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => toast.success(`Выполняется вызов: ${client.phone}`)}>
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => {
                        if (confirm(`Удалить клиента ${client.firstName}?`)) {
                          deleteClient(client.id);
                          toast.error("Клиент удален");
                        }
                      }} className="w-8 h-8 text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
