const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const dotenv = require('dotenv');
const parseMessage = require('./parser');
const { sendExpenseToBackend } = require('./api');

dotenv.config();

// NOMOR BOT - HANYA nomor ini yang akan direspon
const BOT_NUMBER = '6289646303500';

const client = new Client({
  authStrategy: new LocalAuth({
    dataPath: './.wwebjs_auth'
  }),
  puppeteer: {
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }
});

// In-memory session store
const userSessions = {};

client.on('qr', (qr) => {
  console.log('\n==================================================');
  console.log('SCAN QR CODE INI UNTUK MENGHUBUNGKAN BOT:');
  console.log('==================================================\n');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('\n==================================================');
  console.log('✅ WhatsApp Bot Catat Duit AKTIF!');
  console.log(`📱 Nomor Bot: ${BOT_NUMBER}`);
  console.log('==================================================\n');
});

client.on('disconnected', (reason) => {
  console.log('WhatsApp terputus:', reason);
});

client.on('message', async (message) => {
  try {
    const rawText = message.body;
    const senderId = message.from;

    // PENTING: Abaikan grup
    if (senderId.includes('@g.us')) return;

    // PENTING: HANYA respon pesan yang dikirim KE nomor bot ini
    // message.to berisi nomor penerima (nomor bot kita)
    // Jika message.to tidak tersedia, cek bahwa pesan diterima oleh bot
    // whatsapp-web.js otomatis hanya menerima pesan ke nomor yang terkoneksi

    const lowerText = rawText.trim().toLowerCase();

    // === AKTIVASI SESI: User harus ketik "catat duit" ===
    if (lowerText === 'catat duit') {
      userSessions[senderId] = { active: true, lastActive: Date.now() };
      await message.reply(
        `💰 *Bot Catat Duit Aktif!* 💰\n\n` +
        `Silakan catat pengeluaran Anda dengan format:\n` +
        `_[Keterangan] [Jumlah]_\n\n` +
        `*Contoh:*\n` +
        `• _beli bensin 20rb_\n` +
        `• _jajan boba 15k_\n` +
        `• _bayar wifi 150rb_\n` +
        `• _makan siang 25000_\n\n` +
        `Ketik *selesai* untuk mengakhiri sesi.`
      );
      return;
    }

    // === TUTUP SESI ===
    if (['selesai', 'keluar', 'batal', 'exit'].includes(lowerText)) {
      if (userSessions[senderId]) {
        delete userSessions[senderId];
        await message.reply(`👋 *Sesi pencatatan selesai. Terima kasih!*`);
      } else {
        await message.reply(`Ketik *catat duit* untuk mulai mencatat pengeluaran.`);
      }
      return;
    }

    // === SESI AKTIF: Proses pencatatan ===
    if (userSessions[senderId] && userSessions[senderId].active) {
      // Cek expired (15 menit)
      const now = Date.now();
      if (now - userSessions[senderId].lastActive > 15 * 60 * 1000) {
        delete userSessions[senderId];
        await message.reply(
          `⏳ *Sesi berakhir karena tidak aktif 15 menit.*\n\nKetik *catat duit* untuk mulai lagi.`
        );
        return;
      }

      userSessions[senderId].lastActive = now;

      // Parse pesan
      const parsed = parseMessage(rawText);

      if (parsed) {
        // Kirim ke backend
        const result = await sendExpenseToBackend({
          amount: parsed.amount,
          description: parsed.description,
          rawText: rawText
        });

        if (result && result.success) {
          const formattedAmount = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
          }).format(parsed.amount);

          // Hitung total hari ini dari backend
          let totalToday = '';
          try {
            const axios = require('axios');
            const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000/api/expenses';
            const statsRes = await axios.get(`${BACKEND_URL}/stats`);
            if (statsRes.data.success) {
              const todayTotal = new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
              }).format(statsRes.data.stats.totalToday);
              totalToday = `\n\n📊 *Total Pengeluaran Hari Ini:* ${todayTotal}`;
            }
          } catch (e) {
            console.error('Gagal ambil stats:', e.message);
          }

          await message.reply(
            `✅ *Pengeluaran Tercatat!*\n\n` +
            `📝 *Catatan:* ${result.data.description}\n` +
            `💵 *Jumlah:* ${formattedAmount}\n` +
            `📂 *Kategori:* ${result.data.category}\n` +
            `📱 *Sumber:* WhatsApp Bot` +
            totalToday +
            `\n\n_Kirim catatan lagi atau ketik *selesai* untuk mengakhiri._`
          );
        } else {
          await message.reply('❌ Gagal menyimpan ke database. Coba lagi.');
        }
      } else {
        await message.reply(
          `❌ *Format tidak dikenali.*\n\nContoh yang benar: _beli bensin 20rb_\nKetik *selesai* untuk mengakhiri.`
        );
      }
    } else {
      // Belum aktivasi sesi
      await message.reply(
        `💡 Ketik *catat duit* terlebih dahulu untuk mulai mencatat pengeluaran.`
      );
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
});

client.initialize();
