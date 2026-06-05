import type { GeoPoint } from "../types/common";

// The current user's location anchors distances and the map. A generic city center keeps
// the mock grounded without implying a real person.
export const HOME_LOCATION: GeoPoint = { lat: 45.5231, lng: -122.6765 };

// Small offset so a maker sits a believable distance from home on the map.
export function offset(latKm: number, lngKm: number): GeoPoint {
  return {
    lat: HOME_LOCATION.lat + latKm / 111,
    lng: HOME_LOCATION.lng + lngKm / 78,
  };
}
