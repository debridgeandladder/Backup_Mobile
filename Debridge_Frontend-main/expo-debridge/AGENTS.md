# AGENTS.md - DeBridge Mobile App

## Package Manager
This project uses **bun** as the package manager instead of npm, and **bunx** instead of npx. All commands should use `bun` or `bunx` instead of `npm`/`npx`.

## Build & Development Commands
- `bun run lint` - Run ESLint with Expo config
- `bun expo start` - Start development server
- `bun expo start --offline --dev-client` - Offline dev mode
- `bun expo run:android` / `bun expo run:ios` - Run on specific platform
- No test framework configured yet - run individual tests manually if added

## Code Style Guidelines

### TypeScript & Imports
- Strict TypeScript enabled - all code must be typed
- Use path aliases: `@/*` for absolute imports
- Import order: React, external libs, local @/ imports, relative imports
- Prefer named exports over default exports

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile`)
- Functions/Variables: camelCase (e.g., `handleSubmit`)
- Types/Interfaces: PascalCase (e.g., `UserProps`)
- Files: kebab-case for components (e.g., `user-profile.tsx`)

### Styling & UI
- Use `twrnc` (Tailwind-like) for styling with `tw` prefix
- Theme-aware classes: `text-paragraph-${theme}`, `bg-primary-${theme}`
- Consistent spacing with Tailwind utilities

### State Management
- Zustand stores in `/store` for global state
- React Query for server state and caching
- Local component state with `useState`

### Error Handling
- Use try-catch blocks for async operations
- `console.error()` for logging errors
- User-facing errors via toast/store notifications

### File Structure
- `/modules` for feature-specific code (auth, chat, profile, service-requests, ratings, sts)
  - Each module has: `/components`, `/services`, `/hooks`, `/libs`, `/types`, `/store` (optional)
- `/components` for shared UI components
- `/hooks` for global reusable hooks
- `/store` for Zustand global state
- `/types` for shared TypeScript definitions

### API Calling Approach
1. Add endpoints to `@/consts/endpoints.ts`
2. Create API services in module's `/services` folder (e.g., `modules/service-requests/services/leads-api.ts`)
3. Create React Query hooks in module's `/hooks` folder (e.g., `modules/service-requests/hooks/provider-lead-hooks.ts`)
4. Use `@tanstack/react-query` for queries and mutations with proper error handling and caching

### Best Practices
- Prefer functional components with hooks
- Use `useCallback` for event handlers passed to children
- Destructure props at component level
- Keep components focused on single responsibility
