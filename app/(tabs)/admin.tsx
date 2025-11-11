// // Logika Tambah Data (Create)
// import { collection, addDoc } from 'firebase/firestore'; 

// const handleAddSpot = async (newSpotData) => {
//   try {
//     // Anggap imageUri sudah berupa URL dari Storage
//     await addDoc(collection(db, 'spots'), {
//       ...newSpotData,
//       timestamp: new Date(), // Opsional: untuk sorting
//     });
//     alert('Data berhasil ditambahkan!');
//   } catch (e) {
//     console.error("Error adding document: ", e);
//     alert('Gagal menambahkan data.');
//   }
// };