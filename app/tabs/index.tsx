// app/(tabs)/index.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constants/Colors';

// Data dummy
const activities = [
  { id: '1', title: 'Tantangan Lari Pagi' },
  // ... data lain
];
const inspirations = [
  { id: '1', user: 'Azop', time: '1 jam lalu' },
  // ... data lain
];

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Halo, Budi</Text>
          <TouchableOpacity onPress={() => router.push('/setting')}>
            <Ionicons name="settings-outline" size={24} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Card Aktivitas */}
        <Text style={styles.sectionTitle}>Cari Aktivitas</Text>
        <TouchableOpacity 
          style={styles.activityCard}
          onPress={() => router.push('/detailAktivitas')}
        >
          <View style={[styles.activityImage, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
            <Ionicons name="image-outline" size={48} color="#9CA3AF" />
          </View>
          <Text style={styles.activityTitle}>{activities[0].title}</Text>
        </TouchableOpacity>

        {/* Inspirasi Section */}
        <Text style={styles.sectionTitle}>Inspirasi</Text>
        <TouchableOpacity 
          style={styles.inspirationCard}
          onPress={() => router.push('/profileCreator')}
        >
          <View style={styles.avatar}>
            <Ionicons name="person-circle" size={40} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.inspirationUser}>{inspirations[0].user}</Text>
            <Text style={styles.inspirationTime}>{inspirations[0].time}</Text>
          </View>
        </TouchableOpacity>

        {/* ... tambahkan FlatList untuk "Jenis Aktivitas" */}
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: Colors.text },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.text, paddingHorizontal: 20, marginTop: 20 },
  activityCard: { margin: 20, borderRadius: 10, overflow: 'hidden' },
  activityImage: { width: '100%', height: 180 },
  activityTitle: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  inspirationCard: {
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 20,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  inspirationUser: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  inspirationTime: { fontSize: 12, color: '#6b7280' },
});