import { useState, useMemo, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Sun, Moon, Globe, DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import InvestmentForm from './components/InvestmentForm';
import SummaryCards from './components/SummaryCards';
import GrowthChart from './components/GrowthChart';
import BreakdownTable from './components/BreakdownTable';
import { type InvestmentInput, type CurrencyCode, calculateInvestment, CURRENCIES } from './utils/calculations';

const STORAGE_KEY = 'investing-predictor-settings';

function App() {
  const { t, i18n } = useTranslation();

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved).theme || 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved).currency || 'USD';
    return 'USD';
  });

  const [input, setInput] = useState<InvestmentInput>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved).input || {
      startDate: new Date().toISOString().split('T')[0],
      monthlyInvestment: 500,
      annualInterestRate: 7,
      durationYears: 10,
      compoundingFrequency: 'Monthly',
    };
    return {
      startDate: new Date().toISOString().split('T')[0],
      monthlyInvestment: 500,
      annualInterestRate: 7,
      durationYears: 10,
      compoundingFrequency: 'Monthly',
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, currency, input, lang: i18n.language }));
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme, currency, input, i18n.language]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const changeLanguage = (lang: string) => i18n.changeLanguage(lang);

  const result = useMemo(() => calculateInvestment(input, i18n.language), [input, i18n.language]);

  return (
    <div className={`min-vh-100 py-5 transition-all ${theme === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
      <div className="container">
        <header className="mb-5 pb-4 border-bottom">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <h1 className="display-4 fw-bold text-primary mb-2">{t('title')}</h1>
              <p className="lead text-muted mb-0">{t('subtitle')}</p>
            </div>
            <div className="col-lg-5">
              <div className="card shadow-sm border-0 bg-body-tertiary">
                <div className="card-body p-3">
                  <div className="d-flex flex-wrap gap-3 align-items-center justify-content-lg-end">
                    {/* Theme Toggle */}
                    <button 
                      className={`btn btn-outline-${theme === 'light' ? 'dark' : 'light'} rounded-pill px-3 d-flex align-items-center gap-2`}
                      onClick={toggleTheme}
                    >
                      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                      <span className="small fw-bold">{theme === 'light' ? 'Dark' : 'Light'}</span>
                    </button>

                    {/* Currency Selector */}
                    <div className="d-flex align-items-center gap-2">
                      <DollarSign size={18} className="text-primary" />
                      <select 
                        className="form-select form-select-sm rounded-pill" 
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                        style={{ width: '90px' }}
                      >
                        {Object.keys(CURRENCIES).map(code => (
                          <option key={code} value={code}>{code}</option>
                        ))}
                      </select>
                    </div>

                    {/* Language Selector */}
                    <div className="d-flex align-items-center gap-2">
                      <Globe size={18} className="text-primary" />
                      <select 
                        className="form-select form-select-sm rounded-pill" 
                        value={i18n.language.split('-')[0]}
                        onChange={(e) => changeLanguage(e.target.value)}
                        style={{ width: '110px' }}
                      >
                        <option value="en">English</option>
                        <option value="fi">Suomi</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="row">
          <div className="col-lg-4">
            <InvestmentForm 
              input={input} 
              currency={currency}
              onInputChange={setInput} 
            />
          </div>
          <div className="col-lg-8">
            <SummaryCards 
              totalValue={result.summary.totalValue}
              totalContributions={result.summary.totalContributions}
              totalInterest={result.summary.totalInterest}
              currency={currency}
            />
            <GrowthChart data={result.breakdown} currency={currency} />
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <BreakdownTable data={result.breakdown} currency={currency} />
          </div>
        </div>

        <footer className="mt-5 text-center text-muted border-top pt-4">
          <p>&copy; {new Date().getFullYear()} {t('title')}. {t('estimates')}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
