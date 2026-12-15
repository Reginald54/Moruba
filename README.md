# Moruba Village — Community Upgrade Base

This project preserves the original four-row Moruba pits board and the existing game rules and interface.

## Included in this package
- Corrected the missing `if (state.activeComp)` condition that prevented the JavaScript module from parsing.
- Kept the original four-row Moruba board, local play, AI, competitions, daily check-in/quests, shop and existing room-based multiplayer code.
- Removed the stray `Moruba` file from the original archive; it contained only a path string and was not application code.
- Added a GitHub Pages deployment workflow.

## Important: online play setup
Online rooms are not enabled until you create a Firebase project and paste its Web App configuration into `CUSTOM_FIREBASE_CONFIG` near the top of the JavaScript module in `index.html`. Enable **Anonymous** sign-in and create a **Cloud Firestore** database in Firebase. Configure Firestore security rules before making the game public. Do not use open, unrestricted database rules in production.

The Firebase config values are intentionally placeholders. This package does not contain your Firebase credentials, and multiplayer cannot connect until you add your own project configuration and suitable Firestore rules.

## GitHub Pages
1. Upload the extracted contents of this folder to the root of your GitHub repository (not the ZIP itself).
2. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build/deployment source.
3. Push to the `main` branch. The included workflow deploys the static site.

## Still to implement for the community feature set
The current code stores player progress locally in the browser. Shared player accounts/profiles and a cross-player leaderboard need a cloud profile design and secured Firestore rules. Those should be added after the Firebase project is configured, so player data is not exposed or writable by arbitrary visitors. The daily quests/check-in already present in the original project are retained.

Paystack shop links are also blank placeholders in the original source; add your own payment-page URLs before advertising purchases.
