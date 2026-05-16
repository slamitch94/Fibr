# Fibr 🌱

A playful, cross-platform fiber intake tracker built with React Native + Expo.

## Tech Stack

- **Framework**: React Native + Expo (SDK 52) with Expo Router
- **Styling**: NativeWind (TailwindCSS for React Native)
- **State**: Zustand
- **Backend**: Supabase (Auth, Postgres, RLS)
- **Nutrition API**: USDA FoodData Central
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on web
npx expo start --web
```

## Project Structure

```
Fibr/
├── app/                  # Expo Router screens
│   ├── (auth)/           # Sign in / sign up
│   ├── (tabs)/           # Main tab screens (home, search, history, settings)
│   ├── _layout.tsx       # Root layout
│   └── index.tsx         # Entry redirect
├── src/
│   ├── components/       # Reusable UI components
│   ├── lib/              # Supabase client, USDA API
│   ├── stores/           # Zustand stores
│   ├── types/            # TypeScript types
│   └── utils/            # Helpers, constants
├── assets/               # App icons & splash
├── Planning/             # Architecture docs
└── .env                  # Environment variables (not committed)
```

## Environment Variables

Create a `.env` file at the project root:

```
EXPO_PUBLIC_USDA_API_KEY=your_usda_key
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Features (MVP)

- 🔍 Food search powered by USDA FoodData Central
- 📊 Fiber tracking with daily progress ring
- 🔥 Streaks for meeting daily goals
- 🌿 Smart suggestion cards
- ⚙️ Customizable daily fiber goal
- 📋 Entry history with daily grouping
- 🔐 Auth via Supabase (with demo mode)
