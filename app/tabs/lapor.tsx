// app/(tabs)/lapor.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function PilihLaporScreen() {
  const router = useRouter();

  const handleLapor = (jenis: string) => {
    // Navigasi ke form lapor dan kirim 'jenis' sebagai parameter
    router.push({
      pathname: '/laporForm',
      params: { jenisLaporan: jenis }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Pilih Laporan</Text>
      <Text style={styles.subtitle}>Pilih jenis laporan yang ingin Anda buat</Text>
      
      <TouchableOpacity 
        style={styles.card}
        onPress={() => handleLapor('inspirasi')}
      >
        <Text style={styles.cardTitle}>Tambah Aktivitas Lari/Jalan</Text>
        <Text style={styles.cardDesc}>Bagikan inspirasi aktivitas Anda</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card}
        onPress={() => handleLapor('tanggapan')}
      >
        <Text style={styles.cardTitle}>Tambah Tanggapan</Text>
        <Text style={styles.cardDesc}>Beri tanggapan atau laporkan masalah</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#1C1C1E',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  cardDesc: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 5,
  },
});