# AGENTS.md - Debridge Frontend Monorepo

## Overview

This monorepo contains three frontend applications for the Debridge ecosystem:

### Subprojects

1. **vite-debridge** (`/vite-debridge`): Admin dashboard for the BridgeX service marketplace platform
   - **Framework**: Vite + React 18 + TypeScript
   - **Purpose**: Administrative interface for managing users, service providers, leads, transactions, and platform operations
   - **Users**: Platform administrators and service providers
   - **Tech Stack**: React Router v7, Zustand, React Query, Tailwind CSS, Axios

2. **expo-debridge** (`/expo-debridge`): Mobile application for BridgeX platform
   - **Framework**: Expo SDK + React Native
   - **Purpose**: Mobile interface for service users and providers to manage leads, chat, payments, and profiles
   - **Users**: End users (service seekers) and service providers
   - **Tech Stack**: Expo Router, Socket.io, Paystack, Zustand, React Query

3. **next-debridge** (`/next-debridge`): Public website for deBridge cross-chain protocol
   - **Framework**: Next.js 15 + App Router
   - **Purpose**: Marketing website and user interface for deBridge's cross-chain bridging services
   - **Users**: General public, traders, DeFi users
   - **Tech Stack**: Next.js, Tailwind CSS v4, React 19

**Note**: BridgeX appears to be a separate service marketplace platform, while deBridge is the cross-chain bridge protocol. The relationship between these products is not fully clear from the codebase.

## Package Manager
This monorepo uses **bun** as the package manager instead of npm, and **bunx** instead of npx. All commands should use `bun` or `bunx` instead of `npm`/`npx`.

## Build/Lint/Test Commands

### vite-debridge
```bash
cd vite-debridge
bun install
bun run dev        # Start dev server (port 5173)
bun run build      # Production build
bun run preview    # Test production build
bun run lint       # ESLint
bunx tsc --noEmit  # Type checking
```

### expo-debridge
```bash
cd expo-debridge
bun install
bun expo start     # Start Expo dev server
bun expo run:ios   # Build iOS
bun expo run:android # Build Android
bun run lint       # ESLint (if configured)
```

### next-debridge
```bash
cd next-debridge
bun install
bun run dev        # Start dev server (port 3000)
bun run build      # Production build
bun run start      # Start production server
bun run lint       # ESLint
```

### Root Commands
```bash
# Install all dependencies
bun install

# Run all lints
bun run lint

# No unified test command - each subproject handles its own testing
# Individual test commands not configured yet
```

## Code Style Guidelines

### Imports & Naming
- **Absolute imports**: Use `@/` alias configured in respective bundlers
- **Import grouping**: React/libs, then local imports; sort alphabetically within groups
- **Components**: PascalCase (e.g., `UserManagementPage.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useUsers`)
- **Services**: camelCase (e.g., `userService`)
- **Types**: PascalCase interfaces (e.g., `User`)
- **Files**: kebab-case for components (e.g., `user-card.tsx`), camelCase for hooks/services

### Component Guidelines
- **Functional components only**: No class components
- **Hooks only**: No lifecycle methods
- **Forward refs**: Use `React.forwardRef` with `displayName`
- **Conditional classes**: Use `cn()` utility (clsx-based)
- **One component per file**: Export component and types from same file

### TypeScript & Validation
- **Strict typing**: No `any` types - use `unknown` for truly unknown data
- **Optional fields**: Use `?` operator
- **Zod schemas**: For form validation in `types/schemas.ts`
- **Error extraction**: Use `extractZodError()` utility
- **API types**: Map backend responses to internal types

### State Management
- **Server state**: React Query (`useQuery`, `useMutation`)
- **Client state**: Zustand (auth state in vite-debridge/expo-debridge)
- **Query keys**: Arrays in `constants/queryKeys.ts` (e.g., `['users', { page, limit }]`)
- **Mutations**: Invalidate related queries on success

### Error Handling
- **Axios errors**: Use `extractAxiosError()` utility
- **User feedback**: Always display errors to users
- **Loading states**: Via React Query (`isLoading`, `isFetching`)
- **Toast notifications**: React Toastify configured in main apps

### Styling & Theming
- **CSS Framework**: Tailwind CSS (v3 in vite-debridge, v4 in next-debridge)
- **Tailwind v4 Configuration**: Uses CSS-first approach with `@theme` directive instead of `tailwind.config.js`
  - Define custom design tokens directly in CSS using `@theme { --color-primary: #123456; --font-display: "Inter"; }`
  - No separate config file needed for basic customization
  - All design tokens become CSS variables automatically
  - Supports `@custom-variant`, `@variant`, and `@source` directives
  - Migration: Move theme values from `tailwind.config.js` to CSS `@theme` block
