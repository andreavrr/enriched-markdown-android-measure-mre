import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "enriched-markdown MRE" }} />
        <Stack.Screen name="editor" options={{ presentation: "modal", title: "Message" }} />
      </Stack>
    </KeyboardProvider>
  );
}
