import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { districts, serviceCategories } from "@/data/mockData";
import { useLanguage } from "@/contexts/LanguageContext";

export type DatePreset = "today" | "yesterday" | "week" | "month" | "last30" | "quarter" | "lastQuarter" | "allTime" | "last3m" | "last6m" | "last12m" | "lastMonth" | "custom";

export interface GlobalDateFilterState {
  preset: DatePreset;
  fromDate?: Date;
  toDate?: Date;
  district: string;
  serviceType: string;
  careLevel: string;
  extra1?: string; // flexible extra filter
  extra2?: string; // flexible extra filter
}

interface GlobalDateFilterProps {
  state: GlobalDateFilterState;
  onChange: (state: GlobalDateFilterState) => void;
  presets?: DatePreset[];
  showDistrict?: boolean;
  showServiceType?: boolean;
  showCareLevel?: boolean;
  extraFilter1?: { label: string; options: { value: string; label: string }[]; value: string; placeholder: string };
  extraFilter2?: { label: string; options: { value: string; label: string }[]; value: string; placeholder: string };
  contextLabel?: string;
}

const careLevels = ["Alle", "Pflegegrad 1", "Pflegegrad 2", "Pflegegrad 3", "Pflegegrad 4", "Pflegegrad 5", "Keine"];

export function useGlobalDateFilter(defaultPreset: DatePreset = "allTime"): [GlobalDateFilterState, (s: GlobalDateFilterState) => void, () => void] {
  const [state, setState] = useState<GlobalDateFilterState>({
    preset: defaultPreset,
    district: "all",
    serviceType: "all",
    careLevel: "Alle",
  });
  const reset = () => setState({ preset: defaultPreset, district: "all", serviceType: "all", careLevel: "Alle", fromDate: undefined, toDate: undefined, extra1: undefined, extra2: undefined });
  return [state, setState, reset];
}

export function getPresetLabel(preset: DatePreset, t: (k: string) => string): string {
  const map: Record<DatePreset, string> = {
    today: t("gf.today"),
    yesterday: t("gf.yesterday"),
    week: t("gf.thisWeek"),
    month: t("gf.thisMonth"),
    last30: t("gf.last30Days"),
    quarter: t("gf.thisQuarter"),
    lastQuarter: t("gf.lastQuarter"),
    allTime: t("gf.allTime"),
    last3m: t("gf.last3Months"),
    last6m: t("gf.last6Months"),
    last12m: t("gf.last12Months"),
    lastMonth: t("gf.lastMonth"),
    custom: t("gf.customRange"),
  };
  return map[preset] || preset;
}

export function getContextLabel(state: GlobalDateFilterState, t: (k: string) => string): string {
  if (state.preset === "allTime") return t("gf.showingLifetime");
  if (state.preset === "custom" && state.fromDate && state.toDate) {
    return `${t("gf.showingMetricsFor")} ${format(state.fromDate, "MMM d")} – ${format(state.toDate, "MMM d")}`;
  }
  return `${t("gf.showingFiltered")} — ${getPresetLabel(state.preset, t)}`;
}

