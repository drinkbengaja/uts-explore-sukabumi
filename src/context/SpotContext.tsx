import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const FAVORITES_STORAGE_KEY = 'favorites_v1';

// 1. Tipe kategori
export type Spot = {
  id: string;
  nama: string;
  lokasi: string;
  kategori: 'Wisata Alam' | 'Wisata Kuliner' | 'Penginapan';
  imageUri: any; // Pake 'any' buat 'require'
  deskripsi: string;
  rating: number;
};

type SpotContextType = {
  spots: Spot[];
  getSpotById: (id: string) => Spot | undefined;
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  isLoadingFavorites: boolean;
};

// 2. DATA LENGKAP (Total 24 Item)
const INITIAL_SPOTS: Spot[] = [
  // --- 8 WISATA ALAM ---
  {
    id: 'w1',
    nama: 'Situ Gunung',
    lokasi: 'Cisaat, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/situ-gunung.jpg'),
    deskripsi: 'Danau indah di kaki Gunung Gede dengan jembatan gantung terpanjang se-Asia Tenggara.',
    rating: 4.9,
  },
  {
    id: 'w2',
    nama: 'Curug Cikaso',
    lokasi: 'Surade, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/curug-cikaso.jpg'),
    deskripsi: 'Air terjun megah dengan tiga titik air terjun yang berdampingan dan kolam berwarna biru jernih.',
    rating: 4.8,
  },
  {
    id: 'w3',
    nama: 'Geopark Ciletuh',
    lokasi: 'Ciemas, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/geopark-ciletuh.jpg'),
    deskripsi: 'Kawasan geopark UNESCO dengan pemandangan amfiteater alam, pantai, dan air terjun.',
    rating: 4.8,
  },
  {
    id: 'w4',
    nama: 'Pantai Ujung Genteng',
    lokasi: 'Ciracap, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/ujung-genteng.jpg'),
    deskripsi: 'Pantai pasir putih yang terkenal dengan penangkaran penyu hijau.',
    rating: 4.6,
  },
  {
    id: 'w5',
    nama: 'Curug Sawer',
    lokasi: 'Situ Gunung, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/curug-sawer.jpg'),
    deskripsi: 'Air terjun yang berada di area Situ Gunung, diakses melalui jembatan gantung.',
    rating: 4.7,
  },
  {
    id: 'w6',
    nama: 'Pantai Pelabuhan Ratu',
    lokasi: 'Pelabuhan Ratu, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/pelabuhan-ratu.jpg'),
    deskripsi: 'Pantai paling ikonik di Sukabumi, terkenal dengan legenda Nyi Roro Kidul dan ombaknya.',
    rating: 4.5,
  },
  {
    id: 'w7',
    nama: 'TNG Gunung Gede',
    lokasi: 'Cisaat/Kadudampit',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/gunung-gede.jpg'),
    deskripsi: 'Taman Nasional Gunung Gede Pangrango, surga bagi pendaki dan pecinta alam.',
    rating: 4.9,
  },
  {
    id: 'w8',
    nama: 'Kawah Ratu',
    lokasi: 'Gunung Salak, Sukabumi',
    kategori: 'Wisata Alam',
    imageUri: require('../../assets/images/kawah-ratu.jpg'),
    deskripsi: 'Kawah vulkanik aktif yang bisa di-trekking, menawarkan pemandangan eksotis.',
    rating: 4.7,
  },

  // --- 8 WISATA KULINER ---
  {
    id: 'k1',
    nama: 'Bubur Ayam Bunut',
    lokasi: 'Jl. Siliwangi, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/bubur-bunut.jpg'),
    deskripsi: 'Bubur ayam legendaris dengan kuah kental khas dan porsi melimpah.',
    rating: 4.7,
  },
  {
    id: 'k2',
    nama: 'Mochi Lampion Kaswari',
    lokasi: 'Jl. Bhayangkara, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/mochi-lampion.jpg'),
    deskripsi: 'Oleh-oleh khas Sukabumi. Kue mochi kenyal dengan isian kacang.',
    rating: 4.6,
  },
  {
    id: 'k3',
    nama: 'Laksa Sukabumi',
    lokasi: 'Jl. Ahmad Yani, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/laksa-sukabumi.jpg'),
    deskripsi: 'Laksa dengan kuah santan kuning, bihun, tauge, dan oncom. Rasanya unik.',
    rating: 4.5,
  },
  {
    id: 'k4',
    nama: 'Sekoteng Boper',
    lokasi: 'Jl. Perbawati, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/sekoteng-boper.jpg'),
    deskripsi: 'Minuman jahe hangat (sekoteng) yang disajikan dengan konsep modern di Boper.',
    rating: 4.5,
  },
  {
    id: 'k5',
    nama: 'Nasi Uduk Teh Yati',
    lokasi: 'Jl. Bhayangkara, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/nasi-uduk-teh-yati.jpg'),
    deskripsi: 'Nasi uduk gurih dengan berbagai pilihan lauk pauk yang lezat dan ramai di malam hari.',
    rating: 4.6,
  },
  {
    id: 'k6',
    nama: 'Surabi Galle',
    lokasi: 'Odeon, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/surabi-galle.jpg'),
    deskripsi: 'Surabi khas Sukabumi dengan tekstur lembut dan pilihan topping tradisional.',
    rating: 4.4,
  },
  {
    id: 'k7',
    nama: 'Sate Maranggi Stasiun',
    lokasi: 'Dekat Stasiun Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/sate-maranggi-stasiun.jpg'),
    deskripsi: 'Sate maranggi empuk dengan bumbu khas yang meresap, disajikan dengan sambal oncom.',
    rating: 4.6,
  },
  {
    id: 'k8',
    nama: 'Bolu Pisang Ibu Onih',
    lokasi: 'Jl. Siliwangi, Sukabumi',
    kategori: 'Wisata Kuliner',
    imageUri: require('../../assets/images/bolu-pisang-ibu-onih.jpg'),
    deskripsi: 'Bolu pisang jadul yang lembut dan wangi, menjadi oleh-oleh favorit.',
    rating: 4.8,
  },

  // --- 8 PENGINAPAN ---
  {
    id: 'p1',
    nama: 'Hotel Horison Sukabumi',
    lokasi: 'Jl. Siliwangi, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/hotel-horison.jpg'),
    deskripsi: 'Hotel bintang 4 modern di pusat kota Sukabumi dengan fasilitas lengkap.',
    rating: 4.5,
  },
  {
    id: 'p2',
    nama: 'Anugrah Hotel Sukabumi',
    lokasi: 'Jl. Surya Kencana, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/anugrah-hotel.jpg'),
    deskripsi: 'Hotel bintang 3 yang nyaman dan strategis di area Cikole.',
    rating: 4.4,
  },
  {
    id: 'p3',
    nama: 'Sparks Hotel',
    lokasi: 'Jl. Jend. Sudirman, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/sparks-hotel.jpg'),
    deskripsi: 'Hotel modern (sebelumnya MaxOne) dengan desain urban dan rooftop cafe.',
    rating: 4.6,
  },
  {
    id: 'p4',
    nama: 'Selabintana Resort',
    lokasi: 'Jl. Selabintana, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/selabintana-resort.jpg'),
    deskripsi: 'Resor legendaris dengan area taman yang luas dan udara sejuk di kaki Gunung Gede.',
    rating: 4.3,
  },
  {
    id: 'p5',
    nama: 'Caldera Resort',
    lokasi: 'Situ Gunung, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/caldera-resort.jpg'),
    deskripsi: 'Glamping mewah (Glamorous Camping) di dalam area Situ Gunung dengan pemandangan danau.',
    rating: 4.8,
  },
  {
    id: 'p6',
    nama: 'Taman Sari Hotel',
    lokasi: 'Jl. Surya Kencana, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/taman-sari-hotel.jpg'),
    deskripsi: 'Hotel dengan nuansa resort tropis yang asri dan kolam renang besar.',
    rating: 4.4,
  },
  {
    id: 'p7',
    nama: 'Villa Pakis (Situ Gunung)',
    lokasi: 'Situ Gunung, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/villa-pakis.jpg'),
    deskripsi: 'Villa kayu yang estetik di tengah hutan pinus area Situ Gunung.',
    rating: 4.7,
  },
  {
    id: 'p8',
    nama: 'Bounty Hotel Sukabumi',
    lokasi: 'Jl. Siliwangi, Sukabumi',
    kategori: 'Penginapan',
    imageUri: require('../../assets/images/bounty-hotel.jpg'),
    deskripsi: 'Hotel klasik di pusat kota yang menawarkan kenyamanan dan akses mudah.',
    rating: 4.3,
  },
];


