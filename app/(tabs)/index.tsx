import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Colors from '../../constants/Colors';

const ACTIVITIES = [
  { id: 'a1', title: 'Lari Pagi', subtitle: 'Monas — 5 km', icon: 'walk' as const, duration: '45 menit', calories: '250 kal' },
  { id: 'a2', title: 'Lari Sprint', subtitle: 'Lapangan Atletik — 2 km', icon: 'flash' as const, duration: '15 menit', calories: '180 kal' },
  { id: 'a3', title: 'Lari Marathon', subtitle: 'Jakarta Marathon — 42 km', icon: 'trophy' as const, duration: '240 menit', calories: '2500 kal' },
  { id: 'a4', title: 'Lari Interval', subtitle: 'Track Senayan — 3 km', icon: 'speedometer' as const, duration: '25 menit', calories: '220 kal' },
  { id: 'a5', title: 'Yoga Santai', subtitle: 'Taman Kota — 45 menit', icon: 'body' as const, duration: '45 menit', calories: '120 kal' },
  { id: 'a6', title: 'Senam Pagi', subtitle: 'Lapangan Merdeka — 1 jam', icon: 'fitness' as const, duration: '60 menit', calories: '180 kal' },
  { id: 'a7', title: 'Bersepeda', subtitle: 'Taman Menteng — 8 km', icon: 'bicycle' as const, duration: '50 menit', calories: '300 kal' },
  { id: 'a8', title: 'Renang', subtitle: 'GOR Senayan — 30 menit', icon: 'water' as const, duration: '30 menit', calories: '200 kal' },
  { id: 'a9', title: 'Gym Session', subtitle: 'Fitness Center — 1.5 jam', icon: 'barbell' as const, duration: '90 menit', calories: '400 kal' },
  { id: 'a10', title: 'Jalan Santai', subtitle: 'Bundaran HI — 3 km', icon: 'walk-outline' as const, duration: '35 menit', calories: '150 kal' },
  { id: 'a11', title: 'Badminton', subtitle: 'GOR Jakarta — 1 jam', icon: 'tennisball' as const, duration: '60 menit', calories: '280 kal' },
  { id: 'a12', title: 'Jogging Sore', subtitle: 'Gelora Bung Karno — 7 km', icon: 'walk' as const, duration: '55 menit', calories: '320 kal' },
  { id: 'a13', title: 'Lari Trail', subtitle: 'Hutan Kota — 6 km', icon: 'leaf' as const, duration: '50 menit', calories: '340 kal' },
  { id: 'a14', title: 'Lari Malam', subtitle: 'Car Free Night — 4 km', icon: 'moon' as const, duration: '35 menit', calories: '230 kal' },
  { id: 'a15', title: 'Zumba Class', subtitle: 'Studio Sehat — 1 jam', icon: 'musical-notes' as const, duration: '60 menit', calories: '350 kal' },
  { id: 'a16', title: 'Pilates', subtitle: 'Wellness Center — 50 menit', icon: 'body' as const, duration: '50 menit', calories: '140 kal' },
  { id: 'a17', title: 'Futsal', subtitle: 'Lapangan Indoor — 1.5 jam', icon: 'football' as const, duration: '90 menit', calories: '450 kal' },
  { id: 'a18', title: 'Hiking', subtitle: 'Gunung Salak — 12 km', icon: 'triangle' as const, duration: '180 menit', calories: '600 kal' },
  { id: 'a19', title: 'Boxing', subtitle: 'Fight Club — 1 jam', icon: 'hand-left' as const, duration: '60 menit', calories: '380 kal' },
  { id: 'a20', title: 'Tenis Meja', subtitle: 'Sport Hall — 45 menit', icon: 'tennisball-outline' as const, duration: '45 menit', calories: '160 kal' },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Ringkasan aktivitas dan rekomendasi</Text>

        <TextInput placeholder="Cari aktivitas" style={styles.search} />

        {/* Quick Actions */}
        <View style={styles.quickActionsRow}>
          <TouchableOpacity 
            style={styles.quickActionCard} 
            onPress={() => router.push('/mulaiAktivitas' as any)}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons name="walk" size={28} color="#fff" />
            </View>
            <Text style={styles.quickActionTitle}>Mulai Berjalan</Text>
            <Text style={styles.quickActionSubtitle}>Tracking langsung</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickActionCard} 
            onPress={() => router.push('/jadwalAktivitas' as any)}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: '#10b981' }]}>
              <Ionicons name="calendar" size={28} color="#fff" />
            </View>
            <Text style={styles.quickActionTitle}>Jadwal</Text>
            <Text style={styles.quickActionSubtitle}>Atur aktivitas</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Aktivitas Terbaru</Text>
        {ACTIVITIES.map(a => (
          <TouchableOpacity key={a.id} style={styles.activityCard} onPress={() => router.push('/detailAktivitas')}>
            <View style={styles.activityIconWrapper}>
              <Ionicons name={a.icon} size={32} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>{a.title}</Text>
              <Text style={styles.activitySubtitle}>{a.subtitle}</Text>
              <View style={styles.activityStats}>
                <View style={styles.statItem}>
                  <Ionicons name="time-outline" size={14} color={Colors.light.tabIconDefault} />
                  <Text style={styles.statText}>{a.duration}</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="flame-outline" size={14} color={Colors.light.tabIconDefault} />
                  <Text style={styles.statText}>{a.calories}</Text>
                </View>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.light.tabIconDefault} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          console.log('FAB clicked - navigating to tambahAktivitasForm');
          router.push('/tambahAktivitasForm');
        }}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 80 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 6, color: Colors.text },
  subtitle: { color: '#6b7280', marginBottom: 12 },
  search: { 
    backgroundColor: 'white', 
    padding: 10, 
    borderRadius: 8, 
    marginBottom: 12, 
    borderWidth: 1, 
    borderColor: '#e5e7eb' 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginTop: 12, 
    marginBottom: 8,
    color: Colors.text,
  },
  activityCard: { 
    flexDirection: 'row', 
    backgroundColor: 'white', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 10, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  activityIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityTitle: { fontWeight: '700', color: Colors.text },
  activitySubtitle: { color: '#6b7280', marginTop: 4 },
  activityStats: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: Colors.light.tabIconDefault,
    fontWeight: '500',
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: Colors.light.tabIconDefault,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
