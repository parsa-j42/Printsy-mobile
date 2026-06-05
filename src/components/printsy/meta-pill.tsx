import * as React from "react";
import { Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { cn } from "@/lib/utils";
import { formatDistance, formatTurnaround } from "@/shared/lib/format";
import { palette } from "@/shared/theme/tokens";

interface MetaPillProps {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
  className?: string;
}

// Quiet icon + label for at-a-glance metadata (distance, turnaround), matching the web.
export function MetaPill({ icon, label, className }: MetaPillProps) {
  return (
    <View className={cn("flex-row items-center gap-1.5", className)}>
      <Feather name={icon} size={15} color={palette.muted} />
      <Text className="font-sans-medium text-small text-muted-foreground">{label}</Text>
    </View>
  );
}

export function DistancePill({ km, className }: { km: number; className?: string }) {
  return <MetaPill icon="map-pin" label={formatDistance(km)} className={className} />;
}

export function TurnaroundPill({ hours, className }: { hours: number; className?: string }) {
  return <MetaPill icon="clock" label={formatTurnaround(hours)} className={className} />;
}
