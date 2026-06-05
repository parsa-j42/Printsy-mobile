import * as React from "react";
import { useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/printsy/empty-state";

// Temporary stand-in for screens built in later tasks. Reads the route name so each
// placeholder is at least labeled.
export function ComingSoon() {
  const route = useRoute();
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background">
      <EmptyState
        icon="tool"
        title={`${route.name} is on the way`}
        description="This screen is being built. Check back shortly."
      />
    </SafeAreaView>
  );
}
