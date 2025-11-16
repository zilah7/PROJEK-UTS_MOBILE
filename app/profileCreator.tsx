// app/profileCreator.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import Colors from '../constants/Colors';

// Data dummy untuk kreator
const creatorData = {
  name: "Azop",
  username: "#azop_creator",
  stats: {
    aktivitas: 85,
    pengikut: "5.1K",
    mengikuti: 120,
  },
};

// --- Komponen Tab (sama seperti di profile.tsx) ---
// 
const AktivitasRoute = () => (
  <View style={styles.tabContent}>
    <Text style={styles.tabText}>Grid aktivitas milik {creatorData.name}</Text>
  </View>
);

// 
const TersimpanRoute = () => (
  <View style={styles.tabContent}>
    <Text style={styles.tabText}>Postingan tersimpan milik {creatorData.name}</Text>
  </View>
);

const renderScene = SceneMap({
  aktivitas: AktivitasRoute,
  tersimpan: TersimpanRoute,
});
// --- Akhir Komponen Tab ---

export default function ProfileCreatorScreen() {
  const router = useRouter();
  const layout = useWindowDimensions();

  const [isFollowing, setIsFollowing] = useState(false); // State untuk tombol follow

  // State untuk Top Tab Navigator
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'aktivitas', title: 'Aktivitas' },
    { key: 'tersimpan', title: 'Tersimpan' },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Kustom dengan Tombol Kembali */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back-outline" size={28} color={Colors.primary} />
          <Text style={styles.backButtonText}>Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile Kreator</Text>
        <View style={{ width: 80 }} /> {/* Spacer */}
      </View>

      {/* Info Profile */}
      <View style={styles.profileInfo}>
        <View style={styles.avatar}>
          <Ionicons name="person-circle" size={80} color={Colors.primary} />
        </View>
        <View>
          <Text style={styles.name}>{creatorData.name}</Text>
          <Text style={styles.username}>{creatorData.username}</Text>
        </View>
      </View>

      {/* Statistik */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{creatorData.stats.aktivitas}</Text>
          <Text style={styles.statLabel}>Aktivitas</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{creatorData.stats.pengikut}</Text>
          <Text style={styles.statLabel}>Pengikut</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{creatorData.stats.mengikuti}</Text>
          <Text style={styles.statLabel}>Mengikuti</Text>
        </View>
      </View>

      {/* Tombol Aksi (Follow) */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={isFollowing ? styles.followingButton : styles.followButton}
          onPress={() => setIsFollowing(!isFollowing)}
        >
          <Text style={isFollowing ? styles.followingButtonText : styles.followButtonText}>
            {isFollowing ? "Mengikuti" : "Ikuti"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Top Tab Navigator */}
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={props => (
          <TabBar
            {...props}
            indicatorStyle={{ backgroundColor: Colors.primary }}
            style={{ backgroundColor: Colors.background }}
            
            activeColor={Colors.primary}
            inactiveColor="#6b7280"
          />
        )}
      />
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
    flexDirection: 'row',
    alignItems: 'center',
    width: 80, // Beri lebar agar judul bisa di tengah
  },
  backButtonText: {
    color: Colors.primary,
    fontSize: 17,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
  },
  username: {
    fontSize: 16,
    color: '#6b7280',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  followButton: {
    backgroundColor: Colors.primary, // Tombol Follow biru
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  followButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  followingButton: {
    backgroundColor: '#F3F4F6', // Tombol Following abu-abu terang
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  followingButtonText: {
    color: Colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  // Style untuk Tab
  tabContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tabText: {
    color: '#8E8E93',
    fontSize: 16,
  },
});