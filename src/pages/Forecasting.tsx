import { useMemo } from "react";
import { seasonalPredictions, analyticsData, clients, visits } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CalendarClock, Sprout, Droplets, Phone, TrendingUp, BarChart3, Users } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, BarChart, Bar, Legend } from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";
import { computeForecastConfidence, computeDemandForecast } from "@/lib/algorithms";
import { MethodologyCard, MethodologyTooltip } from "@/components/MethodologyTooltip";
import { GlobalDateFilter, useGlobalDateFilter, getContextLabel } from "@/components/GlobalDateFilter";

function confidenceColor(c: number) {
  if (c >= 85) return "bg-success/10 text-success border-success/20";
  if (c >= 70) return "bg-primary/10 text-primary border-primary/20";
  return "bg-warning/10 text-warning border-warning/20";
}

export default function Forecasting() {
  const { t } = useLanguage();
  const [filterState, setFilterState] = useGlobalDateFilter("allTime");

  const forecastCtx = filterState.preset === "allTime"
    ? t("gf.forecastFullHistory")
    : `${t("gf.forecastBasedOn")} — ${getContextLabel(filterState, t)}`;

  const enrichedPredictions = useMemo(() =>
    seasonalPredictions.map(p => {
      const client = clients.find(c => c.id === p.clientId);
      if (!client) return { ...p, confidenceDetail: null };
      const targetMonth = ["Jan", "Feb", "März", "April", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
        .findIndex(m => p.predictedMonth.includes(m)) + 1;
      const detail = computeForecastConfidence(client, targetMonth || 4, p.predictedService, clients);
      return { ...p, confidenceDetail: detail };
    }),
    []
  );

  const contactThisMonth = enrichedPredictions.filter((p) =>
    p.predictedMonth.includes("März") || p.predictedMonth.includes("April")
  );
  const gardenPredictions = enrichedPredictions.filter((p) => p.predictedService === "Gartenarbeit");
  const windowPredictions = enrichedPredictions.filter((p) => p.predictedService === "Fensterreinigung");
  const reactivation = clients.filter((c) => c.status === "churned" && c.seasonalServices.length > 0);

  const demandForecasts = useMemo(() =>
    [3, 4, 5].map(m => computeDemandForecast(analyticsData.seasonalDemand, m)),
    []
  );

  const demandChartData = demandForecasts.map(f => ({
    month: f.month,
    [t("forecast.gardening")]: f.byService.gartenarbeit,
    [t("forecast.windowCleaning")]: f.byService.fensterreinigung,
    [t("forecast.housework")]: f.byService.hausarbeit,
    [t("forecast.companionship")]: f.byService.gesellschaft,
    total: f.totalDemand,
    staffing: f.staffingNeed,
  }));

  const topGrowthDistrict = demandForecasts.length > 0
    ? Object.entries(demandForecasts[demandForecasts.length - 1].byDistrict).sort((a, b) => b[1] - a[1])[0]
    : null;

  return (
    <div className="space-y-5">
      <GlobalDateFilter
        state={filterState}
        onChange={setFilterState}
        presets={["last3m", "last6m", "last12m", "allTime"]}
        contextLabel={forecastCtx}
      />

      <p className="text-xs text-muted-foreground italic">{t("gf.forecastHistoricalNote")}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Phone className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">{t("forecast.contactMarApr")}</span></div>
          <p className="text-xl font-bold text-primary">{contactThisMonth.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Sprout className="h-4 w-4 text-success" /><span className="text-xs text-muted-foreground">{t("forecast.gardenPredictions")}</span></div>
          <p className="text-xl font-bold text-success">{gardenPredictions.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Droplets className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">{t("forecast.windowPredictions")}</span></div>
          <p className="text-xl font-bold text-info">{windowPredictions.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><TrendingUp className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">{t("forecast.reactivationOpps")}</span></div>
          <p className="text-xl font-bold text-warning">{reactivation.length}</p>
        </Card>
      </div>

      <MethodologyCard
        title={t("explain.confidenceMethodTitle")}
        text={t("explain.confidenceMethod")}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">{t("forecast.expectedDemand")}</p>
          <p className="text-2xl font-bold text-primary">{demandForecasts[0]?.totalDemand || 0}</p>
          <p className="text-[10px] text-muted-foreground">{t("forecast.visitsNextMonth")}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">{t("forecast.highestGrowthDistrict")}</p>
          <p className="text-2xl font-bold text-success">{topGrowthDistrict?.[0] || "–"}</p>
          <p className="text-[10px] text-muted-foreground">{topGrowthDistrict?.[1] || 0} {t("forecast.expectedVisits")}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">{t("forecast.staffingNeed")}</p>
          <p className="text-2xl font-bold text-warning">{demandForecasts[0]?.staffingNeed || 0}</p>
          <p className="text-[10px] text-muted-foreground">{t("forecast.caregiversNeeded")}</p>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            {t("forecast.demandForecast")}
            <MethodologyTooltip text={t("explain.demandMethod")} />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandChartData}>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey={t("forecast.gardening")} fill="hsl(152, 60%, 40%)" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey={t("forecast.windowCleaning")} fill="hsl(205, 80%, 50%)" stackId="a" />
                <Bar dataKey={t("forecast.housework")} fill="hsl(38, 92%, 50%)" stackId="a" />
                <Bar dataKey={t("forecast.companionship")} fill="hsl(185, 65%, 36%)" stackId="a" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("forecast.seasonalDemandByService")}</CardTitle></CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData.seasonalDemand}>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="gartenarbeit" name={t("forecast.gardening")} fill="hsl(152, 60%, 40%)" stroke="hsl(152, 60%, 40%)" fillOpacity={0.5} stackId="1" />
                <Area type="monotone" dataKey="fensterreinigung" name={t("forecast.windowCleaning")} fill="hsl(205, 80%, 50%)" stroke="hsl(205, 80%, 50%)" fillOpacity={0.5} stackId="1" />
                <Area type="monotone" dataKey="hausarbeit" name={t("forecast.housework")} fill="hsl(38, 92%, 50%)" stroke="hsl(38, 92%, 50%)" fillOpacity={0.4} stackId="1" />
                <Area type="monotone" dataKey="gesellschaft" name={t("forecast.companionship")} fill="hsl(185, 65%, 36%)" stroke="hsl(185, 65%, 36%)" fillOpacity={0.4} stackId="1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" /> {t("forecast.contactClientsMarApr")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {contactThisMonth.map((p, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border p-2.5 hover:bg-muted/50 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{p.clientName}</p>
                  <p className="text-xs text-muted-foreground">{p.predictedService} · {p.predictedMonth}</p>
                  <p className="text-[10px] text-muted-foreground italic">{p.reason}</p>
                  {p.confidenceDetail && p.confidenceDetail.reasoning.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.confidenceDetail.reasoning.slice(0, 2).map((r, j) => (
                        <Badge key={j} variant="secondary" className="text-[9px]">{r}</Badge>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 ml-2">
                  <Badge variant="outline" className={confidenceColor(p.confidence)}>{p.confidence}%</Badge>
                  <Button variant="outline" size="sm" className="text-xs h-7">{t("forecast.contact")}</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-warning" /> {t("forecast.reactivationOppsTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {reactivation.length > 0 ? reactivation.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border p-2.5">
                <div>
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t("forecast.lastVisit")}: {c.lastServiceDate} · {c.seasonalServices.map((s) => s.category).join(", ")}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="text-xs h-7">{t("forecast.reactivate")}</Button>
              </div>
            )) : <p className="text-sm text-muted-foreground">{t("forecast.noReactivation")}</p>}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            {t("forecast.allPredictions")}
            <MethodologyTooltip text={t("explain.confidenceWeights")} />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("forecast.client")}</TableHead>
                <TableHead>{t("forecast.service")}</TableHead>
                <TableHead>{t("forecast.predictedMonth")}</TableHead>
                <TableHead>{t("forecast.lastUsed")}</TableHead>
                <TableHead className="text-right">{t("forecast.confidence")}</TableHead>
                <TableHead>{t("forecast.reason")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrichedPredictions.map((p, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{p.clientName}</TableCell>
                  <TableCell><Badge variant="secondary" className="text-xs">{p.predictedService}</Badge></TableCell>
                  <TableCell>{p.predictedMonth}</TableCell>
                  <TableCell className="text-muted-foreground">{p.lastUsed}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={confidenceColor(p.confidence)}>{p.confidence}%</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">{p.reason}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <MethodologyCard
        title={t("explain.demandMethodTitle")}
        text={t("explain.demandMethodFull")}
      />
    </div>
  );
}
