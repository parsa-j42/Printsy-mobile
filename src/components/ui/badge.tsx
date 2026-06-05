import * as React from "react";
import { Text, View } from "react-native";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const box = cva("flex-row items-center self-start rounded-pill", {
  variants: {
    variant: {
      default: "bg-muted",
      primary: "bg-primary-wash",
      accent: "bg-accent-wash",
      success: "bg-accent-wash",
      warning: "bg-warning-wash",
      destructive: "bg-destructive-wash",
      outline: "border border-border",
      solid: "bg-primary",
    },
    size: {
      sm: "px-2 py-0.5",
      md: "px-2.5 py-1",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

const label = cva("font-sans-semibold", {
  variants: {
    variant: {
      default: "text-muted-foreground",
      primary: "text-brand-coralPressed",
      accent: "text-brand-mintDark",
      success: "text-brand-mintDark",
      warning: "text-brand-amber",
      destructive: "text-destructive",
      outline: "text-foreground",
      solid: "text-primary-foreground",
    },
    size: {
      sm: "text-caption",
      md: "text-small",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

interface BadgeProps extends VariantProps<typeof box> {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant, size, children, className }: BadgeProps) {
  return (
    <View className={cn(box({ variant, size }), className)}>
      <Text className={label({ variant, size })}>{children}</Text>
    </View>
  );
}
