// app/tentang.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Colors from '../constants/Colors';

export default function TentangScreen() {
  const router = useRouter();

  const contactItems = [
    { 
      id: '1', 
      title: 'Selamat datang di Aplikasi FITWAY! Temukan tempat olahraga terbaik dengan mudah Disini. Mari jelajahi dan temukan pengalaman olahraga yang Anda cari!', 
      type: 'info' 
    },
    { 
      id: '2', 
      title: 'Beri Umpan Balik', 
      subtitle: 'Kami ingin mendengar ide Anda! Bagikan pendapat Anda tentang FITWAY dengan menghubungi kami di fit.way@gmail.com',
      type: 'feedback',
      action: 'mailto:fit.way@gmail.com'
    },
    { 
      id: '3', 
      title: 'Kontak Kami', 
      subtitle: 'Punya pertanyaan atau butuh informasi lebih lanjut? Hubungi kami di +6281234567890 atau email ke support@fitway.com. Kami siap membantu Anda!',
      type: 'contact',
      phone: '+6281234567890',
      email: 'support@fitway.com'
    },
  ];

  const handleContact = (action?: string) => {
    if (action) {
      Linking.openURL(action);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tentang</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {contactItems.map((item) => (
          <View key={item.id} style={styles.infoCard}>
            {item.type === 'info' && (
              <>
                <View style={styles.iconContainer}>
                  <Ionicons name="information-circle" size={32} color={Colors.primary} />
                </View>
                <Text style={styles.infoText}>{item.title}</Text>
              </>
            )}
            
            {item.type === 'feedback' && (
              <>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleContact(item.action)}
                >
                  <Ionicons name="mail-outline" size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Kirim Email</Text>
                </TouchableOpacity>
              </>
            )}
            
            {item.type === 'contact' && (
              <>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                <View style={styles.contactButtons}>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.actionButtonSecondary]}
                    onPress={() => handleContact(`tel:${item.phone}`)}
                  >
                    <Ionicons name="call-outline" size={20} color={Colors.primary} />
                    <Text style={[styles.actionButtonText, styles.actionButtonSecondaryText]}>
                      Telepon
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.actionButtonSecondary]}
                    onPress={() => handleContact(`mailto:${item.email}`)}
                  >
                    <Ionicons name="mail-outline" size={20} color={Colors.primary} />
                    <Text style={[styles.actionButtonText, styles.actionButtonSecondaryText]}>
                      Email
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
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
    padding: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 22,
    textAlign: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: Colors.light.tabIconDefault,
    lineHeight: 20,
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  actionButtonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  actionButtonSecondaryText: {
    color: Colors.primary,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 8,
  },
});
