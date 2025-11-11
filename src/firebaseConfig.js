// Hapus kode ini kalo udah ada file konfigurasi yg bener
// Contoh Cuma buat panduan
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Ganti dengan konfigurasi proyek Firebase lo sendiri (ambil dari Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "sukabumi-app-xxx.firebaseapp.com",
  projectId: "sukabumi-app-xxx",
  storageBucket: "sukabumi-app-xxx.appspot.com",
  messagingSenderId: "...",
  appId: "1:..."
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Dapatkan instance Firestore (Database)
export const db = getFirestore(app);