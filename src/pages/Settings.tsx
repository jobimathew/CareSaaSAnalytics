import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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
