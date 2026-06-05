import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { palette } from "@/shared/theme/tokens";

const META: Record<string, { label: string; icon: keyof typeof Feather.glyphMap }> = {
  Explore: { label: "Explore", icon: "compass" },
  Orders: { label: "Orders", icon: "package" },
  ProfileTab: { label: "Profile", icon: "user" },
};

// Floating bottom tab bar matching the web BottomNav: regular tabs plus an emphasized
// coral Create button in the middle.
export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute inset-x-0 bottom-0 items-center"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
      pointerEvents="box-none"
    >
      <View
        className="mx-3 w-[94%] max-w-xl flex-row items-center justify-around rounded-2xl border border-border bg-card px-2 py-2"
        style={shadow}
      >
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          if (route.name === "Create") {
            return (
              <Pressable key={route.key} onPress={onPress} className="items-center" accessibilityLabel="Create">
                <View
                  className="size-12 items-center justify-center rounded-pill bg-primary active:scale-95"
                  style={fabShadow}
                >
                  <Ionicons name="sparkles" size={22} color={palette.white} />
                </View>
              </Pressable>
            );
          }

          const meta = META[route.name];
          const color = focused ? palette.coral : palette.muted;
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              className="min-w-16 items-center gap-1 py-1"
              accessibilityState={{ selected: focused }}
            >
              <Feather name={meta.icon} size={22} color={color} />
              <Text className="text-caption font-sans-semibold" style={{ color }}>
                {meta.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const shadow = {
  shadowColor: "#2B2233",
  shadowOpacity: 0.1,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 8 },
  elevation: 8,
} as const;

const fabShadow = {
  shadowColor: palette.coralPressed,
  shadowOpacity: 0.35,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 6,
} as const;
