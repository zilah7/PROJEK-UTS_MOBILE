// app/tambahAktivitas.tsx
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Colors from '../constants/Colors';
type Step = 1 | 2 | 3;
type JenisAktivitas = 'Senam Pagi' | 'Jenis Aktivitas' | 'Kota Kategori' | 'Gym';

export default function TambahAktivitasScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    namaAktivitas: '',
    lokasi: '',
    jarak: '',
    durasi: '',
    deskripsi: '',
  });
  const [photo, setPhoto] = useState<string | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const getCurrentLocation = async () => {
    setLoadingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Izin Ditolak', 'Izinkan akses lokasi untuk fitur ini');
        setLoadingLocation(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const [address] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      const lokasiStr = [
        address.street,
        address.city,
        address.region,
      ].filter(Boolean).join(', ') || 'Lokasi Saat Ini';

      setForm({ ...form, lokasi: lokasiStr });
    } catch (error) {
      Alert.alert('Error', 'Gagal mendapatkan lokasi');
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleSubmit = () => {
    if (!form.namaAktivitas.trim()) {
      Alert.alert('Error', 'Nama aktivitas wajib diisi');
      return;
    }
    if (!form.lokasi.trim()) {
      Alert.alert('Error', 'Lokasi wajib diisi');
      return;
    }

    // Simulasi simpan data
    Alert.alert(
      'Berhasil',
      'Aktivitas baru berhasil ditambahkan!',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tambah Aktivitas</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Foto */}
        <View style={styles.section}>
          <Text style={styles.label}>Foto Aktivitas (Opsional)</Text>
          {photo ? (
            <View style={styles.photoPreview}>
              <View style={[styles.photoPlaceholder, { backgroundColor: Colors.light.primary + '20' }]}>
                <Ionicons name="image" size={60} color={Colors.light.primary} />
                <Text style={styles.photoText}>Foto dipilih ✓</Text>
              </View>
              <TouchableOpacity onPress={() => setPhoto(null)} style={styles.removePhotoButton}>
                <Text style={styles.removePhotoText}>Hapus Foto</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.photoButtons}>
              <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
                <Ionicons name="images-outline" size={24} color={Colors.light.primary} />
                <Text style={styles.photoButtonText}>Pilih dari Galeri</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.photoButton} onPress={takePhoto}>
                <Ionicons name="camera-outline" size={24} color={Colors.light.primary} />
                <Text style={styles.photoButtonText}>Ambil Foto</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Nama Aktivitas */}
        <View style={styles.section}>
          <Text style={styles.label}>Nama Aktivitas *</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: Lari Pagi di Taman"
            value={form.namaAktivitas}
            onChangeText={(text) => setForm({ ...form, namaAktivitas: text })}
          />
        </View>

        {/* Lokasi */}
        <View style={styles.section}>
          <Text style={styles.label}>Lokasi *</Text>
          <View style={styles.locationRow}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Contoh: Taman Monas, Jakarta Pusat"
              value={form.lokasi}
              onChangeText={(text) => setForm({ ...form, lokasi: text })}
            />
            <TouchableOpacity
              style={styles.locationButton}
              onPress={getCurrentLocation}
              disabled={loadingLocation}
            >
              <Ionicons
                name="location"
                size={20}
                color={loadingLocation ? Colors.light.tabIconDefault : Colors.light.primary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Jarak & Durasi */}
        <View style={styles.row}>
          <View style={[styles.section, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Jarak (km)</Text>
            <TextInput
              style={styles.input}
              placeholder="5"
              keyboardType="numeric"
              value={form.jarak}
              onChangeText={(text) => setForm({ ...form, jarak: text })}
            />
          </View>
          <View style={[styles.section, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>Durasi (menit)</Text>
            <TextInput
              style={styles.input}
              placeholder="30"
              keyboardType="numeric"
              value={form.durasi}
              onChangeText={(text) => setForm({ ...form, durasi: text })}
            />
          </View>
        </View>

        {/* Deskripsi */}
        <View style={styles.section}>
          <Text style={styles.label}>Deskripsi (Opsional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Ceritakan tentang aktivitas ini..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={form.deskripsi}
            onChangeText={(text) => setForm({ ...form, deskripsi: text })}
          />
        </View>

        {/* Tombol Submit */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Simpan Aktivitas</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
    color: Colors.light.text,
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.light.text,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    marginLeft: 8,
  },
  photoButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  photoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 16,
  },
  photoButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  photoPreview: {
    alignItems: 'center',
  },
  photoPlaceholder: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.light.primary,
    borderStyle: 'dashed',
  },
  photoText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  removePhotoButton: {
    marginTop: 12,
    padding: 8,
  },
  removePhotoText: {
    fontSize: 14,
    color: Colors.light.error,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: Colors.light.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 32,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
