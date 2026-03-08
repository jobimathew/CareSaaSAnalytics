import { useState, useMemo } from "react";
import { clients, visits, districts, serviceCategories, type Client } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Phone, MapPin, Clock, User, Heart, Wallet, TrendingDown, BarChart3, AlertTriangle, Filter, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";
import { computeChurnPrediction } from "@/lib/algorithms";
import { MethodologyTooltip } from "@/components/MethodologyTooltip";

function getRiskColor(risk: number) {
  if (risk > 60) return "text-destructive";
  if (risk > 30) return "text-warning";
  return "text-success";
}

function getSegmentKey(c: Client): string {
  if (c.status === "churned") return "segment.churned";
  if (c.churnRisk > 60) return "segment.churnRisk";
  if (c.visitFrequency >= 8) return "segment.highFrequency";
  if (c.visitFrequency >= 4 && c.visitFrequency < 8) return "segment.medium";
  if (c.visitFrequency > 0 && c.visitFrequency < 4) return "segment.lowEngagement";
  if (c.seasonalServices.length > 0 && c.visitFrequency === 0) return "segment.seasonal";
  return "segment.inactive";
}

export default function Clients() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Client | null>(null);
  const [segment, setSegment] = useState("all");
  const [tab, setTab] = useState("overview");
  const [quickFilter, setQuickFilter] = useState("allTime");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [careLevelFilter, setCareLevelFilter] = useState("all");
  const [statusFilterVal, setStatusFilterVal] = useState("all");

  const hasFilters = quickFilter !== "allTime" || districtFilter !== "all" || careLevelFilter !== "all" || statusFilterVal !== "all" || segment !== "all";

  const resetFilters = () => {
    setQuickFilter("allTime"); setDistrictFilter("all"); setCareLevelFilter("all"); setStatusFilterVal("all"); setSegment("all");
  };

  const statusBadge: Record<string, string> = {
    active: "bg-success/10 text-success border-success/20",
    inactive: "bg-muted text-muted-foreground border-border",
    pending: "bg-warning/10 text-warning border-warning/20",
    churned: "bg-destructive/10 text-destructive border-destructive/20",
  };

  const filtered = useMemo(() => {
    let result = clients.filter(
      (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase())
    );
    if (segment !== "all") result = result.filter((c) => getSegmentKey(c) === segment);
    if (districtFilter !== "all") result = result.filter(c => c.district === districtFilter);
    if (careLevelFilter !== "all") result = result.filter(c => c.careLevel === careLevelFilter);
    if (statusFilterVal !== "all") result = result.filter(c => c.status === statusFilterVal);
    return result;
  }, [search, segment, districtFilter, careLevelFilter, statusFilterVal]);

  const segmentKeys = [...new Set(clients.map(getSegmentKey))];
  const careLevels = [...new Set(clients.map(c => c.careLevel))];

  const filterLabel = quickFilter === "allTime" ? t("clients.showingAllTime") : t("clients.showingFiltered");

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-card border">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <div className="flex gap-1">
          {[
            { value: "month", label: t("filter.thisMonth") },
            { value: "30days", label: t("clients.last30Days") },
            { value: "quarter", label: t("filter.thisQuarter") },
            { value: "allTime", label: t("clients.allTime") },
          ].map(q => (
            <Button key={q.value} variant={quickFilter === q.value ? "default" : "outline"} size="sm"
              className="h-7 text-xs" onClick={() => setQuickFilter(q.value)}>
              {q.label}
            </Button>
          ))}
        </div>
        <Select value={districtFilter} onValueChange={setDistrictFilter}>
          <SelectTrigger className="w-[120px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("filter.allDistricts")}</SelectItem>
            {districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={careLevelFilter} onValueChange={setCareLevelFilter}>
          <SelectTrigger className="w-[130px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("filter.allLevels")}</SelectItem>
            {careLevels.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilterVal} onValueChange={setStatusFilterVal}>
          <SelectTrigger className="w-[110px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("visits.allStatuses")}</SelectItem>
            <SelectItem value="active">{t("status.active")}</SelectItem>
            <SelectItem value="inactive">{t("status.inactive")}</SelectItem>
            <SelectItem value="churned">{t("status.churned")}</SelectItem>
          </SelectContent>
        </Select>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="h-7 text-xs text-muted-foreground">
            <X className="h-3 w-3 mr-1" /> {t("filter.reset")}
          </Button>
        )}
        <span className="text-[10px] text-muted-foreground ml-auto">{filterLabel}</span>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="overview">{t("clients.overview")}</TabsTrigger>
          <TabsTrigger value="analytics">{t("clients.analytics")}</TabsTrigger>
          <TabsTrigger value="segments">{t("clients.segments")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex gap-2 items-center">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder={t("clients.search")} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8" />
              </div>
              <Select value={segment} onValueChange={setSegment}>
                <SelectTrigger className="w-[160px] h-9 text-xs"><SelectValue placeholder={t("clients.segment")} /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("clients.allSegments")}</SelectItem>
                  {segmentKeys.map((s) => <SelectItem key={s} value={s}>{t(s)}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" /> {t("clients.addClient")}</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>{t("clients.createNew")}</DialogTitle></DialogHeader>
                <div className="space-y-3 pt-2">
                  <div><Label>{t("routes.name")}</Label><Input placeholder={t("clients.firstName")} /></div>
                  <div><Label>{t("settings.address")}</Label><Input placeholder={t("clients.address")} /></div>
                  <div><Label>{t("clients.district")}</Label><Input placeholder={t("clients.district")} /></div>
                  <div><Label>{t("clients.phone")}</Label><Input placeholder="+49..." /></div>
                  <div><Label>{t("clients.careNeeds")}</Label><Textarea placeholder={t("clients.description")} /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><Label>{t("clients.visitDuration")}</Label><Input type="number" placeholder="45" /></div>
                    <div><Label>{t("clients.careLevel")}</Label><Input placeholder="Pflegegrad 1-5" /></div>
                  </div>
                  <Button className="w-full gradient-primary text-primary-foreground">{t("clients.save")}</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <p className="text-sm text-muted-foreground">{filtered.length} {t("clients.clientsShown")}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((client) => (
              <Card key={client.id} className="hover:shadow-md transition-shadow cursor-pointer animate-fade-in" onClick={() => setSelected(client)}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{client.name}</CardTitle>
                      <p className="text-[10px] text-muted-foreground">{client.careLevel} · {client.district}</p>
                    </div>
                    <Badge variant="outline" className={statusBadge[client.status]}>{t(`status.${client.status}`)}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-3.5 w-3.5 shrink-0" />{client.address}, {client.city}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><Phone className="h-3.5 w-3.5 shrink-0" />{client.phone}</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><User className="h-3.5 w-3.5 shrink-0" />{client.assignedCaregiver}</div>
                    <span className={`text-xs font-semibold ${getRiskColor(client.churnRisk)}`}>{client.churnRisk}% {t("clients.risk")}</span>
                  </div>
                  <div className="pt-1 border-t">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{t("clients.budget")}</span>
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><Heart className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">{t("clients.avgSatisfaction")}</span></div>
              <p className="text-xl font-bold">{(filtered.reduce((s, c) => s + c.satisfactionScore, 0) / (filtered.length || 1)).toFixed(1)}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><BarChart3 className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">{t("clients.avgVisitsPerClient")}</span></div>
              <p className="text-xl font-bold">{Math.round(filtered.reduce((s, c) => s + c.totalVisits, 0) / (filtered.length || 1))}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><Wallet className="h-4 w-4 text-success" /><span className="text-xs text-muted-foreground">{t("clients.totalUsed")}</span></div>
              <p className="text-xl font-bold">€{(filtered.reduce((s, c) => s + c.usedBudget, 0) / 1000).toFixed(0)}k</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">{t("clients.riskClients")}</span></div>
              <p className="text-xl font-bold">{filtered.filter((c) => c.churnRisk > 30 && c.status === "active").length}</p>
            </Card>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("churn.client")}</TableHead>
                    <TableHead>{t("churn.district")}</TableHead>
                    <TableHead>{t("churn.careLevel")}</TableHead>
                    <TableHead className="text-right">{t("clients.visits")}</TableHead>
                    <TableHead className="text-right">{t("clients.freqPerMonth")}</TableHead>
                    <TableHead className="text-right">{t("clients.satisfactionScore")}</TableHead>
                    <TableHead className="text-right">{t("clients.budgetUsed")}</TableHead>
                    <TableHead className="text-right">{t("churn.risk")} <MethodologyTooltip text={t("explain.churnShort")} /></TableHead>
                    <TableHead>{t("clients.segment")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((c) => (
                    <TableRow key={c.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(c)}>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell>{c.district}</TableCell>
                      <TableCell>{c.careLevel}</TableCell>
                      <TableCell className="text-right">{c.totalVisits}</TableCell>
                      <TableCell className="text-right">{c.visitFrequency}</TableCell>
                      <TableCell className="text-right">{c.satisfactionScore}</TableCell>
                      <TableCell className="text-right">{c.approvedBudget > 0 ? `${Math.round((c.usedBudget / c.approvedBudget) * 100)}%` : "–"}</TableCell>
                      <TableCell className={`text-right font-semibold ${getRiskColor(c.churnRisk)}`}>{c.churnRisk}%</TableCell>
                      <TableCell><Badge variant="secondary" className="text-[10px]">{t(getSegmentKey(c))}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="segments" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {segmentKeys.map((s) => {
              const count = filtered.filter((c) => getSegmentKey(c) === s).length;
              return (
                <Card key={s} className="p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setSegment(s); setTab("overview"); }}>
                  <p className="text-xs text-muted-foreground mb-1">{t(s)}</p>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="text-[10px] text-muted-foreground">{t("cg.clients")}</p>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {selected && (
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                {selected.name}
                <Badge variant="outline" className={statusBadge[selected.status]}>{t(`status.${selected.status}`)}</Badge>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-muted-foreground text-xs">{t("clients.district")}</p><p className="font-medium">{selected.district}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.careLevel")}</p><p className="font-medium">{selected.careLevel}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.firstVisit")}</p><p className="font-medium">{selected.firstServiceDate}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.lastVisit")}</p><p className="font-medium">{selected.lastServiceDate}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.totalVisits")}</p><p className="font-medium">{selected.totalVisits}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.freqMonth")}</p><p className="font-medium">{selected.visitFrequency}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.satisfactionScore")}</p><p className="font-medium">{selected.satisfactionScore} / 5</p></div>
                <div><p className="text-muted-foreground text-xs">{t("clients.churnRisk")}</p><p className={`font-semibold ${getRiskColor(selected.churnRisk)}`}>{selected.churnRisk}%</p></div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">{t("clients.budget")}</p>
                <div className="flex justify-between text-xs mb-1">
                  <span>€{selected.usedBudget.toLocaleString()} {t("kpi.used")}</span>
                  <span>€{selected.approvedBudget.toLocaleString()} {t("clients.approved")}</span>
                </div>
                <Progress value={selected.approvedBudget > 0 ? (selected.usedBudget / selected.approvedBudget) * 100 : 0} className="h-2" />
                {selected.rejectedAmount > 0 && <p className="text-xs text-destructive mt-1">€{selected.rejectedAmount} {t("clients.rejectedAmount")}</p>}
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">{t("clients.services")}</p>
                <div className="flex flex-wrap gap-1">{selected.servicesUsed.map((s) => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}</div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">{t("clients.referral")}</p>
                <p className="font-medium">{selected.referralSource}{selected.isReferred ? " ✓" : ""}</p>
              </div>
              {selected.churnReason && (
                <div>
                  <p className="text-muted-foreground text-xs">{t("clients.churnReason")}</p>
                  <p className="font-medium text-destructive">{selected.churnReason}</p>
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1">{t("clients.edit")}</Button>
                <Button className="flex-1 gradient-primary text-primary-foreground">{t("clients.scheduleVisit")}</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
