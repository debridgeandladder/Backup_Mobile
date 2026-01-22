# Debridge Frontend

A React-based frontend application for the Debridge platform, built with modern web technologies.

## Tech Stack

- React 18
- Vite
- TypeScript
- Tailwind CSS
- Zustand
- React Query (@tanstack/react-query)
- Axios
- React Hook Form with Zod validation
- React Toastify

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies: `npm install`

### Available Scripts

- `npm run dev` - Start development server (Vite on port 5173)
- `npm run build` - Build for production to dist/
- `npm run preview` - Test production build locally
- `npm run lint` - Run ESLint
- `npx tsc --noEmit` - Type check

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

## JWT Token Handling Flow

This section documents the authentication and token management strategy used in the application.

### Token Storage Strategy

- **Access Token**: Stored in Zustand auth state (in-memory only)
- **Refresh Token**: Stored in localStorage only

### Login Flow

1. User logs in via POST `/api/auth/login` endpoint
2. Backend returns `token` (access) and `refreshToken`
3. Access token stored in Zustand state
4. Refresh token stored in localStorage

### App Initialization Flow

1. Check Zustand for access token first
2. If no access token but refresh token exists in localStorage → call refresh endpoint
3. If refresh succeeds, store new access token in Zustand
4. Fetch user profile with valid access token via GET `/api/service-user/me`

### API Request Flow

- Request interceptor automatically adds Bearer token from Zustand state to all API requests

### Token Refresh on 401

1. When any API request returns 401 (Unauthorized)
2. Use refresh token from localStorage to call POST `/api/auth/refresh-token`
3. Store new access token in Zustand
4. Retry the original request with new token
5. If refresh fails → clear tokens, redirect to login

### Logout Flow

1. Clear access token from Zustand
2. Clear refresh token from localStorage
3. Clear user data from Zustand
4. Redirect to login page

## Backend Endpoints

- **Login**: POST `/api/auth/login`
- **Refresh Token**: POST `/api/auth/refresh-token`
- **Logout**: POST `/api/auth/logout`
- **Get Profile**: GET `/api/service-user/me`

## Key Technologies

- **React Router v7** - File-based routing
- **React Query (@tanstack/react-query)** - Server state management
- **Zustand** - Client state management (auth state)
- **Axios** - HTTP client with interceptors for auth
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **React Toastify** - Toast notifications

## Development Guidelines

For detailed development guidelines, coding standards, and project conventions, please refer to [AGENTS.md](./AGENTS.md).