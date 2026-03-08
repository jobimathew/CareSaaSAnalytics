import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Users, Lock } from "lucide-react";

const roles = [
  { id: "admin", label: "Administrator", description: "Vollzugriff auf alle Module", active: true },
  { id: "coordinator", label: "Pflegekoordinator", description: "Klienten, Besuche, Routen", active: false },
  { id: "caregiver", label: "Pflegekraft", description: "Eigene Besuche und Route", active: false },
  { id: "finance", label: "Finanzen / Abrechnung", description: "Berichte und Finanzierung", active: false },
  { id: "support", label: "Kundenservice / Intake", description: "Anfragen und Klientenanlage", active: false },
];

export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Unternehmensdaten</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div><Label>Firmenname</Label><Input defaultValue="Pflege mit Herz GmbH" /></div>
          <div><Label>Adresse</Label><Input defaultValue="Münchener Str. 100, 80000 München" /></div>
          <div><Label>Telefon</Label><Input defaultValue="+49 89 9999999" /></div>
          <div><Label>E-Mail</Label><Input defaultValue="info@pflegemitherz.de" /></div>
          <Button className="gradient-primary text-primary-foreground">Speichern</Button>
        </CardContent>
      </Card>

      {/* Role Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4 text-primary" /> Rollenverwaltung</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Aktuelle Rolle</Label>
            <Select defaultValue="admin">
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                {roles.map((r) => (
                  <SelectItem key={r.id} value={r.id} disabled={!r.active}>
                    {r.label} {!r.active && "(bald verfügbar)"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Verfügbare Rollen</p>
            {roles.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded ${r.active ? "bg-primary/10" : "bg-muted"}`}>
                    {r.active ? <Users className="h-4 w-4 text-primary" /> : <Lock className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{r.label}</p>
                    <p className="text-xs text-muted-foreground">{r.description}</p>
                  </div>
                </div>
                <Badge variant={r.active ? "default" : "secondary"} className={r.active ? "gradient-primary text-primary-foreground" : "text-xs"}>
                  {r.active ? "Aktiv" : "Geplant"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Benachrichtigungen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Besuchserinnerungen</p><p className="text-xs text-muted-foreground">15 min vor Besuchsbeginn</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Verspätungswarnungen</p><p className="text-xs text-muted-foreground">Bei mehr als 10 min Verspätung</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Churn-Warnungen</p><p className="text-xs text-muted-foreground">Bei Risiko-Klienten über 50%</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Saisonale Empfehlungen</p><p className="text-xs text-muted-foreground">Monatliche Kontaktvorschläge</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Täglicher Bericht</p><p className="text-xs text-muted-foreground">Zusammenfassung per E-Mail</p></div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Datenschutz (DSGVO)</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Alle Daten werden DSGVO-konform gespeichert und verarbeitet. Klientendaten können auf Anfrage exportiert oder gelöscht werden.
          </p>
          <div className="flex gap-2 mt-4">
            <Button variant="outline" size="sm">Daten exportieren</Button>
            <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10">Daten löschen</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
