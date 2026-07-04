import * as React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/printsy/empty-state";
import { MapPanel } from "@/components/printsy/map-panel";
import { OwnerCard } from "@/components/printsy/owner-card";
import { RequestSheet } from "@/components/printsy/request-sheet";
import type { RootStackParamList } from "@/navigation/types";
import { HOME_LOCATION } from "@/shared/data/geo";
import { useModel, useNearbyPrinters } from "@/shared/hooks/printsy";
import type { RankedOwner } from "@/shared/lib/ranking";
import { palette } from "@/shared/theme/tokens";

export function FindPrinterScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, "FindPrinter">>();
  const { data: model } = useModel(params.modelId);
  const { data: ranked, loading } = useNearbyPrinters(params.modelId);

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [requestFor, setRequestFor] = React.useState<RankedOwner | null>(null);

  const markers = React.useMemo(
    () =>
      (ranked ?? []).map((r) => ({
        id: r.owner.id,
        location: r.owner.location,
        label: r.owner.name,
        selected: r.owner.id === selectedId,
      })),
    [ranked, selectedId],
  );

  return (
    <View className="flex-1 bg-background">
      <View className="h-56 w-full">
        <MapPanel home={HOME_LOCATION} markers={markers} onSelect={setSelectedId} className="h-full w-full" />
        <SafeAreaView edges={["top"]} className="absolute left-0 top-0">
          <Pressable
            onPress={() => navigation.goBack()}
            className="m-4 size-10 items-center justify-center rounded-pill bg-card/90"
            accessibilityLabel="Go back"
          >
            <Feather name="chevron-left" size={24} color={palette.ink} />
          </Pressable>
        </SafeAreaView>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20, paddingTop: 16, gap: 12 }}
        keyboardDismissMode="on-drag"
      >
        <View className="gap-1">
          <Text className="font-display-bold text-h1 text-foreground">Makers near you</Text>
          <Text className="font-sans text-body text-muted-foreground">
            {model ? `Ready to print "${model.title}", sorted by best match.` : "Finding the best match..."}
          </Text>
        </View>

        {loading && !ranked ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-lg" />)
        ) : ranked && ranked.length > 0 ? (
          ranked.map((r, index) => (
            <OwnerCard
              key={r.owner.id}
              ranked={r}
              best={index === 0}
              selected={r.owner.id === selectedId}
              onSelect={() => setSelectedId(r.owner.id)}
              onRequest={() => {
                setSelectedId(r.owner.id);
                setRequestFor(r);
              }}
            />
          ))
        ) : (
          <EmptyState
            icon="users"
            title="No makers just yet"
            description="Nobody nearby can make this one right now. Try another design."
          />
        )}
      </ScrollView>

      {model && (
        <RequestSheet
          open={requestFor !== null}
          onClose={() => setRequestFor(null)}
          model={model}
          ranked={requestFor}
        />
      )}
    </View>
  );
}
