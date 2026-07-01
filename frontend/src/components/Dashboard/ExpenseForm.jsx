import React from 'react';
import { Plus } from 'lucide-react';

const ExpenseForm = ({
  amount,
  setAmount,
  description,
  setDescription,
  category,
  setCategory,
  submitting,
  onSubmit
}) => {
  return (
    <div className="card-glass">
      <h2 className="section-title"><Plus size={20} /> Input Manual Pengeluaran</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">Keterangan Pengeluaran</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="Contoh: Es krim, bensin motor, token listrik" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Jumlah Uang (Rupiah)</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="Contoh: 15000" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Kategori Pengeluaran</label>
          <select 
            className="form-input"
            style={{ cursor: 'pointer' }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={submitting}
          >
            <option value="Cicilan">💳 Cicilan</option>
            <option value="Kebutuhan Pokok">🛒 Kebutuhan Pokok</option>
            <option value="Makanan & Minuman">🍔 Makanan & Minuman</option>
            <option value="Tagihan & Subscription">🏠 Tagihan & Subscription</option>
            <option value="Transportasi & Bensin">🚗 Transportasi & Bensin</option>
            <option value="Keluarga & Sosial">👨‍👩‍👧 Keluarga & Sosial</option>
            <option value="Lifestyle & Hiburan">🎮 Lifestyle & Hiburan</option>
          </select>
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Sedang Menyimpan...' : 'Simpan Pengeluaran'}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
