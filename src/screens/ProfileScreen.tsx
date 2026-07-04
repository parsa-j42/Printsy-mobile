import * as React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Skeleton } from "@/components/ui/skeleton";
import { Tabs } from "@/components/ui/tabs";
import { AvatarBlob } from "@/components/printsy/avatar-blob";
import { EmptyState } from "@/components/printsy/empty-state";
import { ModelCard } from "@/components/printsy/model-card";
import { ReviewCard } from "@/components/printsy/review-card";
import type { RootStackParamList } from "@/navigation/types";
import { CURRENT_USER } from "@/shared/data/users";
import { useModels, useProfile } from "@/shared/hooks/printsy";
import { palette } from "@/shared/theme/tokens";
import type { Review } from "@/shared/types";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1 items-center gap-0.5 rounded-lg bg-card py-3" style={shadow}>
      <Text className="font-display-bold text-h2 text-foreground">{value}</Text>
      <Text className="font-sans text-small text-muted-foreground">{label}</Text>
    </View>
  );
}

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  // Shared by the Profile stack route ({ id }) and the ProfileTab tab route (no params).
  const route = useRoute<RouteProp<RootStackParamList, "Profile">>();
  const id = route.params?.id ?? CURRENT_USER.id;

  const { data: profile, loading, error } = useProfile(id);
  const { data: allModels } = useModels();
  const [tab, setTab] = React.useState("buyer");

  if (loading || (!profile && !error)) {
    return (
      <SafeAreaView className="flex-1 items-center gap-3 bg-background p-5" edges={["top"]}>
        <Skeleton className="size-24 rounded-pill" />
        <Skeleton className="h-6 w-40" />
      </SafeAreaView>
    );
  }

  if (error || !profile) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-3 bg-background p-8" edges={["top"]}>
        <Feather name="wifi-off" size={32} color={palette.muted} />
        <Text className="font-display-bold text-h2 text-foreground">Could not load</Text>
        <Text className="font-sans text-body text-muted-foreground">Check your connection and try again.</Text>
      </SafeAreaView>
    );
  }

  const { user, reviews } = profile;
  const buyerReviews = reviews.filter((r: Review) => r.role === "as_buyer");
  const makerReviews = reviews.filter((r: Review) => r.role === "as_maker");
  const designs = (allModels ?? []).filter((m) => m.creator.id === user.id);
  const shown = tab === "buyer" ? buyerReviews : makerReviews;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {navigation.canGoBack() && (
          <View className="px-5 pt-2">
            <Pressable
              onPress={() => navigation.goBack()}
              className="size-10 items-center justify-center rounded-pill border border-border bg-card"
              accessibilityLabel="Go back"
            >
              <Feather name="chevron-left" size={24} color={palette.ink} />
            </Pressable>
          </View>
        )}

        <View className="items-center gap-2 px-5 pt-3">
          <AvatarBlob seed={user.seed} size={96} />
          <Text className="font-display-bold text-h1 text-foreground">{user.name}</Text>
          <Text className="font-sans text-small text-muted-foreground">
            {user.city} · Joined {user.joinedYear}
          </Text>
          <Text className="max-w-sm text-center font-sans text-body text-muted-foreground">{user.blurb}</Text>
        </View>

        <View className="flex-row gap-3 px-5 pt-5">
          <Stat value={String(user.stats.ordersPlaced)} label="Orders" />
          {user.isMaker && <Stat value={String(user.stats.printsMade)} label="Prints made" />}
          <Stat
            value={(user.isMaker ? user.stats.makerRating : user.stats.buyerRating).toFixed(1)}
            label="Rating"
          />
        </View>

        {user.isMaker && designs.length > 0 && (
          <View className="gap-3 pt-6">
            <Text className="px-5 font-sans-semibold text-h3 text-foreground">
              Designs by {user.name.split(" ")[0]}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 px-5">
              {designs.map((m) => (
                <View key={m.id} className="w-36">
                  <ModelCard model={m} />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        <View className="gap-3 px-5 pt-6">
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { value: "buyer", label: `As buyer (${buyerReviews.length})` },
              { value: "maker", label: `As maker (${makerReviews.length})` },
            ]}
          />
          {shown.length > 0 ? (
            shown.map((r: Review) => <ReviewCard key={r.id} review={r} />)
          ) : (
            <EmptyState
              icon="message-square"
              title={tab === "buyer" ? "No buyer reviews yet" : "No maker reviews yet"}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const shadow = {
  shadowColor: "#2B2233",
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
} as const;
