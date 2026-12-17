---
sidebar_position: 2
title: Privacy Policy
---

# Privacy Policy

**App:** Oliva — Mediterranean Diet (a Mediterranean cookbook, meal planner and grocery list)
**Platforms:** iOS (App Store) and Android (Google Play)
**Effective date:** December 17, 2026
**Last updated:** December 17, 2026
**Publisher / data controller:** WBB
**Contact:** [vincenttrandeveloper@gmail.com](mailto:vincenttrandeveloper@gmail.com)

---

## Summary — the short version

Oliva stores your recipes, plans and logs on your phone. It has no account and does not upload them.

- **There is no account and no sign-up.** No email, no password, no social login. The app never asks for your name.
- **What you write stays on your phone.** Your own recipes and their photos, your favourites, your meal plan, your grocery list, your notes, what you have cooked, and your water and fasting logs are kept in a database on the device. There is no cloud copy, and no sync — not even our own.
- **Importing a recipe happens on your phone.** A cookbook page is read by the phone's own text recognition. A photo is never uploaded.
- **The microphone in Cook mode is on-device.** Speech is recognised by the phone, only while you have switched voice on inside Cook mode. No audio is saved and none is sent anywhere.
- **No ads, no ad SDKs, no advertising identifier, no tracking across other apps or websites.** We never sell your personal information.
- **What does leave the device:** a small settings file the app reads at launch, anonymous usage statistics, crash reports, purchase events — and, only if you choose to send one, the contents of a feedback report. **Never** a recipe, a photo, or anything you typed.

The rest of this policy explains each of those points precisely.

---

## 1. What stays on your phone

**Everything you create.** Oliva keeps the following in a database and in files inside the app's own storage on your device:

- recipes you add or import yourself, including any photo you attach to them;
- which recipes you have marked as favourites;
- your meal plan, your grocery list and anything you typed into it;
- your notes on a recipe, and the history of what you have cooked;
- your water log and your fasting log;
- your settings — the language, the seasonal region you picked, your servings preference.

None of it is uploaded. **Oliva has no server of its own that holds your content**, and there is no account that could hold it. We cannot see it, and we cannot recover it for you.

**The cookbook that ships with the app** — the recipes, the ingredient taxonomy and the food guides — is read-only content bundled inside the app. Reading it sends nothing anywhere, and it works with no internet connection at all.

**Nutrition figures** are derived from **USDA FoodData Central**, which is in the public domain. They are bundled with the app; Oliva does not call a nutrition service while you use it.

**Seasonal produce** is worked out from the month and from a region **you choose in Settings**. Oliva does not use GPS, and it declares no location permission.

**Reading a recipe aloud, and the Cook mode timers,** use the phone's own speech synthesis and the phone's own local notifications. Timer alerts are scheduled on the device. Oliva has **no push notifications**: it registers no push token, and there is no messaging service in the app.

**Backups.** Your phone's own backup — iCloud Backup on iPhone, Google's Android backup — may include the app's data, under your own account with Apple or Google and governed by their terms. Oliva has no cloud copy of its own.

---

## 2. Importing a recipe

**From a photo (Oliva Pro).** You take a photo of a cookbook page or a recipe card, or pick one in the system photo picker. The image is made smaller on the device and then read by the phone's own text recognition — **Apple Vision** on iPhone, **Google ML Kit** on Android, both bundled in the app and running offline. The photo and the text it produced stay on your phone. Nothing is sent to us or to anyone else, and the import works in airplane mode.

On Android, the photo picker grants access to the single file you chose; the app deliberately does **not** request permission to read your whole photo library.

**From a link (Oliva Pro).** When you paste a recipe address, the app fetches **that page, directly from the website you named**, and reads the recipe out of the structured data the page publishes. That website sees the request and your device's network address, exactly as it would if you opened the page in a browser. The app sends no account, no cookies and no identifier with the request, and the page's contents are kept only on your phone. Nothing about the link reaches us.

---

## 3. Cook mode and the microphone

Hands-free Cook mode listens for a short list of commands — next step, repeat, start the timer. It is **off until you switch it on**, inside Cook mode, and it stops when you leave.

Speech recognition runs **on the device** (`requiresOnDeviceRecognition`). No recording is written to disk, no audio is sent to us, to Apple, to Google or to anyone else, and nothing you say is stored. Cook mode works in full without voice; every command has a button.

---

## 4. What leaves your phone, and why

**App settings from our server** (Google Cloud Firestore). Once per launch the app reads a small settings file — for example the limits of the free version. The request carries nothing about you or your content. To keep that file to the genuine app, the phone proves it is running the real app with **Firebase App Check** (Apple App Attest on iPhone, Google Play Integrity on Android), which is a device attestation, not an identifier for you.

**Anonymous usage statistics** (Google Analytics for Firebase). The app records which screens are opened and which features are used — for example that Cook mode was started, a week was planned, or a paywall was shown — against a random identifier for the app installation.

These events **never include a recipe, a photo, an ingredient you typed, a note, a plan, a grocery item, or anything else you wrote.** That is a rule enforced in the code and covered by an automated test, not a promise. No analytics user identifier is ever set, and **no advertising identifier is used or even requested** — the advertising-ID permissions are stripped from the Android build.

**Crash reports and diagnostics** (Firebase Crashlytics). When the app crashes, a report with technical details — device model, OS version, app version and the code that failed — is sent so the problem can be fixed. Crash reports contain none of your content.

