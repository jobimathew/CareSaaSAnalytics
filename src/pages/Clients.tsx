import { useState } from "react";
import { clients, type Client } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Phone, MapPin, Clock, User, Heart, Wallet, TrendingDown, BarChart3, AlertTriangle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const statusBadge: Record<string, string> = {
  active: "bg-success/10 text-success border-success/20",
  inactive: "bg-muted text-muted-foreground border-border",
  pending: "bg-warning/10 text-warning border-warning/20",
  churned: "bg-destructive/10 text-destructive border-destructive/20",
};
const statusLabel: Record<string, string> = {
  active: "Aktiv", inactive: "Inaktiv", pending: "Ausstehend", churned: "Abgewandert",
};

function getRiskColor(risk: number) {
  if (risk > 60) return "text-destructive";
  if (risk > 30) return "text-warning";
  return "text-success";
}

function getSegment(c: Client): string {
  if (c.status === "churned") return "Abgewandert";
  if (c.churnRisk > 60) return "Abwanderungsgefahr";
  if (c.visitFrequency >= 8) return "Hoch-Frequenz";
  if (c.visitFrequency >= 4 && c.visitFrequency < 8) return "Mittel";
  if (c.visitFrequency > 0 && c.visitFrequency < 4) return "Niedrig-Engagement";
  if (c.seasonalServices.length > 0 && c.visitFrequency === 0) return "Saisonal";
  return "Inaktiv";
}

