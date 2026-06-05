import * as React from "react";
import { type DimensionValue, Pressable, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { cn } from "@/lib/utils";
import type { GeoPoint } from "@/shared/types";
import type { MapPanelProps } from "./map-panel.types";

// Fallback map surface used on web (react-native-maps is native only) and anywhere the
// real map is unavailable. It projects the points into a stylized panel so the layout and
// pins still read. On iOS and Android, map-panel.native.tsx renders the real map instead.

const DEG_TO_PCT = 750; // Spreads the small local lat/lng deltas across the panel.

function project(point: GeoPoint, home: GeoPoint): { left: DimensionValue; top: DimensionValue } {
  const clamp = (v: number) => Math.max(6, Math.min(94, v));
  const x = clamp(50 + (point.lng - home.lng) * DEG_TO_PCT);
  const y = clamp(50 - (point.lat - home.lat) * DEG_TO_PCT);
  return { left: `${x}%`, top: `${y}%` };
}

function Dot({ point, home, className }: { point: GeoPoint; home: GeoPoint; className?: string }) {
  const pos = project(point, home);
  return (
    <View
      className={cn("absolute -ml-2 -mt-2 rounded-pill border-2 border-white", className)}
      style={pos}
    />
  );
}

export function MapPanel({ home, markers = [], onSelect, pin, className }: MapPanelProps) {
  return (
    <View className={cn("overflow-hidden", className)}>
      <LinearGradient colors={["#E4F2EC", "#FBF1E8"]} style={{ flex: 1 }}>
        {/* Suggestion of streets so the panel reads as a map rather than a blank box. */}
        <View className="absolute left-0 right-0 top-1/3 h-px bg-white/60" />
        <View className="absolute left-0 right-0 top-2/3 h-px bg-white/60" />
        <View className="absolute bottom-0 left-1/3 top-0 w-px bg-white/60" />
        <View className="absolute bottom-0 left-2/3 top-0 w-px bg-white/60" />

        <Dot point={home} home={home} className="size-4 bg-brand-ink" />
        {pin && <Dot point={pin} home={home} className="size-6 bg-primary" />}
        {markers.map((marker) => (
          <Pressable
            key={marker.id}
            onPress={() => onSelect?.(marker.id)}
            className="absolute -ml-3 -mt-3 size-6 items-center justify-center"
            style={project(marker.location, home)}
          >
            <View
              className={cn(
                "rounded-pill border-2 border-white",
                marker.selected ? "size-6 bg-brand-coralPressed" : "size-5 bg-primary",
              )}
            />
          </Pressable>
        ))}
      </LinearGradient>
    </View>
  );
}
