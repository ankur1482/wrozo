# Fullstack App

A cross-platform application built with React Native, React Native Web, and Electron.

## Features

- Single codebase for web, mobile, and desktop
- Native performance on all platforms
- Shared components and logic
- Tailwind CSS styling with NativeWind
- TypeScript support
- Hot reloading

## Development

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Running the App

```bash
# Install dependencies
npm install

# Start all platforms
npm run start

# Or start individual platforms
npm run web      # Web version
npm run mobile   # Mobile version
npm run desktop  # Desktop version
```

### Building for Production

```bash
# Web
npm run web:build

# Mobile
expo build:android
expo build:ios

# Desktop
npm run desktop:build
```

## Project Structure

```
packages/app/
├── src/              # Source code
│   ├── components/   # Shared components
│   ├── App.tsx       # Main app component
│   ├── index.tsx     # Mobile entry
│   └── index.web.tsx # Web entry
├── public/           # Web assets
├── electron/         # Desktop config
├── assets/           # App assets
└── dist/            # Build output
```

## Technologies Used

- React Native
- React Native Web
- Electron
- Expo
- NativeWind (Tailwind CSS)
- TypeScript
- Webpack 