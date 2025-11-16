// app/pilihLokasi.tsx - Map location picker
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Colors';

export default function PilihLokasiScreen() {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState('');

  const handleSelectLocation = () => {
    const demoLocation = 'Jl. Merdeka No. 123, Jakarta Pusat';
    setSelectedLocation(demoLocation);
    
    // Return to form with location
    router.push({
      pathname: '/laporForm',
      params: { location: demoLocation }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pilih Lokasi</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <Ionicons name="map" size={64} color={Colors.light.tabIconDefault} />
        <Text style={styles.mapText}>Peta Lokasi</Text>
        <Text style={styles.mapSubtext}>Ketuk tombol di bawah untuk memilih lokasi</Text>
      </View>

      {/* Location Info */}
      {selectedLocation ? (
        <View style={styles.locationInfo}>
          <Ionicons name="location" size={24} color={Colors.light.primary} />
          <Text style={styles.locationText}>{selectedLocation}</Text>
        </View>
      ) : null}

      {/* Select Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.selectButton} onPress={handleSelectLocation}>
          <Ionicons name="checkmark-circle" size={24} color="#fff" />
          <Text style={styles.selectButtonText}>Pilih Lokasi Ini</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: { fontSize: 18, fontWeight: '600', color: Colors.light.text },
  mapContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    margin: 16,
    borderRadius: 12,
  },
  mapText: { fontSize: 18, fontWeight: '600', color: Colors.light.text, marginTop: 16 },
  mapSubtext: { fontSize: 14, color: Colors.light.tabIconDefault, marginTop: 8, textAlign: 'center', paddingHorizontal: 32 },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    gap: 12,
    marginBottom: 16,
  },
  locationText: { flex: 1, fontSize: 14, color: Colors.light.text },
  bottomContainer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: Colors.light.border },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.primary,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  selectButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});
