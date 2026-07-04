import * as React from "react";
import { Pressable, Text, View } from "react-native";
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

  return (
    <Pressable
      onPress={() => navigation.navigate("ModelDetail", { id: model.id })}
      className="gap-2 active:opacity-90"
      accessibilityLabel={model.title}
    >
      <View className="aspect-[4/5] overflow-hidden rounded-lg">
        <SmartImage src={model.imageUrl} seed={model.seed} alt={model.title} />
        <Pressable
          onPress={() => {
            lightTap();
            setLiked((v) => !v);
          }}
          hitSlop={8}
          className="absolute right-2 top-2 size-9 items-center justify-center rounded-pill bg-card/85"
          accessibilityLabel={liked ? "Remove from saved" : "Save"}
        >
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={18}
            color={liked ? palette.coral : palette.ink}
          />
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
  );
}
