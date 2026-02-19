import React from 'react';
import { DollarSign, TrendingUp, PiggyBank } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { type CurrencyCode, formatCurrency } from '../utils/calculations';

interface Props {
  totalValue: number;
  totalContributions: number;
  totalInterest: number;
  currency: CurrencyCode;
}

const SummaryCards: React.FC<Props> = ({ totalValue, totalContributions, totalInterest, currency }) => {
  const { t } = useTranslation();

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <div className="card shadow-sm border-0 bg-primary text-white h-100">
          <div className="card-body d-flex align-items-center">
            <div className="bg-white bg-opacity-25 rounded p-3 me-3">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="card-text mb-0 opacity-75 small">{t('futureValue')}</p>
              <h4 className="card-title mb-0">{formatCurrency(totalValue, currency)}</h4>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm border-0 bg-success text-white h-100">
          <div className="card-body d-flex align-items-center">
            <div className="bg-white bg-opacity-25 rounded p-3 me-3">
              <PiggyBank size={24} />
            </div>
            <div>
              <p className="card-text mb-0 opacity-75 small">{t('totalContributions')}</p>
              <h4 className="card-title mb-0">{formatCurrency(totalContributions, currency)}</h4>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm border-0 bg-info text-white h-100">
          <div className="card-body d-flex align-items-center">
            <div className="bg-white bg-opacity-25 rounded p-3 me-3">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="card-text mb-0 opacity-75 small">{t('totalInterest')}</p>
              <h4 className="card-title mb-0">{formatCurrency(totalInterest, currency)}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
