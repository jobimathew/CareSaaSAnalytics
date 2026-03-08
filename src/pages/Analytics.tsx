import { analyticsData, clients, berlinDistrictDemographics, calculateMarketPenetration, calculateDistrictOpportunities } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Target, TrendingUp, Users, Wallet, RefreshCw, BarChart3, MapPin, Info, Lightbulb, Building2, UserPlus,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line, AreaChart, Area, Legend, Treemap,
} from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";
import { MethodologyTooltip } from "@/components/MethodologyTooltip";
import { computeDemographicDemandForecast, generateExpansionInsights } from "@/lib/algorithms";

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
    { name: t("analytics.inquiries"), value: 45, fill: "hsl(var(--primary))" },
    { name: t("analytics.initialConsult"), value: 32, fill: "hsl(var(--info))" },
    { name: t("analytics.approval"), value: 24, fill: "hsl(var(--warning))" },
    { name: t("analytics.activeClient"), value: 18, fill: "hsl(var(--success))" },
  ];

  const careLevelDist = analyticsData.clientsByCareLevel;

  // Market Intelligence Data
  const marketPenetration = calculateMarketPenetration();
  const districtOpportunities = calculateDistrictOpportunities();
  const topOpportunities = districtOpportunities.slice(0, 5);
  
  // Demographic-enhanced forecasts
  const demographicForecasts = computeDemographicDemandForecast(
    berlinDistrictDemographics.map(d => ({
      district: d.district,
      age65Plus: d.age65Plus,
      populationTotal: d.populationTotal,
      activeClients: d.activeClients,
    })),
    analyticsData.serviceUsageTrend,
    3 // March
  );
  
  // Expansion insights
  const expansionInsights = generateExpansionInsights(
    topOpportunities,
    demographicForecasts,
    500 // simulated caregiver capacity
  );

  // Heatmap data for seniors
  const seniorHeatmapData = berlinDistrictDemographics.map(d => ({
    name: d.district,
    size: d.age65Plus,
    clients: d.activeClients,
    penetration: Math.round((d.activeClients / d.age65Plus) * 10000) / 100,
  }));

  const HEATMAP_COLORS = [
    "hsl(var(--primary))",
    "hsl(var(--info))",
    "hsl(var(--warning))",
    "hsl(var(--success))",
    "hsl(var(--accent))",
  ];

  return (
    <div className="space-y-5">
      <Tabs defaultValue="business" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="business">{t("page.analytics")}</TabsTrigger>
          <TabsTrigger value="market">{t("analytics.marketIntelligence")}</TabsTrigger>
        </TabsList>

        {/* Business Analytics Tab */}
        <TabsContent value="business" className="space-y-5">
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
                      <Bar dataKey="count" name={t("cg.clients")} fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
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
                      <Bar dataKey="prev" name={t("analytics.prevPeriod")} fill="hsl(var(--muted))" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="current" name={t("analytics.current")} fill="hsl(var(--primary))" radius={[3, 3, 0, 0]} />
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
                      <Area type="monotone" dataKey="koerperpflege" name={t("chart.bodyCare")} fill="hsl(var(--primary))" stroke="hsl(var(--primary))" fillOpacity={0.5} />
                      <Area type="monotone" dataKey="hausarbeit" name={t("chart.housework")} fill="hsl(var(--info))" stroke="hsl(var(--info))" fillOpacity={0.4} />
                      <Area type="monotone" dataKey="gesellschaft" name={t("chart.companionship")} fill="hsl(var(--warning))" stroke="hsl(var(--warning))" fillOpacity={0.3} />
                      <Area type="monotone" dataKey="kochen" name={t("chart.cooking")} fill="hsl(var(--success))" stroke="hsl(var(--success))" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Market Intelligence Tab */}
        <TabsContent value="market" className="space-y-5">
          {/* Data Source Info */}
          <Card className="bg-muted/30 border-dashed">
            <CardContent className="py-3 px-4">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground">{t("analytics.dataSourceNote")}</p>
              </div>
            </CardContent>
          </Card>

          {/* Expansion Insights Panel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {expansionInsights.map((insight, i) => (
              <Card key={i} className={`border-l-4 ${insight.priority === 'high' ? 'border-l-destructive' : insight.priority === 'medium' ? 'border-l-warning' : 'border-l-muted'}`}>
                <CardContent className="py-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className={`h-4 w-4 ${insight.type === 'market' ? 'text-primary' : insight.type === 'growth' ? 'text-success' : 'text-warning'}`} />
                    <span className="text-xs font-semibold uppercase text-muted-foreground">
                      {insight.type === 'market' ? t("analytics.marketInsight") : insight.type === 'growth' ? t("analytics.growthInsight") : t("analytics.capacityInsight")}
                    </span>
                    <Badge variant={insight.priority === 'high' ? 'destructive' : 'secondary'} className="ml-auto text-[10px]">
                      {insight.priority}
                    </Badge>
                  </div>
                  <p className="text-sm">{insight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* District Expansion Opportunities Table */}
            <Card className="lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    {t("analytics.districtExpansion")}
                  </CardTitle>
                  <MethodologyTooltip
                    title="Opportunity Score"
                    formula="0.40 × senior_density + 0.35 × low_penetration + 0.25 × predicted_growth"
                    description="Normalized score (0-100) combining senior population size, market penetration gap, and growth potential."
                  />
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("cg.district")}</TableHead>
                      <TableHead className="text-right">{t("analytics.seniorPopulation")}</TableHead>
                      <TableHead className="text-right">{t("analytics.activeClients")}</TableHead>
                      <TableHead className="text-right">{t("analytics.penetrationPercent")}</TableHead>
                      <TableHead className="text-right">{t("analytics.opportunityScore")}</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topOpportunities.map((opp, i) => (
                      <TableRow key={opp.district}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">#{i + 1}</span>
                            {opp.district}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">{opp.seniorPopulation.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{opp.activeClients}</TableCell>
                        <TableCell className="text-right">{opp.penetrationPercent}%</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Progress value={opp.opportunityScore} className="w-16 h-2" />
                            <span className="font-semibold w-8">{opp.opportunityScore}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" className="text-xs">
                            <UserPlus className="h-3 w-3 mr-1" />
                            {t("analytics.planOutreach")}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Senior Demand Heatmap */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {t("analytics.seniorDemandHeatmap")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <Treemap
                      data={seniorHeatmapData}
                      dataKey="size"
                      nameKey="name"
                      stroke="hsl(var(--background))"
                      fill="hsl(var(--primary))"
                    >
                      <Tooltip
                        content={({ payload }) => {
                          if (payload && payload.length > 0) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-popover border rounded-lg p-2 text-xs shadow-lg">
                                <p className="font-semibold">{data.name}</p>
                                <p>{t("analytics.seniorPopulation")}: {data.size.toLocaleString()}</p>
                                <p>{t("analytics.activeClients")}: {data.clients}</p>
                                <p>{t("analytics.penetrationPercent")}: {data.penetration}%</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </Treemap>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  Block size = Senior population (65+). Darker = higher concentration.
                </p>
              </CardContent>
            </Card>

            {/* Demographic Demand Forecast */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    {t("analytics.demographicForecast")}
                  </CardTitle>
                  <MethodologyTooltip
                    title="Demand Forecast"
                    formula="0.50 × recent_trend + 0.30 × seasonal_pattern + 0.20 × demographic_pressure"
                    description="Forecast incorporates recent service trends, seasonal patterns, and demographic pressure (senior % of population)."
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={demographicForecasts.slice(0, 6)} layout="vertical">
                      <XAxis type="number" tick={{ fontSize: 10 }} />
                      <YAxis type="category" dataKey="district" tick={{ fontSize: 10 }} width={140} />
                      <Tooltip
                        content={({ payload }) => {
                          if (payload && payload.length > 0) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-popover border rounded-lg p-2 text-xs shadow-lg">
                                <p className="font-semibold">{data.district}</p>
                                <p>{t("analytics.forecastedDemand")}: {data.forecastedDemand}</p>
                                <p>{t("analytics.growthPercent")}: +{data.growthPercent}%</p>
                                <p className="text-muted-foreground mt-1">{data.insight}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="growthPercent" name={t("analytics.growthPercent")} fill="hsl(var(--success))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Market Penetration Chart */}
            <Card className="lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">{t("analytics.marketPenetration")} — Berlin Districts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={marketPenetration}>
                      <XAxis dataKey="district" tick={{ fontSize: 9 }} angle={-45} textAnchor="end" height={80} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip
                        content={({ payload }) => {
                          if (payload && payload.length > 0) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-popover border rounded-lg p-2 text-xs shadow-lg">
                                <p className="font-semibold">{data.district}</p>
                                <p>{t("analytics.seniorPopulation")}: {data.seniorPopulation.toLocaleString()}</p>
                                <p>{t("analytics.activeClients")}: {data.activeClients}</p>
                                <p>{t("analytics.penetrationPercent")}: {data.penetrationPercent}%</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="penetrationPercent" name={t("analytics.penetrationPercent")} fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
