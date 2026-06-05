import type { GeoPoint } from "@/shared/types";

export interface MapMarker {
  id: string;
  location: GeoPoint;
  label?: string;
  selected?: boolean;
}

export interface MapPanelProps {
  home: GeoPoint;
  markers?: MapMarker[];
  onSelect?: (id: string) => void;
  /** A single highlighted pin, e.g. a handoff spot. */
  pin?: GeoPoint;
  /** Roughly the Leaflet-style zoom level; the native map converts it to a span. */
  zoom?: number;
  className?: string;
}
