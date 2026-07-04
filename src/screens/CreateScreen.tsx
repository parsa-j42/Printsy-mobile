import * as React from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { AiGenerating } from "@/components/printsy/ai-generating";
import { IllustratedThumb } from "@/components/printsy/illustrated-thumb";
import { cn } from "@/lib/utils";
import type { RootStackParamList } from "@/navigation/types";
import { printsy } from "@/shared/data/api/client";
import { PROMPT_IDEAS } from "@/shared/data/customize";
import { palette } from "@/shared/theme/tokens";
import type { Model } from "@/shared/types";

type Stage = "idle" | "thinking" | "result";

export function CreateScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [stage, setStage] = React.useState<Stage>("idle");
  const [prompt, setPrompt] = React.useState("");
  const [model, setModel] = React.useState<Model | null>(null);
  const [promptFocused, setPromptFocused] = React.useState(false);

  async function generate() {
    if (!prompt.trim()) return;
    setStage("thinking");
    const result = await printsy.generateDesign(prompt);
    setModel(result.model);
    setStage("result");
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120, gap: 20 }} keyboardShouldPersistTaps="handled">
        <View className="gap-1">
          <Text className="font-sans-semibold text-small text-brand-coralPressed">Create</Text>
          <Text className="font-display-bold text-h1 text-foreground">Make something one of a kind</Text>
        </View>

        {stage === "idle" && (
          <>
            <View
              className={cn(
                "gap-3 rounded-2xl border bg-card p-4",
                promptFocused ? "border-primary" : "border-border",
              )}
            >
              <TextInput
                value={prompt}
                onChangeText={setPrompt}
                onFocus={() => setPromptFocused(true)}
                onBlur={() => setPromptFocused(false)}
                placeholder="Describe what you want to print. For example, a tiny dragon holding a heart."
                placeholderTextColor={palette.muted}
                multiline
                className="min-h-24 font-sans text-body text-foreground"
                textAlignVertical="top"
              />
              <Button
                size="lg"
                className="w-full"
                disabled={!prompt.trim()}
                leftIcon={<Feather name="zap" size={18} color={palette.white} />}
                onPress={generate}
              >
                Generate my design
              </Button>
            </View>

            <View className="gap-2">
              <Text className="font-sans-medium text-small text-muted-foreground">Need a spark? Try one of these</Text>
              <View className="gap-2">
                {PROMPT_IDEAS.map((idea) => (
                  <Chip key={idea} className="self-start" onPress={() => setPrompt(idea)}>
                    {idea}
                  </Chip>
                ))}
              </View>
            </View>

            <Pressable
              onPress={() => navigation.navigate("Upload")}
              className="flex-row items-center gap-3 rounded-lg border border-border bg-card p-4"
            >
              <View className="size-10 items-center justify-center rounded-md bg-primary-wash">
                <Feather name="upload-cloud" size={20} color={palette.coral} />
              </View>
              <View className="flex-1">
                <Text className="font-sans-semibold text-body text-foreground">Already have a design?</Text>
                <Text className="font-sans text-small text-muted-foreground">Upload a file or a photo instead.</Text>
              </View>
            </Pressable>
          </>
        )}

        {stage === "thinking" && <AiGenerating />}

        {stage === "result" && model && (
          <>
            <View className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <IllustratedThumb seed={model.seed} />
            </View>
            <View className="gap-1">
              <View className="flex-row items-center gap-1.5">
                <Ionicons name="sparkles" size={14} color={palette.coralPressed} />
                <Text className="font-sans-semibold text-small text-brand-coralPressed">Fresh from your idea</Text>
              </View>
              <Text className="font-display-bold text-h1 text-foreground">{model.title}</Text>
              <Text className="font-sans text-body text-muted-foreground">{model.blurb}</Text>
            </View>
            <Button
              size="lg"
              className="w-full"
              leftIcon={<Ionicons name="sparkles" size={18} color={palette.white} />}
              onPress={() => navigation.navigate("Customize", { id: model.id })}
            >
              Tweak it your way
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full"
              leftIcon={<Feather name="map-pin" size={18} color={palette.ink} />}
              onPress={() => navigation.navigate("FindPrinter", { modelId: model.id })}
            >
              Find someone to print it
            </Button>
            <Button variant="ghost" className="w-full" onPress={() => setStage("idle")}>
              Try another idea
            </Button>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
