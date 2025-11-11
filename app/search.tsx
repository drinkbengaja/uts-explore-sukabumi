import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    FlatList,
    ImageBackground,
    Platform,
    StyleSheet,
    Text,
    TextInput,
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
// ---------------------------------------------------

export default function SearchScreen() {
  const { spots } = useSpots(); // Ambil SEMUA data
  const [query, setQuery] = useState('');

  // --- Logika Filter Pinter (nyari di SEMUA data) ---
  const filteredSpots = useMemo(() => {
    let filtered = spots; 
    
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter((spot) => {
        const namaMatch = spot.nama.toLowerCase().includes(lowerQuery);
        const lokasiMatch = spot.lokasi.toLowerCase().includes(lowerQuery);
        const kategoriMatch = spot.kategori.toLowerCase().includes(lowerQuery);
        return namaMatch || lokasiMatch || kategoriMatch;
      });
    }
    return filtered; // Kalo query kosong, nampilin SEMUA
  }, [query, spots]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* --- HEADER & SEARCH BAR "ASLI" --- */}
      <View style={styles.searchHeaderContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari tempat, lokasi, atau kategori..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
          autoFocus={true} 
          returnKeyType="search"
        />
        <TouchableOpacity onPress={() => router.back()} style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Batal</Text>
        </TouchableOpacity>
      </View>
      {/* ------------------------------------ */}

      {/* --- LIST GRID 2 KOLOM --- */}
      <FlatList
        data={filteredSpots} // Tampilin SEMUA data
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        key={2}
        renderItem={({ item }) => <SmallSpotCard item={item} />}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tempat tidak ditemukan.</Text>
        }
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

// --- (Styling untuk halaman search) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  searchHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: Platform.OS === 'android' ? 20 : 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    fontSize: 16,
    color: '#111',
  },
  cancelButton: {
    marginLeft: 12,
    padding: 8,
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#2563EB',
  },
  
  // Style Grid
  listContainer: {
    paddingHorizontal: 14,
    paddingTop: 16,
  },
  gridCard: {
    flex: 1,
    aspectRatio: 1,
    margin: 6,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    backgroundColor: '#CCC',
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
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#6B7280',
  },
});