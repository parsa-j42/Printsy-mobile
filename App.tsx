import "./global.css";

import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ui/error-boundary";
import { RootNavigator } from "@/navigation/RootNavigator";
import { appFonts } from "@/theme/fonts";

export default function App() {
  const [fontsLoaded] = useFonts(appFonts);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        {fontsLoaded ? (
          <ErrorBoundary>
            <RootNavigator />
          </ErrorBoundary>
        ) : (
          <View className="flex-1 bg-background" />
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
