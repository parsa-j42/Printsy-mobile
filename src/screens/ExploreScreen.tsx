import * as React from "react";
import { Text, TextInput, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Chip } from "@/components/ui/chip";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/printsy/empty-state";
import { ModelCard } from "@/components/printsy/model-card";
import { cn } from "@/lib/utils";
import { CURRENT_USER } from "@/shared/data/users";
import { useModels } from "@/shared/hooks/printsy";
import { palette } from "@/shared/theme/tokens";
import type { Model, ModelCategory } from "@/shared/types";

const CATEGORIES: { label: string; value: ModelCategory | "all"; icon: keyof typeof Feather.glyphMap }[] = [
  { label: "All", value: "all", icon: "grid" },
  { label: "Toys", value: "toys", icon: "star" },
  { label: "Home", value: "home", icon: "home" },
  { label: "Gifts", value: "gifts", icon: "gift" },
  { label: "Cosplay", value: "cosplay", icon: "shield" },
  { label: "Gadgets", value: "gadgets", icon: "cpu" },
  { label: "Jewelry", value: "jewelry", icon: "hexagon" },
  { label: "Games", value: "games", icon: "play" },
];

function AnimatedModelCard({ model, index }: { model: Model; index: number }) {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 50).duration(300).springify()}
      className="flex-1 px-1 pb-5"
    >
      <ModelCard model={model} />
    </Animated.View>
  );
}

function FeedSkeleton() {
  return (
    <View className="flex-row flex-wrap px-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <View key={i} className="w-1/2 px-1 pb-5">
          <Skeleton className="aspect-[4/5] w-full rounded-lg" />
          <Skeleton className="mt-2 h-4 w-3/4" />
          <Skeleton className="mt-1 h-4 w-1/2" />
        </View>
      ))}
    </View>
  );
}

export function ExploreScreen() {
  const [category, setCategory] = React.useState<ModelCategory | "all">("all");
  const [query, setQuery] = React.useState("");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");
  const debounceRef = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => {
    debounceRef.current = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const { data: models, loading, reload } = useModels({
    category: category === "all" ? undefined : category,
    query: debouncedQuery || undefined,
  });

  const [searchFocused, setSearchFocused] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }, [reload]);

  const renderItem = ({ item, index }: { item: Model; index: number }) => (
    <AnimatedModelCard model={item} index={index} />
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="gap-4 px-4 pb-3 pt-2">
        <View>
          <Text className="font-sans-medium text-small text-muted-foreground">
            Hi {CURRENT_USER.name.split(" ")[0]} 👋
          </Text>
          <Text className="font-display-bold text-h1 text-foreground">What should we make?</Text>
        </View>

        <View
          className={cn(
            "h-12 flex-row items-center gap-2 rounded-pill border bg-card px-4",
            searchFocused ? "border-primary" : "border-border",
          )}
        >
          <Feather name="search" size={18} color={palette.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search dragons, planters, gifts..."
            placeholderTextColor={palette.muted}
            className="h-12 flex-1 font-sans text-body text-foreground"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 pr-4">
          {CATEGORIES.map((c) => (
            <Chip
              key={c.value}
              selected={category === c.value}
              onPress={() => setCategory(c.value)}
              icon={
                <Feather
                  name={c.icon}
                  size={14}
                  color={category === c.value ? palette.coralPressed : palette.muted}
                />
              }
            >
              {c.label}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <View className="flex-1 px-3">
        {loading && !models ? (
          <FeedSkeleton />
        ) : models && models.length > 0 ? (
          <FlashList
            data={models}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={{ paddingBottom: 120 }}
            showsVerticalScrollIndicator={false}
            keyboardDismissMode="on-drag"
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        ) : (
          <EmptyState
            icon="search"
            title="Nothing matches yet"
            description="Try another word or browse a different category."
          />
        )}
      </View>
    </SafeAreaView>
  );
}
