import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Calendar, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Reports() {
  const { t } = useLanguage();

  const reports = [
    { titleKey: "reports.dailyPlan", descKey: "reports.dailyPlanDesc", icon: Calendar, type: "PDF" },
    { titleKey: "reports.weeklyReport", descKey: "reports.weeklyReportDesc", icon: FileText, type: "Excel" },
    { titleKey: "reports.clientOverview", descKey: "reports.clientOverviewDesc", icon: Users, type: "PDF" },
    { titleKey: "reports.travelTimeAnalysis", descKey: "reports.travelTimeAnalysisDesc", icon: FileText, type: "Excel" },
    { titleKey: "reports.visitProtocol", descKey: "reports.visitProtocolDesc", icon: Calendar, type: "PDF" },
    { titleKey: "reports.caregiverUtilization", descKey: "reports.caregiverUtilizationDesc", icon: Users, type: "Excel" },
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{t("reports.generateExport")}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reports.map((report) => (
          <Card key={report.titleKey} className="animate-fade-in hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <report.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-sm">{t(report.titleKey)}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">{t(report.descKey)}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="h-3.5 w-3.5 mr-2" /> {t("reports.exportAs").replace("{type}", report.type)}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
