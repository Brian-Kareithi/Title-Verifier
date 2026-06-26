# Title Verifier

A React Native (Expo) app for verifying project title uniqueness. Users can search existing academic projects, get AI-powered suggestions via chat, and view dashboard analytics — all backed by Firebase.

## Features

- **Verify titles** — Search existing projects to check similarity
- **Chat advisor** — Get improvement suggestions for project titles
- **Dashboard** — View project statistics by department
- **Guest access** — Use the app without signing up
- **Auth** — Email/password registration and login via Firebase
- **Firestore** — All project data fetched from Firebase (auto-seeded on first launch)

## Tech Stack

- React Native (Expo)
- TypeScript
- Firebase Auth + Firestore
- React Navigation (native stack + bottom tabs)
- Google Generative AI

## Project Structure

```
src/
  components/     Reusable UI (Button, Input, ProjectCard, SimilarityBar)
  config/         Firebase initialization
  constants/      Seed data for Firestore
  hooks/          Custom hooks (useAuth)
  navigation/     App navigator + tab navigator
  screens/auth/   Login, Signup
  screens/app/    Home (verify), Chat (advisor), Dashboard, Profile
  services/       Firestore CRUD operations + auto-seed
  types/          Shared TypeScript interfaces
```

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android/iOS) or press `w` for web.

## Firebase Setup

The app connects to Firebase using the credentials in `src/config/firebase.ts`. Firestore is auto-seeded with 20 sample projects on first launch if the `projects` collection is empty.
