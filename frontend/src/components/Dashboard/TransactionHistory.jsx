import React from 'react';
import { Trash2, Smartphone, Layers } from 'lucide-react';

const TransactionHistory = ({
  expenses,
  loading,
  categoryColors,
  formatIDR,
  fetchData,
  onDelete
}) => {
  return (
    <div className="card-glass" style={{ display: 'flex', flexDirection: 'column' }}>
      <h2 className="section-title" style={{ justifyContent: 'space-between' }}>
        <span>Riwayat Pengeluaran</span>
        <button
          onClick={fetchData}
          className="btn-primary"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', width: 'auto', borderRadius: '8px' }}
        >
          Refresh Data
        </button>
      </h2>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>Sedang memuat catatan...</div>
      ) : expenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💸</div>
          <p>Belum ada catatan pengeluaran.</p>
          <p style={{ fontSize: '0.85rem' }}>Silakan masukkan data secara manual di sebelah kanan atau chat WhatsApp Bot Anda!</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Keterangan</th>
                <th>Kategori</th>
                <th>Jumlah</th>
                <th>Sumber</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp._id} className="transaction-row">
                  <td>
                    {new Date(exp.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{exp.description}</div>
                    {exp.rawText && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                        {exp.rawText}
                      </div>
                    )}
                  </td>
                  <td>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      backgroundColor: categoryColors[exp.category] ? `${categoryColors[exp.category]}15` : 'rgba(255,255,255,0.05)',
                      color: categoryColors[exp.category] || '#fff',
                      border: `1px solid ${categoryColors[exp.category]}30`
                    }}>
                      {exp.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--danger)' }}> {formatIDR(exp.amount)}</td>
                  <td>
                    <span className={`badge ${exp.source === 'whatsapp' ? 'badge-whatsapp' : 'badge-web'}`}>
                      {exp.source === 'whatsapp' ? <Smartphone size={12} /> : <Layers size={12} />}
                      {exp.source === 'whatsapp' ? 'WhatsApp' : 'Web Input'}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => onDelete(exp._id)} className="btn-delete" title="Hapus catatan">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;
