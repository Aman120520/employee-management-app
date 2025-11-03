## Safeside — Employee Management App (React Native)

Modern employee self‑service app built with React Native 0.76.5 and React 18. It includes authentication (Google, Apple), profile and inbox, time off requests and balances, pay slip viewing/downloading, document viewer, and an organized, production‑ready architecture with Redux Toolkit.

### Key Features

- **Authentication**: Email/phone flows, Google Sign‑In, Apple Sign‑In (iOS)
- **Home dashboard**: Quick links, announcements, shortcuts
- **Employee management**: Employees list and modal UI components
- **Time off**: Request time off, view balances and history
- **Pay slips**: View sections (earnings/deductions) and download PDF
- **Documents**: In‑app PDF viewer and document picker
- **Inbox & Profile**: Basic messaging/navigation and profile screen
- **Polished UI**: Custom fonts (Inter), responsive helpers, reusable components

### Tech Stack

- React Native 0.76.5, React 18
- Navigation: `@react-navigation/*` (stack, bottom-tabs, material-top-tabs)
- State: Redux Toolkit, Redux Thunk, React Redux
- Native modules: Firebase (app, messaging, crashlytics), Google Sign-In, Apple Auth
- UI/UX: Reanimated, Gesture Handler, Safe Area, Linear Gradient, Tab View
- Files: Document Picker, File Viewer, PDF viewer, Blob util
- Tooling: TypeScript config, ESLint/Prettier, Jest/RTL

---

## Project Structure

```
App/
  Actions/              # Redux action creators
  Assets/               # Images, fonts, illustrations
  Components/           # Reusable UI components (dialogs, inputs, modals)
  Helpers/              # Dialog, Navigation, Social login, Utilities
  Navigators/           # Stack/Tab navigators
  Network/              # Api client and constants
  Reducer/              # Redux slices/reducers and root reducer
  Resources/            # Colors, Fonts, Images, Strings, sizing helpers
  Screens/              # Feature screens (Auth, Home, Employee, Inbox, Profile)
  Store/                # Redux store configuration
android/                # Android app project
ios/                    # iOS app project
```

---

## Getting Started

1) Prerequisites

- Node.js ≥ 18, Watchman (macOS), Xcode (iOS) and/or Android Studio
- Follow React Native official environment setup (CLI): `https://reactnative.dev/docs/environment-setup`

2) Install dependencies

```bash
npm install
# or
yarn
```

3) iOS pods

```bash
cd ios && pod install && cd ..
```

4) Start Metro

```bash
npm start
# or
yarn start
```

5) Run the app

```bash
# Android
npm run android

# iOS
npm run ios
```

---

## Required Configuration (redactions and placeholders)

This repository is sanitized. Provide your own configs to run fully.

What was removed/redacted:

- Android keystores and signing passwords (`android/app/debug.keystore`, `android/app/safeside.jks`) and release signing from `android/app/build.gradle`.
- Firebase configs (`android/app/google-services.json`, `ios/GoogleService-Info.plist`).
- Google Sign-In client identifiers in iOS URL schemes and JS config.
- Hardcoded API endpoints replaced with a placeholder.

What you must provide:

- Android Firebase: copy `android/app/google-services.example.json` → `android/app/google-services.json` and fill with your values
- iOS Firebase: copy `ios/GoogleService-Info.example.plist` → `ios/GoogleService-Info.plist` and fill
- Google Sign-In:
  - iOS: set URL scheme in `ios/Safeside/Info.plist` (`CFBundleURLTypes`) to your iOS client ID
  - JS: set `webClientId` in `App/Helpers/SocialLoginHelper.js`
- API base URL: set `BASE_URl` in `App/Network/Api.js` to your backend endpoint
- Android signing: configure your own release keystore locally (for release builds)

Notes:

- Firebase Gradle plugins may be commented; re-enable in `android/app/build.gradle` and `android/build.gradle` after adding configs.
- Never commit real keys/secrets/keystores.

---

## Scripts

```json
{
  "start": "react-native start",
  "android": "react-native run-android",
  "ios": "react-native run-ios",
  "test": "jest",
  "lint": "eslint ."
}
```

Common usage:

- `npm start` — start Metro bundler
- `npm run android` — build and run on Android emulator/device
- `npm run ios` — build and run on iOS simulator/device
- `npm test` — run Jest tests
- `npm run lint` — run ESLint

---

## Fonts & Assets

Custom fonts are under `App/Assets/Fonts` (Inter family). If fonts fail to render on a fresh clone, run:

```bash
npx react-native-asset
```

Images live under `App/Assets/*` and are organized by feature.

---

## Platform Notes

### iOS

- Run `cd ios && pod install` after dependency changes
- Enable Apple Sign‑In capability in Xcode if using Apple auth
- Add Google URL scheme (client ID) to `Info.plist`

### Android

- Place `google-services.json` under `android/app/`
- Ensure `minSdkVersion/compileSdkVersion` align with your Android SDK
- If using release builds, configure signing in `android/app/build.gradle`

---

## Testing

- Jest is configured. Add tests under `__tests__/`
- Example script: `npm test`

---

## Troubleshooting

- Clear Metro cache: `npm start -- --reset-cache`
- Android build issues: `cd android && ./gradlew clean`
- iOS pod issues: `cd ios && pod repo update && pod install`
- Reanimated/Gesture handler: rebuild native app after installing/upgrading

---

## License

This project is provided for demonstration purposes. Add your preferred license file if distributing.
