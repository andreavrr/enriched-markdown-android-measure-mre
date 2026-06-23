import { useRef } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { EnrichedMarkdownTextInput } from "react-native-enriched-markdown";

// A message template whose placeholders are mention links. Each link shows a short label on screen
// (e.g. {firstName}) but hides a long URL (placeholder://...) in the markdown source. That URL is
// never rendered, yet the Android initialMeasure counts its characters.
const TEMPLATE =
  "Hi [{firstName}](placeholder://contact.first_name), this is a reminder for your appointment on " +
  "[{date}](placeholder://appointment.scheduled_date) at " +
  "[{time}](placeholder://appointment.scheduled_time) with " +
  "[{clinic}](placeholder://organization.display_name). " +
  "Reply YES to confirm or NO to cancel. Thank you, [{clinic}](placeholder://organization.display_name).";

// Vertical breathing room around the editor; scrolls with the text because the input auto-grows.
const INSET_VERTICAL = 16;

export default function Editor() {
  const scrollRef = useRef<ScrollView>(null);

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container} automaticOffset>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingVertical: INSET_VERTICAL }}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
      >
        <EnrichedMarkdownTextInput
          mentionIndicators={["{"]}
          defaultValue={TEMPLATE}
          scrollEnabled={false}
          style={styles.input}
          markdownStyle={{
            linkVariants: {
              "^placeholder://": {
                color: "#1d4ed8",
                backgroundColor: "#dbeafe",
                underline: false,
              },
            },
          }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  input: { paddingHorizontal: 16, fontSize: 16, color: "#111" },
});
