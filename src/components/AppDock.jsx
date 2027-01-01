import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home as HomeIcon, Map as MapIcon } from "lucide-react";
import { appIcons, maps2026 } from "@/data/apps";
import GyozaIcon from "@/components/GyozaIcon";
import InfoIcon from "@/components/InfoIcon";

const apps2027 = [
  {
    to: "/map-tokyo",
    label: "Tokyo",
    Icon: MapIcon,
    color: "#E4573D",
  },
  {
    to: "/map-osaka",
    label: "Osaka",
    Icon: MapIcon,
    color: "#8FB0EA",
  },
  {
    to: "/map-kyoto",
    label: "Kyoto",
    Icon: MapIcon,
    color: "#7DCEA0",
  },
  {
    to: "/info",
    label: "Info",
    Icon: InfoIcon,
    color: "#4C7FD1",
  },
];

const food2027App = {
  to: "/food-2027",
  label: "Chains!",
  Icon: GyozaIcon,
  color: "#E4573D",
};

export default function AppDock() {
  const { pathname } = useLocation();
  if (pathname === "/" || pathname === "/2026" || pathname === "/185" || pathname === "/180") return null;

  const current2027 = apps2027.find((app) => app.to === pathname);
  const current =
    current2027 ??
    (pathname === food2027App.to ? food2027App : null) ??
    maps2026.find((app) => app.to === pathname) ??
    appIcons.find((app) => app.to === pathname);
  const homeTo = current2027 ? "/" : "/2026";
  const homeLabel = current2027 ? "Japan 2.0" : "Japan 2026";

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
      <div className="mx-auto flex w-full max-w-[420px] items-center gap-3 rounded-full border border-white/10 bg-[#0b0c10]/88 px-2 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <Link
          to={homeTo}
          aria-label="Home"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-vermilion/20 text-foreground transition-colors hover:bg-vermilion/30"
        >
          <HomeIcon className="h-5 w-5" strokeWidth={1.7} />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-foreground">{current?.label ?? homeLabel}</p>
          <p className="truncate text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Tap home for all apps</p>
        </div>
        {current ? (
          <span
            className="relative mr-1 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[11px]"
            style={{ backgroundColor: current.color }}
          >
            <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-black/35" />
            <current.Icon className="relative h-4 w-4 text-white" strokeWidth={1.7} />
          </span>
        ) : null}
      </div>
    </nav>
  );
}
