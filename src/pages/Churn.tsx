import { clients, analyticsData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  AlertTriangle, TrendingDown, UserX, Clock, Wallet, Frown,
  Calendar, MapPinOff,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";

const reasonIcons: Record<string, any> = {
  Inaktivität: Clock, Budgeterschöpfung: Wallet, Unzufriedenheit: Frown,
  Terminkonflikt: Calendar, "Pflegekraft-Mismatch": UserX, Saisonende: Calendar,
  Umzug: MapPinOff, Finanzierungsablehnung: Wallet,
};

const reasonColors = [
  "hsl(0, 72%, 51%)", "hsl(38, 92%, 50%)", "hsl(25, 85%, 55%)", "hsl(185, 65%, 36%)",
  "hsl(205, 80%, 50%)", "hsl(270, 60%, 55%)", "hsl(152, 60%, 40%)",
];

export default function Churn() {
  const atRiskClients = clients.filter((c) => c.churnRisk > 25 && c.status === "active");
  const churnedClients = clients.filter((c) => c.status === "churned");
  const churnRate = ((churnedClients.length / clients.length) * 100).toFixed(1);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><UserX className="h-4 w-4 text-destructive" /><span className="text-xs text-muted-foreground">Abwanderungsrate</span></div>
          <p className="text-xl font-bold text-destructive">{churnRate}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><AlertTriangle className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">Risiko-Klienten</span></div>
          <p className="text-xl font-bold text-warning">{atRiskClients.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><TrendingDown className="h-4 w-4 text-muted-foreground" /><span className="text-xs text-muted-foreground">Abgewanderte Klienten</span></div>
          <p className="text-xl font-bold">{churnedClients.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Clock className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">Ø Inaktivitätstage</span></div>
          <p className="text-xl font-bold">42</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Churn Rate Trend */}
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Abwanderungsrate Trend</CardTitle></CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.churnTrend}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip />
                  <Line type="monotone" dataKey="rate" name="Churn-Rate" stroke="hsl(0, 72%, 51%)" strokeWidth={2.5} dot={{ fill: "hsl(0, 72%, 51%)", r: 4 }} />
                  <Line type="monotone" dataKey="atRisk" name="Risiko-Klienten" stroke="hsl(38, 92%, 50%)" strokeWidth={2} strokeDasharray="5,3" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Churn Reasons Breakdown */}
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Abwanderungsgründe</CardTitle></CardHeader>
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

        {/* Retention Cohort */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Retention Kohorten-Ansicht (%)</CardTitle></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kohorte</TableHead>
                  <TableHead className="text-right">Monat 1</TableHead>
                  <TableHead className="text-right">Monat 3</TableHead>
                  <TableHead className="text-right">Monat 6</TableHead>
                  <TableHead className="text-right">Monat 12</TableHead>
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

      {/* At-Risk Clients Table */}
      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-warning" /> Risiko-Klienten</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Klient</TableHead>
                <TableHead>Bezirk</TableHead>
                <TableHead>Pflegegrad</TableHead>
                <TableHead className="text-right">Letzter Besuch</TableHead>
                <TableHead className="text-right">Freq./Mo.</TableHead>
                <TableHead className="text-right">Zufriedenheit</TableHead>
                <TableHead className="text-right">Risiko</TableHead>
                <TableHead>Möglicher Grund</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {atRiskClients.sort((a, b) => b.churnRisk - a.churnRisk).map((c) => {
                let reason = "Sinkende Frequenz";
                if (c.approvedBudget > 0 && c.usedBudget / c.approvedBudget > 0.85) reason = "Budget fast erschöpft";
                if (c.satisfactionScore < 4.0) reason = "Niedrige Zufriedenheit";
                if (c.visitFrequency <= 2) reason = "Geringe Nutzung";
                return (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.district}</TableCell>
                    <TableCell>{c.careLevel}</TableCell>
                    <TableCell className="text-right">{c.lastServiceDate}</TableCell>
                    <TableCell className="text-right">{c.visitFrequency}</TableCell>
                    <TableCell className="text-right">{c.satisfactionScore}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={c.churnRisk > 60 ? "bg-destructive/10 text-destructive border-destructive/20" : "bg-warning/10 text-warning border-warning/20"}>
                        {c.churnRisk}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{reason}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Churned Clients */}
      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Abgewanderte Klienten</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {churnedClients.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.district} · {c.careLevel} · Letzter Besuch: {c.lastServiceDate}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 text-xs">{c.churnReason}</Badge>
                <Button variant="outline" size="sm" className="text-xs">Reaktivieren</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
