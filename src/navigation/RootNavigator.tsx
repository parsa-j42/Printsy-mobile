import * as React from "react";
import {
  DefaultTheme,
  type LinkingOptions,
  NavigationContainer,
  type Theme,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { TabBar } from "@/components/printsy/tab-bar";
import { CreateScreen } from "@/screens/CreateScreen";
import { CustomizeScreen } from "@/screens/CustomizeScreen";
import { DiscussionsScreen } from "@/screens/DiscussionsScreen";
import { ExploreScreen } from "@/screens/ExploreScreen";
import { FindPrinterScreen } from "@/screens/FindPrinterScreen";
import { HandoffScreen } from "@/screens/HandoffScreen";
import { ModelDetailScreen } from "@/screens/ModelDetailScreen";
import { OrderDetailScreen } from "@/screens/OrderDetailScreen";
import { OrdersScreen } from "@/screens/OrdersScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { UploadScreen } from "@/screens/UploadScreen";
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
      <Tab.Screen name="Create" component={CreateScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// URL mapping. Enables web deep links and keeps the address bar meaningful on web.
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    screens: {
      Tabs: {
        screens: { Explore: "", Create: "create", Orders: "orders", ProfileTab: "profile" },
      },
      ModelDetail: "model/:id",
      FindPrinter: "find-printer/:modelId",
      Handoff: "handoff/:orderId",
      Customize: "customize/:id",
      Discussions: "discussions/:modelId",
      OrderDetail: "order/:id",
      Upload: "upload",
      Profile: "u/:id",
    },
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={theme} linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.cream } }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="ModelDetail" component={ModelDetailScreen} />
        <Stack.Screen name="FindPrinter" component={FindPrinterScreen} />
        <Stack.Screen name="Handoff" component={HandoffScreen} />
        <Stack.Screen name="Customize" component={CustomizeScreen} />
        <Stack.Screen name="Discussions" component={DiscussionsScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="Upload" component={UploadScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
