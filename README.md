# AI-Powered Bill Reminder & Payment Module (React Native)

A production-structured React Native (TypeScript) module for an AI-powered Bill Reminder & Payment experience, covering Electricity, Mobile Recharge, DTH, Broadband, and Credit Card bills.

---

## Tech Stack

- **Framework**: React Native + TypeScript
- **Navigation**: React Navigation (Bottom Tabs + Native Stack with `fade` transitions)
- **State Management**: Redux Toolkit (`billsSlice`)
- **Data Fetching & Caching**: TanStack React Query (`staleTime` / `gcTime` + `useInfiniteQuery`)
- **Offline Storage & Connectivity**: `@react-native-async-storage/async-storage` + `@react-native-community/netinfo`
- **Icons**: `lucide-react-native`

---

## Folder Structure

```text
src/
├── components/
│   ├── assistant/       # AiAssistantModal (Bonus Scenario)
│   ├── bills/           # AiRecommendationCard, BillCard, BillHistoryRow, NotificationCard
│   └── common/          # BillIcon, HeaderBar, OfflineBanner, StatusBadge
├── data/                # Static dummyData + 520+ bill history generator
├── hooks/               # React Query hooks (useUpcomingBills, useBillHistory, useAiRecommendation)
├── navigation/          # AppNavigator (Bottom Tabs + Stack)
├── screens/             # UpcomingBillsScreen, BillHistoryScreen, ReminderDetailsScreen, NotificationsScreen, PaymentSuccessScreen
├── services/            # billApiService (simulated API), storageService (AsyncStorage)
├── store/               # Redux Toolkit store & billsSlice
├── theme/               # colors, typography, spacing, radius
└── types/               # TypeScript interfaces
```

---

## How to Run

```sh
# Install dependencies
npm install

# Run on Android
npm run android

# Run on iOS
npm run ios

# Build Android Release Bundle (.aab) and open output folder
npm run bundle:android
```

---

## Assessment Documentation

### 1. UI Development & Navigation

- **Upcoming Bills Screen (Dashboard)**: Displays the AI Smart Reminder card (`Electricity Bill Due in 3 Days`, `Amount: ₹1,850`, `Pay Now to avoid late fees.`), upcoming bills across all 5 categories, and one-click **Pay Now**.
- **Bill History Screen**: Displays 520+ payment records with category filtering, infinite-scroll pagination, and clickable bill details.
- **Reminder Details Screen**: Shows bill summary, AI pattern insight, late payment warning, and one-click payment.
- **Notifications Screen**: Displays due date reminders, late payment warnings, and AI-generated recommendations with unread badges.
- **Payment Success Screen**: Green confirmation screen with transaction ID and receipt summary.

### 2. API Integration & Error Handling

- Uses React Query (`useUpcomingBills`, `useAiRecommendation`, `useBillHistory`) backed by `billApiService` and static `dummyData`.
- Handles loading states with `ActivityIndicator`, API/offline errors with a user-friendly message and **Retry** button, and supports pull-to-refresh.

### 3. Performance Optimization (500+ Bill Records)

- **Virtualized List**: Uses `FlatList` with `getItemLayout`, `initialNumToRender={12}`, `maxToRenderPerBatch={15}`, `windowSize={7}`, and `removeClippedSubviews`.
- **Pagination**: Loads 25 records per page via `useInfiniteQuery` (`onEndReached`).
- **Caching**: Configures `staleTime` (5–10 mins) and `gcTime` so switching tabs does not re-fetch data.

### 4. State Management Strategy

- **Local Component State**: UI-only state such as modal visibility, filter chips, chat input, and typing indicator.
- **Redux Toolkit**: Shared app state including `paidBillIds`, `recentPayments`, `notifications`, `isOffline`, and `aiChatMessages`.
- **AsyncStorage**: Persists upcoming bills, AI recommendations, and recent bill history for offline access when `NetInfo` detects no internet.

### 5. AI-Assisted Development & Verification

- Used AI tooling to scaffold modular TypeScript components, interfaces, and `FlatList` performance optimizations.
- Verified code quality with `npx tsc --noEmit` (0 TypeScript errors) and tested offline mode, keyboard handling, and pagination.

---

## Screenshots

- Home Dashboard (AI Smart Reminder + Upcoming Bills)
- Bill Details & Late Payment Warning
- Payment Success Screen
- Bill History + Category Filter
- Notifications (Unread Alerts)
- AI Bill Assistant
- Offline Mode Banner
