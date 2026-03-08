import { routeData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Navigation, Route } from "lucide-react";

export default function Routes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Optimierte Routen für heute · 8. März 2026</p>
        <Button className="gradient-primary text-primary-foreground">
          <Route className="h-4 w-4 mr-2" /> Route optimieren
        </Button>
      </div>

      {/* Visual map placeholder */}
      <Card className="overflow-hidden">
        <div className="relative h-64 md:h-80 bg-muted/50">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full p-8">
              {/* Simple visual route map */}
              <svg className="w-full h-full" viewBox="0 0 400 280">
                {/* Grid */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={`grid-${i}`}>
                    <line x1={80 * i + 40} y1="20" x2={80 * i + 40} y2="260" stroke="hsl(var(--border))" strokeWidth="0.5" />
                    <line x1="20" y1={55 * i + 20} x2="380" y2={55 * i + 20} stroke="hsl(var(--border))" strokeWidth="0.5" />
                  </g>
                ))}

                {/* Anna's route */}
                <polyline points="80,60 160,140 120,200" fill="none" stroke="#0e9aa7" strokeWidth="2.5" strokeDasharray="6,3" />
                <circle cx="80" cy="60" r="8" fill="#0e9aa7" />
                <circle cx="160" cy="140" r="8" fill="#0e9aa7" />
                <circle cx="120" cy="200" r="8" fill="#0e9aa7" />
                <text x="80" y="50" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Schmidt</text>
                <text x="160" y="130" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Fischer</text>
                <text x="120" y="220" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Wolff</text>

                {/* Thomas's route */}
                <polyline points="240,80 300,120 260,180" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="6,3" />
                <circle cx="240" cy="80" r="8" fill="#3b82f6" />
                <circle cx="300" cy="120" r="8" fill="#3b82f6" />
                <circle cx="260" cy="180" r="8" fill="#3b82f6" />
                <text x="240" y="70" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Müller</text>
                <text x="300" y="110" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Braun</text>
                <text x="260" y="200" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Hartmann</text>

                {/* Lisa's route */}
                <polyline points="340,60 360,140" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeDasharray="6,3" />
                <circle cx="340" cy="60" r="8" fill="#8b5cf6" />
                <circle cx="360" cy="140" r="8" fill="#8b5cf6" />
                <text x="340" y="50" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Bauer</text>
                <text x="360" y="160" textAnchor="middle" className="text-[9px] fill-foreground font-medium">Zimmermann</text>
              </svg>
            </div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-3 left-3 flex gap-3">
            {routeData.caregivers.map((cg) => (
              <div key={cg.name} className="flex items-center gap-1.5 bg-card/90 backdrop-blur px-2 py-1 rounded text-xs shadow-sm">
                <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cg.color }} />
                {cg.name.split(" ")[0]}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Route details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {routeData.caregivers.map((cg) => {
          const totalTravel = cg.stops.reduce((sum, s) => sum + s.travelMin, 0);
          return (
            <Card key={cg.name} className="animate-fade-in">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: cg.color }} />
                    <CardTitle className="text-sm">{cg.name}</CardTitle>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <Navigation className="h-3 w-3 mr-1" />{totalTravel} min Reise
                  </Badge>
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
                      <p className="text-sm font-medium">{stop.client}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />{stop.time}
                        <MapPin className="h-3 w-3 ml-1" />{stop.address}
                      </div>
                      {stop.travelMin > 0 && (
                        <p className="text-[10px] text-muted-foreground mt-0.5">↗ {stop.travelMin} min Anfahrt</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
