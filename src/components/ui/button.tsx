import * as React from "react";
import { Pressable, Text, type PressableProps } from "react-native";
import { cva, type VariantProps } from "class-variance-authority";

import { lightTap } from "@/lib/haptics";
import { cn } from "@/lib/utils";

// Mirrors the web Button variants so both apps share the same vocabulary. The press
// feedback is a subtle scale via NativeWind's active: state.
const box = cva(
  "flex-row items-center justify-center gap-2 rounded-pill active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-primary",
        accent: "bg-accent",
        secondary: "bg-secondary",
        outline: "border border-border bg-card",
        ghost: "",
        destructive: "bg-destructive",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-5",
        lg: "h-14 px-6",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

const label = cva("font-sans-semibold", {
  variants: {
    variant: {
      primary: "text-primary-foreground",
      accent: "text-accent-foreground",
      secondary: "text-foreground",
      outline: "text-foreground",
      ghost: "text-foreground",
      destructive: "text-destructive-foreground",
    },
    size: {
      sm: "text-small",
      md: "text-body",
      lg: "text-body",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

interface ButtonProps extends PressableProps, VariantProps<typeof box> {
  children: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  textClassName?: string;
}

export function Button({
  variant,
  size,
  children,
  leftIcon,
  rightIcon,
  disabled,
  className,
  textClassName,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      className={cn(box({ variant, size }), disabled && "opacity-50", className)}
      {...props}
      onPressIn={(e) => {
        if (!variant || variant === "primary") lightTap();
        (props as any).onPressIn?.(e);
      }}
    >
      {leftIcon}
      <Text className={cn(label({ variant, size }), textClassName)}>{children}</Text>
      {rightIcon}
    </Pressable>
  );
}
