import { useState, useMemo } from "react";
import { visits, caregivers, districts, serviceCategories, type Visit } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Clock, User, MapPin, Plus, Tag, Filter, X, CalendarIcon, Timer, Navigation } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function Visits() {
  const { t } = useLanguage();
  const [tab, setTab] = useState("today");
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);
  const [districtFilter, setDistrictFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [caregiverFilter, setCaregiverFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [quickFilter, setQuickFilter] = useState("none");

  const hasFilters = districtFilter !== "all" || serviceFilter !== "all" || caregiverFilter !== "all" || statusFilter !== "all" || dateFrom || dateTo || quickFilter !== "none";

  const resetFilters = () => {
    setDistrictFilter("all"); setServiceFilter("all"); setCaregiverFilter("all");
    setStatusFilter("all"); setDateFrom(undefined); setDateTo(undefined); setQuickFilter("none");
  };

  const applyQuickFilter = (q: string) => {
    setQuickFilter(q);
    const today = new Date("2026-03-08");
    if (q === "today") { setDateFrom(today); setDateTo(today); }
    else if (q === "tomorrow") { const d = new Date("2026-03-09"); setDateFrom(d); setDateTo(d); }
    else if (q === "week") { const s = new Date("2026-03-02"); setDateFrom(s); setDateTo(new Date("2026-03-08")); }
    else if (q === "month") { setDateFrom(new Date("2026-03-01")); setDateTo(new Date("2026-03-31")); }
    else { setDateFrom(undefined); setDateTo(undefined); }
  };

  const filteredVisits = useMemo(() => {
    let result = [...visits];

    // Tab-based filtering (if no custom date)
    if (tab === "today" && !dateFrom) result = result.filter(v => v.date === "2026-03-08");
    else if (tab === "tomorrow" && !dateFrom) result = result.filter(v => v.date === "2026-03-09");

    // Date range filter
    if (dateFrom) result = result.filter(v => v.date >= format(dateFrom, "yyyy-MM-dd"));
    if (dateTo) result = result.filter(v => v.date <= format(dateTo, "yyyy-MM-dd"));

    // Other filters
    if (districtFilter !== "all") result = result.filter(v => v.district === districtFilter);
    if (serviceFilter !== "all") result = result.filter(v => v.serviceCategory === serviceFilter);
    if (caregiverFilter !== "all") result = result.filter(v => v.caregiverName === caregiverFilter);
    if (statusFilter !== "all") result = result.filter(v => v.status === statusFilter);

    return result;
  }, [tab, dateFrom, dateTo, districtFilter, serviceFilter, caregiverFilter, statusFilter]);

  const completedCount = filteredVisits.filter(v => v.status === "completed").length;
  const missedCount = filteredVisits.filter(v => v.status === "missed").length;
  const cancelledCount = 0; // No cancelled status in mock
  const avgDuration = filteredVisits.length > 0 ? Math.round(filteredVisits.reduce((s, v) => {
    const start = v.plannedStart.split(":").map(Number);
    const end = v.plannedEnd.split(":").map(Number);
    return s + (end[0] * 60 + end[1]) - (start[0] * 60 + start[1]);
  }, 0) / filteredVisits.length) : 0;
  const avgDelay = filteredVisits.filter(v => v.actualStart).length > 0 ? Math.round(
    filteredVisits.filter(v => v.actualStart).reduce((s, v) => {
      const planned = v.plannedStart.split(":").map(Number);
      const actual = v.actualStart!.split(":").map(Number);
      return s + Math.max(0, (actual[0] * 60 + actual[1]) - (planned[0] * 60 + planned[1]));
    }, 0) / filteredVisits.filter(v => v.actualStart).length
  ) : 0;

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
        <span className="text-[10px] text-muted-foreground">{t("visits.to")} {visit.plannedEnd}</span>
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
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.totalVisits")}</p><p className="text-lg font-bold">{filteredVisits.length}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.completed")}</p><p className="text-lg font-bold text-success">{completedCount}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.missed")}</p><p className="text-lg font-bold text-destructive">{missedCount}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.avgDuration")}</p><p className="text-lg font-bold">{avgDuration} {t("routes.min")}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.avgDelay")}</p><p className="text-lg font-bold">{avgDelay} {t("routes.min")}</p></Card>
        <Card className="p-3 text-center"><p className="text-xs text-muted-foreground">{t("visits.avgTravelTime")}</p><p className="text-lg font-bold">14 {t("routes.min")}</p></Card>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-card border">
        <Filter className="h-4 w-4 text-muted-foreground" />

        {/* Quick filters */}
        <div className="flex gap-1">
          {[
            { value: "today", label: t("filter.today") },
            { value: "tomorrow", label: t("visits.tomorrow") },
            { value: "week", label: t("filter.thisWeek") },
            { value: "month", label: t("filter.thisMonth") },
            { value: "none", label: t("visits.all") },
          ].map(q => (
            <Button key={q.value} variant={quickFilter === q.value ? "default" : "outline"} size="sm"
              className="h-7 text-xs" onClick={() => applyQuickFilter(q.value)}>
              {q.label}
            </Button>
          ))}
        </div>

        {/* Date pickers */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className={cn("h-7 text-xs", !dateFrom && "text-muted-foreground")}>
              <CalendarIcon className="h-3 w-3 mr-1" />
              {dateFrom ? format(dateFrom, "dd.MM.yyyy") : t("visits.from")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" selected={dateFrom} onSelect={(d) => { setDateFrom(d); setQuickFilter("none"); }} className="p-3 pointer-events-auto" />
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className={cn("h-7 text-xs", !dateTo && "text-muted-foreground")}>
              <CalendarIcon className="h-3 w-3 mr-1" />
              {dateTo ? format(dateTo, "dd.MM.yyyy") : t("visits.toDate")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" selected={dateTo} onSelect={(d) => { setDateTo(d); setQuickFilter("none"); }} className="p-3 pointer-events-auto" />
          </PopoverContent>
        </Popover>

        <Select value={districtFilter} onValueChange={setDistrictFilter}>
          <SelectTrigger className="w-[120px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("filter.allDistricts")}</SelectItem>
            {districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={serviceFilter} onValueChange={setServiceFilter}>
          <SelectTrigger className="w-[130px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("filter.allServices")}</SelectItem>
            {serviceCategories.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={caregiverFilter} onValueChange={setCaregiverFilter}>
          <SelectTrigger className="w-[130px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("visits.allCaregivers")}</SelectItem>
            {caregivers.map(cg => <SelectItem key={cg.id} value={cg.name}>{cg.name}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[110px] h-7 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("visits.allStatuses")}</SelectItem>
            <SelectItem value="completed">{t("status.completed")}</SelectItem>
            <SelectItem value="in-progress">{t("status.inProgress")}</SelectItem>
            <SelectItem value="scheduled">{t("status.scheduled")}</SelectItem>
            <SelectItem value="missed">{t("status.missed")}</SelectItem>
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="h-7 text-xs text-muted-foreground">
            <X className="h-3 w-3 mr-1" /> {t("filter.reset")}
          </Button>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredVisits.length} {t("visits.visitsShown")}
        </p>
        <Button className="gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" /> {t("visits.planVisit")}</Button>
      </div>

      <Tabs value={tab} onValueChange={(v) => { setTab(v); if (!dateFrom) setQuickFilter("none"); }}>
        <TabsList>
          <TabsTrigger value="today">{t("visits.today")} ({visits.filter(v => v.date === "2026-03-08").length})</TabsTrigger>
          <TabsTrigger value="tomorrow">{t("visits.tomorrow")} ({visits.filter(v => v.date === "2026-03-09").length})</TabsTrigger>
          <TabsTrigger value="all">{t("visits.all")} ({visits.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="today" className="mt-4">
          <Card><CardHeader className="pb-3"><CardTitle className="text-base">{t("visits.sundayMar8")}</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {filteredVisits.length > 0 ? filteredVisits.map(renderVisit) : <p className="text-sm text-muted-foreground py-4 text-center">{t("visits.noVisits")}</p>}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="tomorrow" className="mt-4">
          <Card><CardHeader className="pb-3"><CardTitle className="text-base">{t("visits.mondayMar9")}</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {filteredVisits.length > 0 ? filteredVisits.map(renderVisit) : <p className="text-sm text-muted-foreground py-4 text-center">{t("visits.noVisits")}</p>}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="all" className="mt-4">
          <Card><CardHeader className="pb-3"><CardTitle className="text-base">{t("visits.allVisits")}</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {filteredVisits.length > 0 ? filteredVisits.map(renderVisit) : <p className="text-sm text-muted-foreground py-4 text-center">{t("visits.noVisits")}</p>}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
