import * as React from "react";
import { Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { cn } from "@/lib/utils";
import { formatTimeAgo } from "@/shared/lib/format";
import { statusDescription } from "@/shared/lib/orders";
import { palette } from "@/shared/theme/tokens";
import type { OrderEvent } from "@/shared/types";

// Vertical escrow stepper matching the web: filled coral nodes for done steps, a connecting
// line, the latest step highlighted, future steps pending.
export function OrderTimeline({ timeline }: { timeline: OrderEvent[] }) {
  const lastDone = timeline.reduce((acc, e, i) => (e.at ? i : acc), -1);

  return (
    <View>
      {timeline.map((event, index) => {
        const done = event.at != null;
        const current = index === lastDone;
        const isLast = index === timeline.length - 1;
        const nextDone = timeline[index + 1]?.at != null;

        return (
          <View key={event.status} className="flex-row gap-3">
            <View className="items-center">
              <View
                className={cn(
                  "size-7 items-center justify-center rounded-pill border-2",
                  done ? "border-primary bg-primary" : "border-border bg-card",
                )}
              >
                {done && <Feather name="check" size={15} color={palette.white} />}
              </View>
              {!isLast && <View className={cn("w-0.5 flex-1", nextDone ? "bg-primary" : "bg-border")} />}
            </View>

            <View className={cn("pb-6", isLast && "pb-0")}>
              <Text className={cn("font-sans-semibold text-body", done ? "text-foreground" : "text-muted-foreground")}>
                {event.label}
              </Text>
              <Text className="font-sans text-small text-muted-foreground">
                {done ? formatTimeAgo(event.at!) : "Up next"}
              </Text>
              {current && (
                <Text className="mt-1 font-sans text-small text-muted-foreground">
                  {statusDescription(event.status)}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}
