// app/mulaiAktivitas.tsx
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Colors';

export default function MulaiAktivitasScreen() {
  const router = useRouter();
  const [isTracking, setIsTracking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0); // dalam detik
  const [distance, setDistance] = useState(0); // dalam meter
  const [calories, setCalories] = useState(0);
  const [lastLocation, setLastLocation] = useState<Location.LocationObject | null>(null);
  const [locationSubscription, setLocationSubscription] = useState<Location.LocationSubscription | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (isTracking && !isPaused) {
      timer = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isTracking, isPaused]);

  useEffect(() => {
    // Hitung kalori berdasarkan jarak (rough estimate: 60 cal per km)
    setCalories(Math.round((distance / 1000) * 60));
  }, [distance]);

  const startTracking = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Ditolak', 'Izinkan akses lokasi untuk tracking aktivitas');
      return;
    }

    setIsTracking(true);
    setIsPaused(false);

    const subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: 1000,
        distanceInterval: 1,
      },
      (location) => {
        if (lastLocation) {
          // Hitung jarak antara lokasi terakhir dan lokasi sekarang
          const distanceIncrement = getDistance(
            lastLocation.coords.latitude,
            lastLocation.coords.longitude,
            location.coords.latitude,
            location.coords.longitude
          );
          setDistance((prev) => prev + distanceIncrement);
        }
        setLastLocation(location);
      }
    );

    setLocationSubscription(subscription);
  };

  const pauseTracking = () => {
    setIsPaused(true);
  };

  const resumeTracking = () => {
    setIsPaused(false);
  };

  const stopTracking = () => {
    if (locationSubscription) {
      locationSubscription.remove();
    }

    if (duration < 10) {
      Alert.alert('Aktivitas Terlalu Singkat', 'Aktivitas minimal 10 detik');
      resetTracking();
      return;
    }

    Alert.alert(
      'Selesai',
      `Aktivitas selesai!\n\nJarak: ${(distance / 1000).toFixed(2)} km\nDurasi: ${formatDuration(duration)}\nKalori: ${calories} kcal`,
      [
        { text: 'Buang', style: 'cancel', onPress: resetTracking },
        {
          text: 'Simpan',
          onPress: () => {
            // Simpan data aktivitas
            Alert.alert('Tersimpan', 'Aktivitas berhasil disimpan!', [
              { text: 'OK', onPress: () => router.back() },
            ]);
          },
        },
      ]
    );
  };

  const resetTracking = () => {
    if (locationSubscription) {
      locationSubscription.remove();
    }
    setIsTracking(false);
    setIsPaused(false);
    setDuration(0);
    setDistance(0);
    setCalories(0);
    setLastLocation(null);
    setLocationSubscription(null);
  };

  const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // distance in meters
  };

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const pace = duration > 0 && distance > 0 ? (duration / 60) / (distance / 1000) : 0;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Aktivitas Berjalan</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Stats Display */}
      <View style={styles.statsContainer}>
        <View style={styles.mainStat}>
          <Ionicons name="walk" size={48} color={Colors.primary} />
          <Text style={styles.mainStatValue}>{(distance / 1000).toFixed(2)}</Text>
          <Text style={styles.mainStatLabel}>Kilometer</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="time-outline" size={24} color={Colors.primary} />
            <Text style={styles.statValue}>{formatDuration(duration)}</Text>
            <Text style={styles.statLabel}>Durasi</Text>
          </View>

          <View style={styles.statBox}>
            <Ionicons name="speedometer-outline" size={24} color={Colors.primary} />
            <Text style={styles.statValue}>{pace > 0 ? pace.toFixed(1) : '0.0'}</Text>
            <Text style={styles.statLabel}>Min/km</Text>
          </View>

          <View style={styles.statBox}>
            <Ionicons name="flame-outline" size={24} color={Colors.primary} />
            <Text style={styles.statValue}>{calories}</Text>
            <Text style={styles.statLabel}>Kalori</Text>
          </View>
        </View>
      </View>

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        {!isTracking ? (
          <TouchableOpacity style={styles.startButton} onPress={startTracking}>
            <Ionicons name="play" size={32} color="#fff" />
            <Text style={styles.startButtonText}>Mulai</Text>
          </TouchableOpacity>
        ) : (
          <>
            <View style={styles.trackingControls}>
              <TouchableOpacity
                style={styles.pauseButton}
                onPress={isPaused ? resumeTracking : pauseTracking}
              >
                <Ionicons name={isPaused ? 'play' : 'pause'} size={28} color="#fff" />
                <Text style={styles.controlButtonText}>
                  {isPaused ? 'Lanjut' : 'Jeda'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.stopButton} onPress={stopTracking}>
                <Ionicons name="stop" size={28} color="#fff" />
                <Text style={styles.controlButtonText}>Selesai</Text>
              </TouchableOpacity>
            </View>

            {isPaused && (
              <Text style={styles.pausedText}>⏸ Aktivitas Dijeda</Text>
            )}
          </>
        )}
      </View>

      {/* Tips */}
      {!isTracking && (
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Tips:</Text>
          <Text style={styles.tipsText}>• Pastikan GPS aktif untuk tracking akurat</Text>
          <Text style={styles.tipsText}>• Bawa ponsel saat berjalan</Text>
          <Text style={styles.tipsText}>• Tekan "Selesai" untuk menyimpan aktivitas</Text>
        </View>
      )}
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
    color: Colors.light.text,
  },
  statsContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  mainStat: {
    alignItems: 'center',
    marginBottom: 48,
  },
  mainStatValue: {
    fontSize: 72,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 16,
  },
  mainStatLabel: {
    fontSize: 18,
    color: Colors.light.tabIconDefault,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    minWidth: 100,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.tabIconDefault,
    marginTop: 4,
  },
  controlsContainer: {
    padding: 24,
    paddingBottom: 48,
  },
  startButton: {
    backgroundColor: Colors.primary,
    borderRadius: 60,
    height: 120,
    width: 120,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  trackingControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  pauseButton: {
    backgroundColor: '#f59e0b',
    borderRadius: 50,
    height: 100,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  stopButton: {
    backgroundColor: '#dc2626',
    borderRadius: 50,
    height: 100,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  controlButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  pausedText: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#f59e0b',
  },
  tipsContainer: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    color: Colors.light.tabIconDefault,
    marginVertical: 4,
  },
});
