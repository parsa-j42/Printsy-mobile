import * as React from "react";
import { useEffect } from "react";
import { useWindowDimensions } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

import { cn } from "@/lib/utils";

// Gentle pulsing placeholder for loading states. A soft opacity breathe reads as calmer
// than a hard blink and is cheap to run on the UI thread. A diagonal shimmer sweep is
// layered on top for a more polished, native feeling loading state.
export function Skeleton({
  className,
  delay,
}: {
  className?: string;
  delay?: number;
}) {
  const { width } = useWindowDimensions();
  const opacity = useSharedValue(0.5);
  const translateX = useSharedValue(-width);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);

    const shimmer = withRepeat(
      withTiming(width, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      -1,
    );
    translateX.value = delay ? withDelay(delay, shimmer) : shimmer;
  }, []);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View
      style={style}
      className={cn("overflow-hidden rounded-md bg-muted", className)}
    >
      <Animated.View
        style={[{ position: "absolute", top: 0, bottom: 0, width: "70%" }, shimmerStyle]}
        pointerEvents="none"
      >
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.15)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </Animated.View>
  );
}
