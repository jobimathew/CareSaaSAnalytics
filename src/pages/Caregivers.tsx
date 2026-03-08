import { caregivers } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, Users, Plus } from "lucide-react";

const statusBadge: Record<string, string> = {
  "on-duty": "bg-success/10 text-success border-success/20",
  available: "bg-info/10 text-info border-info/20",
  "off-duty": "bg-muted text-muted-foreground border-border",
};

const statusLabel: Record<string, string> = {
  "on-duty": "Im Dienst",
  available: "Verfügbar",
  "off-duty": "Frei",
};

export default function Caregivers() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button className="gradient-primary text-primary-foreground">
          <Plus className="h-4 w-4 mr-2" /> Pflegekraft hinzufügen
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {caregivers.map((cg) => (
          <Card key={cg.id} className="animate-fade-in hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
                  {cg.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">{cg.name}</CardTitle>
                    <Badge variant="outline" className={statusBadge[cg.status]}>{statusLabel[cg.status]}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{cg.specialization}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" />{cg.phone}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" />{cg.email.split("@")[0]}@...
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />{cg.workingHours}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />{cg.assignedClients} Klienten
                </div>
              </div>
              <p className="text-xs text-muted-foreground border-t pt-2">Verfügbarkeit: {cg.availability}</p>
              <div className="flex gap-2 pt-1">
                <Button variant="outline" size="sm" className="flex-1">Profil</Button>
                <Button size="sm" className="flex-1 gradient-primary text-primary-foreground">Zuweisen</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
