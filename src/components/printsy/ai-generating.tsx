import * as React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { palette } from "@/shared/theme/tokens";

const DEFAULT_STEPS = [
  "Sketching the shape...",
  "Adding the little details...",
  "Picking friendly materials...",
  "Almost ready...",
];

function Ring({ delay }: { delay: number }) {
  const progress = useSharedValue(0);
  React.useEffect(() => {
    progress.value = withDelay(delay, withRepeat(withTiming(1, { duration: 2000, easing: Easing.out(Easing.ease) }), -1, false));
  }, [delay]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(progress.value, [0, 1], [1, 1.6]) }],
    opacity: interpolate(progress.value, [0, 1], [0.5, 0]),
  }));
  return <Animated.View style={style} className="absolute size-20 rounded-pill bg-primary/20" />;
}

// Native AI "thinking" state. Pulsing rings, a slowly rocking sparkle, cycling status
// text, and a sweeping bar. Reanimated runs it all on the UI thread.
export function AiGenerating({ messages = DEFAULT_STEPS }: { messages?: string[] }) {
  const [index, setIndex] = React.useState(0);
  const rock = useSharedValue(0);
  const sweep = useSharedValue(0);

  React.useEffect(() => {
    rock.value = withRepeat(withTiming(1, { duration: 1500 }), -1, true);
    sweep.value = withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.ease) }), -1, false);
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 1400);
    return () => {
      clearInterval(timer);
      cancelAnimation(rock);
      cancelAnimation(sweep);
    };
  }, [messages.length]);

  const rockStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(rock.value, [0, 1], [-8, 8])}deg` }],
  }));
  const sweepStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(sweep.value, [0, 1], [-60, 180]) }],
  }));

  return (
    <View className="items-center gap-7 py-12">
      <View className="size-28 items-center justify-center">
        <Ring delay={0} />
        <Ring delay={600} />
        <Ring delay={1200} />
        <Animated.View style={rockStyle}>
          <LinearGradient
            colors={[palette.coral, palette.amber]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ width: 80, height: 80, borderRadius: 999, alignItems: "center", justifyContent: "center" }}
          >
            <Ionicons name="sparkles" size={34} color={palette.white} />
          </LinearGradient>
        </Animated.View>
      </View>

      <View className="min-h-16 items-center gap-2">
        <Text className="font-display-bold text-h2 text-foreground">Dreaming up your design</Text>
        <Text className="font-sans text-body text-muted-foreground">{messages[index]}</Text>
      </View>

      <View className="h-1.5 w-48 overflow-hidden rounded-pill bg-muted">
        <Animated.View style={sweepStyle} className="h-full w-16 rounded-pill bg-primary" />
      </View>
    </View>
  );
}
