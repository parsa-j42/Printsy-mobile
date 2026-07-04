import * as React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AvatarBlob } from "@/components/printsy/avatar-blob";
import { OrderTimeline } from "@/components/printsy/order-timeline";
import { SmartImage } from "@/components/printsy/smart-image";
import type { RootStackParamList } from "@/navigation/types";
import { formatMoney } from "@/shared/lib/format";
import { statusDescription, statusLabel, statusVariant } from "@/shared/lib/orders";
import { serviceFee, totalWithFee } from "@/shared/lib/pricing";
import { useOrder } from "@/shared/hooks/printsy";
import { palette } from "@/shared/theme/tokens";

function PriceRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className={strong ? "font-sans-semibold text-body text-foreground" : "font-sans text-body text-muted-foreground"}>
        {label}
      </Text>
      <Text className={strong ? "font-display-bold text-h3 text-foreground" : "font-sans text-body text-foreground"}>
        {value}
      </Text>
    </View>
  );
}

export function OrderDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, "OrderDetail">>();
  const { data: order, loading, error } = useOrder(params.id);

  if (loading || (!order && !error)) {
    return (
      <View className="flex-1 bg-background p-5">
        <Skeleton className="h-24 w-full rounded-lg" />
      </View>
    );
  }

  if (error || !order) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-background p-8">
        <Feather name="wifi-off" size={32} color={palette.muted} />
        <Text className="font-display-bold text-h2 text-foreground">Could not load</Text>
        <Text className="font-sans text-body text-muted-foreground">Check your connection and try again.</Text>
      </View>
    );
  }

  const showHandoff = order.handoff && order.status !== "completed" && order.status !== "rejected";
  const escrowActive =
    order.status === "in_escrow" || order.status === "printing" || order.status === "ready_for_handoff";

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
        <Text className="font-display-bold text-h2 text-foreground">Order details</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120, gap: 20 }}>
        <View className="flex-row items-center gap-3 rounded-lg border border-border bg-card p-3">
          <View className="size-16 overflow-hidden rounded-md">
            <SmartImage src={order.model.imageUrl} seed={order.model.seed} alt={order.model.title} />
          </View>
          <View className="flex-1 gap-1">
            <Text className="font-sans-semibold text-body text-foreground">{order.model.title}</Text>
            <View className="flex-row items-center gap-1.5">
              <AvatarBlob seed={order.maker.seed} size={18} />
              <Text className="font-sans text-small text-muted-foreground">{order.maker.name}</Text>
            </View>
          </View>
        </View>

        <View className="gap-2 rounded-lg bg-primary-wash p-4">
          <Badge variant={statusVariant(order.status)} size="md">
            {statusLabel(order.status)}
          </Badge>
          <Text className="font-sans text-body text-foreground">{statusDescription(order.status)}</Text>
        </View>

        {showHandoff && (
          <Button
            size="lg"
            className="w-full"
            leftIcon={<Feather name="map-pin" size={18} color={palette.white} />}
            onPress={() => navigation.navigate("Handoff", { orderId: order.id })}
          >
            View where to meet
          </Button>
        )}

        <View className="gap-3">
          <Text className="font-sans-semibold text-h3 text-foreground">Progress</Text>
          <OrderTimeline timeline={order.timeline} />
        </View>

        <View className="gap-3 rounded-lg border border-border bg-card p-4">
          <Text className="font-sans-semibold text-h3 text-foreground">Payment</Text>
          <PriceRow label="Print" value={formatMoney(order.price)} />
          <PriceRow label="Service fee" value={formatMoney(serviceFee(order.price))} />
          <View className="my-1 h-px bg-border" />
          <PriceRow label="Total" value={formatMoney(totalWithFee(order.price))} strong />
          {escrowActive && (
            <View className="mt-1 flex-row items-start gap-2 rounded-md bg-accent-wash p-3">
              <Ionicons name="lock-closed" size={16} color={palette.mintDark} />
              <Text className="flex-1 font-sans text-small text-foreground">
                Held safely in escrow. It is released to {order.maker.name.split(" ")[0]} only after you
                confirm pickup.
              </Text>
            </View>
          )}
        </View>

        {order.status === "completed" && (
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            leftIcon={<Ionicons name="star-outline" size={18} color={palette.ink} />}
          >
            Leave a review
          </Button>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
