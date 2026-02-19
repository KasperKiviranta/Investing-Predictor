import React from 'react';
import { useTranslation } from 'react-i18next';
import { type InvestmentInput, type CurrencyCode, CURRENCIES } from '../utils/calculations';

interface Props {
  input: InvestmentInput;
  currency: CurrencyCode;
  onInputChange: (input: InvestmentInput) => void;
}

const InvestmentForm: React.FC<Props> = ({ input, currency, onInputChange }) => {
  const { t } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onInputChange({
      ...input,
      [name]: name === 'startDate' || name === 'compoundingFrequency' ? value : parseFloat(value) || 0
    });
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-4">{t('parameters')}</h5>
        <div className="row g-3">
          <div className="col-md-12">
            <label className="form-label">{t('startDate')}</label>
            <input
              type="date"
              className="form-control"
              name="startDate"
              value={input.startDate}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-12">
            <label className="form-label">{t('monthlyInvestment')} ({CURRENCIES[currency].symbol})</label>
            <input
              type="number"
              className="form-control"
              name="monthlyInvestment"
              value={input.monthlyInvestment}
              onChange={handleChange}
              min="0"
            />
          </div>
          <div className="col-md-12">
            <label className="form-label">{t('annualInterestRate')}</label>
            <input
              type="number"
              className="form-control"
              name="annualInterestRate"
              value={input.annualInterestRate}
              onChange={handleChange}
              step="0.1"
              min="0"
            />
          </div>
          <div className="col-md-12">
            <label className="form-label">{t('durationYears')}</label>
            <input
              type="number"
              className="form-control"
              name="durationYears"
              value={input.durationYears}
              onChange={handleChange}
              min="1"
              max="100"
            />
          </div>
          <div className="col-md-12">
            <label className="form-label">{t('compoundingFrequency')}</label>
            <select
              className="form-select"
              name="compoundingFrequency"
              value={input.compoundingFrequency}
              onChange={handleChange}
            >
              <option value="Monthly">{t('monthly')}</option>
              <option value="Quarterly">{t('quarterly')}</option>
              <option value="Annually">{t('annually')}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentForm;
