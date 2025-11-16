// app/setting.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Colors from '../constants/Colors';
import { useAuth } from '../context/AuthContext'; // Impor hook auth

// Komponen helper untuk setiap baris di Setting
type SettingItemProps = {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  isDestructive?: boolean;
};

const SettingItem: React.FC<SettingItemProps> = ({ label, icon, onPress, isDestructive = false }) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <Ionicons 
      name={icon} 
      size={24} 
      color={isDestructive ? '#FF3B30' : '#007AFF'} // Merah jika 'destructive'
    />
    <Text 
      style={[
        styles.itemText, 
        isDestructive && styles.destructiveText
      ]}
    >
      {label}
    </Text>
    {!isDestructive && (
      <Ionicons name="chevron-forward-outline" size={20} color="#8E8E93" />
    )}
  </TouchableOpacity>
);

// Komponen Layar Setting Utama
export default function SettingScreen() {
  const router = useRouter();
  const { logout } = useAuth(); // Ambil fungsi logout

  const handleLogout = () => {
    // Selalu minta konfirmasi sebelum logout
    Alert.alert(
      "Logout", // Judul
      "Apakah Anda yakin ingin keluar?", // Pesan
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => logout(), // Panggil fungsi logout dari context
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Kustom */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back-outline" size={28} color={Colors.primary} />
          <Text style={styles.backButtonText}>Profile</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Setting</Text>
        <View style={{ width: 60 }} /> {/* Spacer agar judul di tengah */}
      </View>

      <ScrollView>
        {/* Grup 1: Akun */}
        <Text style={styles.sectionTitle}>Akun</Text>
        <View style={styles.section}>
          <SettingItem 
            label="Edit Profile" 
            icon="person-circle-outline" 
            onPress={() => { /* TODO: Navigasi ke Edit Profile */ }} 
          />
          <SettingItem 
            label="Keamanan" 
            icon="shield-checkmark-outline" 
            onPress={() => {}} 
          />
          <SettingItem 
            label="Privasi" 
            icon="lock-closed-outline" 
            onPress={() => {}} 
          />
        </View>

        {/* Grup 2: Aplikasi */}
        <Text style={styles.sectionTitle}>Aplikasi</Text>
        <View style={styles.section}>
          <SettingItem 
            label="Notifikasi" 
            icon="notifications-outline" 
            onPress={() => {}} 
          />
          <SettingItem 
            label="Tentang" 
            icon="information-circle-outline" 
            onPress={() => {}} 
          />
        </View>

        {/* Grup 3: Aksi */}
        <View style={[styles.section, { marginTop: 30 }]}>
          <SettingItem 
            label="Logout" 
            icon="log-out-outline" 
            onPress={handleLogout} 
            isDestructive 
          />
        </View>
      </ScrollView>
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
    borderBottomColor: '#2C2C2E', // Garis pemisah
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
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
  sectionTitle: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
    textTransform: 'uppercase',
  },
  section: {
    backgroundColor: '#fff', // Latar belakang grup terang
    borderRadius: 10,
    marginHorizontal: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3A3A3C', // Garis pemisah antar item
  },
  itemText: {
    color: Colors.text,
    fontSize: 17,
    marginLeft: 15,
    flex: 1,
  },
  destructiveText: {
    color: '#FF3B30', // Warna teks merah
    textAlign: 'center',
    marginLeft: 0,
    fontWeight: '600',
  },
});