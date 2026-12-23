import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const TRIPS = [
  { id: "2027", to: "/", label: "Japan 2.0" },
  { id: "2026", to: "/2026", label: "Japan 1.0" },
  { id: "180", to: "/180", label: "180" },
];

export default function TripSwitch({ current }) {
  return (
    <div className="inline-flex rounded-full border border-white/10 bg-black/30 p-1">
      {TRIPS.map((trip) => {
        const active = trip.id === current;
        const className = cn(
          "rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors",
          active ? "bg-white/12 text-foreground" : "text-muted-foreground hover:text-foreground",
        );
        if (active) {
          return (
            <span key={trip.id} className={className} aria-current="page">
              {trip.label}
            </span>
          );
        }
        return (
          <Link key={trip.id} to={trip.to} className={className}>
            {trip.label}
          </Link>
        );
      })}
    </div>
  );
}
