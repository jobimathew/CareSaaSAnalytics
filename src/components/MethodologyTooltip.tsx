import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface MethodologyTooltipProps {
  text: string;
  className?: string;
}

export function MethodologyTooltip({ text, className = "" }: MethodologyTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Info className={`h-3.5 w-3.5 text-muted-foreground cursor-help inline-block ${className}`} />
        </TooltipTrigger>
        <TooltipContent className="max-w-xs text-xs leading-relaxed">
          <p>{text}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function MethodologyCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-border/50 bg-muted/30 p-3 text-xs text-muted-foreground space-y-1">
      <div className="flex items-center gap-1.5 font-medium text-foreground">
        <Info className="h-3.5 w-3.5 text-primary" />
        {title}
      </div>
      <p className="leading-relaxed">{text}</p>
    </div>
  );
}