- **Tailwind v3 Configuration**: Traditional JavaScript config in `tailwind.config.js`
  - Configure themes, plugins, and content paths in JavaScript
  - Use `extend` for custom values while preserving defaults
- **Dark mode**: Supported via `dark:` prefix, `class` strategy
- **Responsive**: `sm:`, `md:`, `lg:`, `xl:` prefixes
- **Custom colors**: Semantic color variables (text-paragraph-light, etc.)
- **Animations**: Custom classes like `animate-fade-in`, `animate-slide-up`
- **Fonts**: Inter (sans), Poppins (display)

### API Integration
- **HTTP client**: Axios with interceptors
- **Endpoints**: Centralized in `services/endpoints.ts`
- **Auth tokens**: JWT in Zustand/localStorage with auto-refresh
- **Request interceptor**: Adds Bearer token automatically

### Forms & Validation
- **Library**: React Hook Form
- **Validation**: Zod schemas
- **Integration**: `@hookform/resolvers/zod`

### Routing
- **vite-debridge**: React Router v7 with file-based routing
- **expo-debridge**: Expo Router (file-based)
- **next-debridge**: Next.js App Router (file-based)
- **Protected routes**: Use wrapper components
- **Route constants**: In `constants/index.ts`

### File Organization
- **Barrels**: `index.ts` files export from directories
- **Shared components**: In `/components` directories
- **Feature modules**: Grouped by functionality
- **Utilities**: In `/lib` or `/utils` directories

### Development Workflow
- **Linting**: ESLint with React/TS plugins
- **Type checking**: `tsc --noEmit` before commits
- **Git hooks**: Pre-commit hooks for linting
- **Commits**: Follow conventional commit format

### Security Best Practices
- **No secrets in code**: Use environment variables
- **Input validation**: Zod schemas for all user inputs
- **Token storage**: Secure storage (localStorage for refresh, memory for access)
- **CORS**: Proper CORS configuration on backend
- **HTTPS**: Always use HTTPS in production

## Cursor Rules (.cursor/rules)
*No Cursor rules directory found*

## GitHub Copilot Instructions (.github/copilot-instructions.md)
*No Copilot instructions found*

## Backend Research Protocol

### Critical Rules
- **ALWAYS research backend** before API changes
- **Backend repo**: `~/CODE/Debridge_Backend` (monorepo of microservices)
- **Research agent**: Use `@deku` for backend exploration
- **Documentation**: Backend code is the source of truth, not docs

### Research Steps
1. Identify correct microservice (auth, users, leads, providers, etc.)
2. Examine controller files and service logic
3. Extract exact endpoints, request/response structures
4. Map to frontend types and implement services

### Testing Protocol
- **Test endpoints first**: Use curl before frontend integration
- **Credentials**: Check `creds.txt` first, then `.env`
- **Token flow**: Login → Save tokens → Test endpoints
- **Document successful tests**: For future reference

## Testing Guidelines

### Unit Tests
- **Framework**: Not yet configured - use Jest/Vitest when implemented
- **Coverage**: Aim for 80%+ coverage
- **Test files**: `.test.tsx` or `.spec.tsx` alongside components

### Integration Tests
- **API mocking**: Use MSW for API endpoint mocking
- **E2E**: Playwright or Cypress for critical user flows

### Test Commands (When Implemented)
```bash
bun run test          # Run all tests
bun run test:unit     # Unit tests only
bun run test:integration # Integration tests
bun run test:e2e      # E2E tests
bun run test:coverage # With coverage report
```

## Deployment

### vite-debridge
- **Build**: `bun run build` → `dist/` directory
- **Preview**: `bun run preview`
- **Deploy**: Static hosting (Vercel, Netlify, etc.)

### expo-debridge
- **iOS**: `bun expo run:ios` → TestFlight/App Store
- **Android**: `bun expo run:android` → Play Store
- **EAS Build**: `eas build` for CI/CD

### next-debridge
- **Build**: `bun run build` → `.next/` directory
- **Start**: `bun run start`
- **Deploy**: Vercel, Netlify, or Node.js hosting

## Contributing

1. **Branch naming**: `feature/`, `bugfix/`, `hotfix/`
2. **PR reviews**: Required for all changes
3. **Testing**: All PRs must pass linting and type checking
4. **Documentation**: Update this file for new patterns/conventions