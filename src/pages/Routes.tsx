import { useState } from "react";
import { routeData, caregivers, getMatchesForNewRequest, type District, type ServiceCategory } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import {
  MapPin, Clock, Navigation, Route, Plus, UserPlus, CheckCircle, Star,
  AlertTriangle, TrendingUp, Gauge, Timer,
} from "lucide-react";

export default function Routes() {
  const [tab, setTab] = useState("map");
  const [showMatch, setShowMatch] = useState(false);

  const matches = getMatchesForNewRequest("Schwabing", "10:30", "Gesellschaft");

  // Route KPIs
  const totalTravelMin = routeData.caregivers.reduce((s, cg) => s + cg.stops.reduce((ss, st) => ss + st.travelMin, 0), 0);
  const totalStops = routeData.caregivers.reduce((s, cg) => s + cg.stops.length, 0);
  const avgTravelPerRoute = Math.round(totalTravelMin / routeData.caregivers.length);

  return (
    <div className="space-y-5">
      {/* Route KPI Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Ø Reisezeit/Route</p>
          <p className="text-lg font-bold">{avgTravelPerRoute} min</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Besuche heute</p>
          <p className="text-lg font-bold">{totalStops}</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Aktive Routen</p>
          <p className="text-lg font-bold">{routeData.caregivers.length}</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Gesamte Reisezeit</p>
          <p className="text-lg font-bold">{totalTravelMin} min</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Routeneffizienz</p>
          <p className="text-lg font-bold text-success">87%</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Pünktlichkeitswahrsch.</p>
          <p className="text-lg font-bold text-primary">91%</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-xs text-muted-foreground">Konflikte</p>
          <p className="text-lg font-bold text-warning">1</p>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Optimierte Routen · 8. März 2026</p>
        <div className="flex gap-2">
          <Dialog open={showMatch} onOpenChange={setShowMatch}>
            <DialogTrigger asChild>
              <Button variant="outline"><UserPlus className="h-4 w-4 mr-2" /> Neue Anfrage zuordnen</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader><DialogTitle>Neue Serviceanfrage – Pflegekraft zuordnen</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div><Label className="text-xs">Klient</Label><Input placeholder="Name" defaultValue="Neue Klientin" className="h-8 text-sm" /></div>
                  <div><Label className="text-xs">Bezirk</Label>
                    <Select defaultValue="Schwabing">
                      <SelectTrigger className="h-8 text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Schwabing">Schwabing</SelectItem>
                        <SelectItem value="Sendling">Sendling</SelectItem>
                        <SelectItem value="Bogenhausen">Bogenhausen</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div><Label className="text-xs">Gewünschte Zeit</Label><Input defaultValue="10:30" className="h-8 text-sm" /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label className="text-xs">Leistungsart</Label>
                    <Select defaultValue="Gesellschaft">
                      <SelectTrigger className="h-8 text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Gesellschaft">Gesellschaft</SelectItem>
                        <SelectItem value="Hausarbeit">Hausarbeit</SelectItem>
                        <SelectItem value="Körperpflege">Körperpflege</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div><Label className="text-xs">Pflegegrad</Label>
                    <Select defaultValue="Pflegegrad 2">
                      <SelectTrigger className="h-8 text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pflegegrad 1">Pflegegrad 1</SelectItem>
                        <SelectItem value="Pflegegrad 2">Pflegegrad 2</SelectItem>
                        <SelectItem value="Pflegegrad 3">Pflegegrad 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <p className="text-sm font-semibold mb-3">🏆 Empfohlene Pflegekräfte</p>
                  <div className="space-y-3">
                    {matches.map((m) => (
                      <Card key={m.caregiverId} className={`p-4 ${m.rank === 1 ? "border-primary/40 bg-primary/5" : ""}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${m.rank === 1 ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                              #{m.rank}
                            </div>
                            <div>
                              <p className="text-sm font-semibold">{m.caregiverName}</p>
                              <p className="text-xs text-muted-foreground">{m.availableSlot}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Gauge className="h-3.5 w-3.5 text-primary" />
                            <span className="text-sm font-bold text-primary">{m.routeEfficiency}%</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-xs">
                          <div className="bg-muted/50 rounded p-1.5">
                            <p className="text-muted-foreground">Reisezeit +</p>
                            <p className="font-semibold">{m.addedTravelMin} min</p>
                          </div>
                          <div className="bg-muted/50 rounded p-1.5">
                            <p className="text-muted-foreground">Tagesauslastung</p>
                            <p className="font-semibold">{m.dayWorkload}h</p>
                          </div>
                          <div className="bg-muted/50 rounded p-1.5">
                            <p className="text-muted-foreground">Skill Match</p>
                            <p className="font-semibold">{m.skillMatch ? "✓ Ja" : "✗ Nein"}</p>
                          </div>
                          <div className="bg-muted/50 rounded p-1.5">
                            <p className="text-muted-foreground">Nahe Klienten</p>
                            <p className="font-semibold">{m.nearbyClients.length}</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 italic">💡 {m.reason}</p>
                        {m.rank === 1 && <Button size="sm" className="mt-2 w-full gradient-primary text-primary-foreground">Zuweisen</Button>}
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button className="gradient-primary text-primary-foreground">
            <Route className="h-4 w-4 mr-2" /> Route optimieren
          </Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="map">Kartenansicht</TabsTrigger>
          <TabsTrigger value="details">Routendetails</TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="mt-4">
          <Card className="overflow-hidden">
            <div className="relative h-72 md:h-96 bg-muted/50">
              <div className="absolute inset-0 p-6">
                <svg className="w-full h-full" viewBox="0 0 500 340">
                  {/* Grid */}
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <g key={`g-${i}`}>
                      <line x1={70 * i + 20} y1="10" x2={70 * i + 20} y2="330" stroke="hsl(var(--border))" strokeWidth="0.4" />
                      <line x1="10" y1={50 * i + 10} x2="490" y2={50 * i + 10} stroke="hsl(var(--border))" strokeWidth="0.4" />
                    </g>
                  ))}

                  {/* Anna's route */}
                  <polyline points="60,50 130,120 100,180 220,60" fill="none" stroke="#0e9aa7" strokeWidth="2.5" strokeDasharray="6,3" />
                  {[{ x: 60, y: 50, n: "Schmidt" }, { x: 130, y: 120, n: "Fischer" }, { x: 100, y: 180, n: "Wolff" }, { x: 220, y: 60, n: "Krause" }].map((p, i) => (
                    <g key={`a-${i}`}>
                      <circle cx={p.x} cy={p.y} r="9" fill="#0e9aa7" />
                      <text x={p.x} y={p.y + 4} textAnchor="middle" className="text-[8px] fill-primary-foreground font-bold">{i + 1}</text>
                      <text x={p.x} y={p.y - 14} textAnchor="middle" className="text-[9px] fill-foreground font-medium">{p.n}</text>
                    </g>
                  ))}

                  {/* Thomas's route */}
                  <polyline points="300,70 350,130 400,90" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="6,3" />
                  {[{ x: 300, y: 70, n: "Müller" }, { x: 350, y: 130, n: "Braun" }, { x: 400, y: 90, n: "Vogel" }].map((p, i) => (
                    <g key={`t-${i}`}>
                      <circle cx={p.x} cy={p.y} r="9" fill="#3b82f6" />
                      <text x={p.x} y={p.y + 4} textAnchor="middle" className="text-[8px] fill-primary-foreground font-bold">{i + 1}</text>
                      <text x={p.x} y={p.y - 14} textAnchor="middle" className="text-[9px] fill-foreground font-medium">{p.n}</text>
                    </g>
                  ))}

                  {/* Lisa's route */}
                  <polyline points="320,200 380,250 440,200" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeDasharray="6,3" />
                  {[{ x: 320, y: 200, n: "Bauer" }, { x: 380, y: 250, n: "Zimmermann" }, { x: 440, y: 200, n: "Lehmann" }].map((p, i) => (
                    <g key={`l-${i}`}>
                      <circle cx={p.x} cy={p.y} r="9" fill="#8b5cf6" />
                      <text x={p.x} y={p.y + 4} textAnchor="middle" className="text-[8px] fill-primary-foreground font-bold">{i + 1}</text>
                      <text x={p.x} y={p.y - 14} textAnchor="middle" className="text-[9px] fill-foreground font-medium">{p.n}</text>
                    </g>
                  ))}

                  {/* Sandra's route */}
                  <polyline points="140,280 200,250" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6,3" />
                  {[{ x: 140, y: 280, n: "Krause" }, { x: 200, y: 250, n: "Werner" }].map((p, i) => (
                    <g key={`s-${i}`}>
                      <circle cx={p.x} cy={p.y} r="9" fill="#f59e0b" />
                      <text x={p.x} y={p.y + 4} textAnchor="middle" className="text-[8px] fill-primary-foreground font-bold">{i + 1}</text>
                      <text x={p.x} y={p.y - 14} textAnchor="middle" className="text-[9px] fill-foreground font-medium">{p.n}</text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Legend */}
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                {routeData.caregivers.map((cg) => (
                  <div key={cg.name} className="flex items-center gap-1.5 bg-card/90 backdrop-blur px-2 py-1 rounded text-xs shadow-sm">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cg.color }} />
                    {cg.name.split(" ")[0]} ({cg.stops.length})
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {routeData.caregivers.map((cg) => {
              const totalTravel = cg.stops.reduce((sum, s) => sum + s.travelMin, 0);
              const cData = caregivers.find((c) => c.id === cg.id);
              return (
                <Card key={cg.name} className="animate-fade-in">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: cg.color }} />
                        <CardTitle className="text-sm">{cg.name}</CardTitle>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs"><Navigation className="h-3 w-3 mr-1" />{totalTravel} min</Badge>
                        <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">{cg.stops.length} Stopps</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {cg.stops.map((stop, i) => (
                      <div key={stop.client} className="flex items-start gap-3">
                        <div className="flex flex-col items-center">
                          <div className="h-6 w-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold" style={{ borderColor: cg.color, color: cg.color }}>
                            {i + 1}
                          </div>
                          {i < cg.stops.length - 1 && <div className="w-0.5 h-6 bg-border" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">{stop.client}</p>
                            <Badge variant="secondary" className="text-[10px]">{stop.service}</Badge>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />{stop.time}–{stop.endTime}
                            <MapPin className="h-3 w-3 ml-1" />{stop.address}
                          </div>
                          {stop.travelMin > 0 && <p className="text-[10px] text-muted-foreground mt-0.5">↗ {stop.travelMin} min Anfahrt</p>}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
