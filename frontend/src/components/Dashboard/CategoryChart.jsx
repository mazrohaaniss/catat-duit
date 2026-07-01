import React from 'react';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { TrendingDown } from 'lucide-react';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryChart = ({ stats, categoryColors }) => {
  // Preparing Category Breakdown (Doughnut) Chart Data
  const doughnutData = {
    labels: stats.categories.length > 0 ? stats.categories.map(c => c.category) : ['Belum Ada Data'],
    datasets: [{
      label: 'Total Pengeluaran (Rp)',
      data: stats.categories.length > 0 ? stats.categories.map(c => c.amount) : [1],
      backgroundColor: stats.categories.length > 0 
        ? stats.categories.map(c => categoryColors[c.category] || '#64748b')
        : ['rgba(255, 255, 255, 0.08)'],
      borderColor: 'rgba(9, 13, 22, 0.9)',
      borderWidth: 2,
      hoverOffset: 10
    }]
  };

  const formatIDR = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            if (stats.total === 0) return 'Tidak ada pengeluaran';
            const value = context.raw;
            return ` ${context.label}: ${formatIDR(value)}`;
          }
        }
      }
    }
  };

  return (
    <div className="card-glass">
      <h2 className="section-title"><TrendingDown size={18} /> Diagram Lingkaran Kategori</h2>
      <div className="chart-infographic-container">
        {/* Category Legend Grid formatted as Cards */}
        <div className="infographic-legend-grid">
          {stats.categories.map((cat, index) => {
            const percentage = stats.total > 0 ? ((cat.amount / stats.total) * 100).toFixed(1) : '0.0';
            const color = categoryColors[cat.category] || '#64748b';
            
            return (
              <div 
                key={cat.category} 
                className="category-legend-card" 
                style={{ borderLeft: `4px solid ${color}` }}
              >
                <div className="cat-card-header">
                  <span className="cat-card-title">{cat.category}</span>
                  <span className="cat-card-percentage">{percentage}%</span>
                </div>
                <div className="cat-card-value">{formatIDR(cat.amount)}</div>
              </div>
            );
          })}
        </div>
        
        <div className="infographic-chart">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
};

export default CategoryChart;