**Purchases** (RevenueCat, Apple App Store, Google Play). If you buy Oliva Pro, the purchase itself is handled by Apple or Google. RevenueCat receives the purchase and subscription details together with a **random, anonymous app user identifier** so the app can tell whether Pro is active and restore it on a new phone. We never receive your payment details, your card or your billing address.

A timestamp recording when the app was first installed is kept in the device keychain (iOS) or keystore (Android) so that a limited-time offer is not shown twice. It stays on the phone.

**Feedback you choose to send.** If you use *Send feedback*, then — and only then — the following are sent to our support database (Google Cloud Firestore and Firebase Storage): your message, the kind of feedback, **any email address you type (optional)**, **any images you attach (optional)**, the app version, your platform, and a random identifier stored on your device. We use them to read and answer your report, and nothing else. Please send only what you are comfortable sharing.

### What we never do

We do not sell your data, share it with data brokers, or use it for advertising. There are no ads in Oliva, no ad SDKs, and the app does not track you across other companies' apps or websites. We do not build a profile of you, and there is no account to attach one to.

---

## 5. Health-related information

Your **water log** and your **fasting log** are health-related, and they are treated accordingly: they are written to the database on your phone, they are never uploaded, they are never included in analytics, and they are never shared with anyone.

Oliva does **not** connect to Apple Health, Health Connect or Google Fit, and requests no permission to do so. It does not read or write any health record outside its own storage.

---

## 6. Permissions, and when each is asked

Each is asked at the moment the feature needs it, never at launch, and refusing one only disables that feature.

| Permission | Asked when | Used for |
| --- | --- | --- |
| Camera | You photograph a recipe page | Reading the page on the device |
| Photos | You pick an existing photo | The one photo you select |
| Microphone + Speech recognition | You switch voice on in Cook mode | On-device commands |
| Notifications | You start a cook timer or a reminder | Local alerts, scheduled on the device |

Oliva requests **no** location, contacts, calendar, health, Bluetooth or advertising permission.

---

## 7. Keeping and deleting your data

- **Everything on your phone stays until you delete it.** Settings → *Delete all my data* erases your own recipes and their photos, your favourites, your meal plan, your grocery list, your notes, your cooked history and your water and fasting logs. Deleting the app does the same. Neither touches your purchases.
- **Oliva Pro is unaffected by deletion**: it belongs to your Apple or Google account, and *Restore purchases* brings it back.
- **Feedback you sent**: write to [vincenttrandeveloper@gmail.com](mailto:vincenttrandeveloper@gmail.com) and we will delete it. If you gave an email address, use that one, so we can find the report.
- **Crash reports and usage statistics** are kept by Google for the periods configured in Firebase — currently up to 90 days for crash reports and up to 14 months for analytics events — and are then deleted.
- **Purchase records** are kept by RevenueCat, Apple and Google for as long as their own terms and their accounting obligations require.

---

## 8. Where data is processed

The few things that do leave your phone are processed by Google (Firebase) and RevenueCat, on servers that may be outside your country, including in the United States. Where that transfer concerns personal data of people in the European Economic Area or the United Kingdom, it relies on the Standard Contractual Clauses those providers maintain.

| Service | What it receives | Its privacy policy |
| --- | --- | --- |
| Google Firebase (Firestore, Storage, Analytics, Crashlytics, App Check) | Settings request, anonymous usage events, crash reports, and feedback you send | [firebase.google.com/support/privacy](https://firebase.google.com/support/privacy) |
| RevenueCat | Purchase and subscription events, anonymous app user id | [revenuecat.com/privacy](https://www.revenuecat.com/privacy) |
| Apple App Store / Google Play | Your purchase | [apple.com/legal/privacy](https://www.apple.com/legal/privacy/) · [policies.google.com/privacy](https://policies.google.com/privacy) |
| A recipe website you paste a link to | The request for that page, from your device | That website's own policy |

---

## 9. Legal basis (EEA and UK)

Where the GDPR applies, we rely on:

- **Legitimate interests** — keeping the app working, fixing crashes, and understanding anonymously which features are used;
- **Contract** — delivering and restoring a purchase you made;
- **Consent** — the microphone, the camera, your photos and notifications, each of which you grant at the moment it is needed and can withdraw in your phone's settings at any time, and feedback, which is sent only when you choose to send it.

---

## 10. Children

Oliva is not directed to children under 13 (or the equivalent minimum age where you live). We do not knowingly collect personal information from children. If you believe a child has sent us feedback containing personal information, write to us and we will delete it.

---

## 11. Your rights

Depending on where you live — for example in the European Union or the United Kingdom under the GDPR, or in California under the CCPA/CPRA — you may have the right to know about, access, correct, delete, or receive a copy of personal information held about you, and to object to or restrict its processing.

In practice, almost everything Oliva holds about you is **already only on your phone**, where you can see it in the app and erase it at any time with Settings → *Delete all my data*. For anything else — feedback you sent, or a question about the services listed above — write to [vincenttrandeveloper@gmail.com](mailto:vincenttrandeveloper@gmail.com) and we will respond within 30 days. You also have the right to complain to your local data protection authority.

We do not sell or share personal information as those terms are defined under California law, and we have no "financial incentive" programmes.

---

## 12. Changes

If this policy changes, the new version will be posted at this address with a new effective date, and any change that matters will be noted in the app's release notes.

---

## 13. Contact

WBB — [vincenttrandeveloper@gmail.com](mailto:vincenttrandeveloper@gmail.com)
