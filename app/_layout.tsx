import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SpotProvider } from '../src/context/SpotContext';

export default function RootLayout() {
  return (
    <SpotProvider>
      <SafeAreaProvider>
        <Stack>
          {/* Halaman (tabs) */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          
          {/* Halaman detail */}
          <Stack.Screen
            name="detail/[id]"
            options={{
              headerTitle: 'Detail Wisata',
              headerBackTitle: 'Kembali',
              headerShadowVisible: false,
              headerTransparent: true, 
              headerTintColor: '#fff', 
            }}
          />
          
          {/* Halaman Search */}
          <Stack.Screen
            name="search"
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          
          {/* Halaman "Jelajah Kategori" */}
          <Stack.Screen
            name="jelajah" // nama file: jelajah.tsx
            options={{
              title: 'Semua Wisata', // Judul header
              headerBackTitle: 'Kembali',
              presentation: 'modal', 
            }}
          />
        </Stack>
      </SafeAreaProvider>
    </SpotProvider>
  );
}