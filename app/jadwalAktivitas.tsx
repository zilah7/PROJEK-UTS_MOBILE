import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Colors';

interface JadwalItem {
  id: string;
  activity: string;
  day: string;
  time: string;
  icon: any;
  duration: string;
  reminder: boolean;
}

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

const ACTIVITIES_LIST = [
  { label: 'Lari Pagi', icon: 'walk', duration: '45 menit' },
  { label: 'Lari Sprint', icon: 'flash', duration: '15 menit' },
  { label: 'Lari Marathon', icon: 'trophy', duration: '240 menit' },
  { label: 'Lari Interval', icon: 'speedometer', duration: '25 menit' },
  { label: 'Yoga Santai', icon: 'body', duration: '45 menit' },
  { label: 'Senam Pagi', icon: 'fitness', duration: '60 menit' },
  { label: 'Bersepeda', icon: 'bicycle', duration: '50 menit' },
  { label: 'Renang', icon: 'water', duration: '30 menit' },
  { label: 'Gym Session', icon: 'barbell', duration: '90 menit' },
  { label: 'Jogging Sore', icon: 'walk', duration: '55 menit' },
];

const TIME_SLOTS = [
  '05:00', '06:00', '07:00', '08:00', '09:00', '10:00',
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

export default function JadwalAktivitasPage() {
  const router = useRouter();
  const [jadwalList, setJadwalList] = useState<JadwalItem[]>([
    {
      id: 'j1',
      activity: 'Lari Pagi',
      day: 'Senin',
      time: '06:00',
      icon: 'walk',
      duration: '45 menit',
      reminder: true,
    },
    {
      id: 'j2',
      activity: 'Yoga Santai',
      day: 'Rabu',
      time: '07:00',
      icon: 'body',
      duration: '45 menit',
      reminder: true,
    },
    {
      id: 'j3',
      activity: 'Jogging Sore',
      day: 'Jumat',
      time: '17:00',
      icon: 'walk',
      duration: '55 menit',
      reminder: false,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showDayModal, setShowDayModal] = useState(false);
  const [showTimeModal, setShowTimeModal] = useState(false);

  const [selectedActivity, setSelectedActivity] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');

  const handleAddJadwal = () => {
    if (!selectedActivity || !selectedDay || !selectedTime) {
      Alert.alert('Perhatian', 'Mohon lengkapi semua data jadwal');
      return;
    }

    const newJadwal: JadwalItem = {
      id: 'j' + (jadwalList.length + 1),
      activity: selectedActivity,
      day: selectedDay,
      time: selectedTime,
      icon: selectedIcon,
      duration: selectedDuration,
      reminder: true,
    };

    setJadwalList([...jadwalList, newJadwal]);
    setShowAddModal(false);
    
    // Reset selections
    setSelectedActivity('');
    setSelectedDay('');
    setSelectedTime('');
    setSelectedIcon('');
    setSelectedDuration('');

    Alert.alert('Berhasil', 'Jadwal aktivitas berhasil ditambahkan!');
  };

  const handleDeleteJadwal = (id: string) => {
    Alert.alert(
      'Hapus Jadwal',
      'Apakah Anda yakin ingin menghapus jadwal ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            setJadwalList(jadwalList.filter(j => j.id !== id));
          },
        },
      ]
    );
  };

  const toggleReminder = (id: string) => {
    setJadwalList(jadwalList.map(j => 
      j.id === id ? { ...j, reminder: !j.reminder } : j
    ));
  };

  const getJadwalByDay = () => {
    const grouped: { [key: string]: JadwalItem[] } = {};
    DAYS.forEach(day => {
      grouped[day] = jadwalList.filter(j => j.day === day);
    });
    return grouped;
  };

  const jadwalByDay = getJadwalByDay();

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Jadwal Aktivitas</Text>
        <TouchableOpacity onPress={() => setShowAddModal(true)} style={styles.addButton}>
          <Ionicons name="add" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.infoCard}>
          <Ionicons name="calendar" size={24} color={Colors.primary} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.infoTitle}>Jadwal Mingguan</Text>
            <Text style={styles.infoSubtitle}>
              {jadwalList.length} aktivitas terjadwal minggu ini
            </Text>
          </View>
        </View>

        {DAYS.map(day => (
          <View key={day} style={styles.daySection}>
            <Text style={styles.dayTitle}>{day}</Text>
            {jadwalByDay[day].length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyText}>Tidak ada jadwal</Text>
              </View>
            ) : (
              jadwalByDay[day].map(jadwal => (
                <View key={jadwal.id} style={styles.jadwalCard}>
                  <View style={styles.jadwalIconWrapper}>
                    <Ionicons name={jadwal.icon as any} size={28} color={Colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.jadwalActivity}>{jadwal.activity}</Text>
                    <View style={styles.jadwalInfo}>
                      <View style={styles.jadwalInfoItem}>
                        <Ionicons name="time-outline" size={14} color={Colors.light.tabIconDefault} />
                        <Text style={styles.jadwalInfoText}>{jadwal.time}</Text>
                      </View>
                      <View style={styles.jadwalInfoItem}>
                        <Ionicons name="hourglass-outline" size={14} color={Colors.light.tabIconDefault} />
                        <Text style={styles.jadwalInfoText}>{jadwal.duration}</Text>
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleReminder(jadwal.id)}
                    style={styles.reminderButton}
                  >
                    <Ionicons
                      name={jadwal.reminder ? 'notifications' : 'notifications-off-outline'}
                      size={20}
                      color={jadwal.reminder ? Colors.primary : Colors.light.tabIconDefault}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteJadwal(jadwal.id)}
                    style={styles.deleteButton}
                  >
                    <Ionicons name="trash-outline" size={20} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
        ))}
      </ScrollView>

      {/* Add Modal */}
      <Modal visible={showAddModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tambah Jadwal</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.label}>Aktivitas</Text>
              <TouchableOpacity
                style={styles.selectButton}
                onPress={() => setShowActivityModal(true)}
              >
                <Text style={selectedActivity ? styles.selectTextSelected : styles.selectTextPlaceholder}>
                  {selectedActivity || 'Pilih Aktivitas'}
                </Text>
                <Ionicons name="chevron-down" size={20} color={Colors.light.tabIconDefault} />
              </TouchableOpacity>

              <Text style={styles.label}>Hari</Text>
              <TouchableOpacity
                style={styles.selectButton}
                onPress={() => setShowDayModal(true)}
              >
                <Text style={selectedDay ? styles.selectTextSelected : styles.selectTextPlaceholder}>
                  {selectedDay || 'Pilih Hari'}
                </Text>
                <Ionicons name="chevron-down" size={20} color={Colors.light.tabIconDefault} />
              </TouchableOpacity>

              <Text style={styles.label}>Waktu</Text>
              <TouchableOpacity
                style={styles.selectButton}
                onPress={() => setShowTimeModal(true)}
              >
                <Text style={selectedTime ? styles.selectTextSelected : styles.selectTextPlaceholder}>
                  {selectedTime || 'Pilih Waktu'}
                </Text>
                <Ionicons name="chevron-down" size={20} color={Colors.light.tabIconDefault} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.buttonPrimary} onPress={handleAddJadwal}>
                <Text style={styles.buttonPrimaryText}>Tambah Jadwal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Activity Modal */}
      <Modal visible={showActivityModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Pilih Aktivitas</Text>
              <TouchableOpacity onPress={() => setShowActivityModal(false)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalList}>
              {ACTIVITIES_LIST.map((activity, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedActivity(activity.label);
                    setSelectedIcon(activity.icon);
                    setSelectedDuration(activity.duration);
                    setShowActivityModal(false);
                  }}
                >
                  <Ionicons name={activity.icon as any} size={24} color={Colors.primary} />
                  <Text style={styles.modalItemText}>{activity.label}</Text>
                  {selectedActivity === activity.label && (
                    <Ionicons name="checkmark" size={24} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Day Modal */}
      <Modal visible={showDayModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Pilih Hari</Text>
              <TouchableOpacity onPress={() => setShowDayModal(false)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalList}>
              {DAYS.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedDay(day);
                    setShowDayModal(false);
                  }}
                >
                  <Ionicons name="calendar-outline" size={24} color={Colors.primary} />
                  <Text style={styles.modalItemText}>{day}</Text>
                  {selectedDay === day && (
                    <Ionicons name="checkmark" size={24} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Time Modal */}
      <Modal visible={showTimeModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Pilih Waktu</Text>
              <TouchableOpacity onPress={() => setShowTimeModal(false)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalList}>
              {TIME_SLOTS.map((time) => (
                <TouchableOpacity
                  key={time}
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedTime(time);
                    setShowTimeModal(false);
                  }}
                >
                  <Ionicons name="time-outline" size={24} color={Colors.primary} />
                  <Text style={styles.modalItemText}>{time}</Text>
                  {selectedTime === time && (
                    <Ionicons name="checkmark" size={24} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  addButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  content: {
    padding: 16,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '10',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 14,
    color: Colors.light.tabIconDefault,
  },
  daySection: {
    marginBottom: 24,
  },
  dayTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: Colors.light.tabIconDefault,
  },
  jadwalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  jadwalIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  jadwalActivity: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  jadwalInfo: {
    flexDirection: 'row',
    gap: 12,
  },
  jadwalInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jadwalInfoText: {
    fontSize: 12,
    color: Colors.light.tabIconDefault,
  },
  reminderButton: {
    padding: 8,
    marginRight: 4,
  },
  deleteButton: {
    padding: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  modalBody: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    marginTop: 12,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectTextPlaceholder: {
    fontSize: 15,
    color: Colors.light.tabIconDefault,
  },
  selectTextSelected: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
  },
  buttonPrimary: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonPrimaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  modalList: {
    maxHeight: 400,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  modalItemText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
});
