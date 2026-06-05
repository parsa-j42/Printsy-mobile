import * as React from "react";
import { Text, View } from "react-native";

import { cn } from "@/lib/utils";
import { formatMoney, type Money } from "@/shared/lib/format";

interface PriceTagProps {
  value: Money;
  approx?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "text-small",
  md: "text-h3",
  lg: "text-h2",
} as const;

export function PriceTag({ value, approx = false, size = "md", className }: PriceTagProps) {
  return (
    <View className={cn("flex-row items-baseline gap-1", className)}>
      {approx && <Text className="font-sans-medium text-small text-muted-foreground">~</Text>}
      <Text className={cn("font-display-bold text-foreground", sizeMap[size])}>
        {formatMoney(value)}
      </Text>
    </View>
  );
}
