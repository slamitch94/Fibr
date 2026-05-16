# Fibr — Product & Architecture Plan

## 1. Executive Summary

Fibr is a playful, cross-platform fiber tracking app for general wellness users who want a low-friction way to understand their fiber intake, hit a daily goal, and discover more high-fiber foods they’ll actually want to eat. The product’s core loop is simple: search a food, enter grams, see fiber instantly, and build a streak by meeting your goal. The app will ship as a single codebase for iOS, Android, and web, with offline-first logging, cross-device sync, personalized in-app suggestion cards, and a lightweight ad model that preserves the experience.

## 2. Assumptions & Open Questions

### Assumptions from the planning answers

- Target audience: general wellness.
- Success metric: high daily active use.
- MVP scope: food search, grams-based logging, fiber calculation, daily fiber goal, user accounts.
- Sync: required.
- Offline support: important.
- Nutrition tracking depth: fiber only for v1.
- Goal handling: customizable, seeded with recommended daily fiber intake.
- Input methods: text search + grams only for MVP.
- Suggestions: in-app cards.
- Personalization signals: prior logs, dietary preferences, time of day, seasonal trends.
- Privacy stance: avoid location-based personalization by default.
- Gamification: streaks for hitting fiber goals.
- Monetization: free with ads.
- UX vibe: playful.
- Team: solo developer.
- Preferred stack assumption: React Native + Expo.
- Budget: free-tier first.
- Launch timing: ASAP.
- Source control/product stance: closed-source.
- Non-functional defaults: modest early scale, snappy UX, WCAG AA, English-first, lightweight privacy-friendly analytics/crash reporting.
- Integrations: none for now.
- Optimization priority for nutrition source: fiber accuracy.

### Open question

- **Nutrition API vendor confirmation**: the supplied `NUTRITION_API_KEY` is an opaque token and is not enough to confidently identify the exact provider from format alone. My recommendation is to treat it as a placeholder secret until the provider is confirmed. For this app, I would choose a source of truth that maximizes nutrient accuracy over marketing-friendly search UX.

## 3. Target Users & Personas

### Persona 1 — Busy wellness tracker
- Wants to eat better without using a complicated calorie app.
- Needs a fast way to log lunch and know whether they’re on track.
- Job to be done: “Let me enter food quickly and see whether I’m hitting my fiber goal.”

### Persona 2 — Goal-driven improver
- Is trying to build healthier habits and respond well to streaks and visual progress.
- Needs small wins and a playful experience that keeps them returning daily.
- Job to be done: “Help me stay consistent and make progress feel rewarding.”

### Persona 3 — Plant-forward eater
- Already eats many high-fiber foods and wants discovery, variety, and reminders.
- Needs suggestions that fit preferences and rotate intelligently.
- Job to be done: “Show me new high-fiber foods I’ll like, without nagging me.”

## 4. Core User Journeys

### 1) Onboarding and goal setup
1. User creates an account.
2. App explains the fiber goal concept in playful language.
3. App seeds the daily goal with the recommended intake.
4. User can customize the goal later.
5. App shows the home dashboard with a friendly first suggestion.

### 2) Logging a food
1. User searches for a food, e.g. “edamame”.
2. App returns the most likely matches.
3. User chooses one, enters grams, and taps save.
4. App calculates fiber for that amount and stores the entry.
5. Daily progress updates immediately.

### 3) Viewing daily progress
1. Home screen shows fiber consumed, goal, and streak status.
2. User sees what remains to hit the goal.
3. A compact timeline or list shows recent entries.
4. Local cache makes this screen fast even offline.

### 4) Receiving a suggestion
1. App surfaces an in-app card with a high-fiber food.
2. Suggestion is based on prior logs, preferences, time of day, and seasonal patterns.
3. The user can log it directly or dismiss it.
4. Dismissal is remembered to avoid repetition.

