import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.intro}>
        Android: the auto-grow input (scrollEnabled=false) reports a height that is too tall on first
        render. To reproduce:
      </Text>
      <Text style={styles.intro}>
        1. Tap "Open editor".{"\n"}
        2. Scroll to the bottom of the message.{"\n"}
        3. Notice the extra empty space below the last line.{"\n"}
        4. Tap the text and type a space (or any character): the input recalculates and snaps to the
        correct height.
      </Text>
      <Pressable style={styles.button} onPress={() => router.push("/editor")}>
        <Text style={styles.buttonText}>Open editor</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 20, justifyContent: "center" },
  intro: { fontSize: 16, lineHeight: 22 },
  button: { backgroundColor: "#208AEF", padding: 16, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
});
