import * as React from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { cn } from "@/lib/utils";

// Gentle pulsing placeholder for loading states. A soft opacity breathe reads as calmer
// than a hard blink and is cheap to run on the UI thread.
export function Skeleton({ className }: { className?: string }) {
  const opacity = useSharedValue(0.5);

  React.useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, []);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return <Animated.View style={style} className={cn("rounded-md bg-muted", className)} />;
}