### 5) Maintaining a streak
1. At the end of the day, the app checks whether the fiber goal was met.
2. If yes, the streak increments.
3. If not, the app gently resets and encourages a fresh start.
4. The streak is framed positively, not guilt-inducing.

## 5. Feature Set

### MVP
- User accounts.
- Food search.
- Grams-based logging.
- Fiber calculation.
- Daily fiber goal with sensible default and custom edit.
- Cross-device sync.
- Offline-first local cache and queued sync.
- In-app suggestion cards.
- Streaks for hitting fiber goals.
- Basic ad slots reserved in the UI.

### v1
- Better fuzzy food matching and search aliases.
- More refined suggestion ranking.
- Local reminders and push notification support.
- Better analytics and crash reporting.
- Web/mobile polish and accessibility refinement.
- Ad delivery activated with low-impact placements.

### v2+
- Barcode scanning.
- Photo recognition.
- Voice input.
- Favorites and recent foods.
- Recipe and restaurant meal support.
- Smarter personalization, including embeddings or collaborative filtering.
- Optional integrations later if needed.

## 6. Recommended Tech Stack

### Cross-platform framework
- **Primary**: React Native + Expo + Expo Router + TypeScript.
- **Why**: single codebase for iOS, Android, and web; fast iteration for a solo developer; strong ecosystem for offline sync, notifications, and app store delivery.
- **Alternatives considered**: Flutter, Kotlin Multiplatform.

### Language(s) and tooling
- **Primary**: TypeScript, Expo SDK, EAS Build/Submit, pnpm.
- **Why**: keeps client and server-adjacent code strongly typed and easier to maintain solo.
- **Alternatives considered**: Dart, Kotlin.

### State management & data layer
- **Primary**: TanStack Query for server state + Zustand for local UI state.
- **Why**: simple, predictable, and lightweight; avoids over-engineering.
- **Alternatives considered**: Redux Toolkit, Jotai.

### Local storage / offline cache
- **Primary**: Expo SQLite + Drizzle ORM.
- **Why**: structured offline storage for food entries, sync queue, and cached nutrition lookups.
- **Alternatives considered**: MMKV for small state, WatermelonDB for more advanced sync-heavy use cases.

### Backend approach
- **Primary**: Supabase (Postgres, Auth, Edge Functions, RLS, Realtime, Cron/Scheduled jobs).
- **Why**: fastest path for a solo dev; handles auth, DB, server-side proxying, and row-level security.
- **Alternatives considered**: Firebase, custom Node/Go backend.

### Auth provider
- **Primary**: Supabase Auth.
- **Why**: simple account creation, email-based sign-in, and easy mobile/web integration.
- **Alternatives considered**: Clerk, Firebase Auth.

### Database & schema strategy
- **Primary**: Postgres in Supabase with RLS on every user-owned table.
- **Why**: clear relational model for logs, goals, suggestions, and sync metadata; easy analytics queries.
- **Strategy**: keep food nutrition records canonical, cache provider results, and use materialized views or summary queries for daily totals.

### Nutrition API choice + caching strategy + fallback plan
- **Primary recommendation**: **USDA FoodData Central** as the source of truth for nutrient data.
- **Why**: best fit for **fiber accuracy**, free usage, authoritative data, and clean grams-based normalization.
- **Trade-off**: fuzzy matching is less polished than commercial APIs.
- **Fallback/search layering**: build an internal alias cache and normalization layer first; if a food is not found, show the closest matches from cached synonyms and a curated fallback search path.
- **If you want to optimize search UX more than accuracy later**: consider a secondary search-only provider such as Nutritionix or Edamam, but keep FDC as the nutrient authority.
- **Key note**: the supplied `NUTRITION_API_KEY` does not uniquely identify a vendor from format alone; confirm the provider before wiring it up.
- **Caching strategy**: cache normalized food records by canonical name + provider ID + alias set; store per-100g nutrient data and a last-verified timestamp; use a short TTL for search results and a longer TTL for nutrient payloads.
- **Quota fallback**: if the provider is unavailable or rate-limited, fall back to cached food aliases and recent matches; if still unresolved, let the user save a custom food entry with manual grams and a warning that nutrient confidence is lower.

