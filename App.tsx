import "./global.css";

import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { DesignScreen } from "@/screens/DesignScreen";
import { appFonts } from "@/theme/fonts";

// Temporary root that loads brand fonts and shows the design system. The real navigation
// tree replaces DesignScreen during the screen-building tasks.
export default function App() {
  const [fontsLoaded] = useFonts(appFonts);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        {fontsLoaded ? <DesignScreen /> : <View className="flex-1 bg-background" />}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