const SpotContext = createContext<SpotContextType | null>(null);

// --- (Logika Favorit pake AsyncStorage) ---
export function SpotProvider({ children }: { children: React.ReactNode }) {
  const [spots, setSpots] = useState(INITIAL_SPOTS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isLoadingFavorites, setIsLoadingFavorites] = useState(true);

  useEffect(() => {
    async function loadFavoritesFromStorage() {
      try {
        const jsonValue = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
        if (jsonValue != null) {
          setFavoriteIds(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error('Gagal load favorit dari storage', e);
      } finally {
        setIsLoadingFavorites(false);
      }
    }
    loadFavoritesFromStorage();
  }, []);

  useEffect(() => {
    if (isLoadingFavorites) {
      return;
    }
    async function saveFavoritesToStorage() {
      try {
        const jsonValue = JSON.stringify(favoriteIds);
        await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, jsonValue);
      } catch (e) {
        console.error('Gagal simpen favorit ke storage', e);
      }
    }
    saveFavoritesToStorage();
  }, [favoriteIds, isLoadingFavorites]);

  const value = useMemo(() => {
    const toggleFavorite = (id: string) => {
      setFavoriteIds((currentFavorites) => {
        if (currentFavorites.includes(id)) {
          return currentFavorites.filter((favId) => favId !== id);
        } else {
          return [...currentFavorites, id];
        }
      });
    };
    const isFavorite = (id: string) => {
      return favoriteIds.includes(id);
    };
    return {
      spots,
      getSpotById: (id: string) => {
        return spots.find((spot) => spot.id === id);
      },
      favoriteIds,
      toggleFavorite,
      isFavorite,
      isLoadingFavorites,
    };
  }, [spots, favoriteIds, isLoadingFavorites]);

  return <SpotContext.Provider value={value}>{children}</SpotContext.Provider>;
}

export function useSpots() {
  const context = useContext(SpotContext);
  if (!context) {
    throw new Error('useSpots harus dipakai di dalam SpotProvider');
  }
  return context;
}