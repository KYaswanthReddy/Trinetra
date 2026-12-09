import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import LiveScanScreen from './src/screens/LiveScanScreen';
import UploadImageScreen from './src/screens/UploadImageScreen';
import { COLORS } from './src/theme/colors';

export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      {screen === 'home' && <HomeScreen onNavigate={setScreen} />}
      {screen === 'live' && <LiveScanScreen onBack={() => setScreen('home')} />}
      {screen === 'upload' && <UploadImageScreen onBack={() => setScreen('home')} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
});
