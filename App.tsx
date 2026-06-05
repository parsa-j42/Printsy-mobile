import "./global.css";

import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Text, View } from "react-native";

// Temporary entry to verify the styling and motion pipeline. The real navigation tree
// (React Navigation tabs + stacks) lands during the design-system and screen tasks.
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <View className="flex-1 items-center justify-center gap-3 bg-background px-6">
          <View className="rounded-pill bg-primary-wash px-4 py-1.5">
            <Text className="text-small font-sans-semibold text-brand-coralPressed">
              Coming together
            </Text>
          </View>
          <Text className="text-display font-display-bold text-foreground">Printsy</Text>
          <Text className="text-center text-body text-muted-foreground">
            Find someone nearby to 3D print almost anything.
          </Text>
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