### Suggestions / recommendation engine
- **Primary**: rule-based ranking on the backend.
- **Why**: transparent, fast, and easy to control early on.
- **Signals**: fiber density, recent logs, dietary preferences, seasonal relevance, time of day, and variety penalty.
- **Alternatives considered**: on-device heuristics, embeddings, collaborative filtering.
- **Roadmap**: start with score-based cards; later add behavioral embeddings once enough usage data exists.

### Notifications
- **Primary**: Expo Notifications for local reminders and eventual push.
- **Why**: works well in Expo-managed workflows and supports both mobile platforms.
- **Alternatives considered**: OneSignal, Firebase Cloud Messaging.

### Analytics & crash reporting
- **Primary**: Sentry for crash reporting + PostHog for lightweight product analytics.
- **Why**: good free tiers, privacy-friendly setup, and works across web/mobile.
- **Rule**: never send raw food search strings or health-sensitive details into analytics unless absolutely necessary and explicitly anonymized.
- **Alternatives considered**: Firebase Crashlytics, Plausible/Umami.

### CI/CD, app store delivery, and web hosting
- **Primary**: GitHub Actions + EAS Build/Submit + Vercel for web hosting.
- **Why**: clean solo workflow; EAS handles mobile builds, Vercel handles the web app, GitHub Actions handles validation.
- **Alternatives considered**: Fastlane-only release flow, Netlify.

### Testing strategy
- **Primary**: Vitest for business logic, React Native Testing Library for components, Playwright for web flows, and Maestro for critical mobile flows if needed.
- **Why**: balances speed and realism without overbuilding the test suite.
- **Focus**: nutrition math, offline sync behavior, search result normalization, and daily goal/streak logic.
- **Alternatives considered**: Jest, Detox.

## 7. System Architecture

```mermaid
flowchart LR
  subgraph Client[Expo App: iOS / Android / Web]
    UI[Expo Router UI]
    Local[(SQLite cache + sync queue)]
    Ads[Ad slots]
  end

  subgraph Supabase[Supabase Backend]
    Auth[Supabase Auth]
    DB[(Postgres + RLS)]
    Edge[Edge Functions / API proxy]
    Cron[Scheduled jobs]
  end

  Nutrition[USDA FoodData Central]
  Analytics[Sentry + PostHog]
  Push[Expo Push Service]
  AdsNet[AdMob / web ad network]

  UI <--> Local
  UI --> Auth
  UI --> DB
  UI --> Edge
  Edge --> Nutrition
  Edge --> DB
  Cron --> DB
  UI --> Analytics
  UI --> Push
  UI --> Ads
  Ads --> AdsNet
```

### Key security note
- The nutrition API key lives **only on the server side** inside Supabase secrets / environment variables.
- The client should never call the nutrition vendor directly.
- The backend acts as a thin proxy and normalization layer so that the key is never exposed in the app bundle, web build, or logs.

## 8. Data Model

### Core tables

#### `profiles`
- `id` (UUID, PK, references auth user)
- `display_name`
- `timezone`
- `created_at`
- `updated_at`

#### `daily_goals`
- `id` (UUID, PK)
- `user_id` (FK)
- `fiber_goal_g`
- `effective_from`
- `is_default_seeded`
- `created_at`
- `updated_at`
- **Index**: `(user_id, effective_from desc)`

#### `food_items`
- `id` (UUID, PK)
- `provider`
- `provider_food_id`
- `canonical_name`
- `brand_name` (nullable)
- `per_100g_fiber_g`
- `serving_size_g` (nullable)
- `confidence_score`
- `last_verified_at`
- `is_custom`
- `created_at`
- **Indexes**: `(provider, provider_food_id)`, `(canonical_name)`

