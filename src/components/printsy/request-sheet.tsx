import * as React from "react";
import { ActivityIndicator, Text, TextInput, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Button } from "@/components/ui/button";
import { BottomSheet, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { AvatarBlob } from "@/components/printsy/avatar-blob";
import { successTap } from "@/lib/haptics";
import type { RootStackParamList } from "@/navigation/types";
import { printsy } from "@/shared/data/api/client";
import { formatMoney } from "@/shared/lib/format";
import type { RankedOwner } from "@/shared/lib/ranking";
import { palette } from "@/shared/theme/tokens";
import type { Model, Order } from "@/shared/types";

type Step = "confirm" | "sending" | "waiting" | "accepted" | "declined";

interface RequestSheetProps {
  open: boolean;
  onClose: () => void;
  model: Model;
  ranked: RankedOwner | null;
}

// Native version of the request lifecycle: confirm, send, wait, accepted or declined. The
// maker response is mocked, auto-accepting after a beat with a demo path to the decline.
export function RequestSheet({ open, onClose, model, ranked }: RequestSheetProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [step, setStep] = React.useState<Step>("confirm");
  const [message, setMessage] = React.useState("");
  const [order, setOrder] = React.useState<Order | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    if (open) {
      setStep("confirm");
      setMessage("");
      setOrder(null);
    }
  }, [open]);

  // Separate from the effect above so the timer is also cleared when the sheet
  // unmounts entirely, not just when `open` flips.
  React.useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const owner = ranked?.owner;

  async function send() {
    if (!owner) return;
    setStep("sending");
    const created = await printsy.createRequest({ modelId: model.id, ownerId: owner.id, message });
    setOrder(created);
    setStep("waiting");
    timer.current = setTimeout(() => resolve("accepted", created), 2100);
  }

  async function resolve(outcome: "accepted" | "declined", current = order) {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    if (!current) return;
    await printsy.setOrderStatus(current.id, outcome === "accepted" ? "accepted" : "rejected");
    setStep(outcome);
    if (outcome === "accepted") successTap();
  }

  function goToHandoff() {
    if (!order) return;
    onClose();
    navigation.navigate("Handoff", { orderId: order.id });
  }

  if (!owner || !ranked) return null;
  const price = { amount: ranked.priceCents, currency: "USD" as const };
  const firstName = owner.name.split(" ")[0];

  return (
    <BottomSheet open={open} onClose={onClose}>
      {step === "confirm" && (
        <View className="gap-4">
          <SheetHeader>
            <SheetTitle>Ask {firstName} to print this</SheetTitle>
            <SheetDescription>
              {firstName} usually replies within{" "}
              {owner.responseTimeHours <= 1 ? "an hour" : `${owner.responseTimeHours} hours`}.
            </SheetDescription>
          </SheetHeader>

          <View className="flex-row items-center gap-3 rounded-lg bg-muted/50 p-3">
            <AvatarBlob seed={owner.seed} size={44} />
            <View className="flex-1">
              <Text className="font-sans-semibold text-body text-foreground">{model.title}</Text>
              <Text className="font-sans text-small text-muted-foreground">for {owner.name}</Text>
            </View>
            <Text className="font-display-bold text-h3 text-foreground">~{formatMoney(price)}</Text>
          </View>

          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder={`Add a note for ${firstName} (color, size, timing)...`}
            placeholderTextColor={palette.muted}
            multiline
            className="min-h-20 rounded-md border border-border bg-card p-3 font-sans text-body text-foreground"
            textAlignVertical="top"
          />

          <Button size="lg" className="w-full" onPress={send}>
            Send request
          </Button>
          <Text className="text-center font-sans text-small text-muted-foreground">
            No payment yet. You only pay once {firstName} accepts, held safely until you meet.
          </Text>
        </View>
      )}

      {(step === "sending" || step === "waiting") && (
        <View className="items-center gap-4 py-8">
          <ActivityIndicator size="large" color={palette.coral} />
          <View className="items-center gap-1">
            <Text className="font-display-bold text-h2 text-foreground">
              {step === "sending" ? "Sending your request..." : `Waiting for ${firstName}`}
            </Text>
            <Text className="text-center font-sans text-body text-muted-foreground">
              {step === "sending" ? "Just a moment." : "We will let you know the second they reply."}
            </Text>
          </View>
          {step === "waiting" && (
            <Text
              onPress={() => resolve("declined")}
              className="font-sans-medium text-small text-muted-foreground underline"
            >
              See the declined response (demo)
            </Text>
          )}
        </View>
      )}

      {step === "accepted" && (
        <View className="items-center gap-4 py-6">
          <Ionicons name="checkmark-circle" size={52} color={palette.mint} />
          <View className="items-center gap-1">
            <Text className="font-display-bold text-h2 text-foreground">{firstName} said yes!</Text>
            <Text className="text-center font-sans text-body text-muted-foreground">
              Your payment is held safely until you have your print. Now pick a spot to meet.
            </Text>
          </View>
          <Button
            size="lg"
            className="w-full"
            leftIcon={<Feather name="map-pin" size={18} color={palette.white} />}
            onPress={goToHandoff}
          >
            See where to meet
          </Button>
        </View>
      )}

      {step === "declined" && (
        <View className="items-center gap-4 py-6">
          <Ionicons name="close-circle" size={52} color={palette.muted} />
          <View className="items-center gap-1">
            <Text className="font-display-bold text-h2 text-foreground">
              {firstName} can&apos;t take it on
            </Text>
            <Text className="text-center font-sans text-body text-muted-foreground">
              No worries, lots of makers nearby can. Try the next best match.
            </Text>
          </View>
          <Button size="lg" variant="outline" className="w-full" onPress={onClose}>
            Choose another maker
          </Button>
        </View>
      )}
    </BottomSheet>
  );
}
