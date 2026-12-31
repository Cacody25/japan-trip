import { Link } from "react-router-dom";
import { Map as MapIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function MapsMenu({
  maps,
  align = "end",
  showLabel = true,
  gapClassName = "gap-1.5",
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label="Maps" className={cn("group flex flex-col items-center", gapClassName)}>
          <span
            className="relative flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-[16px] shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 group-active:scale-90"
            style={{ backgroundColor: "#4C7FD1" }}
          >
            <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-black/35" />
            <MapIcon className="relative h-7 w-7 text-white drop-shadow" strokeWidth={1.7} />
          </span>
          {showLabel ? (
            <span className="max-w-[72px] truncate text-center text-[11px] font-medium leading-tight text-foreground/95">
              Maps
            </span>
          ) : null}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        sideOffset={8}
        className="min-w-[148px] rounded-[16px] border-white/10 bg-[#141821] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
      >
        {maps.map((app) => (
          <DropdownMenuItem key={app.to} asChild className="cursor-pointer rounded-[12px] px-2 py-2 focus:bg-white/10">
            <Link to={app.to} className="flex items-center gap-2.5">
              <span
                className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[10px]"
                style={{ backgroundColor: app.color }}
              >
                <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-black/35" />
                <MapIcon className="relative h-4 w-4 text-white" strokeWidth={1.7} />
              </span>
              <span className="text-[13px] font-medium text-foreground">{app.label}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
