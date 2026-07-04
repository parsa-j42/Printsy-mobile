import * as React from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Tabs } from "@/components/ui/tabs";
import { CommentItem } from "@/components/printsy/comment-item";
import { EmptyState } from "@/components/printsy/empty-state";
import { cn } from "@/lib/utils";
import type { RootStackParamList } from "@/navigation/types";
import { printsy } from "@/shared/data/api/client";
import { useDiscussion, useModel } from "@/shared/hooks/printsy";
import { palette } from "@/shared/theme/tokens";
import type { DiscussionComment, DiscussionKind } from "@/shared/types";

type Filter = "all" | "question" | "made_this";

export function DiscussionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, "Discussions">>();
  const { data: model } = useModel(params.modelId);
  const { data: comments, loading, error, reload } = useDiscussion(params.modelId);

  const [filter, setFilter] = React.useState<Filter>("all");
  const [draft, setDraft] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [composerFocused, setComposerFocused] = React.useState(false);

  async function send() {
    if (!draft.trim()) return;
    setSending(true);
    await printsy.addComment(params.modelId, draft.trim());
    setDraft("");
    setSending(false);
    reload();
  }

  const visible = (comments ?? []).filter((c) => filter === "all" || c.kind === (filter as DiscussionKind));

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="gap-3 border-b border-border px-4 pb-3 pt-2">
        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={() => navigation.goBack()}
            className="size-10 items-center justify-center rounded-pill border border-border bg-card"
            accessibilityLabel="Go back"
          >
            <Feather name="chevron-left" size={24} color={palette.ink} />
          </Pressable>
          <View>
            <Text className="font-display-bold text-h2 text-foreground">Questions and prints</Text>
            {model ? <Text className="font-sans text-small text-muted-foreground">{model.title}</Text> : null}
          </View>
        </View>
        <Tabs
          value={filter}
          onChange={(v) => setFilter(v as Filter)}
          items={[
            { value: "all", label: "All" },
            { value: "question", label: "Questions" },
            { value: "made_this", label: "Prints" },
          ]}
        />
      </View>

      <View className="flex-1 px-4">
        {error ? (
          <EmptyState
            icon="wifi-off"
            title="Could not load"
            description="Pull down to try again."
          />
        ) : (
          <FlashList
            data={visible}
            keyExtractor={(item: DiscussionComment) => item.id}
            renderItem={({ item }) => <CommentItem comment={item} />}
            contentContainerStyle={{ paddingBottom: 24 }}
            keyboardDismissMode="on-drag"
            refreshing={loading && !!comments}
            onRefresh={reload}
            ListEmptyComponent={
              <EmptyState
                icon="message-circle"
                title="Start the conversation"
                description="Ask a question or share a print you made from this design."
              />
            }
          />
        )}
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View className="flex-row items-center gap-2 border-t border-border bg-card px-4 py-3">
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onFocus={() => setComposerFocused(true)}
            onBlur={() => setComposerFocused(false)}
            placeholder="Ask a question or share a print..."
            placeholderTextColor={palette.muted}
            className={cn(
              "h-12 flex-1 rounded-pill border bg-background px-4 font-sans text-body text-foreground",
              composerFocused ? "border-primary" : "border-border",
            )}
            onSubmitEditing={send}
          />
          <Pressable
            onPress={send}
            disabled={!draft.trim() || sending}
            className={`size-12 items-center justify-center rounded-pill ${draft.trim() ? "bg-primary" : "bg-muted"}`}
            accessibilityLabel="Send"
          >
            <Ionicons name="paper-plane" size={20} color={draft.trim() ? palette.white : palette.muted} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
