import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter, X } from "lucide-react";
import { districts, serviceCategories } from "@/data/mockData";
import { useLanguage } from "@/contexts/LanguageContext";

interface DashboardFiltersProps {
  dateRange: string;
  setDateRange: (v: string) => void;
  district: string;
  setDistrict: (v: string) => void;
  serviceType: string;
  setServiceType: (v: string) => void;
  careLevel: string;
  setCareLevel: (v: string) => void;
  onReset: () => void;
}

const careLevels = ["Alle", "Pflegegrad 1", "Pflegegrad 2", "Pflegegrad 3", "Pflegegrad 4", "Pflegegrad 5", "Keine"];

export function DashboardFilters({
  dateRange, setDateRange, district, setDistrict,
  serviceType, setServiceType, careLevel, setCareLevel, onReset,
}: DashboardFiltersProps) {
  const { t } = useLanguage();
  const hasFilters = dateRange !== "month" || district !== "all" || serviceType !== "all" || careLevel !== "Alle";

  const dateRanges = [
    { value: "today", label: t("filter.today") },
    { value: "week", label: t("filter.thisWeek") },
    { value: "month", label: t("filter.thisMonth") },
    { value: "quarter", label: t("filter.thisQuarter") },
    { value: "year", label: t("filter.thisYear") },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-card border">
      <Filter className="h-4 w-4 text-muted-foreground" />
      <Select value={dateRange} onValueChange={setDateRange}>
        <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue /></SelectTrigger>
        <SelectContent>
          {dateRanges.map((d) => (
            <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={district} onValueChange={setDistrict}>
        <SelectTrigger className="w-[130px] h-8 text-xs"><SelectValue placeholder={t("cg.district")} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filter.allDistricts")}</SelectItem>
          {districts.map((d) => (
            <SelectItem key={d} value={d}>{d}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={serviceType} onValueChange={setServiceType}>
        <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder={t("routes.serviceType")} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filter.allServices")}</SelectItem>
          {serviceCategories.map((s) => (
            <SelectItem key={s} value={s}>{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={careLevel} onValueChange={setCareLevel}>
        <SelectTrigger className="w-[130px] h-8 text-xs"><SelectValue /></SelectTrigger>
        <SelectContent>
          {careLevels.map((l) => (
            <SelectItem key={l} value={l}>{l}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onReset} className="h-8 text-xs text-muted-foreground">
          <X className="h-3 w-3 mr-1" /> {t("filter.reset")}
        </Button>
      )}
    </div>
  );
}