export function GlobalDateFilter({
  state, onChange, presets, showDistrict = true, showServiceType = true, showCareLevel = true,
  extraFilter1, extraFilter2, contextLabel,
}: GlobalDateFilterProps) {
  const { t } = useLanguage();

  const defaultPresets: DatePreset[] = ["today", "yesterday", "week", "month", "last30", "quarter", "allTime"];
  const activePresets = presets || defaultPresets;

  const hasFilters = state.preset !== "allTime" || state.district !== "all" || state.serviceType !== "all" || state.careLevel !== "Alle"
    || (state.extra1 && state.extra1 !== "all") || (state.extra2 && state.extra2 !== "all");

  const activeChips: string[] = [];
  if (state.preset !== "allTime") activeChips.push(getPresetLabel(state.preset, t));
  if (state.district !== "all") activeChips.push(state.district);
  if (state.serviceType !== "all") activeChips.push(state.serviceType);
  if (state.careLevel !== "Alle") activeChips.push(state.careLevel);
  if (state.extra1 && state.extra1 !== "all") activeChips.push(state.extra1);
  if (state.extra2 && state.extra2 !== "all") activeChips.push(state.extra2);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-card border">
        <Filter className="h-4 w-4 text-muted-foreground shrink-0" />

        {/* Date Preset */}
        <Select value={state.preset} onValueChange={(v) => onChange({ ...state, preset: v as DatePreset, fromDate: undefined, toDate: undefined })}>
          <SelectTrigger className="w-[150px] h-8 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            {activePresets.map(p => (
              <SelectItem key={p} value={p}>{getPresetLabel(p, t)}</SelectItem>
            ))}
            <SelectItem value="custom">{t("gf.customRange")}</SelectItem>
          </SelectContent>
        </Select>

        {/* Custom Date Range */}
        {state.preset === "custom" && (
          <>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className={cn("h-8 text-xs gap-1", !state.fromDate && "text-muted-foreground")}>
                  <CalendarIcon className="h-3 w-3" />
                  {state.fromDate ? format(state.fromDate, "dd.MM.yy") : t("gf.from")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={state.fromDate} onSelect={(d) => onChange({ ...state, fromDate: d || undefined })} className="p-3 pointer-events-auto" />
              </PopoverContent>
            </Popover>
            <span className="text-xs text-muted-foreground">–</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className={cn("h-8 text-xs gap-1", !state.toDate && "text-muted-foreground")}>
                  <CalendarIcon className="h-3 w-3" />
                  {state.toDate ? format(state.toDate, "dd.MM.yy") : t("gf.to")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={state.toDate} onSelect={(d) => onChange({ ...state, toDate: d || undefined })} className="p-3 pointer-events-auto" />
              </PopoverContent>
            </Popover>
          </>
        )}

        {/* District */}
        {showDistrict && (
          <Select value={state.district} onValueChange={(v) => onChange({ ...state, district: v })}>
            <SelectTrigger className="w-[130px] h-8 text-xs"><SelectValue placeholder={t("cg.district")} /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("filter.allDistricts")}</SelectItem>
              {districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        )}

        {/* Service Type */}
        {showServiceType && (
          <Select value={state.serviceType} onValueChange={(v) => onChange({ ...state, serviceType: v })}>
            <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder={t("routes.serviceType")} /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("filter.allServices")}</SelectItem>
              {serviceCategories.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        )}

        {/* Care Level */}
        {showCareLevel && (
          <Select value={state.careLevel} onValueChange={(v) => onChange({ ...state, careLevel: v })}>
            <SelectTrigger className="w-[130px] h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {careLevels.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
        )}

        {/* Extra filters */}
        {extraFilter1 && (
          <Select value={state.extra1 || "all"} onValueChange={(v) => onChange({ ...state, extra1: v })}>
            <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder={extraFilter1.placeholder} /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{extraFilter1.placeholder}</SelectItem>
              {extraFilter1.options.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
        {extraFilter2 && (
          <Select value={state.extra2 || "all"} onValueChange={(v) => onChange({ ...state, extra2: v })}>
            <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder={extraFilter2.placeholder} /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{extraFilter2.placeholder}</SelectItem>
              {extraFilter2.options.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        )}

        {/* Reset */}
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={() => onChange({ preset: "allTime", district: "all", serviceType: "all", careLevel: "Alle" })} className="h-8 text-xs text-muted-foreground">
            <X className="h-3 w-3 mr-1" /> {t("filter.reset")}
          </Button>
        )}
      </div>

      {/* Active filter chips + context label */}
      <div className="flex flex-wrap items-center gap-2">
        {activeChips.map((chip, i) => (
          <Badge key={i} variant="secondary" className="text-[10px]">{chip}</Badge>
        ))}
        <span className="text-xs text-muted-foreground ml-auto">
          {contextLabel || getContextLabel(state, t)}
        </span>
      </div>
    </div>
  );
}
