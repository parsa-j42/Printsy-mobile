# Printsy (mobile)

Printsy is a mobile-first marketplace that connects someone who wants an object 3D printed
with nearby people who can make it. It is built for beginners and consumers, so the UI
hides all 3D-printing jargon and translates everything into plain English.

This is the iOS and Android app (Expo). It is a high-fidelity prototype running entirely on
mock data, sharing its types, mock data, and logic with the web app.

## Stack

- Expo (React Native) and TypeScript
- NativeWind for styling, driven by the same design tokens as the web app
- React Navigation (a native stack over bottom tabs, with a custom tab bar)
- Reanimated for motion on the native thread
- expo-image for cached, lazy-loaded imagery
- @shopify/flash-list for the virtualized Explore feed
- react-native-maps for maps (see the note below)
- react-native-svg for the generated avatars and illustrated art
- @expo/vector-icons

## Getting started

Node 24 is required. With nvm:

```bash
nvm use 24
yarn
yarn start
```

Then open the project in the Expo Go app or an iOS or Android simulator. Use yarn, not npm.

## Maps and the Google Maps API key

Maps use real native map libraries.

- iOS uses Apple Maps and needs no key.
- Web (and any platform where the native map is unavailable) shows a stylized fallback map
  with the same pins, so nothing ever looks broken.
- Android uses Google Maps and needs a free Google Maps API key. Add it under
  `expo.android.config.googleMaps.apiKey` in `app.json`, then rebuild. Until a key is
  added, the Android map area falls back to the styled panel.

## Shared layer

`src/shared` is mirrored from the web app and must not be edited here directly. Change it in
the web repo, then run `printsy/scripts/sync-shared.sh` to copy it across. It holds the
domain types, mock data, pure logic, the `PrintsyClient` data contract, and the data hooks.
Swapping the mock client for a real one is a one-line change in
`src/shared/data/api/client.ts`.

## Project structure

```
src/
  navigation/   React Navigation setup, route types, custom tab bar wiring
  screens/      One file per screen (Explore, ModelDetail, FindPrinter, Handoff,
                Create, Customize, Discussions, Orders, OrderDetail, Profile, Upload)
  components/ui/       Design system primitives
  components/printsy/  App components (MapPanel split by platform, cards, timeline, ...)
  theme/        Font loading
  shared/       Mirrored from the web app
```

## Notes

- Yarn is Berry. `.yarnrc.yml` pins the node-modules linker, which Metro and Expo require.
- create-expo-app does not run on Node 24, so this project was scaffolded by hand. Add new
  native dependencies with `yarn expo install <package>` so versions match the SDK.
