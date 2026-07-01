const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Atlas Berhasil Terhubung!');
  } catch (error) {
    console.error('❌ Gagal Konek ke MongoDB:', error.message);
    process.exit(1); // Hentikan aplikasi jika gagal konek
  }
};

module.exports = connectDB;