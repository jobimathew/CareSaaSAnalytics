import { useState, useMemo } from "react";
import { caregivers, districts, serviceCategories, type Caregiver } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Phone, Mail, Clock, Users, Plus, Trophy, AlertTriangle, MapPin,
  CheckCircle, Star, TrendingUp, BarChart3, Target, Filter, X,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";

const statusBadge: Record<string, string> = {
  "on-duty": "bg-success/10 text-success border-success/20",
  available: "bg-info/10 text-info border-info/20",
  "off-duty": "bg-muted text-muted-foreground border-border",
};

function getRiskBadges(cg: Caregiver, t: (k: string) => string) {
  return cg.riskFlags.map((f) => (
    <Badge key={f} variant="outline" className="bg-warning/10 text-warning border-warning/20 text-[10px]">
      <AlertTriangle className="h-2.5 w-2.5 mr-0.5" />{f}
    </Badge>
  ));
}

export default function Caregivers() {
  const { t } = useLanguage();
  const [tab, setTab] = useState("leaderboard");
  const [selected, setSelected] = useState<Caregiver | null>(null);
  const [quickFilter, setQuickFilter] = useState("allTime");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const hasFilters = quickFilter !== "allTime" || districtFilter !== "all" || statusFilter !== "all";
  const resetFilters = () => { setQuickFilter("allTime"); setDistrictFilter("all"); setStatusFilter("all"); };

  const filtered = useMemo(() => {
    let result = [...caregivers];
    if (districtFilter !== "all") result = result.filter(c => c.district === districtFilter);
    if (statusFilter !== "all") result = result.filter(c => c.status === statusFilter);
    return result;
  }, [districtFilter, statusFilter]);

  const sorted = [...filtered].sort((a, b) => {
    const scoreA = a.completionRate * 0.3 + a.punctualityRate * 0.25 + a.satisfactionScore * 20 * 0.25 + a.utilizationPercent * 0.2;
    const scoreB = b.completionRate * 0.3 + b.punctualityRate * 0.25 + b.satisfactionScore * 20 * 0.25 + b.utilizationPercent * 0.2;
    return scoreB - scoreA;
  });

  const avgCompletion = Math.round(filtered.reduce((s, c) => s + c.completionRate, 0) / (filtered.length || 1));
  const avgPunctuality = Math.round(filtered.reduce((s, c) => s + c.punctualityRate, 0) / (filtered.length || 1));
  const avgSatisfaction = (filtered.reduce((s, c) => s + c.satisfactionScore, 0) / (filtered.length || 1)).toFixed(1);
  const avgUtilization = Math.round(filtered.reduce((s, c) => s + c.utilizationPercent, 0) / (filtered.length || 1));

  const filterLabel = quickFilter === "allTime" ? t("cg.showingAllTime") : t("cg.showingFiltered");

  const workloadData = filtered.map((cg) => ({
    name: cg.name.split(" ")[0],
    [t("cg.hours")]: cg.avgWorkingHours,
    [t("cg.overtime")]: cg.overtimeHours,
  }));

  const punctualityTrend = [
    { month: "Okt", anna: 93, thomas: 86, lisa: 91, markus: 83, sandra: 95 },
    { month: "Nov", anna: 94, thomas: 87, lisa: 92, markus: 84, sandra: 96 },
    { month: "Dez", anna: 92, thomas: 85, lisa: 90, markus: 82, sandra: 94 },
    { month: "Jan", anna: 95, thomas: 88, lisa: 93, markus: 85, sandra: 97 },
    { month: "Feb", anna: 94, thomas: 89, lisa: 92, markus: 86, sandra: 96 },
    { month: "Mär", anna: 94, thomas: 88, lisa: 92, markus: 85, sandra: 96 },
  ];

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-card border">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <div className="flex gap-1">
          {[
            { value: "today", label: t("filter.today") },
            { value: "week", label: t("filter.thisWeek") },
            { value: "month", label: t("filter.thisMonth") },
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
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[120px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("visits.allStatuses")}</SelectItem>
            <SelectItem value="on-duty">{t("status.onDuty")}</SelectItem>
            <SelectItem value="available">{t("status.available")}</SelectItem>
            <SelectItem value="off-duty">{t("status.offDuty")}</SelectItem>
          </SelectContent>
        </Select>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="h-7 text-xs text-muted-foreground">
            <X className="h-3 w-3 mr-1" /> {t("filter.reset")}
          </Button>
        )}
        <span className="text-[10px] text-muted-foreground ml-auto">{filterLabel}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><CheckCircle className="h-4 w-4 text-success" /><span className="text-xs text-muted-foreground">{t("cg.avgCompletion")}</span></div>
          <p className="text-xl font-bold">{avgCompletion}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Clock className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">{t("cg.avgPunctuality")}</span></div>
          <p className="text-xl font-bold">{avgPunctuality}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Star className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">{t("cg.avgSatisfaction")}</span></div>
          <p className="text-xl font-bold">{avgSatisfaction}/5</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Target className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">{t("cg.avgUtilization")}</span></div>
          <p className="text-xl font-bold">{avgUtilization}%</p>
        </Card>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="leaderboard">{t("cg.leaderboard")}</TabsTrigger>
          <TabsTrigger value="workload">{t("cg.workload")}</TabsTrigger>
          <TabsTrigger value="trends">{t("cg.trends")}</TabsTrigger>
          <TabsTrigger value="profiles">{t("cg.profiles")}</TabsTrigger>
        </TabsList>

        <TabsContent value="leaderboard" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2"><Trophy className="h-4 w-4 text-warning" /> {t("cg.leaderboardTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">#</TableHead>
                    <TableHead>{t("cg.caregiver")}</TableHead>
                    <TableHead>{t("cg.district")}</TableHead>
                    <TableHead className="text-right">{t("cg.completion")}</TableHead>
                    <TableHead className="text-right">{t("cg.punctuality")}</TableHead>
                    <TableHead className="text-right">{t("cg.satisfaction")}</TableHead>
                    <TableHead className="text-right">{t("cg.utilization")}</TableHead>
                    <TableHead className="text-right">{t("cg.training")}</TableHead>
                    <TableHead>{t("cg.risk")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sorted.map((cg, i) => (
                    <TableRow key={cg.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(cg)}>
                      <TableCell><span className={`font-bold ${i === 0 ? "text-warning" : i === 1 ? "text-muted-foreground" : ""}`}>{i + 1}</span></TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">{cg.avatar}</div>
                          <div>
                            <p className="text-sm font-medium">{cg.name}</p>
                            <p className="text-[10px] text-muted-foreground">{cg.specialization}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">{cg.district}</TableCell>
                      <TableCell className="text-right font-medium">{cg.completionRate}%</TableCell>
                      <TableCell className="text-right font-medium">{cg.punctualityRate}%</TableCell>
                      <TableCell className="text-right font-medium">{cg.satisfactionScore}</TableCell>
                      <TableCell className="text-right font-medium">{cg.utilizationPercent}%</TableCell>
                      <TableCell className="text-right">
                        <Progress value={cg.trainingCompletion} className="h-1.5 w-16" />
                        <span className="text-[10px] text-muted-foreground">{cg.trainingCompletion}%</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">{getRiskBadges(cg, t)}</div>
                        {cg.riskFlags.length === 0 && <Badge variant="outline" className="bg-success/10 text-success border-success/20 text-[10px]">OK</Badge>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workload" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("cg.workloadTitle")}</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={workloadData}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey={t("cg.hours")} fill="hsl(185, 65%, 36%)" radius={[3, 3, 0, 0]} />
                      <Bar dataKey={t("cg.overtime")} fill="hsl(38, 92%, 50%)" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("cg.utilizationTitle")}</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filtered.map((cg) => (
                    <div key={cg.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{cg.name}</span>
                        <span className={cg.utilizationPercent > 90 ? "text-warning font-semibold" : "text-muted-foreground"}>{cg.utilizationPercent}%</span>
                      </div>
                      <Progress value={cg.utilizationPercent} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("cg.travelDistance")}</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filtered.map((cg) => ({ name: cg.name.split(" ")[0], km: cg.avgTravelDistance }))}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="km" name="Ø km" fill="hsl(205, 80%, 50%)" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("cg.missedVisits")}</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filtered.map((cg) => (
                    <div key={cg.id} className="flex items-center justify-between rounded-lg border p-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">{cg.avatar}</div>
                        <span className="text-sm font-medium">{cg.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${cg.missedVisits > 15 ? "text-destructive" : cg.missedVisits > 10 ? "text-warning" : "text-success"}`}>{cg.missedVisits}</span>
                        <span className="text-xs text-muted-foreground">{t("cg.missed")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("cg.punctualityTrend")}</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={punctualityTrend}>
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis domain={[75, 100]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="anna" name="Anna" stroke="#0e9aa7" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="thomas" name="Thomas" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="lisa" name="Lisa" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="sandra" name="Sandra" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("cg.satisfactionTrend")}</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: "Okt", anna: 4.6, thomas: 4.2, lisa: 4.5, sandra: 4.7 },
                      { month: "Nov", anna: 4.7, thomas: 4.3, lisa: 4.5, sandra: 4.8 },
                      { month: "Dez", anna: 4.6, thomas: 4.1, lisa: 4.6, sandra: 4.7 },
                      { month: "Jan", anna: 4.8, thomas: 4.3, lisa: 4.6, sandra: 4.9 },
                      { month: "Feb", anna: 4.7, thomas: 4.4, lisa: 4.6, sandra: 4.8 },
                      { month: "Mär", anna: 4.7, thomas: 4.3, lisa: 4.6, sandra: 4.8 },
                    ]}>
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis domain={[3.5, 5]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="anna" name="Anna" stroke="#0e9aa7" strokeWidth={2} />
                      <Line type="monotone" dataKey="thomas" name="Thomas" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="lisa" name="Lisa" stroke="#8b5cf6" strokeWidth={2} />
                      <Line type="monotone" dataKey="sandra" name="Sandra" stroke="#f59e0b" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="profiles" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((cg) => (
              <Card key={cg.id} className="animate-fade-in hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelected(cg)}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">{cg.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-base">{cg.name}</CardTitle>
                        <Badge variant="outline" className={statusBadge[cg.status]}>
                          {t(`status.${cg.status === "on-duty" ? "onDuty" : cg.status === "available" ? "available" : "offDuty"}`)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{cg.specialization} · {cg.shiftPattern}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="grid grid-cols-3 gap-2 text-center border rounded-lg p-2">
                    <div><p className="text-lg font-bold text-primary">{cg.completionRate}%</p><p className="text-[10px] text-muted-foreground">{t("cg.completion")}</p></div>
                    <div><p className="text-lg font-bold text-info">{cg.punctualityRate}%</p><p className="text-[10px] text-muted-foreground">{t("cg.punctuality")}</p></div>
                    <div><p className="text-lg font-bold text-warning">{cg.satisfactionScore}</p><p className="text-[10px] text-muted-foreground">{t("cg.rating")}</p></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground"><Users className="h-3 w-3" />{cg.assignedClients} {t("cg.clients")}</div>
                    <div className="flex items-center gap-1.5 text-muted-foreground"><MapPin className="h-3 w-3" />{cg.avgTravelDistance} {t("cg.avgKm")}</div>
                    <div className="flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3 w-3" />{cg.avgWorkingHours}{t("cg.hoursPerWeek")}</div>
                    <div className="flex items-center gap-1.5 text-muted-foreground"><Target className="h-3 w-3" />{cg.utilizationPercent}% {t("cg.utilization")}</div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {cg.districts.map((d) => <Badge key={d} variant="secondary" className="text-[10px]">{d}</Badge>)}
                  </div>
                  {cg.riskFlags.length > 0 && <div className="flex flex-wrap gap-1 pt-1">{getRiskBadges(cg, t)}</div>}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {selected && (
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                {selected.name}
                <Badge variant="outline" className={statusBadge[selected.status]}>
                  {t(`status.${selected.status === "on-duty" ? "onDuty" : selected.status === "available" ? "available" : "offDuty"}`)}
                </Badge>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.assignedClients")}</p><p className="font-medium">{selected.assignedClients}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.districtCoverage")}</p><p className="font-medium">{selected.districts.join(", ")}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.shiftPattern")}</p><p className="font-medium">{selected.shiftPattern}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.totalVisits")}</p><p className="font-medium">{selected.totalVisits}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.avgLateness")}</p><p className="font-medium">{selected.avgLateness} {t("cg.profile.min")}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.avgTravelDist")}</p><p className="font-medium">{selected.avgTravelDistance} {t("cg.profile.km")}</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.satisfactionScore")}</p><p className="font-medium">{selected.satisfactionScore} / 5</p></div>
                <div><p className="text-muted-foreground text-xs">{t("cg.profile.trainingStatus")}</p><p className="font-medium">{selected.trainingCompletion}%</p></div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">{t("cg.profile.riskFlags")}</p>
                {selected.riskFlags.length > 0 ? (
                  <div className="flex flex-wrap gap-1">{getRiskBadges(selected, t)}</div>
                ) : (
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">{t("cg.profile.noRisk")}</Badge>
                )}
              </div>
              <Button variant="outline" className="w-full" onClick={() => setSelected(null)}>{t("cg.profile.close")}</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
