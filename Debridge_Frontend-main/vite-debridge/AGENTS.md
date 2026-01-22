# AGENTS.md - Debridge Frontend

## Commands
- **Dev server**: `npm run dev` (Vite on port 5173)
- **Build**: `npm run build` (Production to dist/)
- **Preview**: `npm run preview` (Test production build locally)
- **Lint**: `npm run lint` (ESLint)
- **Type check**: `npx tsc --noEmit`
- **Single test**: No tests - focus on type checking

## Project Structure
- `/components/ui` - Reusable UI components (Button, Input, Modal, etc.)
- `/components/shared` - Layout components (Header, Sidebar, Layout)
- `/components/general` - Feature-specific components (UserActionsDropdown, etc.)
- `/pages` - Page-level components with routing
- `/hooks` - Custom React hooks (useUsers, useAuth, useLeads, etc.)
- `/services` - API service layer with axios client
- `/store` - Zustand stores (authStore)
- `/types` - TypeScript interfaces and Zod schemas
- `/constants` - Route constants, query keys, role definitions
- `/lib` - Utility functions (cn, formatDate, extractAxiosError)

## Backend Research Guidelines

### ⚠️ CRITICAL: Backend Research Rules

**ALWAYS research the backend repository before implementing any API-related changes.**

When working with:
- **Backend URLs and endpoints**
- **Query parameters**
- **Request body structures**
- **Response data structures**
- **HTTP methods (GET, POST, PUT, DELETE, PATCH)**
- **Authentication/authorization requirements**
- **Error response formats**
- **Pagination patterns**

### Backend Repository Location
- **Path**: `~/CODE/Debridge_Backend`
- **Architecture**: Monorepo of microservices
- **Research Agent**: Use `@deku` for backend exploration

### Research Protocol

1. **Identify the Correct Microservice**
   - Backend is a monorepo with multiple microservices
   - Determine which microservice handles the intended action
   - Example microservices may include: auth, users, leads, providers, etc.
   - Look at service structure to understand domain boundaries

2. **ALWAYS Look at Specific Service Code**
   - Navigate to the specific microservice directory
   - Examine controller files, route definitions, and service logic
   - Read actual implementation code, not documentation

3. **NEVER Reference These Sources**
   - ❌ **Swagger/OpenAPI configs**: They are FALSE/OUTDATED
   - ❌ **Gateway service**: Never look at gateway routes
   - ❌ **Documentation files**: Only use code as source of truth

4. **Research What to Extract**
   - Exact route/path pattern (e.g., `/api/v1/users/:id`)
   - HTTP method used
   - Request body structure (if applicable)
   - Query parameters accepted
   - Path parameters required
   - Response structure and fields
   - Error response formats
   - Authentication requirements (Bearer token, etc.)

5. **Implementation in Frontend**
   - Map backend response to frontend types (see types/index.ts)
   - Update service functions in `/services` directory
   - Update endpoints in `services/endpoints.ts` if needed
   - Create/update hooks in `/hooks` directory
   - Use React Query for data fetching/mutations

### Example Workflow

When creating a new feature:
1. Use `@deku` to explore `~/CODE/Debridge_Backend`
2. Identify the microservice that handles the feature (e.g., `users-service`)
3. Find the controller/route file in that service
4. Extract the exact endpoint, request structure, and response structure
5. Implement frontend service function with correct types
6. Create/use hook for data fetching/mutation
7. Test with actual backend

## RPI (Research Properly First) Protocol

**ALWAYS research the existing codebase BEFORE making assumptions about what's broken or needs backend changes.**

### General Debugging Workflow:

1. **FIRST: Trace the code flow from the entry point**
   - Check routes to see which pages/components render for which URLs
   - Follow the component hierarchy: Route → Page → Hook → Service → API
   - Identify what hooks, endpoints, and data flows are actually being used
   - Examine what data is being fetched and how it's being processed

2. **THEN: Identify the actual problem**
   - Is there a bug in the code (typos, wrong variable names, undefined functions, etc.)?
   - Is the wrong hook/component being imported or used?
   - Are we correctly handling the data we're already receiving?
   - Are all data fields being properly mapped and displayed?

3. **ONLY AFTER: Research the backend**
   - If the frontend code looks correct and issues appear to be API-related
   - If we need to add new functionality that doesn't exist yet
   - If we need to verify what data structure the backend actually returns
   - **DO NOT** research backend for typos, wrong imports, undefined variables, or logic bugs in the frontend

