import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { RankedOwner } from "@/shared/lib/ranking";
import { palette } from "@/shared/theme/tokens";
import { AvatarBlob } from "./avatar-blob";
import { DistancePill, TurnaroundPill } from "./meta-pill";
import { PriceTag } from "./price-tag";
import { RatingStars } from "./rating-stars";

interface OwnerCardProps {
  ranked: RankedOwner;
  best?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onRequest: () => void;
}

// Native counterpart of the web OwnerCard. Leads with the maker, then distance, turnaround,
// and suggested price. Top match gets a gentle cue.
export function OwnerCard({ ranked, best, selected, onSelect, onRequest }: OwnerCardProps) {
  const { owner, priceCents } = ranked;

  return (
    <Pressable
      onPress={onSelect}
      accessibilityLabel={`${owner.name}, ${owner.rating} stars`}
      className={cn(
        "gap-3 rounded-lg border bg-card p-4",
        selected ? "border-primary" : "border-border",
      )}
      style={shadow}
    >
      <View className="flex-row items-start gap-3">
        <AvatarBlob seed={owner.seed} size={48} />
        <View className="flex-1 gap-0.5">
          <View className="flex-row items-center gap-2">
            <Text className="font-display text-h3 text-foreground">{owner.name}</Text>
            {best && (
              <Badge variant="primary" size="sm">
                Best match
              </Badge>
            )}
          </View>
          <RatingStars rating={owner.rating} count={owner.ratingCount} />
        </View>
        <PriceTag value={{ amount: priceCents, currency: "USD" }} approx />
      </View>

      <Text className="font-sans text-small text-muted-foreground">{owner.blurb}</Text>

      <View className="flex-row flex-wrap items-center gap-x-4 gap-y-1">
        <DistancePill km={owner.distanceKm} />
        <TurnaroundPill hours={owner.turnaroundHours} />
      </View>

      {owner.badges.length > 0 && (
        <View className="flex-row flex-wrap gap-1.5">
          {owner.badges.map((b) => (
            <Badge key={b} size="sm">
              {b}
            </Badge>
          ))}
        </View>
      )}

      <Button
        className="w-full"
        leftIcon={<Ionicons name="paper-plane-outline" size={16} color={palette.white} />}
        onPress={onRequest}
      >
        {`Ask ${owner.name.split(" ")[0]} to print it`}
      </Button>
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
