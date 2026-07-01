import React from 'react';
import { DollarSign, Calendar, TrendingUp, Layers } from 'lucide-react';

const StatsCards = ({ stats, formatIDR }) => {
  return (
    <section className="dashboard-grid">
      <div className="stat-card">
        <div className="stat-header" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'flex-start', marginBottom: '1rem' }}>
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <DollarSign size={18} />
          </div>
          <span className="stat-title" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Total Pengeluaran</span>
        </div>
        <div className="stat-value">{formatIDR(stats.total)}</div>
        <div className="stat-footer">Semua transaksi tercatat</div>
      </div>

      <div className="stat-card">
        <div className="stat-header" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'flex-start', marginBottom: '1rem' }}>
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981, #047857)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Calendar size={18} />
          </div>
          <span className="stat-title" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Hari Ini</span>
        </div>
        <div className="stat-value">{formatIDR(stats.totalToday)}</div>
        <div className="stat-footer">Akumulasi pengeluaran hari ini</div>
      </div>

      <div className="stat-card">
        <div className="stat-header" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'flex-start', marginBottom: '1rem' }}>
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #b45309)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <TrendingUp size={18} />
          </div>
          <span className="stat-title" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Minggu Ini</span>
        </div>
        <div className="stat-value">{formatIDR(stats.totalThisWeek)}</div>
        <div className="stat-footer">7 hari terakhir berjalan</div>
      </div>

      <div className="stat-card">
        <div className="stat-header" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'flex-start', marginBottom: '1rem' }}>
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Layers size={18} />
          </div>
          <span className="stat-title" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Bulan Ini</span>
        </div>
        <div className="stat-value">{formatIDR(stats.totalThisMonth)}</div>
        <div className="stat-footer">Satu bulan berjalan</div>
      </div>
    </section>
  );
};

export default StatsCards;