### When Backend Research IS Required:
- Implementing brand new endpoints or API calls
- Adding new fields that don't exist in current frontend types
- Creating new features that require backend integration
- Verifying actual API response structures and fields
- Understanding correct request/response formats for new implementations

### Endpoint Testing Guidelines

**ALWAYS test backend endpoints with curl before integrating them into the frontend.**

#### Testing Protocol

1. **Check for Credentials File First**
   - **Check if `creds.txt` exists** in project root before using environment variables
   - If `creds.txt` exists, read `ACCESS_TOKEN` and `REFRESH_TOKEN` from it
   - If `creds.txt` doesn't exist or is empty, fall back to `.env` variables
   - Example `creds.txt` format:
     ```
     ACCESS_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     REFRESH_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     ```

2. **Use Environment Variables**
   - API base URL: Choose between `VITE_API_LOCAL` or `VITE_API_BASE_URL` from `.env` file
   - Append `/api` to the chosen URL to form the complete base URL
   - **Test with localhost first**: Try `VITE_API_LOCAL` (e.g., `http://127.0.0.1:3000`)
   - **If local URL is dead/unavailable**: Fall back to `VITE_API_BASE_URL` for testing
   - Admin JWT: Use tokens from `creds.txt` first, then fall back to `ADMIN_JWT` from `.env` file for authorization
   - Example:
     ```bash
     # Set base URL (choose local or prod)
     BASE_URL="${VITE_API_LOCAL}/api"  # Try local first
     # If local is down, switch to prod:
     # BASE_URL="${VITE_API_BASE_URL}/api"

     # Get token from creds.txt or env
     if [ -f "creds.txt" ]; then
       source creds.txt
       TOKEN=$ACCESS_TOKEN
       REFRESH=$REFRESH_TOKEN
     else
       TOKEN=$ADMIN_JWT
       REFRESH=$ADMIN_JWT_RE
     fi

     curl -X 'GET' \
       "${BASE_URL}/users/me" \
       -H 'accept: application/json' \
       -H "Authorization: Bearer $TOKEN"
     ```

2. **Test Token Expiration Flow**
    - **If token is expired**: Attempt refresh first
      ```bash
      curl -X 'POST' \
        "${BASE_URL}/auth/refresh-token" \
        -H 'accept: application/json' \
        -H 'Content-Type: application/json' \
        -d '{
          "refreshToken": "<your_refresh_token>"
        }'
      ```
    - **If refresh fails or token is invalid**: Login with fresh credentials

3. **Login for Fresh Tokens**
    - Use default credentials from `src/pages/LoginPage.tsx`:
      ```typescript
      defaultValues: {
        email: 'dummy19011111@gmail.com',
        password: '12345678A',
        rememberMe: true,
      }
      ```
    - Login curl example:
      ```bash
      curl -X 'POST' \
        "${BASE_URL}/auth/login" \
        -H 'accept: application/json' \
        -H 'Content-Type: application/json' \
        -d '{
          "email": "dummy19011111@gmail.com",
          "password": "12345678A",
          "authProvider": "email",
          "role": "admin"
        }'
      ```

4. **Save Tokens for Testing**
    - After successful login, save `token` (access token) and `refreshToken` to `creds.txt` for subsequent tests
    - Example `creds.txt` format:
      ```
      ACCESS_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
      REFRESH_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
      ```
    - Create/overwrite `creds.txt` with:
      ```bash
      # Save tokens after successful login
      echo "ACCESS_TOKEN=<access_token>" > creds.txt
      echo "REFRESH_TOKEN=<refresh_token>" >> creds.txt
      ```

5. **Test All New Endpoints**
    - Before implementing frontend code, test the endpoint with curl
    - Verify request structure, response structure, and error handling
    - Confirm authentication requirements and expected behaviors

#### Example Testing Workflow

```bash
# Set base URL (choose local or prod)
BASE_URL="${VITE_API_LOCAL}/api"  # Try local first
# If local is down, switch to prod:
# BASE_URL="${VITE_API_BASE_URL}/api"

# 1. Get token from creds.txt or env
if [ -f "creds.txt" ]; then
  source creds.txt
  TOKEN=$ACCESS_TOKEN
  REFRESH=$REFRESH_TOKEN
else
  TOKEN=$ADMIN_JWT
  REFRESH=$ADMIN_JWT_RE
fi

# 2. Test endpoint with current token
curl -X 'GET' \
  "${BASE_URL}/users/me" \
  -H 'accept: application/json' \
  -H 'Authorization: Bearer $TOKEN'

# 3. If expired (401), refresh token
curl -X 'POST' \
  "${BASE_URL}/auth/refresh-token" \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
    "refreshToken": "'$REFRESH'"
  }'

# 4. If refresh fails or invalid, login
curl -X 'POST' \
  "${BASE_URL}/auth/login" \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
    "email": "dummy19011111@gmail.com",
    "password": "12345678A",
    "authProvider": "email",
    "role": "admin"
  }'

# 5. Save tokens to creds.txt and retest endpoint
echo "ACCESS_TOKEN=<access_token>" > creds.txt
echo "REFRESH_TOKEN=<refresh_token>" >> creds.txt
source creds.txt
curl -X 'GET' \
  "${BASE_URL}/users/me" \
  -H 'accept: application/json' \
  -H 'Authorization: Bearer $ACCESS_TOKEN'
```

