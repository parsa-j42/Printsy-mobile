import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AvatarBlob } from "@/components/printsy/avatar-blob";
import { SmartImage } from "@/components/printsy/smart-image";
import type { RootStackParamList } from "@/navigation/types";
import { useDiscussion, useModel } from "@/shared/hooks/printsy";
import { formatMoney, formatTurnaround } from "@/shared/lib/format";
import { makeEffortLabel, materialsSummary, printerSummary } from "@/shared/lib/translate";
import { palette } from "@/shared/theme/tokens";

function SpecRow({
  icon,
  label,
  value,
  hint,
  divider,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
  hint?: string;
  divider?: boolean;
}) {
  return (
    <View className={`flex-row items-start gap-3 py-3 ${divider ? "border-t border-border" : ""}`}>
      <View className="size-9 items-center justify-center rounded-md bg-primary-wash">
        <Feather name={icon} size={18} color={palette.coral} />
      </View>
      <View className="flex-1">
        <Text className="font-sans-medium text-small text-muted-foreground">{label}</Text>
        <Text className="font-sans-semibold text-body text-foreground">{value}</Text>
        {hint ? <Text className="font-sans text-small text-muted-foreground">{hint}</Text> : null}
      </View>
    </View>
  );
}

export function ModelDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, "ModelDetail">>();
  const { data: model, loading, error } = useModel(params.id);
  const { data: discussion } = useDiscussion(params.id);
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const heroStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: scrollY.value * 0.4 }],
  }));

  if (loading || (!model && !error)) {
    return (
      <View className="flex-1 bg-background">
        <Skeleton className="aspect-[4/3] w-full" />
        <View className="gap-3 p-5">
          <Skeleton className="h-7 w-2/3" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </View>
      </View>
    );
  }

  if (error || !model) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-background p-8">
        <Feather name="wifi-off" size={32} color={palette.muted} />
        <Text className="font-display-bold text-h2 text-foreground">Could not load</Text>
        <Text className="font-sans text-body text-muted-foreground">Check your connection and try again.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={["top"]} className="absolute left-0 top-0 z-10">
        <Pressable
          onPress={() => navigation.goBack()}
          className="m-4 size-10 items-center justify-center rounded-pill bg-card/90"
          accessibilityLabel="Go back"
        >
          <Feather name="chevron-left" size={24} color={palette.ink} />
        </Pressable>
      </SafeAreaView>

      <Animated.ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        <View className="aspect-[4/3] w-full overflow-hidden">
          <Animated.View style={heroStyle}>
            <SmartImage src={model.imageUrl} seed={model.seed} alt={model.title} />
          </Animated.View>
        </View>

        <View className="gap-5 p-5">
          <View className="flex-row items-start justify-between gap-4">
            <View className="flex-1 gap-1">
              <Text className="font-display-bold text-h1 text-foreground">{model.title}</Text>
              <Text className="font-sans text-body text-muted-foreground">{model.blurb}</Text>
            </View>
            <Pressable className="size-11 items-center justify-center rounded-pill border border-border bg-card">
              <Feather name="heart" size={20} color={palette.ink} />
            </Pressable>
          </View>

          <Pressable
            onPress={() => navigation.navigate("Profile", { id: model.creator.id })}
            className="flex-row items-center gap-3"
          >
            <AvatarBlob seed={model.creator.seed} size={40} />
            <View>
              <Text className="font-sans text-small text-muted-foreground">Designed by</Text>
              <Text className="font-sans-semibold text-body text-foreground">{model.creator.name}</Text>
            </View>
          </Pressable>

          <View className="rounded-lg bg-card px-4" style={cardShadow}>
            <SpecRow
              icon="maximize-2"
              label="Size"
              value={`${model.dimensionsCm.x} x ${model.dimensionsCm.y} x ${model.dimensionsCm.z} cm`}
              hint={model.sizeAnalogy}
            />
            <SpecRow icon="printer" label="Works with" value={printerSummary(model.printerTypes)} divider />
            <SpecRow icon="droplet" label="Best made in" value={materialsSummary(model.materials)} divider />
            <SpecRow
              icon="clock"
              label="Effort"
              value={makeEffortLabel(model.estimatedTimeHours)}
              hint={formatTurnaround(model.estimatedTimeHours)}
              divider
            />
          </View>

          <View className="flex-row items-center justify-between rounded-lg bg-primary-wash p-4">
            <View>
              <Text className="font-sans-medium text-small text-brand-coralPressed">Suggested price</Text>
              <Text className="font-display-bold text-h1 text-foreground">
                ~{formatMoney(model.estimatedPrice)}
              </Text>
            </View>
            <Text className="max-w-[45%] font-sans text-small text-muted-foreground">
              Your maker sets the final price when they accept.
            </Text>
          </View>

          <View className="gap-3">
            <Button
              size="lg"
              className="w-full"
              leftIcon={<Feather name="map-pin" size={18} color={palette.white} />}
              onPress={() => navigation.navigate("FindPrinter", { modelId: model.id })}
            >
              Find someone to print this near me
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full"
              leftIcon={<Feather name="sliders" size={18} color={palette.ink} />}
              onPress={() => navigation.navigate("Customize", { id: model.id })}
            >
              Customize
            </Button>
          </View>

          <Pressable
            onPress={() => navigation.navigate("Discussions", { modelId: model.id })}
            className="flex-row items-center justify-between rounded-lg border border-border bg-card p-4"
          >
            <View className="flex-row items-center gap-3">
              <Feather name="message-circle" size={20} color={palette.coral} />
              <Text className="font-sans-semibold text-body text-foreground">Questions and prints</Text>
            </View>
            <Text className="font-sans-medium text-small text-muted-foreground">
              {discussion?.length ?? 0} posts
            </Text>
          </Pressable>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const cardShadow = {
  shadowColor: "#2B2233",
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
} as const;
