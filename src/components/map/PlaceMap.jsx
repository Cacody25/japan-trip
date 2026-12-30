import React, { useEffect, useRef, useState } from "react";
import { Minus, Plus, X } from "lucide-react";

import { PLACE_KINDS } from "@/data/mapPlaces";

const TOKYO = { lat: 35.6812, lng: 139.7671 };

// Dark, low-saturation map style that matches the app's theme.
// Hide Google's default POI marks, transit stations, and road labels.
// Cody's trip pins stay on the map as Marker overlays.
const MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#1a1d24" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a1d24" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8b93a7" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#c4cbd9" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ visibility: "on" }, { color: "#222831" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#2a2f3a" }] },
  { featureType: "road", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#353c4a" }] },
  { featureType: "road.highway", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "road.highway", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "transit.station", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e1419" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#5a6678" }] },
];

let scriptPromise = null;
function loadGoogleMaps(apiKey) {
  if (window.google?.maps) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Failed to load Google Maps script."));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

function circleIcon(color, radius) {
  const size = radius * 2 + 4;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="${color}" fill-opacity="0.55" stroke="${color}" stroke-width="2"/></svg>`;
  return {
    url: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
    scaledSize: new window.google.maps.Size(size, size),
    anchor: new window.google.maps.Point(size / 2, size / 2),
  };
}

function buildContent(place) {
  const days = place.when
    ? place.when
    : Array.isArray(place.days)
      ? `Day ${place.days.join(", ")}`
      : `Day ${place.days}`;
  const note = place.note
    ? `<p style="margin:6px 0 0;font-size:11.5px;line-height:1.4;color:#475569;">${place.note}</p>`
    : "";
  const items = place.items?.length
    ? `<ul style="margin:6px 0 0;padding-left:16px;list-style:disc;font-size:11.5px;line-height:1.4;color:#475569;">${place.items.map((i) => `<li>${i}</li>`).join("")}</ul>`
    : "";
  return `<div style="min-width:150px;max-width:220px;font-family:inherit;">
    <p style="margin:0;font-size:13px;font-weight:600;line-height:1.3;color:#0f172a;">${place.name}</p>
    <p style="margin:4px 0 0;font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#64748b;">${place.area} · ${days}</p>
    ${note}${items}
  </div>`;
}

export default function PlaceMap({ places, center = TOKYO, compact = false }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const infoRef = useRef(null);
  const markersRef = useRef([]);
  const openMarkerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const [selectedName, setSelectedName] = useState(null);

  const closeDetails = () => {
    infoRef.current?.close();
    openMarkerRef.current = null;
    setSelectedName(null);
  };

  const changeZoom = (delta) => {
    const map = mapRef.current;
    if (!map) return;
    const current = map.getZoom() ?? 11;
    map.setZoom(Math.max(3, Math.min(20, current + delta)));
  };

  // Initialize the map once the API key is fetched and the script is loaded.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
        if (!apiKey) throw new Error("Google Maps key is not configured yet. The rest of the trip still works.");
        await loadGoogleMaps(apiKey);
        if (cancelled || !containerRef.current) return;

        const g = window.google.maps;
        mapRef.current = new g.Map(containerRef.current, {
          center,
          zoom: 11,
          styles: MAP_STYLE,
          renderingType: g.RenderingType?.RASTER ?? "RASTER",
          scrollwheel: false,
          gestureHandling: "cooperative",
          zoomControl: false,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          clickableIcons: false,
        });
        infoRef.current = new g.InfoWindow();
        mapRef.current.addListener("click", () => {
          infoRef.current.close();
          openMarkerRef.current = null;
          setSelectedName(null);
        });
        infoRef.current.addListener("closeclick", () => {
          openMarkerRef.current = null;
          setSelectedName(null);
        });
        setLoading(false);
        setMapReady(true);
      } catch (e) {
        if (!cancelled) {
          setError(e.message || "Failed to load map.");
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // (Re)draw markers and fit bounds whenever the map is ready or places change.
  useEffect(() => {
    const map = mapRef.current;
    const g = window.google?.maps;
    if (!mapReady || !map || !g) return;

    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];
    openMarkerRef.current = null;
    infoRef.current?.close();
    setSelectedName(null);
    const bounds = new g.LatLngBounds();

    places.forEach((place) => {
      const kind = PLACE_KINDS[place.kind] || { color: "#888888" };
      const stay = place.kind === "stay";
      const marker = new g.Marker({
        position: { lat: place.lat, lng: place.lng },
        map,
        icon: circleIcon(kind.color, stay ? 11 : 8),
        title: place.name,
      });
      marker.addListener("click", () => {
        if (openMarkerRef.current === marker) {
          infoRef.current.close();
          openMarkerRef.current = null;
          setSelectedName(null);
          return;
        }
        openMarkerRef.current = marker;
        infoRef.current.setContent(buildContent(place));
        infoRef.current.open(map, marker);
        setSelectedName(place.name);
      });
      markersRef.current.push(marker);
      bounds.extend({ lat: place.lat, lng: place.lng });
    });

    if (places.length === 1) {
      map.setCenter({ lat: places[0].lat, lng: places[0].lng });
      map.setZoom(13);
    } else if (places.length > 1) {
      map.fitBounds(bounds, 40);
    }
  }, [places, mapReady]);

  const controlClass =
    "flex h-11 items-center justify-center rounded-full border border-white/10 text-foreground/90 transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-25";

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <button type="button" aria-label="Zoom out" disabled={!mapReady} onClick={() => changeZoom(-1)} className={`${controlClass} w-11`}>
          <Minus className="pointer-events-none h-4 w-4" strokeWidth={1.7} />
        </button>
        <button type="button" aria-label="Zoom in" disabled={!mapReady} onClick={() => changeZoom(1)} className={`${controlClass} w-11`}>
          <Plus className="pointer-events-none h-4 w-4" strokeWidth={1.7} />
        </button>
        <button
          type="button"
          aria-label={selectedName ? `Close ${selectedName}` : "Close place details"}
          disabled={!selectedName}
          onClick={closeDetails}
          className={`${controlClass} gap-1.5 px-4 text-[11px] uppercase tracking-[0.14em]`}
        >
          <X className="pointer-events-none h-3.5 w-3.5" strokeWidth={1.7} />
          Close
        </button>
      </div>
      <div className="relative z-0 overflow-hidden rounded-3xl border border-white/[0.07] bg-card/60">
        <div
          ref={containerRef}
          className={compact ? "h-[240px] min-h-[220px] w-full" : "h-[56vh] min-h-[360px] w-full md:h-[64vh]"}
        />
        {(loading || error) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-card/80 text-center backdrop-blur-sm">
            {loading ? (
              <div className="w-7 h-7 border-4 border-white/15 border-t-vermilion rounded-full animate-spin" />
            ) : (
              <p className="max-w-sm px-6 text-[13px] leading-relaxed text-muted-foreground">{error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}