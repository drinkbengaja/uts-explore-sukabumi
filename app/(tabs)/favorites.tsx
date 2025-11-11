import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useMemo } from 'react';
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SpotCard from '../../src/components/SpotCard'; // Pake kartu GEDE
import { useSpots } from '../../src/context/SpotContext';

export default function FavoritesScreen() {
  const { spots, favoriteIds, isLoadingFavorites } = useSpots();

  // Filter 'spots' berdasarkan 'favoriteIds'
  const favoriteSpots = useMemo(() => {
    return spots.filter((spot) => favoriteIds.includes(spot.id));
  }, [spots, favoriteIds]);

  if (isLoadingFavorites) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <Text style={styles.title}>My Favorites</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>My Favorites</Text>

      {favoriteSpots.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={64} color="#9CA3AF" />
          <Text style={styles.emptyText}>No Favorites Yet</Text>
          <Text style={styles.emptySubText}>
            Tap the heart on a place to save it here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteSpots}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Link href={`/detail/${item.id}`} asChild>
              <SpotCard
                nama={item.nama}
                lokasi={item.lokasi}
                imageUri={item.imageUri}
                rating={item.rating}
              />
            </Link>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: Platform.OS === 'android' ? 20 : 0, // <-- Ini sekarang aman
  },
  list: {
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: -50,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
  },
  emptySubText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
});