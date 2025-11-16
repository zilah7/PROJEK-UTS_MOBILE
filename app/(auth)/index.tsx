import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function IntroPage() {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/images/fitway-logo.png')} style={styles.logo} />
      <Text style={styles.title}>Mulai Sekarang</Text>
      <Text style={styles.subtitle}>Buat laporan dan temukan inspirasi olahraga</Text>

      <Link href="/(auth)/login" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Mulai</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#1976d2' },
  logo: { width: 120, height: 120, marginBottom: 24 },
  title: { fontSize: 32, color: 'white', fontWeight: '700', marginBottom: 8 },
  subtitle: { color: 'rgba(255,255,255,0.9)', textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: 'white', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 8 },
  buttonText: { color: '#1976d2', fontWeight: '700' },
});
