import * as React from "react";
import { View } from "react-native";
import MapView, { Marker, type Region } from "react-native-maps";

import type { MapPanelProps } from "./map-panel.types";

// Rough Leaflet-zoom to map-span conversion so the zoom prop behaves like the web map.
function deltaForZoom(zoom: number): number {
  return 360 / 2 ** zoom;
}

// Real native map (Apple Maps on iOS, Google on Android). On Android, tiles need a Google
// Maps API key in app config; until then the map area shows the system default. The home
// marker is dark, makers and the handoff pin are coral, matching the web map.
export function MapPanel({ home, markers = [], onSelect, pin, zoom = 13 }: MapPanelProps) {
  const mapRef = React.useRef<MapView>(null);
  const delta = deltaForZoom(zoom);

  const focus = pin ?? markers.find((m) => m.selected)?.location ?? home;

  const region: Region = {
    latitude: focus.lat,
    longitude: focus.lng,
    latitudeDelta: delta,
    longitudeDelta: delta,
  };

  React.useEffect(() => {
    mapRef.current?.animateToRegion(region, 350);
    // Recenter when the focal point changes.
  }, [focus.lat, focus.lng, delta]);

  return (
    <MapView ref={mapRef} style={{ flex: 1 }} initialRegion={region}>
      <Marker coordinate={{ latitude: home.lat, longitude: home.lng }} anchor={{ x: 0.5, y: 0.5 }}>
        <View className="size-4 rounded-pill border-2 border-white bg-brand-ink" />
      </Marker>

      {pin && (
        <Marker coordinate={{ latitude: pin.lat, longitude: pin.lng }} anchor={{ x: 0.5, y: 0.5 }}>
          <View className="size-6 rounded-pill border-2 border-white bg-primary" />
        </Marker>
      )}

      {markers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.location.lat, longitude: marker.location.lng }}
          anchor={{ x: 0.5, y: 0.5 }}
          onPress={() => onSelect?.(marker.id)}
        >
          <View
            className={
              marker.selected
                ? "size-6 rounded-pill border-2 border-white bg-brand-coralPressed"
                : "size-5 rounded-pill border-2 border-white bg-primary"
            }
          />
        </Marker>
      ))}
    </MapView>
  );
}
