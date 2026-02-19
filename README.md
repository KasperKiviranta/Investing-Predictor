# Investing Predictor

[![Deploy static content to Pages](https://github.com/KasperKiviranta/Investing-Predictor/actions/workflows/deploy.yml/badge.svg)](https://github.com/KasperKiviranta/Investing-Predictor/actions/workflows/deploy.yml)

A modern, interactive investment growth calculator built with React and TypeScript. This tool helps users visualize their financial future by predicting investment outcomes based on monthly contributions, interest rates, and compounding frequencies.

**[🚀 View Live Demo](https://KasperKiviranta.github.io/Investing-Predictor/)**

## ✨ Features

- **Interactive Calculator:** Adjust monthly investments, interest rates, and duration to see real-time results.
- **Visual Analytics:** Beautiful, interactive growth charts powered by Chart.js.
- **Detailed Breakdown:** Comprehensive monthly table showing contributions, interest earned, and total balance.
- **Multilingual Support:** Fully localized in English and Finnish (Suomi).
- **Multiple Currencies:** Support for USD ($), EUR (€), and GBP (£).
- **Dark/Light Mode:** Seamless theme switching with system preference detection.
- **Persistent Settings:** Your preferences (theme, language, currency, inputs) are saved locally.
- **Responsive Design:** Optimized for all devices using Bootstrap.

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Styling:** [Bootstrap 5](https://getbootstrap.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Chart.js](https://www.chartjs.org/) & [react-chartjs-2](https://react-chartjs-2.js.org/)
- **Internationalization:** [i18next](https://www.i18next.com/)
- **Deployment:** [GitHub Actions](https://github.com/features/actions) & [GitHub Pages](https://pages.github.com/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/KasperKiviranta/Investing-Predictor.git
   cd Investing-Predictor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Deployment

The project is automatically deployed to GitHub Pages whenever changes are pushed to the `main` branch via GitHub Actions.

To build the project manually:
```bash
npm run build
```
The output will be in the `dist/` directory.

## 📄 License

This project is open-source and available under the MIT License.
