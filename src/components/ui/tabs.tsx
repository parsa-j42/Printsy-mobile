import * as React from "react";
import { Pressable, Text, View } from "react-native";

import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: string;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

// Segmented control standing in for Radix Tabs (no Radix on native). Same pill-in-pill
// look as the web tabs, with the active segment lifted onto a white surface.
export function Tabs({ items, value, onChange, className }: TabsProps) {
  return (
    <View className={cn("flex-row rounded-pill bg-muted p-1", className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <Pressable
            key={item.value}
            onPress={() => onChange(item.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityHint="Double tap to switch tab"
            className={cn(
              "flex-1 items-center justify-center rounded-pill py-2",
              active && "bg-card",
            )}
            style={active ? styles.shadow : undefined}
          >
            <Text
              className={cn(
                "font-sans-semibold text-small",
                active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = {
  shadow: {
    shadowColor: "#2B2233",
    shadowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
} as const;
