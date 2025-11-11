import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CardProps = {
  imageUri: any; // 'any' buat 'require'
  nama: string;
  lokasi: string;
  rating: number;
  onPress?: () => void;
};

export default function SpotCard({ imageUri, nama, lokasi, rating, onPress }: CardProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <ImageBackground
        source={imageUri} // Langsung, tanpa { uri: ... }
        style={styles.image}
        imageStyle={styles.imageStyle}>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>

        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.overlay}>
          <Text style={styles.nama}>{nama}</Text>
          <View style={styles.lokasiContainer}>
            <Ionicons name="location-sharp" size={14} color="#FFFFFF" />
            <Text style={styles.lokasi}>{lokasi}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 240,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 5,
    backgroundColor: '#CCC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  imageStyle: {
    borderRadius: 16,
  },
  ratingContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  overlay: {
    padding: 16,
  },
  nama: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  lokasiContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  lokasi: {
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 4,
  },
});