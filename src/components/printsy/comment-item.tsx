import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Badge } from "@/components/ui/badge";
import { lightTap } from "@/lib/haptics";
import { formatTimeAgo } from "@/shared/lib/format";
import { palette } from "@/shared/theme/tokens";
import type { DiscussionComment } from "@/shared/types";
import { AvatarBlob } from "./avatar-blob";
import { IllustratedThumb } from "./illustrated-thumb";

function LikeButton({ count }: { count: number }) {
  const [liked, setLiked] = React.useState(false);
  return (
    <Pressable
      onPress={() => {
        lightTap();
        setLiked((v) => !v);
      }}
      className="flex-row items-center gap-1.5"
      hitSlop={8}
    >
      <Ionicons name={liked ? "heart" : "heart-outline"} size={16} color={liked ? palette.coral : palette.muted} />
      <Text className="font-sans-medium text-small text-muted-foreground">{count + (liked ? 1 : 0)}</Text>
    </Pressable>
  );
}

export function CommentItem({ comment }: { comment: DiscussionComment }) {
  return (
    <View className="gap-3 border-b border-border py-4">
      <View className="flex-row items-start gap-3">
        <AvatarBlob seed={comment.authorSeed} size={40} />
        <View className="flex-1 gap-1">
          <View className="flex-row flex-wrap items-center gap-2">
            <Text className="font-sans-semibold text-body text-foreground">{comment.authorName}</Text>
            {comment.kind === "question" && <Badge variant="warning" size="sm">Question</Badge>}
            {comment.kind === "made_this" && <Badge variant="accent" size="sm">Made this</Badge>}
            <Text className="font-sans text-small text-muted-foreground">
              {formatTimeAgo(comment.createdAt)}
            </Text>
          </View>
          <Text className="font-sans text-body text-foreground">{comment.text}</Text>

          {comment.kind === "made_this" && comment.attachmentSeed && (
            <View className="mt-1 aspect-[3/2] w-48 overflow-hidden rounded-lg">
              <IllustratedThumb seed={comment.attachmentSeed} />
            </View>
          )}

          <View className="mt-1">
            <LikeButton count={comment.likes} />
          </View>
        </View>
      </View>

      {comment.replies.length > 0 && (
        <View className="ml-12 gap-3 border-l-2 border-border pl-4">
          {comment.replies.map((reply) => (
            <View key={reply.id} className="flex-row items-start gap-2.5">
              <AvatarBlob seed={reply.authorSeed} size={28} />
              <View className="flex-1 gap-0.5">
                <View className="flex-row flex-wrap items-center gap-2">
                  <Text className="font-sans-semibold text-small text-foreground">{reply.authorName}</Text>
                  {reply.fromCreator && <Badge variant="primary" size="sm">Creator</Badge>}
                  <Text className="font-sans text-caption text-muted-foreground">
                    {formatTimeAgo(reply.createdAt)}
                  </Text>
                </View>
                <Text className="font-sans text-small text-foreground">{reply.text}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
