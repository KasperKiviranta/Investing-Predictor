import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';
import { type PeriodicData, type CurrencyCode, formatCurrency } from '../utils/calculations';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Props {
  data: PeriodicData[];
  currency: CurrencyCode;
}

const GrowthChart: React.FC<Props> = ({ data, currency }) => {
  const { t } = useTranslation();

  const step = Math.max(1, Math.floor(data.length / 24));
  const chartData = data.filter((_, index) => index % step === 0 || index === data.length - 1);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            let label = context.dataset.label || '';
            if (label) label += ': ';
            if (context.parsed.y !== null) {
              label += formatCurrency(context.parsed.y, currency);
            }
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: any) => 
            formatCurrency(value, currency)
        }
      }
    }
  };

  const chartLabels = chartData.map(d => d.date);
  
  const finalData = {
    labels: chartLabels,
    datasets: [
      {
        label: t('totalBalance'),
        data: chartData.map(d => d.balance),
        borderColor: 'rgb(13, 110, 253)',
        backgroundColor: 'rgba(13, 110, 253, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: t('totalContributions'),
        data: chartData.map(d => d.totalContribution),
        borderColor: 'rgb(25, 135, 84)',
        backgroundColor: 'rgba(25, 135, 84, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ],
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-4">{t('projectedGrowth')}</h5>
        <div style={{ height: '400px' }}>
          <Line options={options} data={finalData} />
        </div>
      </div>
    </div>
  );
};

export default GrowthChart;
