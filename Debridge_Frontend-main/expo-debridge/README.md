# 📱 DeBridge Mobile App (React Native + Expo)

This is the **mobile app** for [DeBridge](#), a matchmaking platform connecting **service users** to **verified providers** (e.g. plumbers, electricians, designers, etc.). Built with **React Native** via **Expo**, the app serves both sides of the marketplace:

- 🧑‍🔧 **Service Providers** (SPs)
- 👥 **Service Users** (SUs)

Targeted for smooth performance on **low-end devices**, especially in **Nigeria & Africa**.

---

## 🚀 Features

### ✅ MVP Modules

#### 1. **Auth/Onboarding**
- Sign up/login (email + social)
- Location permission setup
- KYC verification (for SPs via Smile ID)
- SP service selection & profile config

#### 2. **Profile Management**
- View/edit user or provider profile
- Availability toggle (SPs)
- View KYC status
- History of requests, ratings, reviews
- Notification preferences

#### 3. **Service Requests (SU Focused)**
- Create/edit/delete service requests
- Tag, describe, set budget/urgency
- Auto-location capture (`expo-location`)
- Mark as complete or raise disputes

#### 4. **Requests Feed (SP Focused)**
- Live feed of nearby open requests
- Claim requests (buying leads)
- Chat & live location once accepted
- SPs can reject/cancel before job begins

#### 5. **Chat & Real-Time**
- In-app messaging (`socket.io-client`)
- Media sharing support
- Typing indicators, delivery status
- Voice/video (WebRTC support - WIP)
---

## 🧱 Folder Structure

```bash
/app                 # Screens & routes (expo-router)
/modules             # Domain modules (auth, chat, profile, etc.)
  /auth
    /components
    /services        # API calls, interceptors
    /hooks
    /libs            # Reusable logic (validators, formatters)
  /chat
    /components
    /services        # Chat API, socket client
    /hooks
    /libs            # Chat-specific logic

/components          # Shared UI (Button, Card, Modal, etc.)
/hooks               # Global reusable hooks
/store               # Zustand global state (auth, theme, etc.)
/services            # Axios instance, interceptors, socket client
/consts              # Static configs (roles, colors, etc.)
/utils               # Helpers (formatting, validators, etc.)
/assets              # Images, icons, fonts
```

---

## 🛠️ Tech Stack

### 🔧 Core

* **React Native** (via **Expo SDK**)
* **TypeScript** everywhere
* **expo-router** for routing
* **zustand** for global state
* **axios** for API calls
* **react-query** for data caching

### 📦 UI/UX

* `twrnc` — Tailwind-style classnames for RN
* `react-native-paper` — UI component lib (for fast prototyping)
* `react-native-reanimated` — Smooth animations + gestures

### 🔐 Auth & Storage

* `expo-secure-store` — Token storage
* Smile ID — KYC verification (SPs only)

### 📡 Real-time & Location

* `socket.io-client` — Live chat/events
* `react-native-geolocation-service` — Accurate geolocation
* `react-native-webrtc` — (Voice/video support in progress)

### 🔔 Notifications

* `expo-notifications`

### 📊 Monitoring

* `posthog-react-native` — Product analytics
* `sentry-expo` — Crash tracking & performance

---

## 🧪 Dev Notes

* Use `expo start` to launch the dev server.
* Components and logic are modularized per feature for better team scaling.
* All services use **intercepted Axios** with auto token refresh.
* Prefer using shared UI components from `/components` for consistent design.

---

## 📦 Setup

```bash
npm install
npx expo start
```

> You’ll need a `.env` file with API base URLs, Sentry DSN, PostHog key, etc.

---

## 📍 Contributors

* 👨‍💻 Senior Engineer: [@senior] Engr. Lateef
* 👨‍💻 Frontend Dev: [@frontend](https://github.com/manueldiamond)
* 👨‍💻 Backend Dev: [@backend](https://github.com/LikemDzokoto)
* 🎨 UI/UX: Abdul Shakur
* 🎨 Product Manager: Yaqub Sheriff