## Code Style Guidelines

### Imports & Naming
- Absolute imports with `@/` alias (configured in vite.config.ts)
- Group imports: React, libs, local; sort alphabetically within groups
- PascalCase: components/types (e.g., `UserManagementPage.tsx`, `User`)
- camelCase: hooks/services/utils (e.g., `useUsers`, `userService`, `formatDate`)
- Named exports preferred for components and services

### Component Guidelines
- Functional components with hooks only; no class components
- Use `React.forwardRef` for components that need ref forwarding
- Add `displayName` for forwardRef components
- Use `cn()` utility for conditional className merging (from clsx)
- One component per file
- Export component and any related types/interfaces from the same file

### Types & Validation
- Interfaces in `types/index.ts` and `types/schemas.ts`
- No `any` types - use `unknown` for truly unknown data
- Optional fields with `?` operator
- Zod schemas in `types/schemas.ts` for form validation
- Use `extractZodError()` utility for Zod error messages
- Map API responses to internal types when needed (see mapApiUserToUser)

### State Management
- React Query (`@tanstack/react-query`) for server state:
  - `useQuery` for fetching data
  - `useMutation` for mutations (create/update/delete)
  - Query keys organized in `constants/queryKeys.ts` and feature-specific files
  - Query keys as arrays: `['users', { page, limit }]`
  - Mutations must invalidate related queries on success
  - Default staleTime: 5 minutes (configured in App.tsx)
- Zustand for client state (currently: authStore)
- Use `useAuthStore` for authentication state

### Error Handling
- Use `extractAxiosError()` utility for Axios errors (in lib/utils.ts)
- Display errors to users; no silent catches
- Handle loading states via React Query (isLoading, isFetching)
- Use React Toastify for toast notifications (configured in App.tsx)

### Styling & Theming
- Tailwind CSS with custom theme (tailwind.config.js)
- Dark mode supported with `dark:` prefix - theme uses `class` strategy
- Responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- Custom colors: `primary`, `secondary`, `background`, `text`, `success`, `error`, `muted`, `accent`
- Custom fonts: `font-sans` (Inter), `font-display` (Poppins)
- Custom animations: `animate-fade-in`, `animate-slide-up`
- Use `cn()` utility for conditional className merging
- Always use semantic color variables (text-paragraph-light, text-heading-dark, etc.)

### API Integration
- Services in `/services` directory with axios apiClient wrapper
- Endpoints organized in `services/endpoints.ts`
- Service functions return promises and handle .then(res => res.data)
- Use auth tokens via authService (stored in localStorage)
- API base URL configured in services/api.ts

### Forms & Validation
- React Hook Form with Zod validation
- Use `@hookform/resolvers` for Zod integration
- Extract errors with `extractZodError()` utility

### Routing
- React Router v7 with file-based routing in App.tsx
- Protected routes use `ProtectedRoute` wrapper
- Auth routes use `AuthRoute` wrapper (redirects if authenticated)
- Routes defined in `constants/index.ts` (ROUTES)
- Use NavLink for navigation links

### File Organization
- Barrels in index.ts files (components, pages, hooks, services)
- Export groups in index.ts: `export * from './Button'`
- Keep barrel files organized and alphabetically sorted

### ESLint & TypeScript
- ESLint with TypeScript and React Hooks plugins
- Always run `npx tsc --noEmit` before committing
- React Refresh enabled for fast refresh in dev
- No console.logs in production code (except dev mode)

### Accessibility & UX
- Focus states on interactive elements (`focus:ring-2`, `focus:outline-none`)
- Disabled states with visual feedback (`disabled:opacity-50`, `disabled:cursor-not-allowed`)
- Loading indicators (LoadingSpinner, LoadingLogo) for async operations
- Skeleton states or spinners during data fetching
