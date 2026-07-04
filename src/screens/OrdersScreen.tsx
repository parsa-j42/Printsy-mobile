import * as React from "react";
import { Text, View } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { SafeAreaView } from "react-native-safe-area-context";

import { Skeleton } from "@/components/ui/skeleton";
import { Tabs } from "@/components/ui/tabs";
import { EmptyState } from "@/components/printsy/empty-state";
import { OrderCard } from "@/components/printsy/order-card";
import { useOrders } from "@/shared/hooks/printsy";
import { isActiveOrder } from "@/shared/lib/orders";
import type { Order } from "@/shared/types";

type Filter = "active" | "done";

export function OrdersScreen() {
  const { data: orders, loading, reload } = useOrders();
  const [filter, setFilter] = React.useState<Filter>("active");
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }, [reload]);

  const visible = (orders ?? []).filter((o) =>
    filter === "active" ? isActiveOrder(o.status) : !isActiveOrder(o.status),
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="gap-3 px-4 pb-2 pt-2">
        <Text className="font-display-bold text-h1 text-foreground">Your orders</Text>
        <Tabs
          value={filter}
          onChange={(v) => setFilter(v as Filter)}
          items={[
            { value: "active", label: "Active" },
            { value: "done", label: "Completed" },
          ]}
        />
      </View>

      <View className="flex-1 px-4 pt-2">
        {loading && !orders ? (
          <View className="gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-lg" />
            ))}
          </View>
        ) : (
          <FlashList
            data={visible}
            keyExtractor={(item: Order) => item.id}
            renderItem={({ item }) => (
              <View className="pb-3">
                <OrderCard order={item} />
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 120 }}
            refreshing={refreshing}
            onRefresh={onRefresh}
            ListEmptyComponent={
              <EmptyState
                icon="package"
                title={filter === "active" ? "No active orders" : "Nothing completed yet"}
                description={
                  filter === "active"
                    ? "When you ask a maker to print something, it shows up here."
                    : "Your finished prints will collect here."
                }
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
