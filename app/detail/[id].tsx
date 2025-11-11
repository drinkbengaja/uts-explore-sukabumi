import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSpots } from '../../src/context/SpotContext';

export default function SpotDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { getSpotById, toggleFavorite, isFavorite } = useSpots();

  const spot = id ? getSpotById(id) : undefined;

  if (!spot) {
    return (
      <View style={styles.container}>
        <Text>Tempat tidak ditemukan!</Text>
      </View>
    );
  }

  const isFav = isFavorite(spot.id);

  return (
    // Pake SafeAreaView biar ngga nabrak di bawah
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView>
        <Image
          source={spot.imageUri} // Pake 'require'
          style={styles.image}
        />
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.nama}>{spot.nama}</Text>
            <TouchableOpacity onPress={() => toggleFavorite(spot.id)}>
              <Ionicons
                name={isFav ? 'heart' : 'heart-outline'}
                size={32}
                color={isFav ? '#E11D48' : '#6B7280'}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.lokasi}>{spot.lokasi}</Text>
          <Text style={styles.kategori}>{spot.kategori}</Text>
          <Text style={styles.deskripsi}>{spot.deskripsi}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#EEE',
  },
  content: {
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  nama: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 16,
  },
  lokasi: {
    fontSize: 16,
    color: '#555',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  kategori: {
    fontSize: 14,
    color: '#0055AA',
    backgroundColor: '#E0EFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    overflow: 'hidden',
    marginBottom: 16,
  },
  deskripsi: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});