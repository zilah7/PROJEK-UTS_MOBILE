// app/(tabs)/inspirasi.tsx
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Colors from '../../constants/Colors';

// Data dummy
const data = [
  { id: '1', title: 'Inspirasi 1' },
  { id: '2', title: 'Inspirasi 2' },
  { id: '3', title: 'Inspirasi 3' },
  { id: '4', title: 'Inspirasi 4' },
  // ... tambahkan lebih banyak
];

export default function InspirasiScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Inspirasi</Text>
      <FlatList
        data={data}
        numColumns={2} // Tampilan grid 2 kolom
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <View style={styles.card}>
              <View style={[styles.gridImage, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
                <Ionicons name="image-outline" size={48} color="#9CA3AF" />
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    padding: 20,
  },
  gridItem: {
    flex: 1,
    margin: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  gridImage: {
    width: '100%',
    height: 200, // Sesuaikan tinggi
    resizeMode: 'cover',
  },
});