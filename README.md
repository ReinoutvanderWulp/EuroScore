# 🎤 EuroScore - Your Ultimate Eurovision Companion

**EuroScore** is a React Native app for the Eurovision Song Contest. Follow the countdown to the show, explore all participating countries and build your own personal ranking with the official scoring system (1–8, 10 and 12 points). Your ranking is stored in your own account, so it follows you to every device you sign in on.

## 🚀 Key Features

- **Accounts:** Sign up and sign in with email and password, reset your password by email and stay signed in between sessions. You can delete your account and all your data from within the app.
- **Show Timer:** A real-time countdown to the Grand Final in four tiles (days, hours, minutes, seconds), with a live status while the show is in progress and a message after it has concluded.
- **Participants:** A searchable list of all participating countries. Every country has a detail page with the artist, song, genre, number of wins, whether the artist is returning, and a link to the song on Spotify.
- **Personal Scoreboard:** Assign points to countries. The list re-orders itself based on your own scores.
- **Smart Validation:** Every score (1–8, 10 and 12) can be given only once. The check runs atomically in Firestore, and the app tells you which country already holds the points.
- **Haptic Feedback:** A vibration when you award the "Douze Points" (12 points).
- **Dark Mode:** Choose Light, Dark or System. Your choice is remembered.
- **Instagram Feed:** The official Eurovision Instagram profile is embedded at the bottom of the participants list.
- **Smart Notifications:** An automatic reminder 15 minutes before the Grand Final starts.

## 🛠️ Tech Stack

- **Framework:** [Expo](https://expo.dev/) (SDK 54) with [React Native](https://reactnative.dev/), [Expo Router](https://docs.expo.dev/router/introduction/) and TypeScript
- **Backend:** [Firebase](https://firebase.google.com/) Authentication and Cloud Firestore
- **Data Fetching & State:** [TanStack Query v5](https://tanstack.com/query/latest)
- **UI:** [Gluestack UI](https://gluestack.io/) v3 components styled with [NativeWind](https://www.nativewind.dev/) (Tailwind CSS), custom gradient components and [Lucide](https://lucide.dev/) icons
- **Lists:** [LegendList](https://legendapp.com/open-source/list/) for optimized list rendering
- **Embeds:** [react-native-webview](https://github.com/react-native-webview/react-native-webview) for the Instagram feed
- **Date Handling:** [date-fns](https://date-fns.org/) for accurate countdown calculations
- **Builds:** [EAS Build](https://docs.expo.dev/build/introduction/)

## 🗄️ Data Model

| Firestore path | Content | Access |
|---|---|---|
| `editions/{edition}/participants/{countryId}` | Country, artist, song, genre, wins, flag and Spotify link | Read for signed-in users, written only by the seed script |
| `users/{uid}/rankings/{edition}` | `{scores: {countryId: points}}` | Read, write and delete by the owner only |

The participants shown are those of the **2026** edition. They will be updated to the 2027 edition as soon as every country has announced its artist and song. The active edition is set in `utils/edition.ts`.

## 📁 Project Structure

```
app/          Screens and navigation (Expo Router)
components/   Reusable UI components (components/ui contains the Gluestack components)
context/      Authentication and theme providers
data/         Firestore queries and mutations (TanStack Query hooks)
hooks/        Custom hooks
service/      Firebase initialisation
scripts/      Seed script for the Firestore participants
types/        Shared TypeScript types
utils/        Helpers (dates, images, layout, notifications)
```

## 📱 Installation & Demo (Android)

You can test the app directly on an Android device:

1. **Download the APK:** Download the app via [GitHub Releases](https://github.com/ReinoutvanderWulp/EuroScore/releases).
2. **Installation:** Open the `.apk` file on your phone. Allow "Installation from unknown sources" if prompted by your system.

## 👨‍💻 Author
**Copyright © 2026 Reinout van der Wulp. All rights reserved.**

Unauthorized copying, modification, or distribution of this code via any medium is strictly prohibited. Personal use for educational review is permitted, but no part of this project may be used for commercial purposes or redistributed without prior written consent.
