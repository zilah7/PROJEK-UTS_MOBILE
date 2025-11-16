// app/tambahAktivitasForm.tsx
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Modal,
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

const JENIS_AKTIVITAS = ['Senam Pagi', 'Jenis Aktivitas', 'Kota Kategori', 'Gym'];

export default function TambahAktivitasFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [form, setForm] = useState({
    namaAktivitas: '',
    jenisAktivitas: 'Jenis Aktivitas',
    deskripsi: '',
    lokasi: params.location as string || '',
    latitude: params.latitude as string || '',
    longitude: params.longitude as string || '',
  });
  
  const [photos, setPhotos] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [showJenisDropdown, setShowJenisDropdown] = useState(false);

  const pickImages = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      const newPhotos = result.assets.map((asset) => asset.uri);
      setPhotos([...photos, ...newPhotos]);
    }
  };

  const pickVideos = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      const newVideos = result.assets.map((asset) => asset.uri);
      setVideos([...videos, ...newVideos]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const removeVideo = (index: number) => {
    setVideos(videos.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!form.namaAktivitas.trim()) {
        Alert.alert('Error', 'Nama aktivitas wajib diisi');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!form.lokasi.trim()) {
        Alert.alert('Error', 'Lokasi wajib diisi');
        return;
      }
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    } else {
      router.back();
    }
  };

  const handleSubmit = () => {
    router.push('/alertSukses' as any);
  };

  const goToMapPicker = () => {
    router.push('/maps?from=tambahAktivitas' as any);
  };

  const renderStepIndicator = () => (
    <View style={styles.stepContainer}>
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, currentStep >= 1 && styles.stepCircleActive]}>
          <Text style={[styles.stepNumber, currentStep >= 1 && styles.stepNumberActive]}>1</Text>
        </View>
        <Text style={styles.stepLabel}>Detail</Text>
      </View>
      
      <View style={[styles.stepLine, currentStep >= 2 && styles.stepLineActive]} />
      
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, currentStep >= 2 && styles.stepCircleActive]}>
          <Text style={[styles.stepNumber, currentStep >= 2 && styles.stepNumberActive]}>2</Text>
        </View>
        <Text style={styles.stepLabel}>Lokasi</Text>
      </View>
      
      <View style={[styles.stepLine, currentStep >= 3 && styles.stepLineActive]} />
      
      <View style={styles.stepItem}>
        <View style={[styles.stepCircle, currentStep >= 3 && styles.stepCircleActive]}>
          <Text style={[styles.stepNumber, currentStep >= 3 && styles.stepNumberActive]}>3</Text>
        </View>
        <Text style={styles.stepLabel}>Kirim</Text>
      </View>
    </View>
  );

  const renderStep1 = () => (
    <ScrollView contentContainerStyle={styles.stepContent}>
      <Text style={styles.stepTitle}>Nama Aktivitas</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nama aktivitas"
        value={form.namaAktivitas}
        onChangeText={(text) => setForm({ ...form, namaAktivitas: text })}
      />

      <Text style={styles.stepTitle}>Jenis Aktivitas</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setShowJenisDropdown(true)}
      >
        <Text style={styles.dropdownText}>{form.jenisAktivitas}</Text>
        <Ionicons name="chevron-down" size={20} color={Colors.text} />
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Deskripsi</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit augue in neque tristique dictum. Mauris pharetra, ante nec fermentum nunc, lorem tempus magna sagittis nunc, id scelerisque erat lorem vitae massa. Fusce ac tellus turpis. Pellentesque non et..."
        multiline
        numberOfLines={6}
        textAlignVertical="top"
        value={form.deskripsi}
        onChangeText={(text) => setForm({ ...form, deskripsi: text })}
      />

      <Text style={styles.stepTitle}>Photo</Text>
      <View style={styles.mediaGrid}>
        {photos.map((photo, index) => (
          <View key={index} style={styles.mediaItem}>
            <Image source={{ uri: photo }} style={styles.mediaImage} />
            <TouchableOpacity
              style={styles.removeMediaButton}
              onPress={() => removePhoto(index)}
            >
              <Ionicons name="close-circle" size={24} color="#dc2626" />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addMediaButton} onPress={pickImages}>
          <Ionicons name="add" size={32} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.mediaActions}>
        <TouchableOpacity style={styles.mediaActionButton}>
          <Ionicons name="image-outline" size={20} color={Colors.primary} />
          <Text style={styles.mediaActionText}>Unggah Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mediaActionButton}>
          <Ionicons name="videocam-outline" size={20} color={Colors.primary} />
          <Text style={styles.mediaActionText}>Unggah Video</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.stepTitle}>Video</Text>
      <View style={styles.mediaGrid}>
        {videos.map((video, index) => (
          <View key={index} style={styles.mediaItem}>
            <View style={styles.videoPlaceholder}>
              <Ionicons name="play-circle" size={48} color={Colors.primary} />
            </View>
            <TouchableOpacity
              style={styles.removeMediaButton}
              onPress={() => removeVideo(index)}
            >
              <Ionicons name="close-circle" size={24} color="#dc2626" />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addMediaButton} onPress={pickVideos}>
          <Ionicons name="add" size={32} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderStep2 = () => (
    <ScrollView contentContainerStyle={styles.stepContent}>
      <Text style={styles.stepTitle}>Lokasi</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan lokasi"
        value={form.lokasi}
        onChangeText={(text) => setForm({ ...form, lokasi: text })}
      />

      <TouchableOpacity style={styles.mapButton} onPress={goToMapPicker}>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={48} color={Colors.primary} />
          <Text style={styles.mapPlaceholderText}>Tap untuk pilih lokasi di peta</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Detail Tambahan Lokasi</Text>
      <View style={styles.dropdownGroup}>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>Masukkan Kecamatan</Text>
          <Ionicons name="chevron-down" size={20} color={Colors.text} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>Masukkan Kabupaten/Kota</Text>
          <Ionicons name="chevron-down" size={20} color={Colors.text} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>Pilih Status</Text>
          <Ionicons name="chevron-down" size={20} color={Colors.text} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderStep3 = () => (
    <ScrollView contentContainerStyle={styles.stepContent}>
      <Text style={styles.previewTitle}>Preview Kirim</Text>
      
      <View style={styles.previewSection}>
        <Text style={styles.previewLabel}>Nama Aktivitas:</Text>
        <Text style={styles.previewValue}>{form.namaAktivitas || '-'}</Text>
      </View>

      <View style={styles.previewSection}>
        <Text style={styles.previewLabel}>Jenis:</Text>
        <Text style={styles.previewValue}>{form.jenisAktivitas}</Text>
      </View>

      <View style={styles.previewSection}>
        <Text style={styles.previewLabel}>Lokasi:</Text>
        <Text style={styles.previewValue}>{form.lokasi || '-'}</Text>
      </View>

      <View style={styles.previewSection}>
        <Text style={styles.previewLabel}>Deskripsi:</Text>
        <Text style={styles.previewValue}>{form.deskripsi || '-'}</Text>
      </View>

      {photos.length > 0 && (
        <View style={styles.previewSection}>
          <Text style={styles.previewLabel}>Foto ({photos.length}):</Text>
          <View style={styles.previewMediaGrid}>
            {photos.slice(0, 4).map((photo, index) => (
              <Image key={index} source={{ uri: photo }} style={styles.previewImage} />
            ))}
          </View>
        </View>
      )}

      <Text style={styles.confirmText}>
        Pastikan semua data sudah benar sebelum mengirim
      </Text>
    </ScrollView>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tambah Aktivitas</Text>
        <View style={{ width: 40 }} />
      </View>

      {renderStepIndicator()}

      {currentStep === 1 && renderStep1()}
      {currentStep === 2 && renderStep2()}
      {currentStep === 3 && renderStep3()}

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={currentStep === 3 ? handleSubmit : handleNext}
        >
          <Text style={styles.buttonText}>
            {currentStep === 3 ? 'Kirim' : 'Selanjutnya'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Dropdown Modal */}
      <Modal
        visible={showJenisDropdown}
        transparent
        animationType="fade"
        onRequestClose={() => setShowJenisDropdown(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowJenisDropdown(false)}
        >
          <View style={styles.modalContent}>
            {JENIS_AKTIVITAS.map((jenis) => (
              <TouchableOpacity
                key={jenis}
                style={styles.modalItem}
                onPress={() => {
                  setForm({ ...form, jenisAktivitas: jenis });
                  setShowJenisDropdown(false);
                }}
              >
                <Text style={styles.modalItemText}>{jenis}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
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
    color: Colors.text,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  stepCircleActive: {
    backgroundColor: Colors.primary,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9ca3af',
  },
  stepNumberActive: {
    color: '#fff',
  },
  stepLabel: {
    fontSize: 12,
    color: Colors.light.tabIconDefault,
  },
  stepLine: {
    width: 60,
    height: 2,
    backgroundColor: '#e5e7eb',
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: Colors.primary,
  },
  stepContent: {
    padding: 16,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginBottom: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.text,
  },
  dropdownGroup: {
    gap: 12,
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  mediaItem: {
    width: 80,
    height: 80,
    position: 'relative',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMediaButton: {
    width: 80,
    height: 80,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeMediaButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  mediaActions: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  mediaActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    padding: 10,
  },
  mediaActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  mapButton: {
    marginBottom: 16,
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.light.tabIconDefault,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  previewSection: {
    marginBottom: 16,
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.tabIconDefault,
    marginBottom: 4,
  },
  previewValue: {
    fontSize: 14,
    color: Colors.text,
  },
  previewMediaGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  previewImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  confirmText: {
    fontSize: 14,
    color: Colors.light.tabIconDefault,
    textAlign: 'center',
    marginTop: 16,
    fontStyle: 'italic',
  },
  footer: {
    padding: 16,
    paddingBottom: 32,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    width: '80%',
    maxWidth: 300,
  },
  modalItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  modalItemText: {
    fontSize: 16,
    color: Colors.text,
  },
});
