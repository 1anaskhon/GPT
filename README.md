# SWALLOW — Learn. Code. Create.

SWALLOW is a multilingual, gamified Python learning app built as a static PWA and an Android-ready Capacitor project. The curriculum contains 24 lessons in six units, with eight exercises per lesson and a four-step theory deck.

## Features

- Uzbek, English and Russian interface and curriculum, with the selected language saved locally.
- Light and high-contrast dark themes.
- A sequential learning map with completed, active and locked lessons.
- Theory-first lessons: mental model, annotated code, common pitfalls, syntax rule and a worked example.
- Multiple-choice, code assembly and code-fixing exercises.
- XP, daily 50 XP goal, study streak, five regenerating hearts, badges and a local mistakes notebook.
- A device-local leaderboard; no invented online users or remote ranking.
- Inline SVG icons and the original SWALLOW swallow mascot wearing a Chust-inspired doppi.
- PWA shell caching and Capacitor Android packaging.
- Python output preview in an isolated Web Worker using Pyodide.

## Run locally

Use a local HTTP server rather than opening `index.html` directly with `file://`:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. The app shell works as a static web app. The first Python preview downloads the Pyodide runtime from jsDelivr, so an internet connection is required for the first execution. Once cached by the browser, the runtime may be available offline depending on browser cache policy.

## PWA

Serve the project over HTTPS (or localhost), then use the browser's install option. The service worker caches the app shell and SVG icon. Progress, language, appearance, hearts and mistakes are saved in the browser's `localStorage` on that device.

## Build an Android debug APK with GitHub Actions

1. Create or open a GitHub repository and upload the project contents to the repository root.
2. Keep `.github/workflows/build-apk.yml` at that exact path.
3. Open **Actions → Build SWALLOW Android Debug APK**.
4. Run **Run workflow**, or push a commit to `main` / `master`.
5. Open the completed workflow run and download the `SWALLOW-debug-apk` artifact. The APK is inside the downloaded artifact ZIP.

The workflow installs Node.js 20 and Temurin Java 21, stages the static app in `www/`, adds and synchronizes Capacitor Android, builds `assembleDebug`, and uploads `android/app/build/outputs/apk/debug/app-debug.apk`.

## Local Capacitor commands

```bash
npm install
mkdir -p www/icons
cp index.html style.css lessons.js app.js python-worker.js manifest.json service-worker.js www/
cp icons/icon.svg www/icons/icon.svg
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The Android project is generated during the workflow; it is not committed in this source ZIP.

## Data and privacy

There is no account system, server database, analytics beacon or cloud sync. All learning progress is stored locally in `localStorage`; clearing browser/app storage removes that progress. The leaderboard only displays the current device's learner. Python preview runs in a browser Worker through Pyodide; avoid entering secrets in example code.

## Project structure

```text
SWALLOW/
├── index.html
├── style.css
├── lessons.js
├── app.js
├── python-worker.js
├── manifest.json
├── service-worker.js
├── capacitor.config.json
├── package.json
├── icons/
│   └── icon.svg
└── .github/
    └── workflows/
        └── build-apk.yml
```
