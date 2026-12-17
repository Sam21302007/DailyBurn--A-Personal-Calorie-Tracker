# Deployment and Firebase Setup

## What the app uses

Fieldnote is a static web app; it has no build step or server-side runtime. Vercel serves the app over HTTPS. Food, workout, and profile data are saved in that browser's local storage first. When Firebase is configured, the app syncs profile data to `users/{uid}` and each calendar day to `users/{uid}/days/{YYYY-MM-DD}`. Meal photos remain local and are not uploaded.

Firebase Anonymous Authentication gives each browser installation its own user ID. Reopening the app in the same browser keeps that ID, but a different browser or phone gets a different ID. This version does not merge multiple devices into one account. Export/import is available when moving data between devices; shared multi-device accounts require adding a sign-in method first.

## 1. Create the Firebase project

1. In the [Firebase Console](https://console.firebase.google.com/), create a project for Fieldnote.
2. Create a Firestore database. Choose a location close to you and start in production mode.
3. In Project settings, register a Web app and note its **Project ID**, **Web API key**, and **App ID**. These web config values identify the project; they are not database access controls. Do not put service-account keys in the app.
4. In Authentication, enable **Anonymous** sign-in.
5. Publish the rules from `firestore.rules` before connecting the app. In the Firestore Rules tab, replace the starter rules with this file's contents and click **Publish**.
6. In Authentication settings, add the final Vercel hostname (for example, `fieldnote-yourname.vercel.app`) to **Authorized domains**. Add a custom domain there too if you use one.

You can publish the checked-in rules with the Firebase CLI instead of pasting them:

```powershell
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
```

Run the command from this project directory. Review the project ID carefully before deployment.

## 2. Deploy to Vercel

1. Push this project to a GitHub repository. Include `firestore.rules`, `firebase.json`, and `vercel.json`; never commit a Firebase service-account file.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Set the project root to the repository root and framework preset to **Other**. There is no build command; deploy the static files from the root (set the output directory to `.` if Vercel asks for one).
4. Deploy. Vercel supplies HTTPS automatically. Open the production URL once to confirm the dashboard loads.
5. Add the deployed hostname to Firebase Authentication's Authorized domains if you have not already done so.

The included `vercel.json` sets security headers and prevents stale caching of the service worker and app shell. Later GitHub pushes trigger a new deployment.

## 3. Connect the deployed app

1. Open the production HTTPS URL in the phone browser you plan to use. Browser storage is isolated by domain, so data entered on `localhost` will not appear on the Vercel domain automatically.
2. Open **Your profile → Goals & settings**.
3. Enter the Firebase **Project ID**, **Web API key**, and **App ID**, then choose **Save profile**.
4. Reopen settings and choose **Connect & sync**. Confirm that the status changes to **Synced**.
5. Add a meal or workout, refresh the page, then check Firestore for the profile document and a `days/YYYY-MM-DD` document under the anonymous user's `users/{uid}` path.
6. To move existing local data from localhost, use **Export your data** there, then **Import backup** on the deployed site before the first sync.
7. Use the browser's **Add to Home Screen** option to install the PWA. Camera and voice permissions require HTTPS and browser support.

## Data safety and limits

- Local writes happen before cloud sync. When offline or when Firebase is unavailable, the app keeps working locally, shows an offline/sync status, retries temporary failures, and syncs again when connectivity returns or the app is reopened.
- Cloud records are split by day to avoid one indefinitely growing Firestore document. A later update to the same day replaces that day's cloud record; avoid editing the same day on two devices at once. Anonymous IDs are device/browser-specific in this version.
- Keep periodic JSON exports in a safe place. Browser storage can be cleared by device settings, and meal photos are local-only.
- Firebase's free Spark plan has quotas and no uptime guarantee. Check current Firebase and Vercel plan limits before relying on them for anything important. No free hosting/database setup can promise zero downtime; the local copy and export are the recovery path.
- Targets, nutrition data, and exercise calorie burns are estimates, not medical advice.

## Troubleshooting sync

- **Unauthorized domain:** add the exact production hostname in Firebase Authentication's Authorized domains.
- **Permission denied:** confirm the rules in `firestore.rules` are published and Anonymous sign-in is enabled.
- **Invalid API key/project:** re-enter the Project ID, Web API key, and App ID from the same Firebase Web app.
- **Still offline:** verify the phone has internet, then reopen settings and press **Connect & sync**. Your device-local records remain available while troubleshooting.
