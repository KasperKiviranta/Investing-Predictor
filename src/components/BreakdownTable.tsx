import React from 'react';
import { useTranslation } from 'react-i18next';
import { type PeriodicData, type CurrencyCode, formatCurrency } from '../utils/calculations';

interface Props {
  data: PeriodicData[];
  currency: CurrencyCode;
}

const BreakdownTable: React.FC<Props> = ({ data, currency }) => {
  const { t } = useTranslation();

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-4">{t('breakdown')}</h5>
        <div className="table-responsive" style={{ maxHeight: '500px' }}>
          <table className="table table-hover table-striped">
            <thead className="table-light sticky-top">
              <tr>
                <th>{t('period')}</th>
                <th>{t('date')}</th>
                <th>{t('contribution')}</th>
                <th>{t('interest')}</th>
                <th>{t('totalContributions')}</th>
                <th>{t('totalInterest')}</th>
                <th>{t('totalValue')}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.period}>
                  <td>{row.period}</td>
                  <td>{row.date}</td>
                  <td>{formatCurrency(row.contribution, currency)}</td>
                  <td>{formatCurrency(row.interest, currency)}</td>
                  <td>{formatCurrency(row.totalContribution, currency)}</td>
                  <td>{formatCurrency(row.totalInterest, currency)}</td>
                  <td className="fw-bold">{formatCurrency(row.balance, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BreakdownTable;
