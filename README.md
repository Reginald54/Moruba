# Moruba Village

A browser-based traditional four-row Moruba strategy game.

## Run the game

- Open the published GitHub Pages URL, or serve this folder with a local HTTP server.
- The game starts in local single-player mode when Firebase is not configured; the game logic does not require Firebase. Tailwind styling and web fonts are loaded from CDNs, so full styling still requires an internet connection.
- The game uses browser storage for the local player profile. Clearing site data may reset that profile.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (keep the `.github` folder).
2. In the repository, open **Settings → Pages**.
3. Set the build/deployment source to **GitHub Actions**.
4. Push to the `main` branch. The included workflow deploys the site automatically.

## Enable online rooms (Firebase)

1. Create a Firebase project and register a Web App.
2. In `index.html`, replace the `YOUR_...` values in `CUSTOM_FIREBASE_CONFIG` with that Web App's config.
3. Enable **Anonymous** sign-in in Firebase Authentication.
4. Create a Cloud Firestore database and configure security rules that allow only authenticated users and validate room data/updates. Do not deploy permissive public write rules.
5. Add your GitHub Pages domain to Firebase Authentication's authorized domains.

The Firebase web config is intended to be used by browser apps; it is not a server secret. Never put service-account credentials or private keys in this repository. Online multiplayer is not ready until the Firebase project and Firestore rules are correctly configured and tested.

## Configure Paystack

The `PAYSTACK_LINKS` entries are blank by default. Add the corresponding Paystack checkout URLs there if you use Paystack payment pages.

**Important:** this front-end project does not include a trusted payment-verification backend or webhook. A return URL or query parameter is not proof of payment, so the app deliberately does not auto-unlock paid items based on a URL parameter. Before selling digital items, add server-side Paystack transaction verification/webhook handling and grant items only after verified payment. The visible local demo unlock is for testing only and is not a real payment.

The sample support codes in the client source are visible to visitors and must not be treated as secure proof of payment or access control.
