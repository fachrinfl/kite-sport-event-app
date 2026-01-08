# Kite Sports Events - React Native Sports Event Management App

A comprehensive React Native mobile application built with Expo for discovering, creating, and joining local sports events. Features local data storage with MMKV, real-time event management, and a modern UI with NativeWind styling.

## Demo Accounts

To test the application with pre-populated data, use the following demo accounts:

### Demo Users

1. **John Doe**

   - **Name**: `John Doe`
   - **Email**: `john.doe@example.com`
   - **Password**: `password123`
   - **Role**: Regular User & Organizer
   - **Created Events**: 2 events (Basketball Championship, Tennis Tournament)
   - **Joined Events**: 1 event (Football Match)

2. **Jane Smith**

   - **Name**: `Jane Smith`
   - **Email**: `jane.smith@example.com`
   - **Password**: `password123`
   - **Role**: Regular User & Organizer
   - **Created Events**: 1 event (Football Match)
   - **Joined Events**: 1 event (Basketball Championship)

3. **Mike Wilson**

   - **Name**: `Mike Wilson`
   - **Email**: `mike.wilson@example.com`
   - **Password**: `password123`
   - **Role**: Regular User & Organizer
   - **Created Events**: 1 event (Volleyball Practice)
   - **Joined Events**: 0 events

4. **Sarah Jones**
   - **Name**: `Sarah Jones`
   - **Email**: `sarah.jones@example.com`
   - **Password**: `password123`
   - **Role**: Regular User
   - **Created Events**: 0 events
   - **Joined Events**: 2 events (Basketball Championship, Tennis Tournament)

## Features

### Core Business Features

- **Authentication System**: Secure email/password registration and login with form validation using React Hook Form and Zod. Password visibility toggles for better user experience.
- **Event Discovery**: Browse upcoming sports events with search and filtering capabilities
- **Event Creation**: Create new sports events with details like sport type, location, date/time, max players, and description
- **Join Requests**: Request to join events, with organizer approval workflow
- **Participant Management**: Organizers can accept/reject join requests and manage event participants
- **User Profile**: View created events and joined events in user profile
- **Real-time Updates**: Events and join requests update in real-time across all screens

### Technical Features

- **Cross-Platform**: Native performance on both Android and iOS with Expo
- **Local Storage**: Fast key-value storage using react-native-mmkv for offline support
- **State Management**: Zustand for efficient global state management
- **Form Validation**: React Hook Form with Zod schema validation
- **Type Safety**: Full TypeScript support throughout the codebase
- **Modern UI**: NativeWind (Tailwind CSS) for styling with dark mode support
- **File-based Routing**: Expo Router for intuitive navigation structure
- **Shimmer Loading**: Beautiful loading placeholders for better UX
- **Safe Area Support**: Proper handling of device safe areas on all screens
- **Pull-to-Refresh**: Refresh event lists with pull-to-refresh functionality

## Project Structure

```
KiteSports/
├── app/                          # Expo Router file-based routing
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Splash screen / entry point
│   ├── (auth)/                  # Authentication routes
│   │   ├── _layout.tsx          # Auth layout wrapper
│   │   ├── login.tsx            # Login screen
│   │   └── register.tsx         # Registration screen
│   └── (app)/                   # Main app routes
│       ├── _layout.tsx          # App layout with navigation
│       ├── (tabs)/              # Bottom tab navigation
│       │   ├── _layout.tsx      # Tab navigator layout
│       │   ├── index.tsx        # Home screen (events list)
│       │   └── profile.tsx      # Profile screen
│       └── events/              # Event feature routes
│           ├── [id].tsx         # Event detail (modal)
│           └── create.tsx       # Create event screen
├── src/                          # Source code
│   ├── application/             # Application layer
│   │   ├── hooks/               # Global hooks
│   │   ├── providers/          # Context providers
│   │   ├── seed/                # Demo data seeding
│   │   ├── services/            # Core services (storage)
│   │   ├── store/               # Zustand stores
│   │   └── utils/               # Application utilities
│   ├── features/                # Feature modules
│   │   ├── auth/                # Authentication feature
│   │   │   ├── components/      # Auth components
│   │   │   ├── hooks/           # Auth hooks
│   │   │   ├── schemas/         # Validation schemas
│   │   │   └── services/        # Auth services
│   │   ├── events/              # Events feature
│   │   │   ├── components/      # Event components
│   │   │   ├── hooks/           # Event hooks
│   │   │   ├── schemas/         # Event schemas
│   │   │   └── services/        # Event services
│   │   ├── join-requests/       # Join requests feature
│   │   │   ├── components/      # Join request components
│   │   │   ├── hooks/           # Join request hooks
│   │   │   └── services/        # Join request services
│   │   └── users/               # Users feature
│   │       └── services/        # User services
│   └── shared/                  # Shared resources
│       ├── components/           # Reusable UI components
│       │   ├── atoms/           # Basic components
│       │   └── molecules/       # Composite components
│       ├── types/               # TypeScript types
│       └── utils/               # Utility functions
├── tests/                        # Test files
│   ├── setup/                   # Test setup and mocks
│   ├── unit/                    # Unit tests
│   └── integration/             # Integration tests
├── assets/                       # Static assets
├── app.config.ts                 # Expo configuration
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.js           # NativeWind configuration
├── jest.config.js                # Jest testing configuration
└── README.md                     # This file
```

### Architecture Layers

- **Presentation Layer**: UI components and screens with Expo Router navigation
- **Application Layer**: Global state management (Zustand), services, and business logic
- **Feature Layer**: Feature-specific modules with components, hooks, services, and schemas
- **Shared Layer**: Reusable components, types, and utilities

### Key Architectural Principles

- **Feature-First Organization**: Group by business domain, not technical concerns
- **Functional Components Only**: Modern React with hooks, no class components
- **TypeScript First**: Strong typing throughout the codebase
- **Atomic Design System**: Reusable UI components following atomic principles
- **NativeWind First**: Tailwind CSS as primary styling
- **Performance Optimized**: React.memo, useMemo, useCallback where appropriate
- **Testing Ready**: Structure supports unit, integration, and E2E testing

## Package Configuration

#### For Expo:

1. **Update `app.config.ts`**:

   ```typescript
   export default {
     name: "KiteSports",
     slug: "kitesports",
     version: "1.0.0",
     // ... other config
   };
   ```

## Running the Project

### Development Setup

1. **Clone the repository**:

   ```bash
   git clone https://github.com/fachrinfl/rn-kitesports-app.git
   cd KiteSports
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm start
   # Or
   npx expo start
   ```

### Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web

# Run linter
npm run lint

# Run tests
npm test

# Clean and rebuild
npx expo prebuild --clean
```

## Supported Platforms

- **Android**: API level 21+ (Android 5.0+)
- **iOS**: iOS 14.0+

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Kite Sports Events** - Connecting sports enthusiasts through local events.
