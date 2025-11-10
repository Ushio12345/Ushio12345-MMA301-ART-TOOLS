import "react-native-gesture-handler";
import "@/global.css";
import FontAwesome from "@expo/vector-icons/FontAwesome";

import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { Slot, Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Fab, FabIcon } from "@/components/ui/fab";
import { MoonIcon, SunIcon } from "@/components/ui/icon";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ToolProvider } from "@/context/tool-context";
import { FavoriteToolProvider } from "@/context/favorite-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("@/assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const pathname = usePathname();
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");

  const toggleColorMode = () => {
    setColorMode(colorMode === "light" ? "dark" : "light");
  };

  return (
    <GestureHandlerRootView>
      <GluestackUIProvider mode={colorMode}>
        <SafeAreaProvider>
          <ToolProvider>
            <FavoriteToolProvider>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />

                <Stack.Screen name="(tab1)" options={{ headerShown: false }} />
              </Stack>
            </FavoriteToolProvider>
          </ToolProvider>
        </SafeAreaProvider>
        <StatusBar style={colorMode === "dark" ? "light" : "dark"} />
      </GluestackUIProvider>
    </GestureHandlerRootView>
  );
}
