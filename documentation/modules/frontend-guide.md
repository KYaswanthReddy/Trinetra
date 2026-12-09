# Frontend Module Guide (`frontend/`)

## Stack
- React 19 + Vite 6
- `lucide-react` icons
- Custom dark vision-AI CSS tokens (`src/styles/tokens.css`, `src/styles/global.css`)

## Key Components
- `src/components/Navbar.jsx` — Sticky header with brand SVG emblem, section navigation, and live backend connection badge.
- `src/components/HeroSection.jsx` — Hero pitch, dual CTAs (`Start Live Object Scan`, `Upload an Image`), and animated optic HUD preview.
- `src/components/ScannerPlayground.jsx` — Interactive studio supporting:
  - **Upload Image**: Drag-and-drop or file picker with live image preview and classification telemetry.
  - **Live Camera Scan**: Browser `getUserMedia` camera stream, frame capture via HTML5 Canvas, and live detection output.
- `src/components/CapabilitiesGrid.jsx` — Supported image & object taxonomies.
- `src/components/ArchitectureSection.jsx` — Visual overview of the 4-tier folder layout and mobile companion banner.
- `src/services/visionApi.js` — Calls `/health`, `/api/v1/detect/upload`, and `/api/v1/detect/live` with automatic client-side preview fallback when the backend is offline.
