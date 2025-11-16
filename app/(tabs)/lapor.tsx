import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constants/Colors';

type LaporCategory = 'lingkungan' | 'infrastruktur' | 'keamanan' | 'aktivitas';

interface LaporItem {
  id: string;
  category: LaporCategory;
  title: string;
  description: string;
  location: string;
  status: 'pending' | 'process' | 'done';
  date: string;
  priority: 'low' | 'medium' | 'high';
}

const MY_REPORTS: LaporItem[] = [
  {
    id: 'r1',
    category: 'lingkungan',
    title: 'Sampah Menumpuk di Jalan Merdeka',
    description: 'Tumpukan sampah yang tidak diangkut selama 3 hari',
    location: 'Jl. Merdeka No. 45, Jakarta Pusat',
    status: 'process',
    date: '12 Nov 2025',
    priority: 'high',
  },
  {
    id: 'r2',
    category: 'infrastruktur',
    title: 'Jalan Berlubang',
    description: 'Lubang besar di tengah jalan yang membahayakan',
    location: 'Jl. Sudirman KM 5.2',
    status: 'pending',
    date: '11 Nov 2025',
    priority: 'high',
  },
];

const QUICK_ACTIONS = [
  { id: 'qa1', icon: 'trash-outline' as const, title: 'Sampah', color: '#10b981', category: 'lingkungan' as const },
  { id: 'qa2', icon: 'construct-outline' as const, title: 'Infrastruktur', color: '#f59e0b', category: 'infrastruktur' as const },
  { id: 'qa3', icon: 'shield-checkmark-outline' as const, title: 'Keamanan', color: '#ef4444', category: 'keamanan' as const },
  { id: 'qa4', icon: 'people-outline' as const, title: 'Aktivitas', color: '#3b82f6', category: 'aktivitas' as const },
];

export default function LaporPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<LaporCategory | 'all'>('all');

  const filteredReports = selectedCategory === 'all' 
    ? MY_REPORTS 
    : MY_REPORTS.filter(r => r.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return '#10b981';
      case 'process': return '#3b82f6';
      case 'pending': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'done': return 'Selesai';
      case 'process': return 'Diproses';
      case 'pending': return 'Menunggu';
      default: return 'Unknown';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Laporan Saya</Text>
        <Text style={styles.headerSubtitle}>Kelola dan pantau laporan Anda</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <Text style={styles.quickActionsTitle}>Kategori Laporan</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.quickActionButton, selectedCategory === 'all' && styles.quickActionActive]}
            onPress={() => setSelectedCategory('all')}
          >
            <Ionicons name="apps" size={24} color={selectedCategory === 'all' ? '#fff' : '#6b7280'} />
            <Text style={[styles.quickActionText, selectedCategory === 'all' && styles.quickActionTextActive]}>
              Semua
            </Text>
          </TouchableOpacity>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={[styles.quickActionButton, selectedCategory === action.category && styles.quickActionActive]}
              onPress={() => setSelectedCategory(action.category)}
            >
              <Ionicons name={action.icon} size={24} color={selectedCategory === action.category ? '#fff' : action.color} />
              <Text style={[styles.quickActionText, selectedCategory === action.category && styles.quickActionTextActive]}>
                {action.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{MY_REPORTS.length}</Text>
            <Text style={styles.statLabel}>Total Laporan</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: '#3b82f6' }]}>
              {MY_REPORTS.filter(r => r.status === 'process').length}
            </Text>
            <Text style={styles.statLabel}>Diproses</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: '#10b981' }]}>
              {MY_REPORTS.filter(r => r.status === 'done').length}
            </Text>
            <Text style={styles.statLabel}>Selesai</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {filteredReports.length} Laporan {selectedCategory !== 'all' ? `(${selectedCategory})` : ''}
        </Text>

        {filteredReports.map((report) => (
          <TouchableOpacity key={report.id} style={styles.reportCard}>
            <View style={styles.reportHeader}>
              <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(report.priority) }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <View style={styles.reportMeta}>
                  <Ionicons name="location-outline" size={14} color={Colors.light.tabIconDefault} />
                  <Text style={styles.reportLocation}>{report.location}</Text>
                </View>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(report.status) + '20' }]}>
                <Text style={[styles.statusText, { color: getStatusColor(report.status) }]}>
                  {getStatusText(report.status)}
                </Text>
              </View>
            </View>
            <Text style={styles.reportDescription} numberOfLines={2}>
              {report.description}
            </Text>
            <View style={styles.reportFooter}>
              <View style={styles.dateContainer}>
                <Ionicons name="calendar-outline" size={14} color={Colors.light.tabIconDefault} />
                <Text style={styles.reportDate}>{report.date}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.light.tabIconDefault} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/laporForm')}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: Colors.light.border },
  headerTitle: { fontSize: 20, fontWeight: '700', color: Colors.light.text },
  headerSubtitle: { fontSize: 14, color: Colors.light.tabIconDefault, marginTop: 4 },
  quickActionsContainer: { backgroundColor: '#fff', padding: 16, marginBottom: 8 },
  quickActionsTitle: { fontSize: 14, fontWeight: '600', color: Colors.light.text, marginBottom: 12 },
  quickActions: { flexDirection: 'row', gap: 8 },
  quickActionButton: { 
    flex: 1, 
    aspectRatio: 1, 
    borderRadius: 12, 
    backgroundColor: Colors.light.background, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  quickActionActive: { 
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  quickActionText: { fontSize: 11, color: '#6b7280', marginTop: 4, fontWeight: '500' },
  quickActionTextActive: { color: '#fff' },
  content: { flex: 1, padding: 16 },
  statsContainer: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  statCard: { 
    flex: 1, 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statNumber: { fontSize: 24, fontWeight: '700', color: Colors.light.text },
  statLabel: { fontSize: 12, color: Colors.light.tabIconDefault, marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.light.text, marginBottom: 12 },
  reportCard: { 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    borderWidth: 1, 
    borderColor: Colors.light.border,
  },
  reportHeader: { flexDirection: 'row', marginBottom: 8, alignItems: 'flex-start' },
  priorityIndicator: { width: 4, height: '100%', borderRadius: 2, marginRight: 12 },
  reportTitle: { fontSize: 15, fontWeight: '600', color: Colors.light.text, marginBottom: 4 },
  reportMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  reportLocation: { fontSize: 12, color: Colors.light.tabIconDefault, flex: 1 },
  statusBadge: { 
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: { fontSize: 11, fontWeight: '600' },
  reportDescription: { fontSize: 13, color: Colors.light.tabIconDefault, lineHeight: 18, marginBottom: 12 },
  reportFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reportDate: { fontSize: 12, color: Colors.light.tabIconDefault },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
