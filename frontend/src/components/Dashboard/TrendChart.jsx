import React from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Line as ChartLine } from 'react-chartjs-2';
import { Activity } from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend
);

const TrendChart = ({ stats }) => {
  // Preparing 7 Days Trend (Line) Chart Data
  const lineData = {
    labels: stats.dailyTrend.map(t => t.date),
    datasets: [{
      label: 'Trend Pengeluaran Harian',
      data: stats.dailyTrend.map(t => t.amount),
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#8b5cf6',
      pointBorderColor: 'rgba(255,255,255,0.8)',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6
    }]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Outfit' } }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { family: 'Outfit' } }
      }
    }
  };

  return (
    <div className="card-glass">
      <h2 className="section-title"><Activity size={18} /> Trend Pengeluaran (7 Hari Terakhir)</h2>
      <div className="chart-container" style={{ minHeight: '230px' }}>
        <ChartLine data={lineData} options={lineOptions} />
      </div>
    </div>
  );
};

export default TrendChart;
