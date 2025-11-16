// app/bantuan.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Colors from '../constants/Colors';

export default function BantuanScreen() {
  const router = useRouter();

  const helpItems = [
    { id: '1', title: 'Laporkan Masalah', icon: 'alert-circle-outline' },
    { id: '2', title: 'Tanya Jawaban(FAQ)', icon: 'help-circle-outline' },
    { id: '3', title: 'Hubungi Dukungan', icon: 'chatbubble-outline' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bantuan</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {helpItems.map((item) => (
          <TouchableOpacity key={item.id} style={styles.helpItem}>
            <View style={styles.helpItemLeft}>
              <Ionicons name={item.icon as any} size={24} color={Colors.text} />
              <Text style={styles.helpItemText}>{item.title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.light.tabIconDefault} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  content: {
    backgroundColor: '#fff',
    marginTop: 12,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  helpItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  helpItemText: {
    fontSize: 16,
    color: Colors.text,
  },
});
