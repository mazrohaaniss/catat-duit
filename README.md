# Catat Duit - Monorepo (Expense Tracker & WhatsApp Bot)

Catat Duit adalah aplikasi pengelolaan uang keluar interaktif yang terintegrasi langsung dengan WhatsApp Bot secara otomatis. Pengguna dapat mencatat transaksi lewat pesan WhatsApp dan melihat grafiknya secara real-time pada dashboard web, atau memasukkan pengeluaran secara manual melalui website dashboard.

---

## 📁 Struktur Monorepo

```text
catat-duit/
├── backend/            # Express.js API & MongoDB Mongoose models
├── frontend/           # React.js (Vite) + Chart.js Dashboard
└── whatsapp-bot/       # WhatsApp Client (whatsapp-web.js) & Parser
```

---

## 🛠️ Spesifikasi Teknologi

- **Frontend**: React (Vite), Chart.js (react-chartjs-2), Lucide React, Axios, Vanilla Custom Glassmorphism CSS.
- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose.
- **WhatsApp Bot**: `whatsapp-web.js`, `qrcode-terminal`.

---

## 🚀 Panduan Memulai (Quick Start)

### 1. Prasyarat
Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (versi 18 ke atas)
- [MongoDB](https://www.mongodb.com/) (lokal atau akun MongoDB Atlas cloud)

### 2. Konfigurasi Environment (`.env`)

#### Backend (`backend/.env`)
Salin file `.env.example` ke `.env` dan sesuaikan nilainya:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/catat_duit
NODE_ENV=development
```

#### WhatsApp Bot (`whatsapp-bot/.env`)
Salin file `.env.example` ke `.env` dan sesuaikan nilainya:
```env
BACKEND_URL=http://localhost:5000/api/expenses
```

### 3. Instalasi Dependensi
Jalankan perintah ini di root folder proyek untuk menginstal semua modul di seluruh workspace:
```bash
npm install --legacy-peer-deps
```
> **Catatan**: `--legacy-peer-deps` digunakan karena dependensi Chart.js & Lucide React menggunakan range peer dependency React 16-18, sementara Vite secara default membuat boilerplate menggunakan React 19.

### 4. Menjalankan Mode Pengembangan (Dev Mode)
Jalankan perintah di bawah ini dari root directory:
```bash
npm run dev
```

Ini akan menjalankan 3 layanan sekaligus secara paralel menggunakan `concurrently`:
1. **Backend**: http://localhost:5000
2. **Frontend**: http://localhost:5173
3. **WhatsApp Bot**: Menampilkan QR Code di terminal Anda.

---

## 📱 Panduan Integrasi WhatsApp Bot

1. Setelah menjalankan `npm run dev`, **QR Code** akan muncul di terminal.
2. Buka WhatsApp di HP Anda -> **Perangkat Tertaut (Linked Devices)** -> **Tautkan Perangkat (Link a Device)**.
3. Scan QR Code di terminal dengan HP Anda.
4. Bot akan aktif! Kirim pesan uji coba seperti:
   - `jajan boba 15k`
   - `beli bensin 20rb`
   - `bayar wifi 150.000`
5. Periksa Dashboard Website Anda; pengeluaran akan langsung tercatat secara real-time!
