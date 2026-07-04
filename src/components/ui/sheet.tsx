import * as React from "react";
import { Modal, Pressable, Text, useWindowDimensions, View, type ViewProps } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { cn } from "@/lib/utils";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

// Bottom sheet built on Modal plus Reanimated, since there is no Radix on native. Slides
// up over a dimmed backdrop and animates back out before unmounting so close feels smooth.
export function BottomSheet({ open, onClose, children }: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const [mounted, setMounted] = React.useState(open);
  const progress = useSharedValue(0);

  React.useEffect(() => {
    if (open) {
      setMounted(true);
      progress.value = withTiming(1, { duration: 240 });
    } else if (mounted) {
      progress.value = withTiming(0, { duration: 200 }, (finished) => {
        if (finished) runOnJS(setMounted)(false);
      });
    }
  }, [open]);

  const backdropStyle = useAnimatedStyle(() => ({ opacity: progress.value }));
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(progress.value, [0, 1], [screenHeight, 0], Extrapolation.CLAMP),
      },
    ],
  }));

  if (!mounted) return null;

  return (
    <Modal transparent visible={mounted} statusBarTranslucent onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        <Animated.View style={backdropStyle} className="absolute inset-0 bg-brand-ink/40">
          <Pressable className="flex-1" onPress={onClose} accessibilityLabel="Close" />
        </Animated.View>
        <Animated.View
          style={[sheetStyle, { paddingBottom: insets.bottom + 16 }]}
          className="rounded-t-2xl bg-card px-5 pt-3"
        >
          <View className="mx-auto mb-3 h-1.5 w-10 rounded-pill bg-border" />
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

export function SheetHeader({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn("mb-3 gap-1", className)} {...props} />;
}

export function SheetTitle({ children }: { children: React.ReactNode }) {
  return <Text className="font-display-bold text-h2 text-foreground">{children}</Text>;
}

export function SheetDescription({ children }: { children: React.ReactNode }) {
  return <Text className="font-sans text-body text-muted-foreground">{children}</Text>;
}
