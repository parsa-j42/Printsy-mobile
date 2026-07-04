import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

// Small wrappers around expo-haptics so call sites don't need the web guard
// sprinkled everywhere. Haptics.impactAsync throws on web since there's no
// Taptic Engine there, so every export short circuits on that platform.

export function lightTap() {
  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

export function mediumTap() {
  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}

export function successTap() {
  if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

export function selectionTap() {
  if (Platform.OS !== "web") Haptics.selectionAsync();
}
