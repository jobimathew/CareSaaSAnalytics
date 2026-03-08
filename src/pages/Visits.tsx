import { useState } from "react";
import { visits, type Visit } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, User, MapPin, Plus, Tag } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Visits() {
  const { t } = useLanguage();
  const [tab, setTab] = useState("today");
  const todayVisits = visits.filter((v) => v.date === "2026-03-08");
  const tomorrowVisits = visits.filter((v) => v.date === "2026-03-09");

  const completedToday = todayVisits.filter((v) => v.status === "completed").length;
  const missedToday = todayVisits.filter((v) => v.status === "missed").length;

  const statusColors: Record<string, string> = {
    completed: "bg-success/10 text-success border-success/20",
    "in-progress": "bg-info/10 text-info border-info/20",
    scheduled: "bg-muted text-muted-foreground border-border",
    missed: "bg-destructive/10 text-destructive border-destructive/20",
  };

  const renderVisit = (visit: Visit) => (
    <div key={visit.id} className="flex items-start gap-4 rounded-lg border p-4 hover:bg-muted/50 transition-colors animate-fade-in">
      <div className="flex flex-col items-center gap-1 min-w-[52px]">
        <span className="text-sm font-semibold">{visit.plannedStart}</span>
        <span className="text-[10px] text-muted-foreground">bis {visit.plannedEnd}</span>
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium truncate">{visit.clientName}</p>
          <div className="flex items-center gap-1.5">
            <Badge variant="secondary" className="text-[10px]">{visit.serviceCategory}</Badge>
            <Badge variant="outline" className={statusColors[visit.status]}>
              {t(`status.${visit.status === "in-progress" ? "inProgress" : visit.status}`)}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{visit.clientAddress}</span>
          <span className="flex items-center gap-1"><User className="h-3 w-3" />{visit.caregiverName}</span>
          <span className="flex items-center gap-1"><Tag className="h-3 w-3" />{visit.district}</span>
        </div>
        {visit.actualStart && (
          <div className="flex items-center gap-1 text-xs">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">{t("visits.actual")}: {visit.actualStart}{visit.actualEnd ? ` – ${visit.actualEnd}` : ` (${t("visits.running")})`}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-3">
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.today")}</p><p className="text-lg font-bold">{todayVisits.length}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.completed")}</p><p className="text-lg font-bold text-success">{completedToday}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.missed")}</p><p className="text-lg font-bold text-destructive">{missedToday}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.tomorrow")}</p><p className="text-lg font-bold">{tomorrowVisits.length}</p></Card>
      </div>

      <div className="flex justify-end">
        <Button className="gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" /> {t("visits.planVisit")}</Button>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="today">{t("visits.today")} ({todayVisits.length})</TabsTrigger>
          <TabsTrigger value="tomorrow">{t("visits.tomorrow")} ({tomorrowVisits.length})</TabsTrigger>
          <TabsTrigger value="all">{t("visits.all")} ({visits.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="today" className="mt-4">
          <Card><CardHeader className="pb-3"><CardTitle className="text-base">{t("visits.sundayMar8")}</CardTitle></CardHeader><CardContent className="space-y-2">{todayVisits.map(renderVisit)}</CardContent></Card>
        </TabsContent>
        <TabsContent value="tomorrow" className="mt-4">
          <Card><CardHeader className="pb-3"><CardTitle className="text-base">{t("visits.mondayMar9")}</CardTitle></CardHeader><CardContent className="space-y-2">{tomorrowVisits.map(renderVisit)}</CardContent></Card>
        </TabsContent>
        <TabsContent value="all" className="mt-4">
          <Card><CardHeader className="pb-3"><CardTitle className="text-base">{t("visits.allVisits")}</CardTitle></CardHeader><CardContent className="space-y-2">{visits.map(renderVisit)}</CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
