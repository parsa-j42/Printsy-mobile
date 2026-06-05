import * as React from "react";
import { ScrollView, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import {
  BottomSheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Tabs } from "@/components/ui/tabs";
import { AvatarBlob } from "@/components/printsy/avatar-blob";
import { EmptyState } from "@/components/printsy/empty-state";
import { IllustratedThumb } from "@/components/printsy/illustrated-thumb";
import { DistancePill, TurnaroundPill } from "@/components/printsy/meta-pill";
import { PriceTag } from "@/components/printsy/price-tag";
import { RatingStars } from "@/components/printsy/rating-stars";
import { SmartImage } from "@/components/printsy/smart-image";
import { money } from "@/shared/lib/format";
import { palette } from "@/shared/theme/tokens";

const CHIPS = ["All", "Toys", "Home", "Gifts", "Cosplay", "Gadgets"];
const SEEDS = ["ada", "milo", "priya", "theo", "nova", "kai", "luna", "ren"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-3">
      <Text className="font-display-bold text-h2 text-foreground">{title}</Text>
      {children}
    </View>
  );
}

// Mobile mirror of the web /design page. Used to eyeball the shared primitives on native.
export function DesignScreen() {
  const [size, setSize] = React.useState(60);
  const [chip, setChip] = React.useState("All");
  const [tab, setTab] = React.useState("buyer");
  const [sheetOpen, setSheetOpen] = React.useState(false);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <ScrollView contentContainerClassName="gap-9 px-5 py-6" showsVerticalScrollIndicator={false}>
        <View className="gap-2">
          <Badge variant="primary">Design system</Badge>
          <Text className="font-display-bold text-display text-foreground">Warm Coral & Cream</Text>
          <Text className="font-sans text-body text-muted-foreground">
            The shared visual language. Both apps render these same components.
          </Text>
        </View>

        <Section title="Buttons">
          <View className="flex-row flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="destructive">Destructive</Button>
          </View>
          <View className="flex-row flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button
              size="lg"
              leftIcon={<Feather name="send" size={18} color={palette.white} />}
            >
              With icon
            </Button>
          </View>
        </Section>

        <Section title="Badges">
          <View className="flex-row flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="accent">In escrow</Badge>
            <Badge variant="success">Accepted</Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="solid">Solid</Badge>
          </View>
        </Section>

        <Section title="Chips">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
            {CHIPS.map((c) => (
              <Chip key={c} selected={chip === c} onPress={() => setChip(c)}>
                {c}
              </Chip>
            ))}
          </ScrollView>
        </Section>

        <Section title="Avatars (abstract, seed-driven)">
          <View className="flex-row flex-wrap gap-3">
            {SEEDS.map((s) => (
              <AvatarBlob key={s} seed={s} size={56} />
            ))}
          </View>
        </Section>

        <Section title="Illustrated thumbnails">
          <View className="flex-row flex-wrap gap-3">
            {SEEDS.map((s) => (
              <View key={s} className="h-20 w-20 overflow-hidden rounded-lg">
                <IllustratedThumb seed={s} />
              </View>
            ))}
          </View>
        </Section>

        <Section title="SmartImage (photo with fallback)">
          <View className="flex-row gap-3">
            <View className="h-28 flex-1 overflow-hidden rounded-lg">
              <SmartImage
                seed="planter"
                alt="Sample"
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=640&q=80"
              />
            </View>
            <View className="h-28 flex-1 overflow-hidden rounded-lg">
              <SmartImage seed="broken" alt="Falls back" src="https://images.unsplash.com/nope" />
            </View>
          </View>
        </Section>

        <Section title="Card with metadata">
          <Card className="p-5">
            <View className="flex-row items-center gap-3">
              <AvatarBlob seed="maker-1" size={44} />
              <View>
                <CardTitle>Maya&apos;s Print Studio</CardTitle>
                <CardDescription>Friendly maker, 2 streets over</CardDescription>
              </View>
            </View>
            <View className="mt-4 flex-row flex-wrap items-center gap-4">
              <RatingStars rating={4.9} count={128} />
              <DistancePill km={1.2} />
              <TurnaroundPill hours={36} />
              <PriceTag value={money(24)} approx />
            </View>
          </Card>
        </Section>

        <Section title="Tabs">
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { value: "buyer", label: "As buyer" },
              { value: "maker", label: "As maker" },
            ]}
          />
        </Section>

        <Section title="Slider">
          <View className="gap-2">
            <View className="flex-row justify-between">
              <Text className="font-sans text-small text-muted-foreground">Size</Text>
              <Text className="font-sans-semibold text-small text-foreground">{Math.round(size)}%</Text>
            </View>
            <Slider value={size} onValueChange={setSize} min={20} max={120} />
          </View>
        </Section>

        <Section title="Sheet">
          <Button variant="outline" onPress={() => setSheetOpen(true)}>
            Open bottom sheet
          </Button>
        </Section>

        <Section title="Skeletons">
          <View className="flex-row gap-3">
            <Skeleton className="size-14 rounded-pill" />
            <View className="flex-1 gap-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
            </View>
          </View>
        </Section>

        <Section title="Empty state">
          <Card>
            <EmptyState
              icon="inbox"
              title="No orders yet"
              description="When you ask a maker to print something, it will show up here."
              action={<Button>Explore designs</Button>}
            />
          </Card>
        </Section>
      </ScrollView>

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        <SheetHeader>
          <SheetTitle>Send a print request</SheetTitle>
          <SheetDescription>Maya usually replies within a couple of hours.</SheetDescription>
        </SheetHeader>
        <Button
          className="mt-2"
          leftIcon={<Feather name="send" size={18} color={palette.white} />}
          onPress={() => setSheetOpen(false)}
        >
          Send request
        </Button>
      </BottomSheet>
    </SafeAreaView>
  );
}
