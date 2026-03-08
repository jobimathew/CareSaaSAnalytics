import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Calendar, Users, Info } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlobalDateFilter, useGlobalDateFilter, getPresetLabel, getContextLabel } from "@/components/GlobalDateFilter";
import { caregivers } from "@/data/mockData";

export default function Reports() {
  const { t } = useLanguage();
  const [filterState, setFilterState] = useGlobalDateFilter("month");

  const caregiverOptions = caregivers.map(c => ({ value: c.id, label: c.name }));
  const clientStatusOptions = [
    { value: "active", label: t("status.active") },
    { value: "inactive", label: t("status.inactive") },
    { value: "churned", label: t("status.churned") },
    { value: "pending", label: t("status.pending") },
  ];

  const hasActiveFilters = filterState.preset !== "month" || filterState.district !== "all" || filterState.serviceType !== "all" || filterState.careLevel !== "Alle"
    || (filterState.extra1 && filterState.extra1 !== "all") || (filterState.extra2 && filterState.extra2 !== "all");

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
      <GlobalDateFilter
        state={filterState}
        onChange={setFilterState}
        presets={["today", "week", "month", "lastMonth", "quarter", "allTime"]}
        extraFilter1={{ label: t("gf.caregiver"), options: caregiverOptions, value: filterState.extra1 || "all", placeholder: t("visits.allCaregivers") }}
        extraFilter2={{ label: t("gf.clientStatus"), options: clientStatusOptions, value: filterState.extra2 || "all", placeholder: t("visits.allStatuses") }}
      />

      {/* Export Summary */}
      {hasActiveFilters && (
        <Card className="bg-muted/30 border-dashed">
          <CardContent className="py-3 px-4">
            <div className="flex items-start gap-3">
              <Info className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
              <div className="text-xs text-muted-foreground space-y-0.5">
                <p className="font-medium text-foreground">{t("gf.exportSummary")}</p>
                <p>{t("gf.dateRange")}: {getPresetLabel(filterState.preset, t)}</p>
                {filterState.district !== "all" && <p>{t("cg.district")}: {filterState.district}</p>}
                {filterState.serviceType !== "all" && <p>{t("routes.serviceType")}: {filterState.serviceType}</p>}
                {filterState.extra1 && filterState.extra1 !== "all" && <p>{t("gf.caregiver")}: {caregiverOptions.find(c => c.value === filterState.extra1)?.label || filterState.extra1}</p>}
                {filterState.extra2 && filterState.extra2 !== "all" && <p>{t("gf.clientStatus")}: {filterState.extra2}</p>}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
