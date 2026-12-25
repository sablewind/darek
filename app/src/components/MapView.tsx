import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

const TILES = {
  street: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", "Esri"],
  sat: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", "Esri, Maxar"],
};

export type Pin = { id: string; lat: number; lng: number; text: string; on?: boolean };
type Props = {
  label: string;
  kind: "street" | "sat";
  center: [number, number];
  zoom: number;
  height: number;
  pins: Pin[];
  onPin?: (id: string) => void;
  /** Makes the map a picker: called with the tapped spot. */
  onPick?: (lat: number, lng: number) => void;
  /** Zooms out to show every pin, again whenever the set of pins changes. */
  fit?: boolean;
};

export function MapView({ label, kind, center, zoom, height, pins, onPin, onPick, fit }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef<L.LayerGroup | null>(null);
  const handlers = useRef({ onPin, onPick });
  handlers.current = { onPin, onPick };

  useEffect(() => {
    const m = L.map(box.current!, { zoomControl: false }).setView(center, zoom);
    const [url, attribution] = TILES[kind];
    L.tileLayer(url, { attribution }).addTo(m);
    markers.current = L.layerGroup().addTo(m);
    m.on("click", (e) => handlers.current.onPick?.(e.latlng.lat, e.latlng.lng));
    // Keyboard users pin the middle of the map with Enter.
    m.getContainer().addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target === m.getContainer()) handlers.current.onPick?.(m.getCenter().lat, m.getCenter().lng);
    });
    map.current = m;
    return () => {
      m.remove();
      map.current = null;
    };
  }, [kind]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    map.current?.setView(center, map.current.getZoom());
  }, [center[0], center[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const layer = markers.current;
    if (!layer) return;
    layer.clearLayers();
    for (const p of pins) {
      const html = document.createElement("span");
      html.textContent = p.text;
      const icon = L.divIcon({ className: p.on ? "pinlbl on" : "pinlbl", html, iconSize: [54, 30] });
      L.marker([p.lat, p.lng], { icon, title: p.text, keyboard: !!handlers.current.onPin })
        .on("click", () => handlers.current.onPin?.(p.id))
        .addTo(layer);
    }
  }, [pins, kind]);

  const spots = pins.map((p) => p.id).join();
  useEffect(() => {
    if (fit && pins.length > 1) map.current?.fitBounds(L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number])), { padding: [30, 30], animate: false });
  }, [spots, kind]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={box} className="livemap" style={{ height }} role={onPick ? "application" : "region"} aria-label={label} />;
}