#### `food_item_aliases`
- `id` (UUID, PK)
- `food_item_id` (FK)
- `alias_text`
- `source`
- `created_at`
- **Index**: `(alias_text)`

#### `food_entries`
- `id` (UUID, PK)
- `user_id` (FK)
- `food_item_id` (FK, nullable for custom manual items)
- `food_name_snapshot`
- `grams`
- `fiber_g`
- `logged_at`
- `timezone`
- `source` (`search`, `recent`, `manual`)
- `created_at`
- **Indexes**: `(user_id, logged_at desc)`, `(user_id, created_at desc)`

#### `suggestions`
- `id` (UUID, PK)
- `user_id` (FK)
- `food_item_id` (FK)
- `score`
- `reason`
- `suggestion_date`
- `shown_at`
- `dismissed_at`
- `accepted_at`
- **Indexes**: `(user_id, suggestion_date desc)`, `(user_id, shown_at desc)`

#### `preferences`
- `id` (UUID, PK)
- `user_id` (FK)
- `dietary_tags` (JSONB)
- `notification_prefs` (JSONB)
- `suggestion_prefs` (JSONB)
- `created_at`
- `updated_at`

#### `sync_outbox`
- `id` (UUID, PK)
- `user_id` (FK)
- `entity_type`
- `entity_id`
- `operation`
- `payload` (JSONB)
- `created_at`
- `processed_at`
- **Index**: `(user_id, processed_at)`

### Relationships
- One user has one profile, many goals over time, many entries, many suggestions, many preferences rows over time if versioned.
- `food_entries` optionally reference a canonical `food_item`.
- `food_item_aliases` accelerate fuzzy matching and search caching.

## 9. Key Algorithms

### Fiber computation
1. Normalize the food record to a canonical per-100g format whenever possible.
2. If the provider gives fiber per serving, convert using serving weight:
   - `fiber_per_100g = (fiber_per_serving / serving_size_g) * 100`
3. Convert user input grams to fiber:
   - `fiber_g = (per_100g_fiber_g * grams) / 100`
4. Round display values to one decimal place; keep stored values at higher precision.
5. If the provider only returns a serving without weight, show a confidence warning and prefer alternate matches.

### Suggestion engine
1. Start with a candidate pool of high-fiber foods from the cache.
2. Score each candidate with a simple weighted formula:
   - `fiber_density`
   - `preference_match`
   - `time_of_day_fit`
   - `seasonal_fit`
   - `variety_bonus`
   - `repeat_penalty`
3. Exclude items logged recently unless they are strongly preferred.
4. Rank and surface the top 3–5 cards.
5. Persist shown/dismissed state so the same card does not repeat too often.
6. Use server-side generation so the same logic works across devices.

### Streak logic
- A day counts as successful if the user’s total fiber for their local day meets or exceeds the goal.
- Streaks are evaluated in the user’s timezone, not UTC.
- If the goal is hit, increment streak; if not, reset gracefully without punitive language.

## 10. API Design

### 1) Search food
`POST /api/food/search`

**Request**
```json
{ "query": "edamame" }
```

**Response**
```json
{
  "results": [
    {
      "foodItemId": "uuid",
      "name": "Edamame, cooked",
      "fiberPer100g": 5.2,
      "source": "USDA FoodData Central",
      "matchScore": 0.96
    }
  ]
}
```

### 2) Log entry
`POST /api/food/entries`

**Request**
```json
{ "foodItemId": "uuid", "grams": 50, "loggedAt": "2026-05-16T08:00:00Z" }
```

**Response**
```json
{
  "entryId": "uuid",
  "fiberG": 2.6,
  "dayTotalFiberG": 11.8,
  "goalFiberG": 25
}
```

### 3) Get day summary
`GET /api/day-summary?date=2026-05-16`

