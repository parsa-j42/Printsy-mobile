import * as React from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { PriceTag } from "@/components/printsy/price-tag";
import { RatingStars } from "@/components/printsy/rating-stars";
import { SmartImage } from "@/components/printsy/smart-image";
import { lightTap } from "@/lib/haptics";
import type { RootStackParamList } from "@/navigation/types";
import { palette } from "@/shared/theme/tokens";
import type { Model } from "@/shared/types";

interface ModelCardProps {
  model: Model;
}

// Explore feed card, native counterpart of the web ModelCard. Image-forward, quiet like
// toggle, taps through to the model detail.
export function ModelCard({ model }: ModelCardProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [liked, setLiked] = React.useState(false);
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const heartAnimStyle = useAnimatedStyle(() => ({ transform: [{ scale: heartScale.value }] }));

  return (
    <Animated.View style={animStyle}>
      <Pressable
        onPress={() => navigation.navigate("ModelDetail", { id: model.id })}
        onPressIn={() => {
          scale.value = withSpring(0.96, { stiffness: 320, damping: 26 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { stiffness: 320, damping: 26 });
        }}
        className="gap-2"
        accessibilityLabel={model.title}
      >
        <View className="aspect-[4/5] overflow-hidden rounded-lg">
          <SmartImage src={model.imageUrl} seed={model.seed} alt={model.title} />
          <Pressable
            onPress={() => {
              lightTap();
              setLiked((v) => {
                const next = !v;
                if (next) {
                  heartScale.value = withSequence(
                    withSpring(1.35, { stiffness: 400, damping: 10 }),
                    withSpring(1, { stiffness: 300, damping: 15 }),
                  );
                }
                return next;
              });
            }}
            hitSlop={8}
            className="absolute right-2 top-2 size-9 items-center justify-center rounded-pill bg-card/85"
            accessibilityLabel={liked ? "Remove from saved" : "Save"}
          >
            <Animated.View style={heartAnimStyle}>
              <Ionicons
                name={liked ? "heart" : "heart-outline"}
                size={18}
                color={liked ? palette.coral : palette.ink}
              />
            </Animated.View>
          </Pressable>
          {model.customizable && (
            <View className="absolute bottom-2 left-2 rounded-pill bg-card/85 px-2.5 py-1">
              <Text className="text-caption font-sans-semibold text-foreground">Customizable</Text>
            </View>
          )}
        </View>

        <View className="gap-1">
          <Text numberOfLines={1} className="font-display text-body text-foreground">
            {model.title}
          </Text>
          <View className="flex-row items-center justify-between">
            <PriceTag value={model.estimatedPrice} approx size="sm" />
            <RatingStars rating={model.stats.rating} showCount={false} />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}
