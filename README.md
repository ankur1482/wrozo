# Fullstack React Native App

A modern, cross-platform React Native application with web support, built using Expo, React Navigation, and NativeWind.

## Features

- 🚀 Cross-platform support (iOS, Android, Web)
- 🎨 Modern UI with NativeWind (Tailwind CSS for React Native)
- 🔄 State management with Zustand
- 🧭 Navigation with React Navigation
- 🌙 Dark mode support
- 📱 Responsive design
- ⚡ Fast refresh and hot reloading

## Tech Stack

- React Native
- Expo
- TypeScript
- NativeWind (Tailwind CSS)
- React Navigation
- Zustand
- React Native Web

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd [your-repo-name]
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
# For web
npm run web

# For mobile
npm run mobile

# For iOS
npm run mobile:ios

# For Android
npm run mobile:android
```

## Project Structure

```
packages/
  ├── app/                 # React Native app
  │   ├── src/
  │   │   ├── components/  # Reusable components
  │   │   ├── screens/     # Screen components
  │   │   ├── navigation/  # Navigation configuration
  │   │   ├── stores/      # State management
  │   │   └── App.tsx      # Root component
  │   └── ...
  └── shared/              # Shared code between platforms
```

## Development

- `npm run web` - Start web development server
- `npm run mobile` - Start mobile development server
- `npm run mobile:ios` - Start iOS development
- `npm run mobile:android` - Start Android development
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [NativeWind](https://www.nativewind.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand](https://github.com/pmndrs/zustand) 