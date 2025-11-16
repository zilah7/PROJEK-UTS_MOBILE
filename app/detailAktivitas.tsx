// app/detailAktivitas.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Colors from '../constants/Colors';

// Data dummy untuk lokasi peta (misal: Monas, Jakarta)
const DUMMY_LOCATION = {
  latitude: -6.1754,
  longitude: 106.8272,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

export default function DetailAktivitasScreen() {
  const router = useRouter();
  // Di aplikasi nyata, Anda akan menggunakan 'id' ini untuk mengambil data
  // const { aktivitasId } = useLocalSearchParams<{ aktivitasId: string }>();

  // Data dummy untuk tampilan
  const activityData = {
    title: "Tantangan Lari Pagi",
    creator: {
      name: "Azop",
    },
    description: 
      "Bergabunglah dengan kami untuk lari pagi yang menyegarkan di sekitar Monas. " +
      "Acara ini terbuka untuk semua level, dari pemula hingga pelari maraton. " +
      "Mari kita mulai hari dengan semangat dan keringat!",
    location: DUMMY_LOCATION,
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Kustom dengan Tombol Kembali */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back-outline" size={28} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Aktivitas</Text>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <ScrollView>
        {/* Gambar Utama - Placeholder */}
        <View style={[styles.mainImage, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
          <Ionicons name="image-outline" size={48} color="#9CA3AF" />
        </View>

        <View style={styles.contentContainer}>
          {/* Judul */}
          <Text style={styles.title}>{activityData.title}</Text>

          {/* Info Kreator */}
          <TouchableOpacity 
            style={styles.creatorInfo} 
            onPress={() => router.push('/profileCreator')} // Navigasi ke profil kreator
          >
            <View style={styles.creatorAvatar}>
              <Ionicons name="person-circle" size={40} color={Colors.primary} />
            </View>
            <Text style={styles.creatorName}>Dibuat oleh {activityData.creator.name}</Text>
          </TouchableOpacity>

          {/* Deskripsi */}
          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{activityData.description}</Text>

          {/* Peta Lokasi */}
          <Text style={styles.sectionTitle}>Lokasi</Text>
          <View style={[styles.map, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
            <Ionicons name="map-outline" size={48} color="#9CA3AF" />
            <Text style={{ color: '#6b7280', marginTop: 8, textAlign: 'center' }}>
              Lokasi: {activityData.location.latitude.toFixed(4)}, {activityData.location.longitude.toFixed(4)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Tombol Aksi (CTA) */}
      <View style={styles.ctaContainer}>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Gabung Aktivitas</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2C2C2E',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  mainImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  creatorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  creatorName: {
    fontSize: 16,
    color: Colors.text,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 15,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
  },
  map: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },
  ctaContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: Colors.background,
  },
  ctaButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});