// app/maps.tsx
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Colors from '../constants/Colors';

type SelectedLocation = {
  latitude: number;
  longitude: number;
};

type RegionType = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

export default function MapScreen() {
  const router = useRouter();
  const [initialRegion, setInitialRegion] = useState<RegionType | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
  // const [errorMsg, setErrorMsg] = useState<string | null>(null); // unused

  // --- 1. Minta Izin & Dapatkan Lokasi Saat Ini ---
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Izin Ditolak', 'Aplikasi ini memerlukan izin lokasi untuk menampilkan peta.');
        // Set default region (mis: Indonesia) jika ditolak
        setInitialRegion({
          latitude: -6.2088,
          longitude: 106.8456,
          latitudeDelta: 5,
          longitudeDelta: 5,
        });
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const region = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01, // Zoom level
        longitudeDelta: 0.01, // Zoom level
      };
      setInitialRegion(region);
      // Set lokasi awal yang dipilih ke lokasi pengguna
      setSelectedLocation(location.coords);
    })();
  }, []);

  // --- 2. Fungsi Handler untuk Konfirmasi Lokasi ---
  const handleConfirmLocation = () => {
    if (!selectedLocation) {
      Alert.alert("Pilih Lokasi", "Silakan ketuk peta untuk memilih lokasi.");
      return;
    }

    // Kirim data kembali ke layar /laporForm via query params
    router.push(`/laporForm?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}`);
  };

  // Tampilkan loading jika region belum siap
  if (!initialRegion) {
    return (
      <View style={styles.centered}>
        <Text style={styles.loadingText}>Mendapatkan lokasi...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Kustom */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back-outline" size={28} color={Colors.primary} />
          <Text style={styles.backButtonText}>Kembali ke Form</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.infoText}>Pilih lokasi dari daftar atau gunakan lokasi saat ini</Text>

      {/* Placeholder Peta */}
      <View style={[styles.map, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center', padding: 20 }]}>
        <Ionicons name="map-outline" size={64} color="#9CA3AF" />
        <Text style={{ color: '#6b7280', marginTop: 12, textAlign: 'center', fontSize: 16 }}>
          Peta Lokasi
        </Text>
        {initialRegion && (
          <View style={{ marginTop: 20, alignItems: 'center' }}>
            <Text style={{ color: '#374151', marginBottom: 12, fontWeight: '600' }}>
              Lokasi Saat Ini:
            </Text>
            <Text style={{ color: '#6b7280', fontSize: 14 }}>
              {initialRegion.latitude.toFixed(5)}, {initialRegion.longitude.toFixed(5)}
            </Text>
            <TouchableOpacity 
              style={{ marginTop: 16, paddingVertical: 12, paddingHorizontal: 24, backgroundColor: Colors.primary, borderRadius: 8 }}
              onPress={() => setSelectedLocation({ latitude: initialRegion.latitude, longitude: initialRegion.longitude })}
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Gunakan Lokasi Ini</Text>
            </TouchableOpacity>
          </View>
        )}
        {selectedLocation && (
          <View style={{ marginTop: 16, padding: 12, backgroundColor: '#fff', borderRadius: 8, borderWidth: 2, borderColor: Colors.primary }}>
            <Text style={{ color: Colors.primary, fontWeight: '600' }}>✓ Lokasi Dipilih</Text>
            <Text style={{ color: '#6b7280', fontSize: 12, marginTop: 4 }}>
              {selectedLocation.latitude.toFixed(5)}, {selectedLocation.longitude.toFixed(5)}
            </Text>
          </View>
        )}
      </View>

      {/* Tombol Konfirmasi */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.confirmButton, !selectedLocation && styles.disabledButton]}
          onPress={handleConfirmLocation}
          disabled={!selectedLocation}
        >
          <Text style={styles.confirmButtonText}>Konfirmasi Lokasi</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 17,
  },
  infoText: {
    color: '#8E8E93',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 10,
  },
  map: {
    width: '100%',
    flex: 1, // Ambil sisa ruang
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#555',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});