import { Users, CalendarClock, Clock, MapPin, CheckCircle } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { visits, caregivers, clients } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statusColors: Record<string, string> = {
  completed: "bg-success/10 text-success border-success/20",
  "in-progress": "bg-info/10 text-info border-info/20",
  scheduled: "bg-muted text-muted-foreground border-border",
  missed: "bg-destructive/10 text-destructive border-destructive/20",
};

const statusLabels: Record<string, string> = {
  completed: "Erledigt",
  "in-progress": "Aktiv",
  scheduled: "Geplant",
  missed: "Verpasst",
};

export default function Dashboard() {
  const todayVisits = visits.filter((v) => v.date === "2026-03-08");
  const completedToday = todayVisits.filter((v) => v.status === "completed").length;
  const onDutyCaregivers = caregivers.filter((c) => c.status === "on-duty").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard title="Klienten" value={clients.filter(c => c.status === "active").length} subtitle="aktiv" icon={Users} variant="primary" />
        <KpiCard title="Besuche Heute" value={todayVisits.length} subtitle={`${completedToday} erledigt`} icon={CalendarClock} trend={{ value: "+12% vs. letzte Woche", positive: true }} />
        <KpiCard title="Pflegekräfte aktiv" value={`${onDutyCaregivers}/${caregivers.length}`} subtitle="im Dienst" icon={Users} variant="success" />
        <KpiCard title="Ø Reisezeit" value="14 min" subtitle="zwischen Besuchen" icon={MapPin} trend={{ value: "-8% optimiert", positive: true }} />
        <KpiCard title="Pünktlichkeit" value="92%" subtitle="innerhalb 5 min" icon={CheckCircle} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Heutige Besuche</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {todayVisits.map((visit) => (
              <div key={visit.id} className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors">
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
            <CardTitle className="text-base font-semibold">Pflegekräfte Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {caregivers.map((cg) => (
              <div key={cg.id} className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                    {cg.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{cg.name}</p>
                    <p className="text-xs text-muted-foreground">{cg.specialization} · {cg.assignedClients} Klienten</p>
                  </div>
                </div>
                <Badge variant="outline" className={
                  cg.status === "on-duty" ? "bg-success/10 text-success border-success/20" :
                  cg.status === "available" ? "bg-info/10 text-info border-info/20" :
                  "bg-muted text-muted-foreground border-border"
                }>
                  {cg.status === "on-duty" ? "Im Dienst" : cg.status === "available" ? "Verfügbar" : "Frei"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