**Response**
```json
{
  "date": "2026-05-16",
  "fiberG": 11.8,
  "goalFiberG": 25,
  "remainingFiberG": 13.2,
  "streakDays": 4,
  "entries": []
}
```

### 4) Get suggestions
`GET /api/suggestions?date=2026-05-16`

**Response**
```json
{
  "cards": [
    {
      "foodItemId": "uuid",
      "title": "Chia seeds",
      "reason": "High fiber density and not logged recently",
      "score": 0.91
    }
  ]
}
```

### 5) Set goal
`PUT /api/goals/current`

**Request**
```json
{ "fiberGoalG": 28 }
```

**Response**
```json
{ "fiberGoalG": 28, "updatedAt": "2026-05-16T08:00:00Z" }
```

### 6) Sync
`POST /api/sync`

**Request**
```json
{
  "lastSyncAt": "2026-05-15T10:00:00Z",
  "changes": [
    { "entityType": "food_entry", "operation": "create", "payload": {} }
  ]
}
```

**Response**
```json
{
  "serverChanges": [],
  "nextSyncAt": "2026-05-16T08:00:00Z"
}
```

## 11. UX & Visual Design Direction

### Overall direction
- Playful, encouraging, and slightly whimsical.
- Make fiber feel like a positive daily quest, not a medical chore.
- Keep the main home screen very clear: current fiber, goal progress, streak, and one strong next action.

### Design system choice
- **Primary**: NativeWind with a small set of custom primitives and Lucide icons.
- **Why**: fast for a solo dev, flexible for a playful brand, works well across mobile and web.
- **Supporting choices**: animated transitions with Reanimated/Moti, consistent spacing tokens, high-contrast accessible colors.

### Key screens
- Onboarding / account creation.
- Home dashboard with progress ring and streak.
- Food search + result picker.
- Food log sheet with grams input.
- Suggestions card rail.
- Goal settings.
- History / daily log view.

### Creative hook
- Use a **fiber garden** metaphor: each logged food grows a little garden on the home screen.
- Streaks can appear as a living vine or sprout that gets healthier as the user stays consistent.
- Suggestion cards can be framed as “next sprouts to try.”

### Accessibility commitments
- WCAG AA contrast.
- Large touch targets.
- Clear labels for screen readers.
- Avoid relying on color alone to show progress.
- Keep numeric summaries readable at a glance.

## 12. Privacy, Security & Compliance

- Store `NUTRITION_API_KEY` only in server-side secrets / environment variables.
- Use Supabase RLS for every user-owned table.
- Do not send sensitive nutrition logs into analytics payloads.
- Provide account deletion and data export paths from the start.
- Encrypt traffic in transit via HTTPS; use managed database encryption at rest.
- Keep ad placements contextual and low impact; do not use overly invasive interstitials.
- Even without formal GDPR/HIPAA requirements, design the system as if users expect privacy and control.

## 13. Non-Functional Requirements

- **Performance**: first meaningful dashboard render should feel instant from cache; most core interactions should complete in under 1 second after the data is local.
- **Scale**: handle modest early launch traffic without manual intervention.
- **Accessibility**: WCAG AA, keyboard support on web, and solid screen reader labels.
- **Internationalization**: English-first, but keep strings externalized and units/date logic locale-safe.
- **Observability**: crash-free session tracking, backend error alerts, and simple event logs for sync failures.
- **Reliability**: offline logging must never lose user-entered entries.

## 14. Risks & Mitigations

### 1) Food data search feels flaky
- **Mitigation**: alias cache, fuzzy matching, recent items, and a clear result-selection flow.

### 2) Fiber values differ across data sources
- **Mitigation**: use a single source of truth for nutrition values and normalize everything to per-100g.

### 3) Offline sync conflict complexity
- **Mitigation**: append-only log entries, server reconciliation, and last-write-wins only where safe.

### 4) Ads hurt the experience
- **Mitigation**: keep ads low impact, use reserved slots, and avoid interstitials on core logging flows.

