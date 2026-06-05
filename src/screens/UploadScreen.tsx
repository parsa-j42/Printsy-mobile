import * as React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { IllustratedThumb } from "@/components/printsy/illustrated-thumb";
import type { RootStackParamList } from "@/navigation/types";
import { printsy } from "@/shared/data/api/client";
import { materialsSummary } from "@/shared/lib/translate";
import { palette } from "@/shared/theme/tokens";
import type { Model } from "@/shared/types";

type Stage = "idle" | "uploading" | "ready";

export function UploadScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [stage, setStage] = React.useState<Stage>("idle");
  const [model, setModel] = React.useState<Model | null>(null);

  async function upload(name: string) {
    setStage("uploading");
    const created = await printsy.uploadDesign(name);
    setModel(created);
    setStage("ready");
  }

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
        <Text className="font-display-bold text-h1 text-foreground">Upload your own</Text>
      </View>

      <View className="gap-5 p-5">
        {stage === "idle" && (
          <>
            <Pressable
              onPress={() => upload("my-design.stl")}
              className="items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-card px-6 py-14 active:border-primary"
            >
              <View className="size-16 items-center justify-center rounded-2xl bg-primary-wash">
                <Feather name="upload-cloud" size={32} color={palette.coral} />
              </View>
              <Text className="font-display text-h3 text-foreground">Tap to choose a file</Text>
              <Text className="max-w-xs text-center font-sans text-small text-muted-foreground">
                A 3D file or even a photo works. We will turn it into something printable and
                explain it in plain English.
              </Text>
            </Pressable>
            <Button variant="ghost" onPress={() => upload("my-keychain.stl")}>
              Use a sample instead
            </Button>
          </>
        )}

        {stage === "uploading" && (
          <View className="items-center gap-4 py-16">
            <ActivityIndicator size="large" color={palette.coral} />
            <Text className="font-display-bold text-h2 text-foreground">Reading your design...</Text>
            <Text className="font-sans text-body text-muted-foreground">Checking the size and what it needs.</Text>
          </View>
        )}

        {stage === "ready" && model && (
          <>
            <View className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <IllustratedThumb seed={model.seed} />
            </View>
            <View className="gap-1">
              <Text className="font-sans-semibold text-small text-brand-mintDark">Ready to print</Text>
              <Text className="font-display-bold text-h1 text-foreground">{model.title}</Text>
              <Text className="font-sans text-body text-muted-foreground">
                About {model.sizeAnalogy}. Best made in {materialsSummary(model.materials)}.
              </Text>
            </View>
            <Button
              size="lg"
              className="w-full"
              leftIcon={<Feather name="map-pin" size={18} color={palette.white} />}
              onPress={() => navigation.navigate("FindPrinter", { modelId: model.id })}
            >
              Find someone to print this near me
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full"
              leftIcon={<Feather name="sliders" size={18} color={palette.ink} />}
              onPress={() => navigation.navigate("Customize", { id: model.id })}
            >
              Customize it first
            </Button>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
