import * as React from "react";
import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";

import { cn } from "@/lib/utils";
import { IllustratedThumb } from "./illustrated-thumb";

interface SmartImageProps {
  src?: string | null;
  seed: string;
  alt: string;
  className?: string;
}

// Single image entry point for the app (expo-image). Handles disk/memory caching and a
// fade-in, and falls back to on-brand illustrated art when the URL is missing or fails.
// The parent sets dimensions via className; the image fills it.
export function SmartImage({ src, seed, alt, className }: SmartImageProps) {
  const [errored, setErrored] = React.useState(false);

  if (!src || errored) {
    return (
      <View className={cn("overflow-hidden", className)}>
        <IllustratedThumb seed={seed} />
      </View>
    );
  }

  return (
    <View className={cn("overflow-hidden bg-muted", className)}>
      <Image
        source={src}
        accessibilityLabel={alt}
        onError={() => setErrored(true)}
        contentFit="cover"
        transition={300}
        cachePolicy="memory-disk"
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}
