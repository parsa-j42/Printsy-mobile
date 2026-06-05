import * as React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { cn } from "@/lib/utils";
import { palette } from "@/shared/theme/tokens";

interface RatingStarsProps {
  rating: number;
  count?: number;
  showCount?: boolean;
  className?: string;
}

// Compact rating: one filled star, the value, and an optional review count. Same shape as
// the web component.
export function RatingStars({ rating, count, showCount = true, className }: RatingStarsProps) {
  return (
    <View className={cn("flex-row items-center gap-1", className)}>
      <Ionicons name="star" size={15} color={palette.amber} />
      <Text className="font-sans-semibold text-small text-foreground">{rating.toFixed(1)}</Text>
      {showCount && count != null && (
        <Text className="font-sans-medium text-small text-muted-foreground">({count})</Text>
      )}
    </View>
  );
}
