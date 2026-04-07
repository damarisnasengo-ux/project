# SeatSync — React Native (Expo) — Vanilla JavaScript

Campus venue booking & management app, migrated from TypeScript/React-web to **vanilla JavaScript + React Native (Expo)**.

---

## 📁 Project Structure

```
seatsync-rn/
├── App.js                        # Root: splash, login, navigation logic
├── app.json                      # Expo config
├── babel.config.js               # Babel + module aliases
├── package.json                  # Dependencies
└── src/
    ├── constants/
    │   └── index.js              # Colors, roles, venues, users (replaces types.ts + constants.ts)
    ├── services/
    │   └── mockApi.js            # Simulated async API (TS → JS)
    ├── components/
    │   ├── UI.js                 # Card, Button, Input, Badge, Avatar
    │   └── Layout.js             # AppLayout (header + bottom nav)
    └── screens/
        ├── HomeScreen.js         # Dashboard + live activity
        ├── BookScreen.js         # Reserve a venue
        ├── MyBookingsScreen.js   # Personal booking ledger
        ├── ApprovalsScreen.js    # Admin: approve/reject requests
        ├── ScheduleScreen.js     # Weekly campus plan (timeline)
        ├── PaymentScreen.js      # Subscription billing (Admin only)
        └── ProfileScreen.js      # User profile + logout
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

```bash
npm install -g expo-cli
```

### 2. Install dependencies

```bash
cd seatsync-rn
npm install
```

### 3. Add missing Expo/RN packages

```bash
npx expo install @react-native-picker/picker
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-safe-area-context react-native-screens
npx expo install react-native-gesture-handler react-native-reanimated
npm install react-native-animatable
```

### 4. Run the app

```bash
# Start Expo dev server
npx expo start

# Then press:
# i  → iOS Simulator
# a  → Android Emulator
# w  → Web browser
# Scan QR code with Expo Go app on your phone
```

---

## 🔑 Demo Login Credentials

| Role      | Email                   | Password  |
|-----------|-------------------------|-----------|
| Lecturer  | james@campus.edu        | password  |
| Class Rep | sarah@student.edu       | password  |
| Admin     | admin@campus.edu        | password  |
| Student   | mark@student.edu        | password  |

> Use the **Role Quick-Links** on the login screen to autofill the email.

---

## ✅ What Changed (TypeScript → JavaScript)

| TypeScript Feature         | JavaScript Equivalent                     |
|----------------------------|-------------------------------------------|
| `enum UserRole { ... }`    | `export const UserRole = { ... }`         |
| `interface User { ... }`   | Plain objects + JSDoc comments            |
| `React.FC<Props>`          | Regular function components               |
| `: string`, `: boolean`    | Removed — plain JS props                  |
| `as React.CSSProperties`   | Removed — RN uses `StyleSheet` objects    |
| `Omit<Booking, 'id'>`      | Plain object destructuring                |

## ✅ TypeScript/Web → React Native Changes

| Web (Original)              | React Native                                 |
|-----------------------------|----------------------------------------------|
| `<div>`, `<span>`           | `<View>`, `<Text>`                           |
| `<button>`                  | `<TouchableOpacity>`                         |
| `<input>`                   | `<TextInput>`                                |
| `<img>`                     | `<Image>`                                    |
| `<form onSubmit>`           | Button `onPress` handler                     |
| Tailwind CSS classes        | `StyleSheet.create({})` objects              |
| CSS animations (`animate-`) | `react-native-animatable`                    |
| `localStorage`              | `@react-native-async-storage/async-storage` |
| `window.confirm()`          | `Alert.alert()`                              |
| `alert()`                   | `Alert.alert()`                              |
| Vite + index.html           | Expo entry point                             |
| `<select>`                  | `@react-native-picker/picker`                |
| CSS dark mode (`.dark`)     | State-driven conditional styles              |

---

## 📦 Key Libraries Used

| Library                            | Purpose                          |
|------------------------------------|----------------------------------|
| `expo` ~52                         | Build toolchain & native APIs    |
| `react-native` 0.76                | Core RN framework                |
| `@react-navigation/bottom-tabs`    | Tab navigation                   |
| `@react-navigation/stack`          | Stack navigation                 |
| `react-native-safe-area-context`   | Safe area insets (notch/bars)    |
| `react-native-animatable`          | Declarative animations           |
| `@react-native-async-storage`      | Persistent key-value storage     |
| `@react-native-picker/picker`      | Native dropdown picker           |
| `react-native-reanimated`          | Advanced animation engine        |
| `date-fns`                         | Date utilities                   |
