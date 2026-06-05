import * as React from "react";
import { DefaultTheme, NavigationContainer, type Theme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { TabBar } from "@/components/printsy/tab-bar";
import { ComingSoon } from "@/screens/ComingSoon";
import { ExploreScreen } from "@/screens/ExploreScreen";
import { ModelDetailScreen } from "@/screens/ModelDetailScreen";
import { palette } from "@/shared/theme/tokens";
import type { RootStackParamList, TabsParamList } from "./types";

const Tab = createBottomTabNavigator<TabsParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// Warm cream background everywhere so navigation transitions never flash white.
const theme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: palette.cream,
    card: palette.white,
    text: palette.ink,
    primary: palette.coral,
    border: palette.border,
  },
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Create" component={ComingSoon} />
      <Tab.Screen name="Orders" component={ComingSoon} />
      <Tab.Screen name="ProfileTab" component={ComingSoon} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.cream } }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="ModelDetail" component={ModelDetailScreen} />
        <Stack.Screen name="FindPrinter" component={ComingSoon} />
        <Stack.Screen name="Handoff" component={ComingSoon} />
        <Stack.Screen name="Customize" component={ComingSoon} />
        <Stack.Screen name="Discussions" component={ComingSoon} />
        <Stack.Screen name="OrderDetail" component={ComingSoon} />
        <Stack.Screen name="Upload" component={ComingSoon} />
        <Stack.Screen name="Profile" component={ComingSoon} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
