import * as React from "react";
import { Pressable, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { palette } from "@/shared/theme/tokens";

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

// Class component because React only lets error boundaries be classes right now.
// Catches render errors anywhere below it and swaps in a friendly screen instead
// of a blank crash.
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <View className="flex-1 items-center justify-center gap-4 bg-background p-8">
          <View className="size-16 items-center justify-center rounded-2xl bg-primary-wash">
            <Feather name="alert-triangle" size={32} color={palette.coral} />
          </View>
          <Text className="text-center font-display-bold text-h2 text-foreground">
            Something went wrong
          </Text>
          <Text className="text-center font-sans text-body text-muted-foreground">
            The app hit an unexpected problem. Try restarting it.
          </Text>
          <Pressable
            onPress={() => this.setState({ hasError: false })}
            className="mt-2 h-12 items-center justify-center rounded-pill bg-primary px-8"
          >
            <Text className="font-sans-semibold text-body text-primary-foreground">Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}
