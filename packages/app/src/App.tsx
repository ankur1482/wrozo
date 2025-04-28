import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useSettingsStore } from './stores/settingsStore';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  const { darkMode } = useSettingsStore();

  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
} 