import * as React from "react";
import { Pressable, Text, type PressableProps } from "react-native";

import { selectionTap } from "@/lib/haptics";
import { cn } from "@/lib/utils";

interface ChipProps extends PressableProps {
  selected?: boolean;
  children: string;
  className?: string;
  icon?: React.ReactNode;
}

// Horizontal filter pill, selected state uses the coral wash. Matches the web Chip.
export function Chip({ selected = false, children, className, icon, ...props }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPressIn={() => selectionTap()}
      className={cn(
        "h-9 flex-row items-center justify-center gap-1.5 rounded-pill border px-4 active:scale-[0.97]",
        selected ? "border-primary bg-primary-wash" : "border-border bg-card",
        className,
      )}
      {...props}
    >
      {icon}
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
