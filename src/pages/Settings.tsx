import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Users, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SettingsPage() {
  const { t } = useLanguage();

  const roles = [
    { id: "admin", labelKey: "settings.roleAdmin", descKey: "settings.roleAdminDesc", active: true },
    { id: "coordinator", labelKey: "settings.roleCoordinator", descKey: "settings.roleCoordinatorDesc", active: false },
    { id: "caregiver", labelKey: "settings.roleCaregiver", descKey: "settings.roleCaregiverDesc", active: false },
    { id: "finance", labelKey: "settings.roleFinance", descKey: "settings.roleFinanceDesc", active: false },
    { id: "support", labelKey: "settings.roleSupport", descKey: "settings.roleSupportDesc", active: false },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings.companyData")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div><Label>{t("settings.companyName")}</Label><Input defaultValue="Pflege mit Herz GmbH" /></div>
          <div><Label>{t("settings.address")}</Label><Input defaultValue="Münchener Str. 100, 80000 München" /></div>
          <div><Label>{t("settings.phone")}</Label><Input defaultValue="+49 89 9999999" /></div>
          <div><Label>{t("settings.email")}</Label><Input defaultValue="info@pflegemitherz.de" /></div>
          <Button className="gradient-primary text-primary-foreground">{t("settings.save")}</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4 text-primary" /> {t("settings.roleManagement")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>{t("settings.currentRole")}</Label>
            <Select defaultValue="admin">
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                {roles.map((r) => (
                  <SelectItem key={r.id} value={r.id} disabled={!r.active}>
                    {t(r.labelKey)} {!r.active && `(${t("settings.comingSoon")})`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{t("settings.availableRoles")}</p>
            {roles.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded ${r.active ? "bg-primary/10" : "bg-muted"}`}>
                    {r.active ? <Users className="h-4 w-4 text-primary" /> : <Lock className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t(r.labelKey)}</p>
                    <p className="text-xs text-muted-foreground">{t(r.descKey)}</p>
                  </div>
                </div>
                <Badge variant={r.active ? "default" : "secondary"} className={r.active ? "gradient-primary text-primary-foreground" : "text-xs"}>
                  {r.active ? t("settings.activeBadge") : t("settings.plannedBadge")}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings.notifications")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">{t("settings.visitReminders")}</p><p className="text-xs text-muted-foreground">{t("settings.visitRemindersDesc")}</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">{t("settings.delayWarnings")}</p><p className="text-xs text-muted-foreground">{t("settings.delayWarningsDesc")}</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">{t("settings.churnWarnings")}</p><p className="text-xs text-muted-foreground">{t("settings.churnWarningsDesc")}</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">{t("settings.seasonalRecommendations")}</p><p className="text-xs text-muted-foreground">{t("settings.seasonalRecommendationsDesc")}</p></div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">{t("settings.dailyReport")}</p><p className="text-xs text-muted-foreground">{t("settings.dailyReportDesc")}</p></div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings.privacy")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{t("settings.privacyDesc")}</p>
          <div className="flex gap-2 mt-4">
            <Button variant="outline" size="sm">{t("settings.exportData")}</Button>
            <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10">{t("settings.deleteData")}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
