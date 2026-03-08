import { useState } from "react";
import { caregivers, type Caregiver } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Phone, Mail, Clock, Users, Plus, Trophy, AlertTriangle, MapPin,
  CheckCircle, Star, TrendingUp, BarChart3, Target,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line,
} from "recharts";

const statusBadge: Record<string, string> = {
  "on-duty": "bg-success/10 text-success border-success/20",
  available: "bg-info/10 text-info border-info/20",
  "off-duty": "bg-muted text-muted-foreground border-border",
};
const statusLabel: Record<string, string> = {
  "on-duty": "Im Dienst", available: "Verfügbar", "off-duty": "Frei",
};

function getRiskBadges(cg: Caregiver) {
  return cg.riskFlags.map((f) => (
    <Badge key={f} variant="outline" className="bg-warning/10 text-warning border-warning/20 text-[10px]">
      <AlertTriangle className="h-2.5 w-2.5 mr-0.5" />{f}
    </Badge>
  ));
}

export default function Caregivers() {
  const [tab, setTab] = useState("leaderboard");
  const [selected, setSelected] = useState<Caregiver | null>(null);

  const sorted = [...caregivers].sort((a, b) => {
    const scoreA = a.completionRate * 0.3 + a.punctualityRate * 0.25 + a.satisfactionScore * 20 * 0.25 + a.utilizationPercent * 0.2;
    const scoreB = b.completionRate * 0.3 + b.punctualityRate * 0.25 + b.satisfactionScore * 20 * 0.25 + b.utilizationPercent * 0.2;
    return scoreB - scoreA;
  });

  const avgCompletion = Math.round(caregivers.reduce((s, c) => s + c.completionRate, 0) / caregivers.length);
  const avgPunctuality = Math.round(caregivers.reduce((s, c) => s + c.punctualityRate, 0) / caregivers.length);
  const avgSatisfaction = (caregivers.reduce((s, c) => s + c.satisfactionScore, 0) / caregivers.length).toFixed(1);
  const avgUtilization = Math.round(caregivers.reduce((s, c) => s + c.utilizationPercent, 0) / caregivers.length);

  const workloadData = caregivers.map((cg) => ({
    name: cg.name.split(" ")[0],
    stunden: cg.avgWorkingHours,
    überstunden: cg.overtimeHours,
    auslastung: cg.utilizationPercent,
  }));

  const punctualityTrend = [
    { month: "Okt", anna: 93, thomas: 86, lisa: 91, markus: 83, sandra: 95 },
    { month: "Nov", anna: 94, thomas: 87, lisa: 92, markus: 84, sandra: 96 },
    { month: "Dez", anna: 92, thomas: 85, lisa: 90, markus: 82, sandra: 94 },
    { month: "Jan", anna: 95, thomas: 88, lisa: 93, markus: 85, sandra: 97 },
    { month: "Feb", anna: 94, thomas: 89, lisa: 92, markus: 86, sandra: 96 },
    { month: "Mär", anna: 94, thomas: 88, lisa: 92, markus: 85, sandra: 96 },
  ];

  return (
    <div className="space-y-4">
      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><CheckCircle className="h-4 w-4 text-success" /><span className="text-xs text-muted-foreground">Ø Abschlussrate</span></div>
          <p className="text-xl font-bold">{avgCompletion}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Clock className="h-4 w-4 text-info" /><span className="text-xs text-muted-foreground">Ø Pünktlichkeit</span></div>
          <p className="text-xl font-bold">{avgPunctuality}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Star className="h-4 w-4 text-warning" /><span className="text-xs text-muted-foreground">Ø Zufriedenheit</span></div>
          <p className="text-xl font-bold">{avgSatisfaction}/5</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1"><Target className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Ø Auslastung</span></div>
          <p className="text-xl font-bold">{avgUtilization}%</p>
        </Card>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="workload">Arbeitsbelastung</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="profiles">Profile</TabsTrigger>
        </TabsList>

        {/* Leaderboard */}
        <TabsContent value="leaderboard" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2"><Trophy className="h-4 w-4 text-warning" /> Pflegekräfte Leaderboard</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">#</TableHead>
                    <TableHead>Pflegekraft</TableHead>
                    <TableHead>Bezirk</TableHead>
                    <TableHead className="text-right">Abschluss</TableHead>
                    <TableHead className="text-right">Pünktlichkeit</TableHead>
                    <TableHead className="text-right">Zufriedenheit</TableHead>
                    <TableHead className="text-right">Auslastung</TableHead>
                    <TableHead className="text-right">Training</TableHead>
                    <TableHead>Risiko</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sorted.map((cg, i) => (
                    <TableRow key={cg.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(cg)}>
                      <TableCell>
                        <span className={`font-bold ${i === 0 ? "text-warning" : i === 1 ? "text-muted-foreground" : ""}`}>
                          {i + 1}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">{cg.avatar}</div>
                          <div>
                            <p className="text-sm font-medium">{cg.name}</p>
                            <p className="text-[10px] text-muted-foreground">{cg.specialization}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">{cg.district}</TableCell>
                      <TableCell className="text-right font-medium">{cg.completionRate}%</TableCell>
                      <TableCell className="text-right font-medium">{cg.punctualityRate}%</TableCell>
                      <TableCell className="text-right font-medium">{cg.satisfactionScore}</TableCell>
                      <TableCell className="text-right font-medium">{cg.utilizationPercent}%</TableCell>
                      <TableCell className="text-right">
                        <Progress value={cg.trainingCompletion} className="h-1.5 w-16" />
                        <span className="text-[10px] text-muted-foreground">{cg.trainingCompletion}%</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">{getRiskBadges(cg)}</div>
                        {cg.riskFlags.length === 0 && <Badge variant="outline" className="bg-success/10 text-success border-success/20 text-[10px]">OK</Badge>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workload */}
        <TabsContent value="workload" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Arbeitsbelastung (Std./Woche)</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={workloadData}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="stunden" name="Stunden" fill="hsl(185, 65%, 36%)" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="überstunden" name="Überstunden" fill="hsl(38, 92%, 50%)" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Auslastung (%)</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {caregivers.map((cg) => (
                    <div key={cg.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{cg.name}</span>
                        <span className={cg.utilizationPercent > 90 ? "text-warning font-semibold" : "text-muted-foreground"}>{cg.utilizationPercent}%</span>
                      </div>
                      <Progress value={cg.utilizationPercent} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Reisedistanz pro Pflegekraft (km)</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={caregivers.map((cg) => ({ name: cg.name.split(" ")[0], km: cg.avgTravelDistance }))}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="km" name="Ø km" fill="hsl(205, 80%, 50%)" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Verpasste Besuche</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {caregivers.map((cg) => (
                    <div key={cg.id} className="flex items-center justify-between rounded-lg border p-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">{cg.avatar}</div>
                        <span className="text-sm font-medium">{cg.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${cg.missedVisits > 15 ? "text-destructive" : cg.missedVisits > 10 ? "text-warning" : "text-success"}`}>{cg.missedVisits}</span>
                        <span className="text-xs text-muted-foreground">verpasst</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Trends */}
        <TabsContent value="trends" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Pünktlichkeitstrend (%)</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={punctualityTrend}>
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis domain={[75, 100]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="anna" name="Anna" stroke="#0e9aa7" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="thomas" name="Thomas" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="lisa" name="Lisa" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="sandra" name="Sandra" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Zufriedenheitstrend</CardTitle></CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: "Okt", anna: 4.6, thomas: 4.2, lisa: 4.5, sandra: 4.7 },
                      { month: "Nov", anna: 4.7, thomas: 4.3, lisa: 4.5, sandra: 4.8 },
                      { month: "Dez", anna: 4.6, thomas: 4.1, lisa: 4.6, sandra: 4.7 },
                      { month: "Jan", anna: 4.8, thomas: 4.3, lisa: 4.6, sandra: 4.9 },
                      { month: "Feb", anna: 4.7, thomas: 4.4, lisa: 4.6, sandra: 4.8 },
                      { month: "Mär", anna: 4.7, thomas: 4.3, lisa: 4.6, sandra: 4.8 },
                    ]}>
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis domain={[3.5, 5]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="anna" name="Anna" stroke="#0e9aa7" strokeWidth={2} />
                      <Line type="monotone" dataKey="thomas" name="Thomas" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="lisa" name="Lisa" stroke="#8b5cf6" strokeWidth={2} />
                      <Line type="monotone" dataKey="sandra" name="Sandra" stroke="#f59e0b" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Profiles */}
        <TabsContent value="profiles" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caregivers.map((cg) => (
              <Card key={cg.id} className="animate-fade-in hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelected(cg)}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">{cg.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-base">{cg.name}</CardTitle>
                        <Badge variant="outline" className={statusBadge[cg.status]}>{statusLabel[cg.status]}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{cg.specialization} · {cg.shiftPattern}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="grid grid-cols-3 gap-2 text-center border rounded-lg p-2">
                    <div><p className="text-lg font-bold text-primary">{cg.completionRate}%</p><p className="text-[10px] text-muted-foreground">Abschluss</p></div>
                    <div><p className="text-lg font-bold text-info">{cg.punctualityRate}%</p><p className="text-[10px] text-muted-foreground">Pünktlich</p></div>
                    <div><p className="text-lg font-bold text-warning">{cg.satisfactionScore}</p><p className="text-[10px] text-muted-foreground">Bewertung</p></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground"><Users className="h-3 w-3" />{cg.assignedClients} Klienten</div>
                    <div className="flex items-center gap-1.5 text-muted-foreground"><MapPin className="h-3 w-3" />{cg.avgTravelDistance} km Ø</div>
                    <div className="flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3 w-3" />{cg.avgWorkingHours}h/Wo</div>
                    <div className="flex items-center gap-1.5 text-muted-foreground"><Target className="h-3 w-3" />{cg.utilizationPercent}% Auslastung</div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {cg.districts.map((d) => <Badge key={d} variant="secondary" className="text-[10px]">{d}</Badge>)}
                  </div>
                  {cg.riskFlags.length > 0 && <div className="flex flex-wrap gap-1 pt-1">{getRiskBadges(cg)}</div>}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Profile Detail Dialog */}
      {selected && (
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">{selected.avatar}</div>
                <div>
                  <p>{selected.name}</p>
                  <p className="text-xs font-normal text-muted-foreground">{selected.specialization} · {selected.shiftPattern}</p>
                </div>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="border rounded-lg p-2"><p className="text-lg font-bold text-primary">{selected.completionRate}%</p><p className="text-[10px] text-muted-foreground">Abschluss</p></div>
                <div className="border rounded-lg p-2"><p className="text-lg font-bold text-info">{selected.punctualityRate}%</p><p className="text-[10px] text-muted-foreground">Pünktlich</p></div>
                <div className="border rounded-lg p-2"><p className="text-lg font-bold text-warning">{selected.satisfactionScore}</p><p className="text-[10px] text-muted-foreground">Bewertung</p></div>
                <div className="border rounded-lg p-2"><p className="text-lg font-bold">{selected.utilizationPercent}%</p><p className="text-[10px] text-muted-foreground">Auslastung</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-muted-foreground text-xs">Besuche gesamt</p><p className="font-medium">{selected.totalVisits}</p></div>
                <div><p className="text-muted-foreground text-xs">Verpasste Besuche</p><p className="font-medium">{selected.missedVisits}</p></div>
                <div><p className="text-muted-foreground text-xs">Ø Verspätung</p><p className="font-medium">{selected.avgLateness} min</p></div>
                <div><p className="text-muted-foreground text-xs">Ø Reisedistanz</p><p className="font-medium">{selected.avgTravelDistance} km</p></div>
                <div><p className="text-muted-foreground text-xs">Ø Besuchsdauer</p><p className="font-medium">{selected.avgVisitDuration} min</p></div>
                <div><p className="text-muted-foreground text-xs">Plantreue</p><p className="font-medium">{selected.scheduleAdherence}%</p></div>
                <div><p className="text-muted-foreground text-xs">Arbeitszeit</p><p className="font-medium">{selected.avgWorkingHours}h/Wo + {selected.overtimeHours}h ÜS</p></div>
                <div>
                  <p className="text-muted-foreground text-xs">Training</p>
                  <div className="flex items-center gap-2">
                    <Progress value={selected.trainingCompletion} className="h-1.5 flex-1" />
                    <span className="text-xs font-medium">{selected.trainingCompletion}%</span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">Bezirke</p>
                <div className="flex flex-wrap gap-1">{selected.districts.map((d) => <Badge key={d} variant="secondary" className="text-xs">{d}</Badge>)}</div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">Fähigkeiten</p>
                <div className="flex flex-wrap gap-1">{selected.skills.map((s) => <Badge key={s} variant="outline" className="text-xs">{s}</Badge>)}</div>
              </div>
              {selected.riskFlags.length > 0 && (
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Risikohinweise</p>
                  <div className="flex flex-wrap gap-1">{getRiskBadges(selected)}</div>
                </div>
              )}
              <div className="flex gap-2 pt-1">
                <Button variant="outline" className="flex-1">Zeitplan</Button>
                <Button className="flex-1 gradient-primary text-primary-foreground">Zuweisen</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
