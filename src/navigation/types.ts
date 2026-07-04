import type { NavigatorScreenParams } from "@react-navigation/native";

// Bottom tabs. Profile here is the current user; viewing other people uses the stack route.
export type TabsParamList = {
  Explore: undefined;
  Create: undefined;
  Orders: undefined;
  ProfileTab: undefined;
};

// Everything reachable as a pushed screen on top of the tabs.
export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabsParamList>;
  ModelDetail: { id: string };
  FindPrinter: { modelId: string };
  Handoff: { orderId: string };
  Customize: { id?: string };
  Discussions: { modelId: string };
  OrderDetail: { id: string };
  Upload: undefined;
  // Optional because ProfileScreen also renders as the ProfileTab with no params.
  Profile: { id?: string };
};
