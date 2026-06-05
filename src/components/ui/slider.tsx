import * as React from "react";
import RNSlider from "@react-native-community/slider";

import { palette } from "@/shared/theme/tokens";

interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

// Thin wrapper over the community slider so colors stay on-brand and the API matches how
// the web Slider is used.
export function Slider({ value, onValueChange, min = 0, max = 100, step = 1 }: SliderProps) {
  return (
    <RNSlider
      value={value}
      onValueChange={onValueChange}
      minimumValue={min}
      maximumValue={max}
      step={step}
      minimumTrackTintColor={palette.coral}
      maximumTrackTintColor={palette.mutedBg}
      thumbTintColor={palette.coral}
    />
  );
}
