import * as React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AvatarBlob } from "@/components/printsy/avatar-blob";
import { MapPanel } from "@/components/printsy/map-panel";
import type { RootStackParamList } from "@/navigation/types";
import { printsy } from "@/shared/data/api/client";
import { HOME_LOCATION } from "@/shared/data/geo";
import { useOrder } from "@/shared/hooks/printsy";
import { palette } from "@/shared/theme/tokens";

export function HandoffScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, "Handoff">>();
  const { data: order, loading } = useOrder(params.orderId);
  const [completing, setCompleting] = React.useState(false);

  if (loading || !order || !order.handoff) {
    return (
      <View className="flex-1 bg-background">
        <Skeleton className="h-56 w-full" />
        <View className="gap-3 p-5">
          <Skeleton className="h-7 w-2/3" />
          <Skeleton className="h-32 w-full rounded-lg" />
        </View>
      </View>
    );
  }

  const { handoff, maker } = order;
  const firstName = maker.name.split(" ")[0];

  async function pickedUp() {
    setCompleting(true);
    await printsy.setOrderStatus(order!.id, "completed");
    navigation.navigate("OrderDetail", { id: order!.id });
  }

  return (
    <View className="flex-1 bg-background">
      <View className="h-56 w-full">
        <MapPanel home={HOME_LOCATION} pin={handoff.location} zoom={15} className="h-full w-full" />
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

      <ScrollView contentContainerStyle={{ paddingBottom: 120, padding: 20, gap: 20 }} keyboardDismissMode="on-drag">
        <View className="gap-1">
          <Text className="font-display-bold text-h1 text-foreground">Meet in a public place</Text>
          <Text className="font-sans text-body text-muted-foreground">
            Pick up your print from {firstName} somewhere busy and public. Here is a suggested spot.
          </Text>
        </View>

        <View className="gap-3 rounded-lg border border-border bg-card p-4">
          <View className="flex-row items-start gap-3">
            <View className="size-9 items-center justify-center rounded-md bg-primary-wash">
              <Feather name="map-pin" size={18} color={palette.coral} />
            </View>
            <View>
              <Text className="font-sans-semibold text-body text-foreground">{handoff.placeName}</Text>
              <Text className="font-sans text-small text-muted-foreground">{handoff.address}</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-3">
            <View className="size-9 items-center justify-center rounded-md bg-primary-wash">
              <Feather name="clock" size={18} color={palette.coral} />
            </View>
            <Text className="font-sans-semibold text-body text-foreground">{handoff.window}</Text>
          </View>
        </View>

        <View className="flex-row items-start gap-3 rounded-lg bg-accent-wash p-4">
          <Ionicons name="shield-checkmark" size={20} color={palette.mintDark} />
          <Text className="flex-1 font-sans text-small text-foreground">
            Your payment stays held until you confirm pickup, so both of you are covered. Meet in
            daylight, somewhere public, and bring a friend if you like.
          </Text>
        </View>

        <View className="flex-row items-center gap-3 rounded-lg border border-border bg-card p-4">
          <AvatarBlob seed={maker.seed} size={44} />
          <View className="flex-1">
            <Text className="font-sans text-small text-muted-foreground">Making your {order.model.title}</Text>
            <Text className="font-sans-semibold text-body text-foreground">{maker.name}</Text>
          </View>
        </View>

        <View className="gap-3">
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            leftIcon={<Feather name="message-circle" size={18} color={palette.ink} />}
          >
            {`Message ${firstName}`}
          </Button>
          <Button size="lg" className="w-full" onPress={pickedUp} disabled={completing}>
            {completing ? "Confirming..." : "I have picked it up"}
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}
