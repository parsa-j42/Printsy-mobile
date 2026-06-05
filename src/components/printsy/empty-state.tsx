import * as React from "react";
import { Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { cn } from "@/lib/utils";
import { palette } from "@/shared/theme/tokens";

interface EmptyStateProps {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

// Friendly zero state: coral icon chip, a short line, optional action. Matches the web.
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <View className={cn("items-center justify-center gap-3 px-8 py-12", className)}>
      <View className="size-16 items-center justify-center rounded-2xl bg-primary-wash">
        <Feather name={icon} size={26} color={palette.coral} />
      </View>
      <Text className="font-display-bold text-h3 text-foreground">{title}</Text>
      {description && (
        <Text className="max-w-xs text-center font-sans text-body text-muted-foreground">
          {description}
        </Text>
      )}
      {action && <View className="mt-1">{action}</View>}
    </View>
  );
}
