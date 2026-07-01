const Expense = require('../models/Expense');
const parseMessage = require('../utils/parser');

// Helper to auto-categorize based on keywords in description and raw text
const autoCategorize = (description, rawText = '') => {
  const desc = (description + ' ' + rawText).toLowerCase();

  const keywords = {
    'Cicilan': ['cicilan', 'kredit', 'angsuran', 'paylater', 'gopaylater', 'spaylater', 'pinjol', 'kpr', 'leasing', 'gadai', 'pinjaman', 'bunga bank', 'hutang', 'utang'],
    'Makanan & Minuman': ['makan', 'jajan', 'minum', 'kopi', 'es krim', 'bakso', 'cilok', 'nasi', 'sate', 'warteg', 'snack', 'roti', 'teh', 'boba', 'soto', 'mie', 'ayam', 'warung', 'kantin', 'cafe', 'gorengan', 'kafe', 'nongkrong', 'ngopi', 'starbucks'],
    'Kebutuhan Pokok': ['beras', 'lauk', 'minyak', 'telur', 'pasar', 'belanja bulanan', 'supermarket', 'hypermart', 'sabun', 'shampoo', 'odol', 'susu', 'popok', 'detergen', 'tisu', 'obat', 'apotek', 'sakit', 'dokter', 'air galon', 'galon', 'gas lpg', 'gas elpiji', 'belanjaan', 'bumbu', 'sayur', 'daging'],
    'Tagihan & Subscription': ['kos', 'kontrakan', 'listrik', 'air pdam', 'pdam', 'pln', 'token listrik', 'iuran', 'wifi', 'internet', 'paket data', 'pulsa', 'kuota', 'telkomsel', 'indosat', 'xl', 'tri', 'axis', 'smartfren', 'indihome', 'biznet', 'netflix', 'spotify', 'youtube premium', 'disney', 'hbo', 'prime', 'subscription', 'langganan', 'bpjs', 'sampah', 'keamanan', 'sewa', 'pajak', 'ipl'],
    'Transportasi & Bensin': ['bensin', 'pertalite', 'pertamax', 'shell', 'ojek', 'gojek', 'grab', 'busway', 'bus', 'kereta', 'mrt', 'lrt', 'angkot', 'parkir', 'tol', 'travel', 'taxi', 'go-car', 'ojol', 'service motor', 'service mobil', 'oli', 'ban', 'cuci motor', 'cuci mobil'],
    'Keluarga & Sosial': ['keluarga', 'anak', 'istri', 'suami', 'ibu', 'ayah', 'ortu', 'orang tua', 'adik', 'kakak', 'sodara', 'saudara', 'keponakan', 'kondangan', 'arisan', 'sumbangan', 'sedekah', 'zakat', 'infak', 'donasi', 'kado', 'hadiah', 'traktir', 'temen', 'teman', 'patungan', 'melayat', 'nikahan'],
    'Lifestyle & Hiburan': ['skincare', 'makeup', 'make-up', 'lipstik', 'bedak', 'facial', 'salon', 'saloon', 'cream', 'serum', 'toner', 'sunscreen', 'moisturizer', 'cushion', 'maskara', 'eyeliner', 'parfum', 'minyak wangi', 'perawatan', 'treatment', 'lipbalm', 'glow', 'glowing', 'skintific', 'wardah', 'somethinc', 'baju', 'kaos', 'celana', 'sepatu', 'tas', 'jaket', 'kemeja', 'hijab', 'kerudung', 'gamis', 'rok', 'sweater', 'hoodie', 'topi', 'kacamata', 'sandal', 'kaos kaki', 'ikat pinggang', 'sabuk', 'dompet', 'jam tangan', 'aksesoris', 'perhiasan', 'butik', 'distro', 't-shirt', 'jeans', 'outer', 'cardigan', 'pakaian', 'fashion', 'outfit', 'blouse', 'bioskop', 'game', 'nonton', 'liburan', 'wisata', 'healing', 'karaoke', 'steam', 'topup game', 'top-up game', 'cinema', 'hotel', 'staycation', 'mall']
  };

  for (const [category, words] of Object.entries(keywords)) {
    if (words.some(word => desc.includes(word))) {
      return category;
    }
  }

  return 'Kebutuhan Pokok';
};

// Helper: map legacy categories to new schema
const mapLegacyCategory = (category) => {
  const legacyMap = {
    'Transportasi': 'Transportasi & Bensin',
    'Kebutuhan': 'Kebutuhan Pokok',
    'Lainnya': 'Kebutuhan Pokok'
  };
  return legacyMap[category] || category;
};

