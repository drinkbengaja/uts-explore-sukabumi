import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import {
    FlatList,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Spot, useSpots } from '../src/context/SpotContext';

// --- Komponen SmallSpotCard (Grid 2 kolom) ---
type SmallSpotCardProps = {
  item: Spot;
};
const SmallSpotCard = ({ item }: SmallSpotCardProps) => {
  return (
    <Link href={`/detail/${item.id}`} asChild>
      <TouchableOpacity style={styles.gridCard}>
        <ImageBackground
          source={item.imageUri}
          style={styles.gridImage}
          imageStyle={styles.gridImageStyle}>
          <View style={styles.gridRatingContainer}>
            <Ionicons name="star" size={12} color="#FFD700" />
            <Text style={styles.gridRatingText}>{item.rating.toFixed(1)}</Text>
          </View>
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.gridOverlay}>
            <Text style={styles.gridTitle} numberOfLines={1}>
              {item.nama}
            </Text>
            <Text style={styles.gridSubtitle} numberOfLines={1}>
              {item.lokasi}
            </Text>
          </LinearGradient>
        </ImageBackground>
      </TouchableOpacity>
    </Link>
  );
};
// -----------------------------------------------------------------

export default function JelajahScreen() {
  const { spots, isLoadingFavorites } = useSpots(); // Ambil SEMUA data

  if (isLoadingFavorites) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* --- FlatList 2 kolom --- */}
      <FlatList
        data={spots} // Tampilin SEMUA data
        keyExtractor={(item) => item.id}
        numColumns={2} 
        key={2}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <SmallSpotCard item={item} /> // Pake kartu KECIL
        )}
      />
    </SafeAreaView>
  );
}

// --- STYLING (Sama kayak search) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingHorizontal: 14, 
    paddingTop: 16, 
    paddingBottom: 20,
  },
  gridCard: {
    flex: 1, 
    aspectRatio: 1, 
    margin: 6, 
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    backgroundColor: '#CCC',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  gridImageStyle: {
    borderRadius: 12,
  },
  gridRatingContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
  },
  gridRatingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 3,
  },
  gridOverlay: {
    padding: 8,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  gridSubtitle: {
    fontSize: 12,
    color: '#E5E7EB',
  },
});