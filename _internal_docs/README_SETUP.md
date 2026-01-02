# Darbna React App - Setup Instructions

## Prerequisites

- Node.js 18+ and npm/yarn
- React 18+
- TypeScript

## Installation

1. Install dependencies:
```bash
npm install
```

## Available Scripts

### `npm start`
Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner.

## Project Structure

```
src/
├── api/              # API service files
├── components/        # Reusable UI components
│   ├── common/       # Common components (Button, Input, etc.)
│   ├── content/      # Content-related components
│   ├── category/     # Category-related components
│   └── layout/       # Layout components
├── screens/           # Page components
│   ├── auth/         # Authentication screens
│   ├── home/         # Home screen
│   ├── categories/   # Category screens
│   ├── content/      # Content screens
│   ├── search/       # Search screen
│   ├── favorites/   # Favorites screen
│   └── profile/      # Profile screen
├── navigation/        # Navigation setup
├── store/            # Redux store and slices
├── hooks/            # Custom hooks
├── utils/            # Utility functions
├── types/            # TypeScript type definitions
├── constants/         # App constants
└── i18n/             # Internationalization files
```

## Features

- ✅ User Authentication (Login, Register, Remember Me)
- ✅ Content Management (Browse, Search, View Details)
- ✅ Category Navigation
- ✅ Favorites System
- ✅ User Profile Management
- ✅ Multi-language Support (English/Arabic)
- ✅ YouTube Video Embedding
- ✅ File Downloads
- ✅ Content Rating System

## Environment Variables

Create `.env.development` and `.env.production` files:

```
REACT_APP_API_URL=https://darbnaapp.com/api/v1
REACT_APP_ENABLE_LOGGING=true
```

## API Configuration

The app is configured to use the Darbna API at:
- Base URL: `https://darbnaapp.com/api/v1`
- Timeout: 5000ms

## Language Support

The app supports English and Arabic. Users can switch languages from the Profile screen.

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm start`
3. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

