import * as React from "react";
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from "react-native-svg";

import { pickAccent, pickAngle, pickGradient, pickShape } from "@/shared/lib/visuals";

interface AvatarBlobProps {
  seed: string;
  size?: number;
}

// Abstract, seed-driven avatar (react-native-svg). Matches the web AvatarBlob: no faces,
// just a friendly gradient shape with offset accents. Same seed renders the same art.
export function AvatarBlob({ seed, size = 40 }: AvatarBlobProps) {
  const [from, to] = pickGradient(seed);
  const accent = pickAccent(seed);
  const shape = pickShape(seed);
  const angle = pickAngle(seed);
  const gid = React.useId();

  // Direction vector for the gradient, derived from the seed so identical color pairs
  // still look distinct.
  const rad = (angle * Math.PI) / 180;
  const x2 = Math.round((0.5 + Math.cos(rad) / 2) * 100) / 100;
  const y2 = Math.round((0.5 + Math.sin(rad) / 2) * 100) / 100;

  const rounded = shape !== "circle" && shape !== "petal";

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id={gid} x1="0" y1="0" x2={String(x2)} y2={String(y2)}>
          <Stop offset="0" stopColor={from} />
          <Stop offset="1" stopColor={to} />
        </LinearGradient>
      </Defs>

      {rounded ? (
        <Rect width="100" height="100" rx="34" fill={`url(#${gid})`} />
      ) : (
        <Circle cx="50" cy="50" r="50" fill={`url(#${gid})`} />
      )}

      <Circle cx="66" cy="38" r="16" fill="#FFFFFF" opacity={0.22} />
      <Circle cx="36" cy="64" r="9" fill={accent} opacity={0.55} />
    </Svg>
  );
}
