import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      title: "Monthly Investment Predictor",
      subtitle: "Plan your financial future with projected growth and compound interest.",
      settings: "Settings",
      parameters: "Investment Parameters",
      startDate: "Start Date",
      monthlyInvestment: "Monthly Investment",
      annualInterestRate: "Annual Interest Rate (%)",
      durationYears: "Duration (Years)",
      compoundingFrequency: "Compounding Frequency",
      currency: "Currency",
      language: "Language",
      futureValue: "Future Value",
      totalContributions: "Total Contributions",
      totalInterest: "Total Interest Earned",
      projectedGrowth: "Projected Growth",
      breakdown: "Investment Breakdown",
      totalBalance: "Total Balance",
      period: "Period",
      date: "Date",
      contribution: "Contribution",
      interest: "Interest",
      totalValue: "Total Value",
      monthly: "Monthly",
      quarterly: "Quarterly",
      annually: "Annually",
      estimates: "All projections are estimates."
    }
  },
  fi: {
    translation: {
      title: "Kuukausittainen sijoitusennustaja",
      subtitle: "Suunnittele taloudellinen tulevaisuutesi kasvuennusteen ja korkoa korolle -ilmiön avulla.",
      settings: "Asetukset",
      parameters: "Sijoituksen parametrit",
      startDate: "Alkamispäivä",
      monthlyInvestment: "Kuukausittainen sijoitus",
      annualInterestRate: "Vuosittainen korko (%)",
      durationYears: "Kesto (vuotta)",
      compoundingFrequency: "Korkoa korolle -tiheys",
      currency: "Valuutta",
      language: "Kieli",
      futureValue: "Tuleva arvo",
      totalContributions: "Sijoitukset yhteensä",
      totalInterest: "Korkotuotot yhteensä",
      projectedGrowth: "Kasvuennuste",
      breakdown: "Sijoituksen erittely",
      totalBalance: "Loppusaldo",
      period: "Jakso",
      date: "Päivämäärä",
      contribution: "Sijoitus",
      interest: "Korko",
      totalValue: "Arvo yhteensä",
      monthly: "Kuukausittain",
      quarterly: "Neljännesvuosittain",
      annually: "Vuosittain",
      estimates: "Kaikki ennusteet ovat arvioita."
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
