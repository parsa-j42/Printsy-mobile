import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Badge } from "@/components/ui/badge";
import type { RootStackParamList } from "@/navigation/types";
import { formatMoney } from "@/shared/lib/format";
import { statusLabel, statusVariant } from "@/shared/lib/orders";
import type { Order } from "@/shared/types";
import { AvatarBlob } from "./avatar-blob";
import { SmartImage } from "./smart-image";

export function OrderCard({ order }: { order: Order }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable
      onPress={() => navigation.navigate("OrderDetail", { id: order.id })}
      accessibilityLabel={`${order.model.title}, ${statusLabel(order.status)}`}
      className="flex-row items-center gap-3 rounded-lg border border-border bg-card p-3 active:opacity-90"
      style={shadow}
    >
      <View className="size-16 overflow-hidden rounded-md">
        <SmartImage src={order.model.imageUrl} seed={order.model.seed} alt={order.model.title} />
      </View>
      <View className="flex-1 gap-1">
        <Text numberOfLines={1} className="font-sans-semibold text-body text-foreground">
          {order.model.title}
        </Text>
        <View className="flex-row items-center gap-1.5">
          <AvatarBlob seed={order.maker.seed} size={18} />
          <Text className="font-sans text-small text-muted-foreground">{order.maker.name}</Text>
        </View>
        <Badge variant={statusVariant(order.status)} size="sm" className="mt-0.5">
          {statusLabel(order.status)}
        </Badge>
      </View>
      <Text className="font-display-bold text-h3 text-foreground">{formatMoney(order.price)}</Text>
    </Pressable>
  );
}

const shadow = {
  shadowColor: "#2B2233",
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
} as const;
