import * as React from "react";
import { Text, View, type TextProps, type ViewProps } from "react-native";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <View
      className={cn("rounded-lg border border-border bg-card", className)}
      style={[styles.shadow, props.style]}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: TextProps & { className?: string }) {
  return (
    <Text
      className={cn("font-display-bold text-h3 text-foreground", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: TextProps & { className?: string }) {
  return <Text className={cn("font-sans text-small text-muted-foreground", className)} {...props} />;
}

// Soft, warm-tinted shadow matching the web card. RN shadows are set via style, not
// className, so we keep the one value here.
const styles = {
  shadow: {
    shadowColor: "#2B2233",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
} as const;
