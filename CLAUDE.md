# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server (localhost:3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests with Vitest

### Package Management
- `npm install` - Install dependencies

## Architecture

This is a React TypeScript frontend application built with Vite that connects to a Laravel backend API.

### Key Architectural Patterns

**Authentication Flow**: Centralized authentication using React Context (`AuthContext`) with JWT tokens stored in localStorage. The authentication state is persisted across browser sessions and automatically validated on app initialization.

**API Communication**: Single `ApiService` class using Axios with automatic token injection via interceptors. Base URL points to `http://127.0.0.1:8000/api` (Laravel backend). All API responses are typed with TypeScript interfaces.

**Route Protection**: Uses `PrivateRoute` component wrapper for authenticated routes. Automatic redirects based on authentication state (authenticated users redirected from login/register to dashboard).

**Component Organization**:
- `components/auth/` - Login and Register forms
- `components/common/` - Shared components (LoadingSpinner, PrivateRoute)
- `components/layout/` - Header and main Layout wrapper
- `components/pages/` - Page components (Home, Dashboard)
- `contexts/` - React Context providers
- `services/` - API service layer
- `types/` - TypeScript type definitions

### Styling
- Tailwind CSS for styling
- PostCSS with autoprefixer
- Responsive design patterns

### Testing
- Vitest for unit testing
- React Testing Library for component testing
- jsdom environment for DOM testing

### Build Tool
- **Vite** for fast development and optimized builds
- Hot Module Replacement (HMR) for instant updates
- TypeScript support with strict mode
- ESLint for code quality

### Current Routes
- `/` - Public home page
- `/login` - Authentication (redirects to dashboard if authenticated)
- `/register` - User registration (redirects to dashboard if authenticated)
- `/dashboard` - Protected dashboard page
- `/products` - Placeholder route for future implementation

### Backend Integration
- Laravel API backend expected at `http://127.0.0.1:8000/api`
- JWT token-based authentication
- Automatic logout on 401 responses
- User data structure matches Laravel's User model

### Vite Configuration
- Development server runs on port 3000 with auto-open
- Vitest configured with jsdom environment
- PostCSS integration for Tailwind CSS processing