import { useState } from "react";
import {
  Users, CalendarClock, Clock, MapPin, CheckCircle, TrendingUp, TrendingDown,
  Heart, Wallet, UserCheck, RefreshCw, Target, AlertTriangle, BarChart3,
} from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { DashboardFilters } from "@/components/DashboardFilters";
import { visits, caregivers, clients, analyticsData, seasonalPredictions } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line,
  PieChart, Pie, Cell, Legend, AreaChart, Area,
} from "recharts";

const statusColors: Record<string, string> = {
  completed: "bg-success/10 text-success border-success/20",
  "in-progress": "bg-info/10 text-info border-info/20",
  scheduled: "bg-muted text-muted-foreground border-border",
  missed: "bg-destructive/10 text-destructive border-destructive/20",
};
const statusLabels: Record<string, string> = {
  completed: "Erledigt", "in-progress": "Aktiv", scheduled: "Geplant", missed: "Verpasst",
};

export default function Dashboard() {
  const [dateRange, setDateRange] = useState("month");
  const [district, setDistrict] = useState("all");
  const [serviceType, setServiceType] = useState("all");
  const [careLevel, setCareLevel] = useState("Alle");

  const resetFilters = () => { setDateRange("month"); setDistrict("all"); setServiceType("all"); setCareLevel("Alle"); };

  const activeClients = clients.filter((c) => c.status === "active").length;
  const todayVisits = visits.filter((v) => v.date === "2026-03-08");
  const completedToday = todayVisits.filter((v) => v.status === "completed").length;
  const onDuty = caregivers.filter((c) => c.status === "on-duty").length;
  const totalBudgetApproved = clients.reduce((s, c) => s + c.approvedBudget, 0);
  const totalBudgetUsed = clients.reduce((s, c) => s + c.usedBudget, 0);
  const totalRejected = clients.reduce((s, c) => s + c.rejectedAmount, 0);
  const retentionRate = Math.round((clients.filter((c) => c.status === "active").length / clients.length) * 100);
  const avgLifetime = (clients.filter((c) => c.totalVisits > 0).reduce((s, c) => {
    const start = new Date(c.firstServiceDate);
    const end = new Date(c.lastServiceDate);
    return s + (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30);
  }, 0) / clients.filter((c) => c.totalVisits > 0).length).toFixed(1);
  const referralRate = Math.round((clients.filter((c) => c.isReferred).length / clients.length) * 100);
  const atRiskClients = clients.filter((c) => c.churnRisk > 30 && c.status === "active");
  const contactThisMonth = seasonalPredictions.filter((p) => p.predictedMonth.includes("März") || p.predictedMonth.includes("April")).length;

  return (
    <div className="space-y-5">
      <DashboardFilters
        dateRange={dateRange} setDateRange={setDateRange}
        district={district} setDistrict={setDistrict}
        serviceType={serviceType} setServiceType={setServiceType}
        careLevel={careLevel} setCareLevel={setCareLevel}
        onReset={resetFilters}
      />

      {/* KPI Row 1 – Clients & Retention */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiCard title="Aktive Klienten" value={activeClients} subtitle="gesamt" icon={Users} variant="primary" />
        <KpiCard title="Besuche Heute" value={todayVisits.length} subtitle={`${completedToday} erledigt`} icon={CalendarClock} trend={{ value: "+12%", positive: true }} />
        <KpiCard title="Retentionsrate" value={`${retentionRate}%`} subtitle="Kundenbindung" icon={Heart} trend={{ value: "+3%", positive: true }} />
        <KpiCard title="Ø Lebensdauer" value={`${avgLifetime} Mo.`} subtitle="pro Klient" icon={Clock} />
        <KpiCard title="Empfehlungsrate" value={`${referralRate}%`} subtitle="durch Empfehlung" icon={RefreshCw} variant="success" />
        <KpiCard title="CAC" value="€280" subtitle="Akquisekosten" icon={Target} />
      </div>

      {/* KPI Row 2 – Operations */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <KpiCard title="Pflegekräfte aktiv" value={`${onDuty}/${caregivers.length}`} subtitle="im Dienst" icon={UserCheck} variant="success" />
        <KpiCard title="Ø Reisezeit" value="14 min" subtitle="zwischen Besuchen" icon={MapPin} trend={{ value: "-8%", positive: true }} />
        <KpiCard title="Pünktlichkeit" value="92%" subtitle="innerhalb 5 min" icon={CheckCircle} variant="warning" />
        <KpiCard title="Bewilligtes Budget" value={`€${(totalBudgetApproved / 1000).toFixed(0)}k`} subtitle={`€${(totalBudgetUsed / 1000).toFixed(0)}k genutzt`} icon={Wallet} />
        <KpiCard title="Abgelehnt" value={`€${(totalRejected / 1000).toFixed(1)}k`} subtitle="nicht erstattungsfähig" icon={AlertTriangle} variant="info" />
      </div>

      {/* Dashboard Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Service Usage Trend */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" /> Leistungsnutzung nach Monat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.serviceUsageTrend}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="koerperpflege" name="Körperpflege" stackId="1" fill="hsl(185, 65%, 36%)" stroke="hsl(185, 65%, 36%)" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="hausarbeit" name="Hausarbeit" stackId="1" fill="hsl(205, 80%, 50%)" stroke="hsl(205, 80%, 50%)" fillOpacity={0.5} />
                  <Area type="monotone" dataKey="gesellschaft" name="Gesellschaft" stackId="1" fill="hsl(38, 92%, 50%)" stroke="hsl(38, 92%, 50%)" fillOpacity={0.5} />
                  <Area type="monotone" dataKey="kochen" name="Kochen" stackId="1" fill="hsl(152, 60%, 40%)" stroke="hsl(152, 60%, 40%)" fillOpacity={0.4} />
                  <Area type="monotone" dataKey="besorgungen" name="Besorgungen" stackId="1" fill="hsl(25, 85%, 55%)" stroke="hsl(25, 85%, 55%)" fillOpacity={0.4} />
                  <Area type="monotone" dataKey="mobilitaet" name="Mobilität" stackId="1" fill="hsl(270, 60%, 55%)" stroke="hsl(270, 60%, 55%)" fillOpacity={0.4} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Clients by Care Level */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Klienten nach Pflegegrad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analyticsData.clientsByCareLevel} dataKey="count" nameKey="level" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={3}>
                    {analyticsData.clientsByCareLevel.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Funding Utilization */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Finanzierungsauslastung</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.fundingUtilization}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `€${v / 1000}k`} />
                  <Tooltip formatter={(v: number) => `€${v.toLocaleString()}`} />
                  <Bar dataKey="used" name="Genutzt" fill="hsl(185, 65%, 36%)" radius={[2, 2, 0, 0]} stackId="a" />
                  <Bar dataKey="rejected" name="Abgelehnt" fill="hsl(0, 72%, 51%)" radius={[2, 2, 0, 0]} stackId="a" />
                  <Bar dataKey="remaining" name="Verbleibend" fill="hsl(215, 20%, 90%)" radius={[2, 2, 0, 0]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* District Penetration */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Bezirksdurchdringung</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analyticsData.districtPenetration.map((d) => (
                <div key={d.district} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{d.district}</span>
                    <span className="text-muted-foreground">{d.clients} / {d.potential} ({d.penetration}%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${d.penetration * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Churn Risk Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-warning" /> Abwanderungsrisiko
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {atRiskClients.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border p-2.5">
                <div>
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.district} · {c.careLevel}</p>
                </div>
                <Badge variant="outline" className={
                  c.churnRisk > 60 ? "bg-destructive/10 text-destructive border-destructive/20" :
                  "bg-warning/10 text-warning border-warning/20"
                }>
                  {c.churnRisk}% Risiko
                </Badge>
              </div>
            ))}
            {atRiskClients.length === 0 && <p className="text-sm text-muted-foreground">Keine Risiko-Klienten</p>}
          </CardContent>
        </Card>

        {/* Seasonal Forecast Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" /> Saisonale Prognose
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-3 mb-3 rounded-lg bg-success/5 border border-success/20">
              <p className="text-2xl font-bold text-success">{contactThisMonth}</p>
              <p className="text-xs text-muted-foreground">Klienten kontaktieren (Mär/Apr)</p>
            </div>
            <div className="space-y-2">
              {seasonalPredictions.slice(0, 3).map((p, i) => (
                <div key={i} className="flex items-center justify-between text-xs border rounded p-2">
                  <div>
                    <p className="font-medium">{p.clientName}</p>
                    <p className="text-muted-foreground">{p.predictedService} · {p.predictedMonth}</p>
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {p.confidence}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's visits & caregiver status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Heutige Besuche</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {todayVisits.slice(0, 6).map((visit) => (
              <div key={visit.id} className="flex items-center justify-between rounded-lg border p-2.5 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{visit.clientName}</p>
                    <p className="text-xs text-muted-foreground">{visit.plannedStart} – {visit.plannedEnd} · {visit.caregiverName}</p>
                  </div>
                </div>
                <Badge variant="outline" className={statusColors[visit.status]}>
                  {statusLabels[visit.status]}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Pflegekräfte Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {caregivers.map((cg) => (
              <div key={cg.id} className="flex items-center justify-between rounded-lg border p-2.5 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                    {cg.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{cg.name}</p>
                    <p className="text-xs text-muted-foreground">{cg.specialization} · {cg.assignedClients} Klienten</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {cg.riskFlags.length > 0 && (
                    <AlertTriangle className="h-3.5 w-3.5 text-warning" />
                  )}
                  <Badge variant="outline" className={
                    cg.status === "on-duty" ? "bg-success/10 text-success border-success/20" :
                    cg.status === "available" ? "bg-info/10 text-info border-info/20" :
                    "bg-muted text-muted-foreground border-border"
                  }>
                    {cg.status === "on-duty" ? "Im Dienst" : cg.status === "available" ? "Verfügbar" : "Frei"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
