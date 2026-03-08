import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Calendar, Users } from "lucide-react";

const reports = [
  { title: "Tagesplan Export", description: "Heutiger Besuchsplan aller Pflegekräfte", icon: Calendar, type: "PDF" },
  { title: "Wochenbericht", description: "Zusammenfassung der Besuche dieser Woche", icon: FileText, type: "Excel" },
  { title: "Klientenübersicht", description: "Alle aktiven Klienten mit Pflegebedarf", icon: Users, type: "PDF" },
  { title: "Reisezeitanalyse", description: "Reisezeiten und Routeneffizienz", icon: FileText, type: "Excel" },
  { title: "Besuchsprotokoll", description: "Soll-Ist Vergleich aller Besuche", icon: Calendar, type: "PDF" },
  { title: "Pflegekräfte Auslastung", description: "Stunden und Klientenzuweisung", icon: Users, type: "Excel" },
];

export default function Reports() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Berichte generieren und exportieren</p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reports.map((report) => (
          <Card key={report.title} className="animate-fade-in hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <report.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-sm">{report.title}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">{report.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="h-3.5 w-3.5 mr-2" /> Als {report.type} exportieren
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
