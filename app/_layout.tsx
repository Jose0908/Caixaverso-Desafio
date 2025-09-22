import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Image } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "CAIXAStd-Bold": require("../assets/fonts/CAIXAStd-Bold.ttf"),
    "CAIXAStd-Regular": require("../assets/fonts/CAIXAStd-Regular.ttf"),
    "CAIXAStd-Light": require("../assets/fonts/CAIXAStd-Light.ttf"),
    "CAIXAStd-SemiBold": require("../assets/fonts/CAIXAStd-SemiBold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerTitle: () => (
          <Image
            source={require("../assets/images/caixa_logo.png")}
            style={{ width: 100, height: 50, resizeMode: "contain" }}
          />
        ),
        headerTitleAlign: "center",
        headerStyle: {
          backgroundColor: "#fff",
        },
        headerShadowVisible: false, 
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: true }} />
    </Stack>
  );
}
