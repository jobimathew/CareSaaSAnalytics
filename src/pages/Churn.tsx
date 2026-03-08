import { useMemo } from "react";
import { clients, visits, analyticsData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, TrendingDown, UserX, Clock, Phone } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";
import { computeChurnPrediction } from "@/lib/algorithms";
import { MethodologyCard, MethodologyTooltip } from "@/components/MethodologyTooltip";
import { GlobalDateFilter, useGlobalDateFilter, getContextLabel } from "@/components/GlobalDateFilter";

const reasonColors = [
  "hsl(0, 72%, 51%)", "hsl(38, 92%, 50%)", "hsl(25, 85%, 55%)", "hsl(185, 65%, 36%)",
  "hsl(205, 80%, 50%)", "hsl(270, 60%, 55%)", "hsl(152, 60%, 40%)",
];

export default function Churn() {
  const { t } = useLanguage();
  const [filterState, setFilterState] = useGlobalDateFilter("allTime");

  const predictions = useMemo(() =>
    clients.filter(c => c.status === "active" || c.status === "inactive")
      .map(c => computeChurnPrediction(c, visits))
      .sort((a, b) => b.probability - a.probability),
    []
  );

  const highRisk = predictions.filter(p => p.riskLevel === "High");
  const mediumRisk = predictions.filter(p => p.riskLevel === "Medium");
  const churnedClients = clients.filter(c => c.status === "churned");
  const churnRate = ((churnedClients.length / clients.length) * 100).toFixed(1);

  const riskBadgeClass = (level: string) => {
    if (level === "High") return "bg-destructive/10 text-destructive border-destructive/20";
    if (level === "Medium") return "bg-warning/10 text-warning border-warning/20";
    return "bg-success/10 text-success border-success/20";
  };

  const ctxLabel = filterState.preset === "allTime" ? t("gf.showingLifetimeChurn") : `${t("gf.showingFilteredChurn")} — ${getContextLabel(filterState, t)}`;

  return (
    <div className="space-y-5">
      <GlobalDateFilter
        state={filterState}
        onChange={setFilterState}
        presets={["today", "week", "month", "last30", "quarter", "allTime"]}
        contextLabel={ctxLabel}
      />

      <p className="text-xs text-muted-foreground italic">{t("gf.churnCalculatedNote")}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><UserX className="h-4 w-4 text-destructive" /><span className="text-xs text-muted-foreground">{t("churn.churnRate")}</span></div>
          <p className="text-xl font-bold text-destructive">{churnRate}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4 text-destructive" /><span className="text-xs text-muted-foreground">{t("churn.highRisk")}</span></div>
          <p className="text-xl font-bold text-destructive">{highRisk.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">{t("churn.mediumRisk")}</span></div>
          <p className="text-xl font-bold text-warning">{mediumRisk.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Clock className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">{t("churn.avgInactivityDays")}</span></div>
          <p className="text-xl font-bold">42</p>
        </Card>
      </div>

      <MethodologyCard
        title={t("explain.churnMethodTitle")}
        text={t("explain.churnMethod")}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("churn.rateTrend")}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.churnTrend}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip />
                  <Line type="monotone" dataKey="rate" name={t("churn.churnRateLabel")} stroke="hsl(0, 72%, 51%)" strokeWidth={2.5} dot={{ fill: "hsl(0, 72%, 51%)", r: 4 }} />
                  <Line type="monotone" dataKey="atRisk" name={t("churn.riskClients")} stroke="hsl(38, 92%, 50%)" strokeWidth={2} strokeDasharray="5,3" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("churn.reasons")}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analyticsData.churnReasons} dataKey="count" nameKey="reason" cx="50%" cy="50%" outerRadius={80} innerRadius={40} paddingAngle={2}>
                    {analyticsData.churnReasons.map((_, i) => <Cell key={i} fill={reasonColors[i % reasonColors.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {analyticsData.churnReasons.map((r, i) => (
                <div key={r.reason} className="flex items-center gap-1 text-[10px]">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: reasonColors[i % reasonColors.length] }} />
                  {r.reason} ({r.count})
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("churn.retentionCohort")}</CardTitle></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("churn.cohort")}</TableHead>
                  <TableHead className="text-right">{t("churn.month1")}</TableHead>
                  <TableHead className="text-right">{t("churn.month3")}</TableHead>
                  <TableHead className="text-right">{t("churn.month6")}</TableHead>
                  <TableHead className="text-right">{t("churn.month12")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analyticsData.retentionCohort.map((c) => (
                  <TableRow key={c.cohort}>
                    <TableCell className="font-medium">{c.cohort}</TableCell>
                    <TableCell className="text-right">{c.month1}%</TableCell>
                    <TableCell className="text-right font-medium">{c.month3 > 0 ? `${c.month3}%` : "–"}</TableCell>
                    <TableCell className={`text-right font-medium ${c.month6 > 0 && c.month6 < 85 ? "text-warning" : ""}`}>{c.month6 > 0 ? `${c.month6}%` : "–"}</TableCell>
                    <TableCell className={`text-right font-bold ${c.month12 > 0 && c.month12 < 80 ? "text-destructive" : c.month12 > 0 ? "text-success" : ""}`}>{c.month12 > 0 ? `${c.month12}%` : "–"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" /> {t("churn.atRiskTable")}
            <MethodologyTooltip text={t("explain.churnShort")} />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("churn.client")}</TableHead>
                <TableHead className="text-right">{t("churn.probability")} <MethodologyTooltip text={t("explain.churnWeights")} /></TableHead>
                <TableHead>{t("churn.riskLevelLabel")}</TableHead>
                <TableHead>{t("churn.topDrivers")}</TableHead>
                <TableHead>{t("churn.suggestedAction")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {predictions.filter(p => p.probability > 20).map((p) => (
                <TableRow key={p.clientId}>
                  <TableCell className="font-medium">{p.clientName}</TableCell>
                  <TableCell className="text-right font-bold">{p.probability}%</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={riskBadgeClass(p.riskLevel)}>{p.riskLevel}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{p.topDrivers.join(", ")}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="text-xs h-7">
                      <Phone className="h-3 w-3 mr-1" />{p.suggestedAction}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("churn.churnedClients")}</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {churnedClients.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.district} · {c.careLevel} · {t("churn.lastVisitLabel")}: {c.lastServiceDate}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 text-xs">{c.churnReason}</Badge>
                <Button variant="outline" size="sm" className="text-xs">{t("churn.reactivate")}</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
