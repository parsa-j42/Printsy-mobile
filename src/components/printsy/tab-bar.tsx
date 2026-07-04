import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { selectionTap } from "@/lib/haptics";
import { palette } from "@/shared/theme/tokens";

const META: Record<string, { label: string; icon: keyof typeof Feather.glyphMap }> = {
  Explore: { label: "Explore", icon: "compass" },
  Orders: { label: "Orders", icon: "package" },
  ProfileTab: { label: "Profile", icon: "user" },
};

const INDICATOR_SPRING = { stiffness: 280, damping: 24 };

type TabLayout = { x: number; width: number; height: number };

// Floating bottom tab bar matching the web BottomNav: regular tabs plus an emphasized
// coral Create button in the middle.
export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const layouts = React.useRef<Record<number, TabLayout>>({});

  const fabGlow = useSharedValue(8);
  React.useEffect(() => {
    fabGlow.value = withRepeat(
      withSequence(
        withTiming(14, { duration: 1200 }),
        withTiming(8, { duration: 1200 }),
      ),
      -1,
    );
  }, []);
  const fabGlowStyle = useAnimatedStyle(() => ({
    shadowRadius: fabGlow.value,
    shadowOpacity: 0.25 + (fabGlow.value - 8) * 0.025,
  }));

  const indicatorX = useSharedValue(0);
  const indicatorWidth = useSharedValue(0);
  const indicatorHeight = useSharedValue(0);
  const indicatorOpacity = useSharedValue(0);

  const moveIndicatorTo = React.useCallback((index: number, animate: boolean) => {
    const layout = layouts.current[index];
    if (!layout) return;
    if (animate) {
      indicatorX.value = withSpring(layout.x, INDICATOR_SPRING);
      indicatorWidth.value = withSpring(layout.width, INDICATOR_SPRING);
      indicatorHeight.value = withSpring(layout.height, INDICATOR_SPRING);
    } else {
      indicatorX.value = layout.x;
      indicatorWidth.value = layout.width;
      indicatorHeight.value = layout.height;
    }
    indicatorOpacity.value = withTiming(1, { duration: 150 });
  }, []);

  React.useEffect(() => {
    moveIndicatorTo(state.index, true);
  }, [state.index, moveIndicatorTo]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: indicatorOpacity.value,
    width: indicatorWidth.value,
    height: indicatorHeight.value,
    transform: [{ translateX: indicatorX.value }],
  }));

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
        <Animated.View
          pointerEvents="none"
          className="absolute left-0 top-0 rounded-pill bg-primary-wash"
          style={[indicatorStyle, { zIndex: 0 }]}
        />
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const onPress = () => {
            selectionTap();
            const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          const onLayout = (e: { nativeEvent: { layout: TabLayout } }) => {
            const { x, width, height } = e.nativeEvent.layout;
            layouts.current[index] = { x, width, height };
            if (focused) moveIndicatorTo(index, false);
          };

          if (route.name === "Create") {
            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                onLayout={onLayout}
                className="z-10 items-center"
                accessibilityLabel="Create"
              >
                <Animated.View
                  className="size-12 items-center justify-center rounded-pill bg-primary active:scale-95"
                  style={[fabShadow, fabGlowStyle]}
                >
                  <Ionicons name="sparkles" size={22} color={palette.white} />
                </Animated.View>
              </Pressable>
            );
          }

          const meta = META[route.name];
          const color = focused ? palette.coral : palette.muted;
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLayout={onLayout}
              className="z-10 min-w-16 items-center gap-1 py-1"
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