export default function Clients() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Client | null>(null);
  const [segment, setSegment] = useState("all");
  const [tab, setTab] = useState("overview");

  let filtered = clients.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase())
  );
  if (segment !== "all") {
    filtered = filtered.filter((c) => getSegment(c) === segment);
  }

  const segments = [...new Set(clients.map(getSegment))];

  return (
    <div className="space-y-4">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="overview">Übersicht</TabsTrigger>
          <TabsTrigger value="analytics">Klient-Analytik</TabsTrigger>
          <TabsTrigger value="segments">Segmente</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex gap-2 items-center">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Klient suchen..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8" />
              </div>
              <Select value={segment} onValueChange={setSegment}>
                <SelectTrigger className="w-[160px] h-9 text-xs"><SelectValue placeholder="Segment" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle Segmente</SelectItem>
                  {segments.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" /> Klient hinzufügen</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Neuen Klienten anlegen</DialogTitle></DialogHeader>
                <div className="space-y-3 pt-2">
                  <div><Label>Name</Label><Input placeholder="Vor- und Nachname" /></div>
                  <div><Label>Adresse</Label><Input placeholder="Straße und Hausnummer" /></div>
                  <div><Label>Bezirk</Label><Input placeholder="Bezirk" /></div>
                  <div><Label>Telefon</Label><Input placeholder="+49..." /></div>
                  <div><Label>Pflegebedarf</Label><Textarea placeholder="Beschreibung" /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><Label>Besuchsdauer (Min.)</Label><Input type="number" placeholder="45" /></div>
                    <div><Label>Pflegegrad</Label><Input placeholder="Pflegegrad 1-5" /></div>
                  </div>
                  <Button className="w-full gradient-primary text-primary-foreground">Speichern</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((client) => (
              <Card key={client.id} className="hover:shadow-md transition-shadow cursor-pointer animate-fade-in" onClick={() => setSelected(client)}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{client.name}</CardTitle>
                      <p className="text-[10px] text-muted-foreground">{client.careLevel} · {client.district}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className={statusBadge[client.status]}>{statusLabel[client.status]}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-3.5 w-3.5 shrink-0" />{client.address}, {client.city}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><Phone className="h-3.5 w-3.5 shrink-0" />{client.phone}</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><User className="h-3.5 w-3.5 shrink-0" />{client.assignedCaregiver}</div>
                    <span className={`text-xs font-semibold ${getRiskColor(client.churnRisk)}`}>{client.churnRisk}% Risiko</span>
                  </div>
                  <div className="pt-1 border-t">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Budget</span>
                      <span>€{client.usedBudget.toLocaleString()} / €{client.approvedBudget.toLocaleString()}</span>
                    </div>
                    <Progress value={client.approvedBudget > 0 ? (client.usedBudget / client.approvedBudget) * 100 : 0} className="h-1.5" />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {client.servicesUsed.slice(0, 3).map((s) => (
                      <Badge key={s} variant="secondary" className="text-[10px] px-1.5 py-0">{s}</Badge>
                    ))}
                    {client.servicesUsed.length > 3 && <Badge variant="secondary" className="text-[10px] px-1.5 py-0">+{client.servicesUsed.length - 3}</Badge>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-4 space-y-4">
          {/* KPI summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><Heart className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Ø Zufriedenheit</span></div>
              <p className="text-xl font-bold">{(clients.reduce((s, c) => s + c.satisfactionScore, 0) / clients.length).toFixed(1)}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><BarChart3 className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">Ø Besuche/Klient</span></div>
              <p className="text-xl font-bold">{Math.round(clients.reduce((s, c) => s + c.totalVisits, 0) / clients.length)}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><Wallet className="h-4 w-4 text-success" /><span className="text-xs text-muted-foreground">Gesamt genutzt</span></div>
              <p className="text-xl font-bold">€{(clients.reduce((s, c) => s + c.usedBudget, 0) / 1000).toFixed(0)}k</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">Risiko-Klienten</span></div>
              <p className="text-xl font-bold">{clients.filter((c) => c.churnRisk > 30 && c.status === "active").length}</p>
            </Card>
          </div>

          {/* Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Klient</TableHead>
                    <TableHead>Bezirk</TableHead>
                    <TableHead>Pflegegrad</TableHead>
                    <TableHead className="text-right">Besuche</TableHead>
                    <TableHead className="text-right">Freq./Mo.</TableHead>
                    <TableHead className="text-right">Zufriedenheit</TableHead>
                    <TableHead className="text-right">Budget genutzt</TableHead>
                    <TableHead className="text-right">Risiko</TableHead>
                    <TableHead>Segment</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((c) => (
                    <TableRow key={c.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(c)}>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell>{c.district}</TableCell>
                      <TableCell>{c.careLevel}</TableCell>
                      <TableCell className="text-right">{c.totalVisits}</TableCell>
                      <TableCell className="text-right">{c.visitFrequency}</TableCell>
                      <TableCell className="text-right">{c.satisfactionScore}</TableCell>
                      <TableCell className="text-right">{c.approvedBudget > 0 ? `${Math.round((c.usedBudget / c.approvedBudget) * 100)}%` : "–"}</TableCell>
                      <TableCell className={`text-right font-semibold ${getRiskColor(c.churnRisk)}`}>{c.churnRisk}%</TableCell>
                      <TableCell><Badge variant="secondary" className="text-[10px]">{getSegment(c)}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="segments" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {segments.map((s) => {
              const count = clients.filter((c) => getSegment(c) === s).length;
              return (
                <Card key={s} className="p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setSegment(s); setTab("overview"); }}>
                  <p className="text-xs text-muted-foreground mb-1">{s}</p>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="text-[10px] text-muted-foreground">Klienten</p>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Client Detail Dialog */}
      {selected && (
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                {selected.name}
                <Badge variant="outline" className={statusBadge[selected.status]}>{statusLabel[selected.status]}</Badge>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-muted-foreground text-xs">Bezirk</p><p className="font-medium">{selected.district}</p></div>
                <div><p className="text-muted-foreground text-xs">Pflegegrad</p><p className="font-medium">{selected.careLevel}</p></div>
                <div><p className="text-muted-foreground text-xs">Erster Besuch</p><p className="font-medium">{selected.firstServiceDate}</p></div>
                <div><p className="text-muted-foreground text-xs">Letzter Besuch</p><p className="font-medium">{selected.lastServiceDate}</p></div>
                <div><p className="text-muted-foreground text-xs">Besuche gesamt</p><p className="font-medium">{selected.totalVisits}</p></div>
                <div><p className="text-muted-foreground text-xs">Frequenz/Monat</p><p className="font-medium">{selected.visitFrequency}</p></div>
                <div><p className="text-muted-foreground text-xs">Zufriedenheit</p><p className="font-medium">{selected.satisfactionScore} / 5</p></div>
                <div><p className="text-muted-foreground text-xs">Churn-Risiko</p><p className={`font-semibold ${getRiskColor(selected.churnRisk)}`}>{selected.churnRisk}%</p></div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">Budget</p>
                <div className="flex justify-between text-xs mb-1">
                  <span>€{selected.usedBudget.toLocaleString()} genutzt</span>
                  <span>€{selected.approvedBudget.toLocaleString()} bewilligt</span>
                </div>
                <Progress value={selected.approvedBudget > 0 ? (selected.usedBudget / selected.approvedBudget) * 100 : 0} className="h-2" />
                {selected.rejectedAmount > 0 && <p className="text-xs text-destructive mt-1">€{selected.rejectedAmount} abgelehnt</p>}
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">Leistungen</p>
                <div className="flex flex-wrap gap-1">{selected.servicesUsed.map((s) => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}</div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Empfehlung</p>
                <p className="font-medium">{selected.referralSource}{selected.isReferred ? " ✓" : ""}</p>
              </div>
              {selected.churnReason && (
                <div>
                  <p className="text-muted-foreground text-xs">Abwanderungsgrund</p>
                  <p className="font-medium text-destructive">{selected.churnReason}</p>
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1">Bearbeiten</Button>
                <Button className="flex-1 gradient-primary text-primary-foreground">Besuch planen</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
