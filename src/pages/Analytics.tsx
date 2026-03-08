import { analyticsData, clients } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Target, TrendingUp, Users, Wallet, RefreshCw, BarChart3, MapPin,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line, AreaChart, Area, Legend,
} from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Analytics() {
  const { t } = useLanguage();
  const bm = analyticsData.businessMetrics;
  const activeByDistrict = analyticsData.districtPenetration;

  const serviceGrowth = [
    { service: t("chart.bodyCare"), prev: 85, current: 102, growth: 20 },
    { service: t("chart.housework"), prev: 60, current: 75, growth: 25 },
    { service: t("chart.companionship"), prev: 42, current: 55, growth: 31 },
    { service: t("chart.cooking"), prev: 32, current: 46, growth: 44 },
    { service: t("chart.errands"), prev: 25, current: 38, growth: 52 },
    { service: t("chart.mobility"), prev: 20, current: 32, growth: 60 },
  ];

  const funnelData = [
    { name: t("analytics.inquiries"), value: 45, fill: "hsl(185, 65%, 36%)" },
    { name: t("analytics.initialConsult"), value: 32, fill: "hsl(205, 80%, 50%)" },
    { name: t("analytics.approval"), value: 24, fill: "hsl(38, 92%, 50%)" },
    { name: t("analytics.activeClient"), value: 18, fill: "hsl(152, 60%, 40%)" },
  ];

  const careLevelDist = analyticsData.clientsByCareLevel;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Target className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">{t("analytics.cac")}</span></div>
          <p className="text-xl font-bold">€{bm.cac}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><RefreshCw className="h-4 w-4 text-success" /><span className="text-xs text-muted-foreground">{t("analytics.referralRate")}</span></div>
          <p className="text-xl font-bold text-success">{bm.referralRate}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Users className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">{t("analytics.avgLifetime")}</span></div>
          <p className="text-xl font-bold">{bm.avgLifetimeMonths} {t("kpi.mo")}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><TrendingUp className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">{t("analytics.repeatRate")}</span></div>
          <p className="text-xl font-bold">{bm.repeatServiceRate}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Wallet className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">{t("analytics.fundingUtilization")}</span></div>
          <p className="text-xl font-bold">82%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><BarChart3 className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">{t("analytics.reactivations")}</span></div>
          <p className="text-xl font-bold">{bm.reactivationOpportunities}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("analytics.acquisitionFunnel")}</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {funnelData.map((stage, i) => (
                <div key={stage.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{stage.name}</span>
                    <span className="text-muted-foreground">{stage.value} ({i > 0 ? `${Math.round((stage.value / funnelData[0].value) * 100)}%` : "100%"})</span>
                  </div>
                  <div className="h-6 bg-muted rounded overflow-hidden">
                    <div className="h-full rounded transition-all" style={{ width: `${(stage.value / funnelData[0].value) * 100}%`, backgroundColor: stage.fill }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">{t("analytics.conversionRate")}: <span className="font-semibold text-success">{Math.round((funnelData[3].value / funnelData[0].value) * 100)}%</span></p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("analytics.referralSources")}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.referralSources} layout="vertical">
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="source" tick={{ fontSize: 11 }} width={110} />
                  <Tooltip />
                  <Bar dataKey="count" name={t("cg.clients")} fill="hsl(185, 65%, 36%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("analytics.serviceCategoryGrowth")}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serviceGrowth}>
                  <XAxis dataKey="service" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="prev" name={t("analytics.prevPeriod")} fill="hsl(215, 20%, 90%)" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="current" name={t("analytics.current")} fill="hsl(185, 65%, 36%)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("analytics.careLevelDistribution")}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={careLevelDist} dataKey="count" nameKey="level" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={3}>
                    {careLevelDist.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {t("analytics.districtPenetrationExpansion")}</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {activeByDistrict.map((d) => (
                <div key={d.district} className="rounded-lg border p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-semibold">{d.district}</p>
                    <Badge variant="outline" className="text-[10px]">{d.penetration}%</Badge>
                  </div>
                  <Progress value={d.penetration * 10} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{d.clients} {t("analytics.active")}</span>
                    <span>{d.potential - d.clients} {t("analytics.potential")}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">{t("analytics.serviceUsageTrend")}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.serviceUsageTrend}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="koerperpflege" name={t("chart.bodyCare")} fill="hsl(185, 65%, 36%)" stroke="hsl(185, 65%, 36%)" fillOpacity={0.5} />
                  <Area type="monotone" dataKey="hausarbeit" name={t("chart.housework")} fill="hsl(205, 80%, 50%)" stroke="hsl(205, 80%, 50%)" fillOpacity={0.4} />
                  <Area type="monotone" dataKey="gesellschaft" name={t("chart.companionship")} fill="hsl(38, 92%, 50%)" stroke="hsl(38, 92%, 50%)" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="kochen" name={t("chart.cooking")} fill="hsl(152, 60%, 40%)" stroke="hsl(152, 60%, 40%)" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
