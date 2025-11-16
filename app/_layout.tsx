// app/_layout.tsx
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { AuthProvider, useAuth } from '../context/AuthContext';

// Wrapper untuk melindungi rute
const InitialLayout = () => {
  const { isLoggedIn } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  React.useEffect(() => {
    const inTabsGroup = segments[0] === '(tabs)';
    const inAuthGroup = segments[0] === '(auth)';

    if (isLoggedIn && inAuthGroup) {

      router.replace('/(tabs)');
    } else if (!isLoggedIn && inTabsGroup) {
      router.replace('/(auth)');
    }
  }, [isLoggedIn, segments, router]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      {/* Tambahkan layar lain di sini */}
      <Stack.Screen name="detailAktivitas" />
      <Stack.Screen name="laporForm" />
      <Stack.Screen name="pilihLokasi" />
      <Stack.Screen name="pilihLokasiAktivitas" />
      <Stack.Screen name="maps" />
      <Stack.Screen name="profileCreator" />
      <Stack.Screen name="setting" />
      <Stack.Screen name="tambahAktivitas" />
      <Stack.Screen name="tambahAktivitasForm" />
      <Stack.Screen name="mulaiAktivitas" />
      <Stack.Screen name="jadwalAktivitas" />
      <Stack.Screen name="editProfile" />
      <Stack.Screen name="laporanSaya" />
      <Stack.Screen name="bahasa" />
      <Stack.Screen name="bantuan" />
      <Stack.Screen name="tentang" />
      <Stack.Screen name="notifikasi" />
      <Stack.Screen 
        name="alertSukses" 
        options={{ presentation: 'transparentModal' }} // Tampil sebagai modal
      />
    </Stack>
  );
};

// Ini adalah layout utama
export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <InitialLayout />
    </AuthProvider>
  );
}