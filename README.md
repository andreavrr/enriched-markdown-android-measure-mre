# enriched-markdown: Android auto-grow input is too tall on first render (mention/link placeholders)

Minimal reproducible example for
[issue #421](https://github.com/software-mansion/react-native-enriched-markdown/issues/421) /
[PR #422](https://github.com/software-mansion/react-native-enriched-markdown/pull/422).

On **Android**, an auto-grow `EnrichedMarkdownTextInput` (`scrollEnabled={false}`) inside a
`ScrollView` reports a height that is **too tall on first render**, leaving empty space below the
content. It self-corrects on the first keystroke. **iOS is unaffected** (it measures via TextKit on
the already-rendered text).

The `defaultValue` here is a message template whose placeholders are mention links, e.g.
`[{firstName}](placeholder://contact.first_name)`. The label is short on screen but the
`placeholder://...` URL is hidden in the markdown source. `InputMeasurementStore.initialMeasure`
measures the **raw markdown** (counting those invisible URLs), over-estimating the height into extra
lines, until the next text change forces a re-measure.

## Environment

- Expo SDK 56, `expo-router`, React Native 0.85.3, New Architecture enabled
- `react-native-enriched-markdown` 0.6.0 (unpatched)
- Android only (iOS is the control: correct height from the start)

## Run

```sh
npm install

# Android: where the bug reproduces
npx expo run:android

# iOS: control, no bug
npx expo run:ios
```

This is a native module, so a dev build is required (`expo run:*`). Expo Go will not work.

## Steps to reproduce (Android)

1. On **Home**, tap **Open editor**.
2. The editor opens with the template already loaded.
3. **Bug:** the input is taller than its rendered text — there is empty space below the last line
   (the input box / scroll content extends past the text).
4. Tap into the input and type one character.
5. The input snaps to the correct (shorter) height.

On iOS the height is correct at step 2 and does not change at step 4.

## Notes

- The bug only shows inside a `ScrollView`: there the child is measured with `UNDEFINED` height
  (its raw auto-grow height), so the over-estimate is visible. Outside a `ScrollView` an `AT_MOST`
  clamp hides it.
- This MRE intentionally does **not** use `autoFocus`, to isolate the measurement bug. (`autoFocus`
  on Android has a separate keyboard-timing quirk inside modals that is unrelated to PR #422.)
- The more/longer the hidden URLs in `defaultValue`, the larger the over-estimate.

## Root cause and fix

`InputMeasurementStore.initialMeasure` measures the raw markdown source:

```kotlin
val text = props?.getString("defaultValue") ?: props?.getString("placeholder") ?: "I"
```

PR #422 parses the markdown into its rendered plain text first, using the library's existing parser
(the same one `setValueFromJS` uses), so the first measure matches what is actually rendered:

```kotlin
val markdown = props?.getString("defaultValue") ?: props?.getString("placeholder") ?: "I"
val text = InputParser.parseToPlainTextAndRanges(markdown).plainText
```

Same family as #281 / #366 (incorrect Android measurement, iOS correct), but on the input component
those fixes didn't cover.
