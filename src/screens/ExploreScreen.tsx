import * as React from "react";
import { Text, TextInput, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

import { Chip } from "@/components/ui/chip";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/printsy/empty-state";
import { ModelCard } from "@/components/printsy/model-card";
import { CURRENT_USER } from "@/shared/data/users";
import { useModels } from "@/shared/hooks/printsy";
import { palette } from "@/shared/theme/tokens";
import type { Model, ModelCategory } from "@/shared/types";

const CATEGORIES: { label: string; value: ModelCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Toys", value: "toys" },
  { label: "Home", value: "home" },
  { label: "Gifts", value: "gifts" },
  { label: "Cosplay", value: "cosplay" },
  { label: "Gadgets", value: "gadgets" },
  { label: "Jewelry", value: "jewelry" },
  { label: "Games", value: "games" },
];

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

  const { data: models, loading } = useModels({
    category: category === "all" ? undefined : category,
    query: debouncedQuery || undefined,
  });

  const renderItem = React.useCallback(
    ({ item }: { item: Model }) => (
      <View className="flex-1 px-1 pb-5">
        <ModelCard model={item} />
      </View>
    ),
    [],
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

        <View className="h-12 flex-row items-center gap-2 rounded-pill border border-border bg-card px-4">
          <Feather name="search" size={18} color={palette.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search dragons, planters, gifts..."
            placeholderTextColor={palette.muted}
            className="h-12 flex-1 font-sans text-body text-foreground"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 pr-4">
          {CATEGORIES.map((c) => (
            <Chip key={c.value} selected={category === c.value} onPress={() => setCategory(c.value)}>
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
