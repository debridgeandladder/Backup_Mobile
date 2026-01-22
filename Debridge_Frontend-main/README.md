# Debridge Frontend Monorepo

A collection of frontend applications for the Debridge ecosystem, including cross-chain bridge interfaces and service marketplace platforms.

## 🏗️ Architecture

This monorepo contains three distinct frontend applications:

### Applications

#### 🚀 next-debridge
**Public Website for deBridge Cross-Chain Protocol**
- **Framework**: Next.js 15 + App Router + TypeScript
- **Purpose**: Marketing website and user interface for deBridge's cross-chain bridging services
- **Users**: General public, traders, DeFi users
- **Tech Stack**: Next.js, Tailwind CSS v4, React 19

```bash
cd next-debridge
npm install
npm run dev  # Runs on port 3000
```

#### 🖥️ vite-debridge
**Admin Dashboard for BridgeX Service Marketplace**
- **Framework**: Vite + React 18 + TypeScript
- **Purpose**: Administrative interface for managing BridgeX platform operations
- **Users**: Platform administrators and service providers
- **Tech Stack**: React Router v7, Zustand, React Query, Tailwind CSS, Axios

```bash
cd vite-debridge
npm install
npm run dev  # Runs on port 5173
```

#### 📱 expo-debridge
**Mobile App for BridgeX Platform**
- **Framework**: Expo SDK + React Native
- **Purpose**: Mobile interface for service users and providers
- **Users**: End users (service seekers) and service providers
- **Tech Stack**: Expo Router, Socket.io, Paystack, Zustand, React Query

```bash
cd expo-debridge
npm install
npx expo start
```

## 🔧 Development Setup

### Prerequisites
- Node.js 18+
- npm, yarn, or bun
- For expo-debridge: Expo CLI and mobile development environment

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd Debridge_Frontend

# Install dependencies for all projects
npm install

# Start development servers
npm run dev  # In each subproject directory
```

## 📋 Project Status

| Project | Status | Description |
|---------|--------|-------------|
| next-debridge | 🚧 In Development | Public website - basic Next.js setup |
| vite-debridge | ✅ Production Ready | Admin dashboard - fully implemented |
| expo-debridge | ✅ Production Ready | Mobile app - fully implemented |

## 🔍 Backend Integration

All frontend applications connect to a microservices backend located at `~/CODE/Debridge_Backend`. The backend provides:

- Authentication & Authorization (JWT tokens)
- User Management
- Service Marketplace Operations
- Cross-Chain Bridge APIs
- Payment Processing
- Real-time Chat

### Research Protocol
Before implementing new API integrations:
1. Research the backend microservices using `@deku` agent
2. Test endpoints with curl using credentials from `creds.txt`
3. Document API contracts and implement frontend services
4. Follow the patterns established in existing code

## 🧪 Testing

Currently, no unified test suite is configured. Each subproject should implement its own testing strategy:

- **Unit Tests**: Jest/Vitest for component and utility testing
- **Integration Tests**: API mocking with MSW
- **E2E Tests**: Playwright or Cypress for critical user flows

## 🚀 Deployment

### vite-debridge
- **Build**: `npm run build` → static files
- **Deploy**: Vercel, Netlify, or any static hosting

### expo-debridge
- **iOS**: `npx expo run:ios` → TestFlight/App Store
- **Android**: `npx expo run:android` → Google Play
- **CI/CD**: EAS Build

### next-debridge
- **Build**: `npm run build` → `.next/` directory
- **Deploy**: Vercel, Netlify, or Node.js hosting

## 📚 Documentation

- **AGENTS.md**: Comprehensive development guidelines, coding standards, and agent instructions
- **Backend Research**: Always consult backend code as the source of truth
- **API Documentation**: Generated from backend controllers

## 🤝 Contributing

1. Follow the coding standards in `AGENTS.md`
2. Use conventional commit messages
3. Test your changes thoroughly
4. Update documentation as needed

## 📄 License

[Add license information here]
