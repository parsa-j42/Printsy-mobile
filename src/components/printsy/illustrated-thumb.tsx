import * as React from "react";
import { View } from "react-native";
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";

import { cn } from "@/lib/utils";
import { pickAngle, pickGradient, pickShape } from "@/shared/lib/visuals";

interface IllustratedThumbProps {
  seed: string;
  className?: string;
}

// On-brand placeholder art (react-native-svg), the graceful fallback for missing product
// photos. Fills its parent. Mirrors the web IllustratedThumb so a model looks the same on
// both platforms.
export function IllustratedThumb({ seed, className }: IllustratedThumbProps) {
  const [from, to] = pickGradient(seed);
  const shape = pickShape(seed);
  const angle = pickAngle(seed);
  const gid = React.useId();

  const rad = (angle * Math.PI) / 180;
  const x2 = Math.round((0.5 + Math.cos(rad) / 2) * 100) / 100;
  const y2 = Math.round((0.5 + Math.sin(rad) / 2) * 100) / 100;

  return (
    <View className={cn("h-full w-full", className)}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id={gid} x1="0" y1="0" x2={String(x2)} y2={String(y2)}>
            <Stop offset="0" stopColor={from} />
            <Stop offset="1" stopColor={to} />
          </LinearGradient>
        </Defs>
        <Rect width="100" height="100" fill={`url(#${gid})`} />

        <Circle cx="74" cy="26" r="30" fill="#FFFFFF" opacity={0.14} />
        <Circle cx="20" cy="84" r="22" fill="#FFFFFF" opacity={0.1} />

        <G transform="translate(50, 52)">
          {shape === "squircle" && (
            <Rect x="-20" y="-20" width="40" height="40" rx="13" fill="#FFFFFF" opacity={0.85} />
          )}
          {shape === "circle" && <Circle r="20" fill="#FFFFFF" opacity={0.85} />}
          {shape === "petal" && (
            <Path
              d="M0 -22 C 14 -14 14 14 0 22 C -14 14 -14 -14 0 -22 Z"
              fill="#FFFFFF"
              opacity={0.85}
            />
          )}
          {shape === "hex" && (
            <Path
              d="M0 -22 L19 -11 L19 11 L0 22 L-19 11 L-19 -11 Z"
              fill="#FFFFFF"
              opacity={0.85}
            />
          )}
          <Circle r="6.5" fill={from} />
        </G>
      </Svg>
    </View>
  );
}