### 5) Retention drops after novelty fades
- **Mitigation**: streaks, subtle gamification, and suggestion cards that feel genuinely useful.

### 6) Single-dev scope creep
- **Mitigation**: keep MVP narrow, defer photo/barcode/voice input, and avoid overbuilding the backend.

### 7) API quota / third-party outage
- **Mitigation**: cache aggressively, serve from local data when possible, and fall back to custom entries if the provider fails.

### 8) App store / policy issues around health and ads
- **Mitigation**: avoid medical claims, clearly label the app as a wellness tracker, and keep privacy disclosures straightforward.

## 15. Milestones & Roadmap

### Week 1 — Foundations
- Confirm the nutrition provider.
- Set up Expo app, Supabase project, and base database schema.
- Implement auth and profile creation.
- Build the home screen shell.

**Exit criteria**: user can sign up, land on a shell dashboard, and data model is in place.

### Week 2 — Core logging loop
- Implement food search proxy.
- Implement grams-based entry creation.
- Normalize fiber math.
- Show daily totals and goal progress from local cache.

**Exit criteria**: user can search a food, log grams, and see fiber totals update.

### Week 3 — Sync and offline
- Add local SQLite cache and sync queue.
- Implement cross-device sync and conflict handling.
- Make the app usable offline for logging and summary viewing.

**Exit criteria**: entries persist offline and reconcile when back online.

### Week 4 — Retention layer
- Add suggestion cards.
- Add streak logic.
- Refine goal settings and default intake seeding.
- Add lightweight local reminders if needed.

**Exit criteria**: the app has a daily habit loop, not just a logbook.

### Week 5 — Monetization and polish
- Add ad slots and ensure they do not block core flows.
- Add analytics/crash reporting.
- Polish playful visuals, accessibility, and loading states.

**Exit criteria**: app feels coherent, shippable, and revenue-ready.

### Week 6 — Test, beta, and launch prep
- Run manual QA and automated tests.
- Fix edge cases in search, sync, and nutrition calculations.
- Prepare web deployment and mobile store submission.

**Exit criteria**: release candidate is stable, accessible, and launchable.

## 16. Definition of Done for MVP

- Users can sign up and log in.
- Users can search for a food and select the correct match.
- Users can enter grams and get correct fiber calculation.
- Users can set and edit a daily fiber goal.
- Users can view current-day progress and recent entries.
- Users can log offline and sync later.
- Users see streak status when goals are met.
- Users get in-app suggestion cards.
- Data is protected by RLS and the nutrition API key is server-side only.
- Core flows are tested.
- The UI is accessible and playful.
- Ad placements exist without damaging the core experience.

## 17. Creative Stretch Ideas

### Ideas to explore later
1. **Fiber garden / rainbow home screen** — each logged plant food grows the user’s garden.
2. **Fiber bingo** — weekly challenges like “hit 5 different plant foods.”
3. **Recipe remix button** — suggest how to increase fiber in a meal.
4. **AI photo logging** — snap a meal photo and propose likely foods.
5. **Apple Watch complication** — quick glance at daily fiber progress.
6. **Fiber trail map** — visualize the variety of plant foods over the week.
7. **Grocery aisle nudges** — save high-fiber foods to a quick shopping shortlist.

### Priority picks
- **Fiber garden / rainbow home screen**.
- **Fiber bingo**.
- **Recipe remix button**.

## 18. Immediate Next Steps

1. Confirm the nutrition vendor behind `NUTRITION_API_KEY` and decide whether the app should use USDA FoodData Central as the source of truth.
2. Create the Supabase project and finalize the schema for `profiles`, `food_items`, `food_entries`, and `daily_goals`.
3. Build the Expo app shell with auth, home dashboard, and food search entry points.
4. Implement the server-side nutrition proxy and the per-100g fiber normalization pipeline.
5. Wire up offline SQLite cache, sync queue, and the first streak calculation.
