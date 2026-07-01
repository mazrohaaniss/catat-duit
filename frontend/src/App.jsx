import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HelpCircle,
  CheckCircle,
  MessageSquare,
  Activity
} from 'lucide-react';

// Import Modular Components
import StatsCards from './components/Dashboard/StatsCards';
import CategoryChart from './components/Dashboard/CategoryChart';
import TrendChart from './components/Dashboard/TrendChart';
import ExpenseForm from './components/Dashboard/ExpenseForm';
import TransactionHistory from './components/Dashboard/TransactionHistory';
import ChatWidget from './components/Dashboard/ChatWidget';

const API_BASE_URL = 'http://localhost:5000/api/expenses';

function App() {
  // Application state
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    totalToday: 0,
    totalThisWeek: 0,
    totalThisMonth: 0,
    categories: [],
    sources: { whatsapp: 0, web: 0 },
    dailyTrend: []
  });

  // Form input states
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Kebutuhan Pokok');

  // Loading & Alert state
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  // Fetch data on load
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const expensesResponse = await axios.get(API_BASE_URL);
      const statsResponse = await axios.get(`${API_BASE_URL}/stats`);

      if (expensesResponse.data.success) {
        setExpenses(expensesResponse.data.data);
      }
      if (statsResponse.data.success) {
        setStats(statsResponse.data.stats);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      showAlert('Gagal mengambil data dari server', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 4000);
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !description) {
      showAlert('Harap isi jumlah dan keterangan', 'danger');
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post(API_BASE_URL, {
        amount: Number(amount),
        description,
        category,
        source: 'web'
      });

      if (response.data.success) {
        showAlert('Pengeluaran berhasil dicatat!');
        setAmount('');
        setDescription('');
        setCategory('Kebutuhan Pokok');
        fetchData();
      }
    } catch (error) {
      console.error('Error submitting expense:', error);
      showAlert(error.response?.data?.error || 'Gagal menambahkan pengeluaran', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) return;

    try {
      const response = await axios.delete(`${API_BASE_URL}/${id}`);
      if (response.data.success) {
        showAlert('Catatan berhasil dihapus!');
        fetchData();
      }
    } catch (error) {
      console.error('Error deleting expense:', error);
      showAlert('Gagal menghapus catatan', 'danger');
    }
  };

  // Helper formatter for IDR Currency
  const formatIDR = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  // Category Colors Palette (needed by TransactionHistory)
  const categoryColors = {
    'Cicilan': '#38bdf8',
    'Kebutuhan Pokok': '#ff1d58',
    'Makanan & Minuman': '#6366f1',
    'Tagihan & Subscription': '#a78bfa',
    'Transportasi & Bensin': '#818cf8',
    'Keluarga & Sosial': '#2dd4bf',
    'Lifestyle & Hiburan': '#f472b6'
  };

  return (
    <div className="app-container">
      {/* Alert Notification */}
      {alert && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1050,
          background: alert.type === 'danger' ? 'var(--danger-gradient)' : 'var(--success-gradient)',
          padding: '1rem 2rem',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: '#fff',
          fontWeight: 600,
          animation: 'fadeInDown 0.3s ease-out'
        }}>
          {alert.type === 'danger' ? <HelpCircle size={20} /> : <CheckCircle size={20} />}
          {alert.message}
        </div>
      )}

      {/* Header section */}
      <header className="header">
        <div className="brand">
          <div className="brand-logo">💸</div>
          <div className="brand-title">
            <h1>Catat Duit</h1>
            <p>Pengelolaan Uang Keluar Interaktif & Terintegrasi WhatsApp Bot</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
          <Activity size={16} className="text-emerald-400" style={{ color: '#10b981' }} />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#10b981' }}>Sistem Online</span>
        </div>
      </header>

      {/* Top 4 Stats Metric Cards Grid */}
      <StatsCards stats={stats} formatIDR={formatIDR} />

      {/* Charts Row */}
      <section className="charts-row">
        <CategoryChart
          stats={stats}
          categoryColors={categoryColors}
        />

        <TrendChart
          stats={stats}
        />
      </section>

      {/* Main Content Layout */}
      <section className="content-grid">
        {/* Left Side: History of Transactions */}
        <TransactionHistory
          expenses={expenses}
          loading={loading}
          categoryColors={categoryColors}
          formatIDR={formatIDR}
          fetchData={fetchData}
          onDelete={handleDeleteExpense}
        />

        {/* Right Side: Manual Form & WhatsApp Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <ExpenseForm
            amount={amount}
            setAmount={setAmount}
            description={description}
            setDescription={setDescription}
            category={category}
            setCategory={setCategory}
            submitting={submitting}
            onSubmit={handleManualSubmit}
          />

          {/* Bot Guide Panel */}
          <div className="card-glass" style={{ borderLeft: '4px solid var(--wa-green)' }}>
            <h2 className="section-title">
              <MessageSquare size={20} style={{ color: 'var(--wa-green)' }} /> 
              WhatsApp Bot Catat Duit
            </h2>
            
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.5' }}>
              Catat pengeluaran langsung dari WhatsApp! Klik tombol hijau di pojok kanan bawah untuk membuka chat dengan bot nomor <strong style={{ color: '#25d366' }}>089646303500</strong>.
            </p>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.85rem', borderRadius: '12px', fontSize: '0.85rem', color: '#cbd5e1', lineHeight: '1.6' }}>
              <strong>Cara Pencatatan via WhatsApp:</strong>
              <ol style={{ paddingLeft: '1.2rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <li>Klik tombol WhatsApp hijau di pojok kanan bawah.</li>
                <li>Kirim pesan: <code>catat duit</code></li>
                <li>Bot akan membalas: <em>&quot;Silakan catat pengeluaran Anda...&quot;</em></li>
                <li>Kirim catatan Anda, misal: <code>beli bensin 20rb</code></li>
                <li>Bot membalas dengan detail: jumlah, kategori, dan total hari ini.</li>
                <li>Ketik <code>selesai</code> untuk mengakhiri sesi.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <ChatWidget />
    </div>
  );
}

export default App;
