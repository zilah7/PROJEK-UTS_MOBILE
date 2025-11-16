// app/laporanSaya.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Colors from '../constants/Colors';

interface Laporan {
  id: string;
  title: string;
  description: string;
  likes: number;
  image?: string;
  tab: 'semua' | 'inspirasi' | 'masalah';
}

const LAPORAN_DATA: Laporan[] = [
  {
    id: '1',
    title: 'Jogging Ringan Sore Hari',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus semper rutrum lorem at eget.',
    likes: 97,
    tab: 'semua',
  },
  {
    id: '2',
    title: 'Lari Pagi Belajar Minggu',
    description: 'Nullam blandit augue in neque tristique dictum. Mauris pharetra, ante nec fermentum nunc.',
    likes: 87,
    tab: 'semua',
  },
  {
    id: '3',
    title: 'Fun Run Kemerdekaan',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla sed sagittis rutrum lorem at eget.',
    likes: 87,
    tab: 'semua',
  },
  {
    id: '4',
    title: 'Senam Sore',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.',
    likes: 87,
    tab: 'semua',
  },
];

export default function LaporanSayaScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'semua' | 'inspirasi' | 'masalah'>('semua');

  const renderItem = ({ item }: { item: Laporan }) => (
    <View style={styles.card}>
      <View style={styles.cardImagePlaceholder}>
        <Ionicons name="image-outline" size={48} color={Colors.primary} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDescription} numberOfLines={3}>
          {item.description}
        </Text>
        <View style={styles.cardFooter}>
          <TouchableOpacity style={styles.likeButton}>
            <Ionicons name="heart-outline" size={20} color={Colors.text} />
            <Text style={styles.likeText}>{item.likes}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Postingan</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'semua' && styles.activeTab]}
          onPress={() => setActiveTab('semua')}
        >
          <Text style={[styles.tabText, activeTab === 'semua' && styles.activeTabText]}>
            Semua
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'inspirasi' && styles.activeTab]}
          onPress={() => setActiveTab('inspirasi')}
        >
          <Text style={[styles.tabText, activeTab === 'inspirasi' && styles.activeTabText]}>
            Inspirasi
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'masalah' && styles.activeTab]}
          onPress={() => setActiveTab('masalah')}
        >
          <Text style={[styles.tabText, activeTab === 'masalah' && styles.activeTabText]}>
            Masalah
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={LAPORAN_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
    paddingHorizontal: 16,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginRight: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.tabIconDefault,
  },
  activeTabText: {
    color: Colors.primary,
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  cardImagePlaceholder: {
    height: 160,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.light.tabIconDefault,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  likeText: {
    fontSize: 14,
    color: Colors.text,
  },
});
