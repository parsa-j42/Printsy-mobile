import * as React from "react";
import { Text, View } from "react-native";

import { formatTimeAgo } from "@/shared/lib/format";
import type { Review } from "@/shared/types";
import { AvatarBlob } from "./avatar-blob";
import { RatingStars } from "./rating-stars";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <View className="gap-2 border-b border-border py-4">
      <View className="flex-row items-center gap-3">
        <AvatarBlob seed={review.authorSeed} size={36} />
        <View className="flex-1">
          <Text className="font-sans-semibold text-body text-foreground">{review.authorName}</Text>
          {review.context ? (
            <Text className="font-sans text-small text-muted-foreground">on {review.context}</Text>
          ) : null}
        </View>
        <RatingStars rating={review.rating} showCount={false} />
      </View>
      <Text className="font-sans text-body text-foreground">{review.text}</Text>
      <Text className="font-sans text-small text-muted-foreground">{formatTimeAgo(review.createdAt)}</Text>
    </View>
  );
}
