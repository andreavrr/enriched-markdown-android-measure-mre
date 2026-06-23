import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.intro}>
        Open the editor modal. The auto-grow input (scrollEnabled=false) is preloaded with a message
        template whose placeholders are mention links.
      </Text>
      <Text style={styles.intro}>
        On Android the input opens TALLER than its rendered text (empty space below the last line).
        Tap into it and type one character: it snaps to the correct height. iOS is correct from the
        start.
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
