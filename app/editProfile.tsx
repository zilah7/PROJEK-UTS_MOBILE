// app/editProfile.tsx
import { Ionicons } from '@expo/vector-icons';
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
import { useAuth } from '../context/AuthContext';

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [form, setForm] = useState({
    namaBelakang: '',
    emailAddress: '',
    noHandphone: '',
    password: '',
    konfirmasiPassword: '',
  });

  const handleSave = () => {
    if (!form.namaBelakang || !form.emailAddress) {
      Alert.alert('Error', 'Nama dan email wajib diisi');
      return;
    }

    if (form.password && form.password !== form.konfirmasiPassword) {
      Alert.alert('Error', 'Password tidak cocok');
      return;
    }

    Alert.alert('Berhasil', 'Profil berhasil diperbarui!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ubah Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person-circle" size={80} color={Colors.primary} />
          </View>
          <TouchableOpacity>
            <Text style={styles.changePhotoText}>Ganti Foto</Text>
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View style={styles.section}>
          <Text style={styles.label}>Nama Depan</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={user?.name || 'Nazilah'}
              editable={false}
            />
            <Ionicons name="lock-closed" size={16} color={Colors.primary} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Nama Belakang</Text>
          <TextInput
            style={styles.input}
            value={form.namaBelakang}
            onChangeText={(text) => setForm({ ...form, namaBelakang: text })}
            placeholder="Masukkan nama belakang"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={form.emailAddress}
            onChangeText={(text) => setForm({ ...form, emailAddress: text })}
            placeholder="Masukkan email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>No Handphone</Text>
          <TextInput
            style={styles.input}
            value={form.noHandphone}
            onChangeText={(text) => setForm({ ...form, noHandphone: text })}
            placeholder="Masukkan nomor handphone"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={form.password}
            onChangeText={(text) => setForm({ ...form, password: text })}
            placeholder="Masukkan password baru"
            secureTextEntry
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Konfirmasi Password</Text>
          <TextInput
            style={styles.input}
            value={form.konfirmasiPassword}
            onChangeText={(text) => setForm({ ...form, konfirmasiPassword: text })}
            placeholder="Konfirmasi password"
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Simpan</Text>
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
    color: Colors.text,
  },
  content: {
    padding: 16,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarPlaceholder: {
    marginBottom: 8,
  },
  changePhotoText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
