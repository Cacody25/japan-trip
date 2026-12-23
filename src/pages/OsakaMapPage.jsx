import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PlaceMap from "@/components/map/PlaceMap";
import MapLegend from "@/components/map/MapLegend";
import { OSAKA_CENTER, osakaDayOptions, osakaPlaces } from "@/data/osakaMap";
import { food2027OsakaMapPlaces } from "@/data/food2027";
import { cn } from "@/lib/utils";

const LAYERS = [
  { id: "poke", label: "Poke!" },
  { id: "shop", label: "TCG" },
  { id: "shrine", label: "Shrines" },
  { id: "bar", label: "Jazz" },
  { id: "food", label: "Food" },
  { id: "sight", label: "Park" },
];

const INITIAL_LAYERS = Object.fromEntries(LAYERS.map((layer) => [layer.id, true]));

export default function OsakaMapPage() {
  const [day, setDay] = useState("all");
  const [layers, setLayers] = useState(INITIAL_LAYERS);
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const shown = useMemo(
    () =>
      [...osakaPlaces, ...food2027OsakaMapPlaces].filter((place) => {
        if (day !== "all" && !place.days.includes(day)) return false;
        return layers[place.kind] !== false;
      }),
    [day, layers],
  );

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(max > 1 && el.scrollLeft < max - 1);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const schedule = () => requestAnimationFrame(updateScrollState);
    schedule();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", schedule);
    };
  }, [updateScrollState]);

  const scrollByAmount = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(180, el.clientWidth * 0.65), behavior: "smooth" });
  };

  return (
    <>
      <SectionHeading
        eyebrow="Osaka"
        title="Map"
        subtitle="Osaka only. All days, or one day. Positions are approximate, for orientation."
      />

      <div className="sticky top-0 z-30 mt-5 border-b border-white/[0.06] bg-background/85 px-5 py-3 backdrop-blur-xl md:px-8">
        <div className="flex w-full min-w-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll filters left"
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-colors",
              canScrollLeft ? "hover:text-foreground" : "pointer-events-none opacity-25",
            )}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.7} />
          </button>
          <div ref={scrollerRef} className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
            {osakaDayOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setDay(option.value)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors",
                  day === option.value
                    ? "border-vermilion/60 bg-vermilion/15 text-foreground"
                    : "border-white/10 text-muted-foreground hover:text-foreground/80",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll filters right"
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-colors",
              canScrollRight ? "hover:text-foreground" : "pointer-events-none opacity-25",
            )}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              aria-pressed={layers[layer.id]}
              onClick={() => setLayers((prev) => ({ ...prev, [layer.id]: !prev[layer.id] }))}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors",
                layers[layer.id]
                  ? "border-gold/50 bg-gold/15 text-foreground"
                  : "border-white/10 text-muted-foreground/50 line-through hover:text-foreground/80",
              )}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pt-6 md:px-8">
        <PlaceMap places={shown} center={OSAKA_CENTER} />
        <MapLegend count={shown.length} kinds={["poke", "shop", "shrine", "bar", "food", "sight"]} />
      </div>
    </>
  );
}
