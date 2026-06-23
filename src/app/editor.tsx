import { useRef } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { EnrichedMarkdownTextInput } from "react-native-enriched-markdown";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

// A long, generic lorem ipsum with ~10 placeholder mention links sprinkled in. Each link shows a
// short label on screen (e.g. {name}) but hides a long URL (placeholder://...) in the markdown
// source. That URL is never rendered, yet the Android initialMeasure counts its characters. The
// body is intentionally long: it fills the page and runs below the keyboard, so the over-estimated
// initial height (extra empty space past the last line) is obvious. The markdown parser collapses
// blank lines, so single "\n" line breaks plus sheer text volume drive the height.
const TEMPLATE =
  "Lorem ipsum dolor sit amet, [{name}](placeholder://lorem.account_holder_full_name), consectetur " +
  "adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n" +
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo " +
  "consequat, scheduled for [{date}](placeholder://lorem.scheduled_date_iso_8601_value).\n" +
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla " +
  "pariatur, under reference [{reference}](placeholder://lorem.internal_reference_code_value).\n" +
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id " +
  "est laborum, issued by [{company}](placeholder://lorem.company_legal_display_name).\n" +
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, " +
  "totam rem aperiam, for an amount of [{amount}](placeholder://lorem.grand_total_amount_value).\n" +
  "Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo, " +
  "delivered to [{city}](placeholder://lorem.destination_city_name_value).\n" +
  "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, contact " +
  "[{email}](placeholder://lorem.primary_email_address_value) for any question.\n" +
  "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet adipisci velit, or call " +
  "[{phone}](placeholder://lorem.support_phone_number_value) during office hours.\n" +
  "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae, see " +
  "[{link}](placeholder://lorem.full_dashboard_https_url_value) for the full record.\n" +
  "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, signed " +
  "[{signature}](placeholder://lorem.authorized_signature_name_value).\n" +
  "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum " +
  "deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati, ref " +
  "[{ticket}](placeholder://lorem.support_ticket_identifier_value).\n" +
  "Et harum quidem rerum facilis est et expedita distinctio nam libero tempore, cum soluta nobis est " +
  "eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.\n" +
  "Omnis voluptas assumenda est, omnis dolor repellendus temporibus autem quibusdam et aut officiis " +
  "debitis aut rerum necessitatibus saepe eveniet, plan [{plan}](placeholder://lorem.subscription_plan_name_value).\n" +
  "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias " +
  "consequatur aut perferendis doloribus asperiores repellat at [{address}](placeholder://lorem.full_postal_address_value).\n" +
  "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et " +
  "voluptates repudiandae sint et molestiae non recusandae, code [{code}](placeholder://lorem.one_time_access_code_value).\n" +
  "Nam libero tempore cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod " +
  "maxime placeat facere possimus omnis voluptas assumenda est omnis dolor repellendus, the end.";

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
          autoFocus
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
  container: { flex: 1, backgroundColor: "#fff", },
  input: { paddingHorizontal: 16, fontSize: 16, color: "#111" },
});
