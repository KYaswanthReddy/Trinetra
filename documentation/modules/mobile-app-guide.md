# Mobile App Module Guide (`app/`)

## Stack
- React Native 0.76 + Expo SDK 52
- `expo-camera` for live camera scanning
- `expo-image-picker` for photo library image uploads

## Structure
- `app/App.js` — Root screen router (`home`, `live`, `upload`) with dark status bar.
- `app/src/theme/colors.js` — Shared Trinetra dark-theme palette matching the web frontend.
- `app/src/services/api.js` — Multipart upload helpers (`detectUploadedImage`, `detectLiveFrame`) targeting `EXPO_PUBLIC_API_BASE_URL`.
- `app/src/screens/HomeScreen.js` — Mobile landing screen with live scan and gallery upload actions.
- `app/src/screens/LiveScanScreen.js` — Permission-gated `CameraView` with frame capture and HUD readout.
- `app/src/screens/UploadImageScreen.js` — Gallery image selector and classification result card.
