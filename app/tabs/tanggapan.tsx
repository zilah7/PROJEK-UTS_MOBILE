// app/(tabs)/tanggapan.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text, // Kita akan gunakan FlatList untuk menampilkan daftar
    TouchableOpacity,
    View,
} from 'react-native';

import Colors from '../../constants/Colors';

// --- Tipe Data untuk Tanggapan ---
type TanggapanStatus = 'Selesai' | 'Diproses' | 'Ditolak';

type TanggapanItem = {
  id: string;
  judul: string;
  status: TanggapanStatus;
  tanggal: string;
  jenis: 'Aktivitas' | 'Laporan';
};

// --- Data Dummy ---
const dummyTanggapan: TanggapanItem[] = [
  {
    id: '1',
    judul: 'Lari Pagi di Taman',
    status: 'Selesai',
    tanggal: '10 Nov 2025',
    jenis: 'Aktivitas',
  },
  {
    id: '2',
    judul: 'Laporkan Jalan Rusak',
    status: 'Diproses',
    tanggal: '09 Nov 2025',
    jenis: 'Laporan',
  },
  {
    id: '3',
    judul: 'Aktivitas Yoga Sore',
    status: 'Selesai',
    tanggal: '07 Nov 2025',
    jenis: 'Aktivitas',
  },
  {
    id: '4',
    judul: 'Lampu Taman Mati',
    status: 'Ditolak',
    tanggal: '05 Nov 2025',
    jenis: 'Laporan',
  },
];

// --- Komponen untuk Status Badge ---
const StatusBadge = ({ status }: { status: TanggapanStatus }) => {
  let badgeStyle: any[] = [styles.statusBadge];
  let icon: React.ComponentProps<typeof Ionicons>['name'] = 'alert-circle';
  let color = Colors.text;

  switch (status) {
    case 'Selesai':
      badgeStyle.push(styles.statusSelesai);
      icon = 'checkmark-circle-outline';
      color = '#34C759';
      break;
    case 'Diproses':
      badgeStyle.push(styles.statusDiproses);
      icon = 'hourglass-outline';
      color = '#FF9500';
      break;
    case 'Ditolak':
      badgeStyle.push(styles.statusDitolak);
      icon = 'close-circle-outline';
      color = '#FF3B30';
      break;
  }

  return (
    <View style={badgeStyle}>
      <Ionicons name={icon} size={14} color={color} />
      <Text style={[styles.statusText, { color }]}>{status}</Text>
    </View>
  );
};

// --- Komponen Render Item untuk FlatList ---
const TanggapanCard = ({ item }: { item: TanggapanItem }) => {
  const router = useRouter();

  const getIconForJenis = (jenis: 'Aktivitas' | 'Laporan') => {
    return jenis === 'Aktivitas' ? 'walk-outline' : 'warning-outline';
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push('/detailAktivitas')}
    >
      <View style={styles.cardIcon}>
        <Ionicons 
          name={getIconForJenis(item.jenis)} 
          size={24} 
          color="#007AFF" 
        />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.judul}</Text>
        <Text style={styles.cardDate}>{item.tanggal}</Text>
      </View>
      <StatusBadge status={item.status} />
    </TouchableOpacity>
  );
};

// --- Layar Utama ---
export default function TanggapanScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Tanggapan</Text>
      
      <FlatList
        data={dummyTanggapan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TanggapanCard item={item} />}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada tanggapan.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    padding: 20,
    marginTop: 8,
  },
  // Style untuk Kartu Tanggapan
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardIcon: {
    marginRight: 15,
    backgroundColor: '#F3F4F6',
    padding: 8,
    borderRadius: 20,
  },
  cardContent: {
    flex: 1,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  cardDate: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 3,
  },
  // Style untuk Status Badge
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  statusSelesai: {
    backgroundColor: 'rgba(52, 199, 89, 0.12)', // Hijau
    borderColor: '#34C759',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusDiproses: {
    backgroundColor: 'rgba(255, 149, 0, 0.12)', // Oranye
    borderColor: '#FF9500',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusDitolak: {
    backgroundColor: 'rgba(255, 59, 48, 0.12)', // Merah
    borderColor: '#FF3B30',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  // Jika daftar kosong
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    color: '#8E8E93',
    fontSize: 16,
  },
});