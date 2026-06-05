import * as React from "react";
import { Pressable, Text, type PressableProps } from "react-native";

import { cn } from "@/lib/utils";

interface ChipProps extends PressableProps {
  selected?: boolean;
  children: string;
  className?: string;
}

// Horizontal filter pill, selected state uses the coral wash. Matches the web Chip.
export function Chip({ selected = false, children, className, ...props }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn(
        "h-9 flex-row items-center justify-center rounded-pill border px-4 active:scale-[0.97]",
        selected ? "border-primary bg-primary-wash" : "border-border bg-card",
        className,
      )}
      {...props}
    >
      <Text
        className={cn(
          "font-sans-semibold text-small",
          selected ? "text-brand-coralPressed" : "text-muted-foreground",
        )}
      >
        {children}
      </Text>
    </Pressable>
  );
}