// @desc    Get all expenses
// @route   GET /api/expenses
exports.getExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create new expense
// @route   POST /api/expenses
exports.createExpense = async (req, res, next) => {
  try {
    const { amount, description, category, source, rawText } = req.body;

    if (!amount || !description) {
      return res.status(400).json({
        success: false,
        error: 'Jumlah pengeluaran (amount) dan keterangan (description) harus diisi'
      });
    }

    // Assign category if not provided, or auto-categorize if it is 'Lainnya'
    let finalCategory = category;
    if (!finalCategory || finalCategory === 'Lainnya') {
      finalCategory = autoCategorize(description, rawText);
    }

    const expense = await Expense.create({
      amount: Number(amount),
      description,
      category: mapLegacyCategory(finalCategory),
      source: source || 'web',
      rawText
    });

    res.status(201).json({
      success: true,
      data: expense
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
exports.deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'Pengeluaran tidak ditemukan'
      });
    }

    await expense.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get statistics for dashboard
// @route   GET /api/expenses/stats
exports.getStats = async (req, res, next) => {
  try {
    const expenses = await Expense.find();

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Start of week (Monday)
    const dayOfWeek = now.getDay();
    const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const startOfWeek = new Date(now.setDate(diff));
    startOfWeek.setHours(0, 0, 0, 0);

    // Start of month
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    let total = 0;
    let totalToday = 0;
    let totalThisWeek = 0;
    let totalThisMonth = 0;
    const categoryTotals = {};
    const sourceCounts = { whatsapp: 0, web: 0 };

    expenses.forEach(exp => {
      const expDate = new Date(exp.createdAt);
      const amt = exp.amount;

      total += amt;

      if (expDate >= today) {
        totalToday += amt;
      }
      if (expDate >= startOfWeek) {
        totalThisWeek += amt;
      }
      if (expDate >= startOfMonth) {
        totalThisMonth += amt;
      }

      // Category breakdown
      const cat = exp.category || 'Lainnya';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + amt;

      // Source tracking
      const src = exp.source || 'web';
      sourceCounts[src] = (sourceCounts[src] || 0) + 1;
    });

    // Ensure all categories are included in stats, even if total is 0
    const allCategoriesList = [
      'Cicilan',
      'Kebutuhan Pokok',
      'Makanan & Minuman',
      'Tagihan & Subscription',
      'Transportasi & Bensin',
      'Keluarga & Sosial',
      'Lifestyle & Hiburan'
    ];

    allCategoriesList.forEach(cat => {
      if (!categoryTotals[cat]) {
        categoryTotals[cat] = 0;
      }
    });

    // Pie chart ready structure
    const categoriesData = Object.keys(categoryTotals).map(cat => ({
      category: cat,
      amount: categoryTotals[cat]
    }));

    // Generate trend data for the last 7 days
    const dailyTrend = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateString = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });

      const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const dayEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);

      const dayTotal = expenses
        .filter(exp => exp.createdAt >= dayStart && exp.createdAt < dayEnd)
        .reduce((sum, exp) => sum + exp.amount, 0);

      dailyTrend.push({
        date: dateString,
        amount: dayTotal
      });
    }

    res.status(200).json({
      success: true,
      stats: {
        total,
        totalToday,
        totalThisWeek,
        totalThisMonth,
        categories: categoriesData,
        sources: sourceCounts,
        dailyTrend
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// In-memory simulation session status
let virtualSessionActive = false;
let virtualSessionLastActive = Date.now();

// Helper: get today's total from DB
const getTodayTotal = async () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const expenses = await Expense.find({ createdAt: { $gte: today } });
  return expenses.reduce((sum, exp) => sum + exp.amount, 0);
};

// @desc    Process incoming WhatsApp bot message
// @route   POST /api/expenses/whatsapp-bot
exports.handleWhatsAppBotMessage = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: 'Pesan teks kosong'
      });
    }

    const lowerText = text.trim().toLowerCase();
    const formatIDR = (num) => new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);

    // === AKTIVASI SESI: User harus ketik "catat duit" ===
    if (lowerText === 'catat duit') {
      virtualSessionActive = true;
      virtualSessionLastActive = Date.now();
      return res.status(200).json({
        success: true,
        reply: `💰 *Bot Catat Duit Aktif!* 💰\n\nSilakan catat pengeluaran Anda dengan format:\n_[Keterangan] [Jumlah]_\n\n*Contoh:*\n• _beli bensin 20rb_\n• _jajan boba 15k_\n• _bayar wifi 150rb_\n\nKetik *selesai* untuk mengakhiri sesi.`
      });
    }

    // === TUTUP SESI ===
    if (['selesai', 'keluar', 'batal', 'exit'].includes(lowerText)) {
      if (virtualSessionActive) {
        virtualSessionActive = false;
        return res.status(200).json({
          success: true,
          reply: `👋 *Sesi pencatatan selesai. Terima kasih!*`
        });
      } else {
        return res.status(200).json({
          success: true,
          reply: `Ketik *catat duit* untuk mulai mencatat pengeluaran.`
        });
      }
    }

    // === SESI AKTIF ===
    if (virtualSessionActive) {
      const now = Date.now();
      if (now - virtualSessionLastActive > 15 * 60 * 1000) {
        virtualSessionActive = false;
        return res.status(200).json({
          success: false,
          reply: `⏳ *Sesi berakhir karena tidak aktif 15 menit.*\n\nKetik *catat duit* untuk mulai lagi.`
        });
      }

      virtualSessionLastActive = now;

      const parsed = parseMessage(text);

      if (!parsed) {
        return res.status(200).json({
          success: false,
          reply: `❌ *Format tidak dikenali.*\n\nContoh yang benar: _beli bensin 20rb_\nKetik *selesai* untuk mengakhiri.`
        });
      }

      const category = autoCategorize(parsed.description, text);

      const expense = await Expense.create({
        amount: parsed.amount,
        description: parsed.description,
        category: mapLegacyCategory(category),
        source: 'whatsapp',
        rawText: text
      });

      // Hitung total hari ini
      const todayTotal = await getTodayTotal();

      return res.status(201).json({
        success: true,
        data: expense,
        reply: `✅ *Pengeluaran Tercatat!*\n\n📝 *Catatan:* ${expense.description}\n💵 *Jumlah:* ${formatIDR(expense.amount)}\n📂 *Kategori:* ${expense.category}\n📱 *Sumber:* WhatsApp Bot\n\n📊 *Total Pengeluaran Hari Ini:* ${formatIDR(todayTotal)}\n\n_Kirim catatan lagi atau ketik *selesai* untuk mengakhiri._`
      });
    } else {
      return res.status(200).json({
        success: false,
        reply: `💡 Ketik *catat duit* terlebih dahulu untuk mulai mencatat pengeluaran.`
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
