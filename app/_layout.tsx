import { Stack } from "expo-router";
import "./global.css";
import ReekProvider from "./provider";
import { useColorScheme } from "react-native";
import { store } from "@/store";

export default function RootLayout() {
  const colorScheme = useColorScheme(); // 'light' | 'dark'

  return (
    <ReekProvider
      colorMode={colorScheme}
      reduxStore={store}
    >
      <Stack screenOptions={{ headerShown: false }} />
    </ReekProvider>
  );
}
