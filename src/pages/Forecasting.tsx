import { seasonalPredictions, analyticsData, clients } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { CalendarClock, Sprout, Droplets, Phone, TrendingUp, Sun, Snowflake } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";

function confidenceColor(c: number) {
  if (c >= 85) return "bg-success/10 text-success border-success/20";
  if (c >= 70) return "bg-primary/10 text-primary border-primary/20";
  return "bg-warning/10 text-warning border-warning/20";
}

export default function Forecasting() {
  const { t } = useLanguage();
  const contactThisMonth = seasonalPredictions.filter((p) =>
    p.predictedMonth.includes("März") || p.predictedMonth.includes("April")
  );
  const gardenPredictions = seasonalPredictions.filter((p) => p.predictedService === "Gartenarbeit");
  const windowPredictions = seasonalPredictions.filter((p) => p.predictedService === "Fensterreinigung");
  const reactivation = clients.filter((c) => c.status === "churned" && c.seasonalServices.length > 0);

  return (
    <div className="space-y-5">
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
        <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("forecast.allPredictions")}</CardTitle></CardHeader>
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
              {seasonalPredictions.map((p, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{p.clientName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">{p.predictedService}</Badge>
                  </TableCell>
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
    </div>
  );
}
