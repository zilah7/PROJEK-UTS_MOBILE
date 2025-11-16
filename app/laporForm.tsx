// app/laporForm.tsx - Multi-step form matching UI design
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Colors';

type Step = 'jenis' | 'lokasi' | 'kirim';

const JENIS_OPTIONS = ['Senam Pagi', 'Jenis Aktivitas', 'Kota Kategori', 'Gym'];
const KECAMATAN_OPTIONS = ['Kecamatan Renovatio', 'Kecamatan Lain'];
const KOTA_OPTIONS = ['Jakarta Utara', 'Jakarta Selatan', 'Jakarta Barat', 'Jakarta Timur'];

export default function LaporForm() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [step, setStep] = useState<Step>('jenis');
  const [namaAktivitas, setNamaAktivitas] = useState('');
  const [jenisAktivitas, setJenisAktivitas] = useState('Jenis Aktivitas');
  const [deskripsi, setDeskripsi] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [lokasi, setLokasi] = useState('');
  const [kecamatan, setKecamatan] = useState('Kecamatan Renovatio');
  const [kota, setKota] = useState('Jakarta Utara');
  
  const [showJenisModal, setShowJenisModal] = useState(false);
  const [showKecamatanModal, setShowKecamatanModal] = useState(false);
  const [showKotaModal, setShowKotaModal] = useState(false);

  useEffect(() => {
    if (params.location) {
      setLokasi(params.location as string);
      setStep('kirim');
    }
  }, [params.location]);

  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin dibutuhkan', 'Izin akses galeri diperlukan');
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.8,
    });
    if (!res.canceled) {
      setPhotos([...photos, ...res.assets.map(asset => asset.uri)]);
    }
  };

  const handleNext = () => {
    if (step === 'jenis') {
      if (!namaAktivitas.trim()) {
        Alert.alert('Error', 'Nama aktivitas wajib diisi');
        return;
      }
      setStep('lokasi');
    } else if (step === 'lokasi') {
      setStep('kirim');
    }
  };

  const handleSubmit = () => {
    Alert.alert('Sukses ✓', 'Aktivitasmu Sudah Tercipta!', [
      { text: 'Selesai', onPress: () => router.replace('/(tabs)') },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tambah Aktivitas</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.stepIndicator}>
        <View style={styles.stepItem}>
          <View style={[styles.stepCircle, step === 'jenis' && styles.stepCircleActive]}>
            <Text style={[styles.stepNumber, step === 'jenis' && styles.stepNumberActive]}>1</Text>
          </View>
          <Text style={styles.stepLabel}>Jenis</Text>
        </View>
        <View style={styles.stepLine} />
        <View style={styles.stepItem}>
          <View style={[styles.stepCircle, step === 'lokasi' && styles.stepCircleActive]}>
            <Text style={[styles.stepNumber, step === 'lokasi' && styles.stepNumberActive]}>2</Text>
          </View>
          <Text style={styles.stepLabel}>Lokasi</Text>
        </View>
        <View style={styles.stepLine} />
        <View style={styles.stepItem}>
          <View style={[styles.stepCircle, step === 'kirim' && styles.stepCircleActive]}>
            <Text style={[styles.stepNumber, step === 'kirim' && styles.stepNumberActive]}>3</Text>
          </View>
          <Text style={styles.stepLabel}>Kirim</Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {step === 'jenis' && (
          <View style={styles.stepContent}>
            <Text style={styles.sectionTitle}>Nama Aktivitas</Text>
            <TextInput style={styles.input} placeholder="Senam Pagi" value={namaAktivitas} onChangeText={setNamaAktivitas} />

            <Text style={styles.sectionTitle}>Jenis Aktivitas</Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowJenisModal(true)}>
              <Text>{jenisAktivitas}</Text>
              <Ionicons name="chevron-down" size={20} />
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Deskripsi</Text>
            <TextInput style={[styles.input, styles.textArea]} placeholder="Deskripsi aktivitas..." value={deskripsi} onChangeText={setDeskripsi} multiline />

            <Text style={styles.sectionTitle}>Unggah Foto</Text>
            <View style={styles.mediaGrid}>
              {photos.map((photo, i) => (
                <Image key={i} source={{ uri: photo }} style={styles.mediaImage} />
              ))}
              <TouchableOpacity style={styles.addMediaButton} onPress={pickImages}>
                <Ionicons name="add" size={32} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {step === 'lokasi' && (
          <View style={styles.stepContent}>
            <Text style={styles.sectionTitle}>Lokasi</Text>
            <TouchableOpacity style={styles.locationButton} onPress={() => router.push('/pilihLokasi')}>
              <Ionicons name="location-outline" size={20} color={Colors.light.primary} />
              <Text style={{ color: Colors.light.primary }}>{lokasi || 'Pilih lokasi di peta'}</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Kecamatan</Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowKecamatanModal(true)}>
              <Text>{kecamatan}</Text>
              <Ionicons name="chevron-down" size={20} />
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Kota</Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowKotaModal(true)}>
              <Text>{kota}</Text>
              <Ionicons name="chevron-down" size={20} />
            </TouchableOpacity>
          </View>
        )}

        {step === 'kirim' && (
          <View style={styles.stepContent}>
            <Text style={styles.previewTitle}>Preview Dokumen</Text>
            <View style={styles.previewSection}>
              <Text style={styles.previewLabel}>Nama Aktivitas</Text>
              <Text style={styles.previewValue}>{namaAktivitas}</Text>
            </View>
            <View style={styles.previewSection}>
              <Text style={styles.previewLabel}>Foto</Text>
              <View style={styles.previewMediaGrid}>
                {photos.map((p, i) => <Image key={i} source={{ uri: p }} style={styles.previewMedia} />)}
              </View>
            </View>
            <View style={styles.previewSection}>
              <Text style={styles.previewLabel}>Lokasi</Text>
              <Text style={styles.previewValue}>{lokasi || '-'}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        {step !== 'jenis' && (
          <TouchableOpacity style={styles.backNavButton} onPress={() => setStep(step === 'kirim' ? 'lokasi' : 'jenis')}>
            <Text>Kembali</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.nextButton} onPress={step === 'kirim' ? handleSubmit : handleNext}>
          <Text style={styles.nextButtonText}>{step === 'kirim' ? 'Kirim' : 'Lanjutkan'}</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showJenisModal} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowJenisModal(false)} activeOpacity={1}>
          <View style={styles.modalContent}>
            {JENIS_OPTIONS.map((opt, i) => (
              <TouchableOpacity key={i} style={styles.modalOption} onPress={() => { setJenisAktivitas(opt); setShowJenisModal(false); }}>
                <Text>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showKecamatanModal} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowKecamatanModal(false)} activeOpacity={1}>
          <View style={styles.modalContent}>
            {KECAMATAN_OPTIONS.map((opt, i) => (
              <TouchableOpacity key={i} style={styles.modalOption} onPress={() => { setKecamatan(opt); setShowKecamatanModal(false); }}>
                <Text>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showKotaModal} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowKotaModal(false)} activeOpacity={1}>
          <View style={styles.modalContent}>
            {KOTA_OPTIONS.map((opt, i) => (
              <TouchableOpacity key={i} style={styles.modalOption} onPress={() => { setKota(opt); setShowKotaModal(false); }}>
                <Text>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: Colors.light.border },
  headerTitle: { fontSize: 18, fontWeight: '600' },
  stepIndicator: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  stepItem: { alignItems: 'center' },
  stepCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.light.background, borderWidth: 2, borderColor: Colors.light.border, justifyContent: 'center', alignItems: 'center' },
  stepCircleActive: { backgroundColor: Colors.light.primary, borderColor: Colors.light.primary },
  stepNumber: { fontSize: 14, fontWeight: '600', color: Colors.light.tabIconDefault },
  stepNumberActive: { color: '#fff' },
  stepLabel: { fontSize: 12, marginTop: 4 },
  stepLine: { width: 40, height: 2, backgroundColor: Colors.light.border, marginHorizontal: 8 },
  content: { flex: 1 },
  stepContent: { padding: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '600', marginBottom: 8, marginTop: 12 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.light.border, borderRadius: 8, padding: 12 },
  textArea: { height: 100, textAlignVertical: 'top' },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.light.border, borderRadius: 8, padding: 12 },
  mediaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  mediaImage: { width: 80, height: 80, borderRadius: 8 },
  addMediaButton: { width: 80, height: 80, borderRadius: 8, borderWidth: 2, borderColor: Colors.light.border, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  locationButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.light.primary, borderRadius: 8, padding: 12, gap: 8 },
  previewTitle: { fontSize: 18, fontWeight: '600', marginBottom: 16 },
  previewSection: { marginBottom: 16 },
  previewLabel: { fontSize: 12, color: Colors.light.tabIconDefault },
  previewValue: { fontSize: 14, fontWeight: '500' },
  previewMediaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  previewMedia: { width: 60, height: 60, borderRadius: 8 },
  bottomNav: { flexDirection: 'row', padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: Colors.light.border, gap: 12 },
  backNavButton: { flex: 1, padding: 14, borderRadius: 8, borderWidth: 1, borderColor: Colors.light.border, alignItems: 'center' },
  nextButton: { flex: 1, backgroundColor: Colors.light.primary, padding: 14, borderRadius: 8, alignItems: 'center' },
  nextButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', borderRadius: 12, padding: 20, width: '80%' },
  modalOption: { padding: 14, borderBottomWidth: 1, borderBottomColor: Colors.light.border },
});
