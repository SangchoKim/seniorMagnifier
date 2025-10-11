import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppMain from './src/App';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppMain />
    </SafeAreaProvider>
  );
}
