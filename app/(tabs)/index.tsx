import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Spot, useSpots } from '../../src/context/SpotContext';

// --- 1. DATA "JELAJAH SUKABUMI" (5 ITEM) ---
const FEATURED_DATA = [
  {
    id: 'w1', // ID Situ Gunung
    title: 'Jembatan Gantung Situ Gunung',
    imageUri: require('../../assets/images/situ-gunung.jpg'),
  },
  {
    id: 'w3', // ID Geopark Ciletuh
    title: 'Geopark Ciletuh',
    imageUri: require('../../assets/images/geopark-ciletuh.jpg'),
  },
  {
    id: 'k1', // ID Bubur Bunut
    title: 'Bubur Ayam Bunut',
    imageUri: require('../../assets/images/bubur-bunut.jpg'),
  },
  {
    id: 'p1', // ID Hotel Horison
    title: 'Hotel Horison',
    imageUri: require('../../assets/images/hotel-horison.jpg'),
  },
  {
    id: 'w4', // ID Ujung Genteng
    title: 'Pantai Ujung Genteng',
    imageUri: require('../../assets/images/ujung-genteng.jpg'),
  },
];
// ----------------------------------------

// --- 2. DATA KATEGORI BARU ---
const CATEGORIES: Spot['kategori'][] = ['Wisata Alam', 'Wisata Kuliner', 'Penginapan'];
const ALL_CATEGORIES: string[] = ['All', ...CATEGORIES];
// ----------------------------------------

// --- 3. KOMPONEN FeaturedCard (BISA DIKLIK) ---
type FeaturedCardProps = {
  item: { id: string; title: string; imageUri: any };
};
const FeaturedCard = ({ item }: FeaturedCardProps) => {
  return (
    <Link href={`/detail/${item.id}`} asChild>
      <TouchableOpacity style={styles.featuredCard}>
        <Image
          source={item.imageUri}
          style={styles.featuredImage}
        />
        <View style={styles.featuredTextContainer}>
          <Text style={styles.featuredTitle} numberOfLines={2}>
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};
// ----------------------------------------

// --- 4. KOMPONEN SmallSpotCard (GRID 2 KOLOM) ---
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

// --- 5. KOMPONEN HEADER (YANG IKUT SCROLL) ---
const ScrollableHeader = ({ renderCategoryItem }: { renderCategoryItem: any }) => (
  <>
    {/* 1. Jelajah Sukabumi */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Jelajah Sukabumi</Text>
      <Link href="/jelajah" asChild>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Lihat Semua</Text>
        </TouchableOpacity>
      </Link>
    </View>
    <FlatList
      data={FEATURED_DATA} // 5 item
      renderItem={({ item }) => <FeaturedCard item={item} />}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.featuredList}
      nestedScrollEnabled={true}
    />

    {/* 2. Kategori (4 tombol baru) */}
    <View>
      <FlatList
        data={ALL_CATEGORIES}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        nestedScrollEnabled={true}
      />
    </View>

    {/* 3. Kalender Event */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Kalender Event</Text>
      <TouchableOpacity>
        <Text style={styles.seeAllText}>Lihat Semua</Text>
      </TouchableOpacity>
    </View>
    <TouchableOpacity style={styles.eventCard}>
      <Ionicons name="calendar-outline" size={32} color="#2563EB" />
      <View style={styles.eventTextContainer}>
        <Text style={styles.eventTitle}>Festival Hajat Laut</Text>
        <Text style={styles.eventSubtitle}>20 Nov 2025 - Pantai Pelabuhan Ratu</Text>
      </View>
      <Ionicons name="chevron-forward-outline" size={24} color="#6B7280" />
    </TouchableOpacity>

    {/* 4. Objek Wisata Sukabumi */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Objek Wisata Sukabumi</Text>
      {/* Tombol "Lihat Semua" ini sengaja kita HAPUS
          karena list di bawah ini udah nampilin SEMUA
          sesuai kategori yang dipilih.
      */}
    </View>
  </>
);
// --- END OF KOMPONEN HEADER ---

// --- 6. KOMPONEN UTAMA (HOME) ---
export default function HomeScreen() {
  const { spots } = useSpots();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // --- Logika Filter (HANYA KATEGORI) ---
  const filteredSpots = useMemo(() => {
    let filtered = spots;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((spot) => spot.kategori === selectedCategory);
    }
    return filtered; // <-- NAMPILIN SEMUA (nggak dibatesin 10)
  }, [selectedCategory, spots]);

  // --- Render Tombol Kategori ---
  const renderCategoryItem = ({ item }: { item: string }) => {
    const isActive = item === selectedCategory;
    return (
      <TouchableOpacity
        style={[styles.categoryButton, isActive && styles.categoryButtonActive]}
        onPress={() => setSelectedCategory(item)}>
        <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{item}</Text>
      </TouchableOpacity>
    );
  };
  // ------------------------------------------

  return (
    <SafeAreaView style={styles.container}>
      {/* --- BAGIAN STATIS (TIDAK IKUT SCROLL) --- */}
      <View style={styles.staticHeaderContainer}>
        <Text style={styles.title}>Explore Sukabumi</Text>
        <Link href="/search" asChild>
          <TouchableOpacity style={styles.searchContainer} activeOpacity={0.8}>
            <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
            <Text style={styles.searchInputFake}>Cari tempat wisata...</Text>
          </TouchableOpacity>
        </Link>
      </View>
      {/* ------------------------------------------- */}

      {/* --- BAGIAN SCROLLABLE --- */}
      <FlatList
        data={filteredSpots} // <-- Pake data full (bukan limited)
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<ScrollableHeader renderCategoryItem={renderCategoryItem} />}
        numColumns={2} 
        key={2}
        renderItem={({ item }) => <SmallSpotCard item={item} />} 
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tempat tidak ditemukan.</Text>
        }
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={false}
      />
    </SafeAreaView>
  );
}

// --- 7. STYLING LENGKAP ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  staticHeaderContainer: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 0,
    paddingBottom: 8,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 16,
    paddingHorizontal: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    height: 50,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInputFake: {
    flex: 1,
    fontSize: 16,
    color: '#888',
  },
  categoryList: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryButtonActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  categoryText: {
    fontSize: 14,
    color: '#374151',
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  seeAllText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
  },
  featuredList: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  featuredCard: {
    width: 150,
    marginRight: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  featuredImage: {
    width: '100%',
    height: 170,
    backgroundColor: '#CCC',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  featuredTextContainer: {
    padding: 10,
    minHeight: 50,
    justifyContent: 'center',
  },
  featuredTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    marginBottom: 16,
  },
  eventTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  eventSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  listContainer: {
    paddingHorizontal: 14,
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
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#6B7280',
    paddingHorizontal: 20,
  },
});