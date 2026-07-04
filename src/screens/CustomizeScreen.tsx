import * as React from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import type { RootStackParamList } from "@/navigation/types";
import { PRINT_COLORS, STURDINESS, priceFactorForScale, type Sturdiness } from "@/shared/data/customize";
import { useModel } from "@/shared/hooks/printsy";
import { formatMoney, money } from "@/shared/lib/format";
import { palette } from "@/shared/theme/tokens";

export function CustomizeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, "Customize">>();
  const { data: model, loading } = useModel(params.id ?? "");

  const [color, setColor] = React.useState(PRINT_COLORS[0]);
  const [scale, setScale] = React.useState(100);
  const [sturdiness, setSturdiness] = React.useState<Sturdiness>("standard");
  const [name, setName] = React.useState("");
  const [nameFocused, setNameFocused] = React.useState(false);

  const previewScale = useSharedValue(1);
  const previewStyle = useAnimatedStyle(() => ({ transform: [{ scale: previewScale.value }] }));

  function onScale(value: number) {
    setScale(value);
    previewScale.value = withSpring(value / 100, { stiffness: 200, damping: 18 });
  }

  if (loading || !model) {
    return (
      <View className="flex-1 bg-background p-5">
        <Skeleton className="aspect-square w-full rounded-2xl" />
      </View>
    );
  }

  const dims = {
    x: ((model.dimensionsCm.x * scale) / 100).toFixed(1),
    y: ((model.dimensionsCm.y * scale) / 100).toFixed(1),
    z: ((model.dimensionsCm.z * scale) / 100).toFixed(1),
  };
  const price = money((model.estimatedPrice.amount / 100) * priceFactorForScale(scale));

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="flex-row items-center gap-3 px-5 pb-2 pt-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="size-10 items-center justify-center rounded-pill border border-border bg-card"
          accessibilityLabel="Go back"
        >
          <Feather name="chevron-left" size={24} color={palette.ink} />
        </Pressable>
        <Text numberOfLines={1} className="flex-1 font-display-bold text-h2 text-foreground">
          Customize {model.title}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 120, gap: 24 }}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <View className="aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-muted/40">
          <Animated.View
            style={[previewStyle, { width: 176, height: 176, borderRadius: 32, backgroundColor: color.hex }]}
          />
          <View className="absolute bottom-3 right-3 rounded-pill bg-card/90 px-3 py-1">
            <Text className="font-sans-semibold text-small text-foreground">{scale}%</Text>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-sans-semibold text-body text-foreground">Color</Text>
          <View className="flex-row flex-wrap gap-3">
            {PRINT_COLORS.map((c) => (
              <Pressable
                key={c.hex}
                onPress={() => setColor(c)}
                accessibilityLabel={c.name}
                className={cn(
                  "size-10 items-center justify-center rounded-pill border-2",
                  color.hex === c.hex ? "border-foreground" : "border-border",
                )}
                style={{ backgroundColor: c.hex }}
              >
                {color.hex === c.hex && (
                  <Feather name="check" size={18} color={c.hex === "#F4EEE8" ? palette.ink : palette.white} />
                )}
              </Pressable>
            ))}
          </View>
        </View>

        <View className="gap-3">
          <View className="flex-row items-baseline justify-between">
            <Text className="font-sans-semibold text-body text-foreground">Size</Text>
            <Text className="font-sans text-small text-muted-foreground">
              {dims.x} x {dims.y} x {dims.z} cm
            </Text>
          </View>
          <Slider value={scale} onValueChange={onScale} min={50} max={150} step={5} />
          <View className="flex-row justify-between">
            <Text className="font-sans text-small text-muted-foreground">Smaller</Text>
            <Text className="font-sans text-small text-muted-foreground">Bigger</Text>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-sans-semibold text-body text-foreground">How sturdy?</Text>
          <View className="flex-row gap-2">
            {STURDINESS.map((s) => (
              <Pressable
                key={s.value}
                onPress={() => setSturdiness(s.value)}
                className={cn(
                  "flex-1 items-center gap-0.5 rounded-md border p-3",
                  sturdiness === s.value ? "border-primary bg-primary-wash" : "border-border bg-card",
                )}
              >
                <Text className="font-sans-semibold text-body text-foreground">{s.label}</Text>
                <Text className="text-center font-sans text-caption text-muted-foreground">{s.hint}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-sans-semibold text-body text-foreground">Add a name (optional)</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            placeholder="e.g. Ava"
            placeholderTextColor={palette.muted}
            className={cn(
              "h-12 rounded-md border bg-card px-4 font-sans text-body text-foreground",
              nameFocused ? "border-primary" : "border-border",
            )}
          />
        </View>

        <View className="flex-row items-center justify-between rounded-lg bg-primary-wash p-4">
          <Text className="font-sans-medium text-small text-brand-coralPressed">New suggested price</Text>
          <Text className="font-display-bold text-h2 text-foreground">~{formatMoney(price)}</Text>
        </View>

        <Button
          size="lg"
          className="w-full"
          leftIcon={<Feather name="map-pin" size={18} color={palette.white} />}
          onPress={() => navigation.navigate("FindPrinter", { modelId: model.id })}
        >
          Find someone to print this
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
