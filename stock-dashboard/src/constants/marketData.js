export const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY || '';

export const REFRESH_INTERVAL_MS = 30_000;

export const ASSET_UNIVERSE = [
  { symbol: 'AAPL', name: 'Apple', type: 'stock', seedPrice: 188.42, seedChange: 1.18 },
  { symbol: 'MSFT', name: 'Microsoft', type: 'stock', seedPrice: 427.22, seedChange: 0.84 },
  { symbol: 'NVDA', name: 'NVIDIA', type: 'stock', seedPrice: 848.51, seedChange: 2.12 },
  { symbol: 'TSLA', name: 'Tesla', type: 'stock', seedPrice: 214.3, seedChange: -2.01 },
  { symbol: 'AMZN', name: 'Amazon', type: 'stock', seedPrice: 178.92, seedChange: 0.97 },
  { symbol: 'META', name: 'Meta', type: 'stock', seedPrice: 485.16, seedChange: -0.41 },
  { symbol: 'GOOGL', name: 'Alphabet', type: 'stock', seedPrice: 152.07, seedChange: 0.66 },
  { symbol: 'JPM', name: 'JPMorgan Chase', type: 'stock', seedPrice: 192.64, seedChange: 0.35 },
  { symbol: 'VZ', name: 'Verizon', type: 'stock', seedPrice: 39.84, seedChange: -0.54 },
  { symbol: 'T', name: 'AT&T', type: 'stock', seedPrice: 17.48, seedChange: 0.22 },
  { symbol: 'XOM', name: 'Exxon Mobil', type: 'stock', seedPrice: 106.91, seedChange: 0.45 },
  { symbol: 'CVX', name: 'Chevron', type: 'stock', seedPrice: 152.34, seedChange: -0.17 },
  { symbol: 'KO', name: 'Coca-Cola', type: 'stock', seedPrice: 61.13, seedChange: 0.29 },
  { symbol: 'JNJ', name: 'Johnson & Johnson', type: 'stock', seedPrice: 157.2, seedChange: -0.31 },
  { symbol: 'BTC', name: 'Bitcoin', type: 'crypto', seedPrice: 62380, seedChange: 3.36 },
  { symbol: 'ETH', name: 'Ethereum', type: 'crypto', seedPrice: 3410, seedChange: 2.22 },
  { symbol: 'SOL', name: 'Solana', type: 'crypto', seedPrice: 138.4, seedChange: 1.94 },
  { symbol: 'BNB', name: 'BNB', type: 'crypto', seedPrice: 540.72, seedChange: 1.06 },
  { symbol: 'XRP', name: 'XRP', type: 'crypto', seedPrice: 0.61, seedChange: -1.21 },
  { symbol: 'ADA', name: 'Cardano', type: 'crypto', seedPrice: 0.59, seedChange: -0.84 },
  { symbol: 'XAUUSD', name: 'Gold (USD/oz)', type: 'metal', baseSymbol: 'XAU', seedPrice: 2038.1, seedChange: 0.58 },
  { symbol: 'XAGUSD', name: 'Silver (USD/oz)', type: 'metal', baseSymbol: 'XAG', seedPrice: 22.94, seedChange: -0.33 },
];

export const DEFAULT_WATCHLIST_SYMBOLS = ['AAPL', 'TSLA', 'BTC', 'ETH', 'XAUUSD', 'XAGUSD', 'MSFT', 'NVDA'];

export const DEFAULT_DIVIDENDS = [
  { symbol: 'VZ', name: 'Verizon', dividendYield: 6.7 },
  { symbol: 'T', name: 'AT&T', dividendYield: 6.2 },
  { symbol: 'CVX', name: 'Chevron', dividendYield: 4.0 },
  { symbol: 'XOM', name: 'Exxon Mobil', dividendYield: 3.4 },
  { symbol: 'KO', name: 'Coca-Cola', dividendYield: 3.1 },
  { symbol: 'JNJ', name: 'Johnson & Johnson', dividendYield: 3.0 },
  { symbol: 'JPM', name: 'JPMorgan Chase', dividendYield: 2.4 },
  { symbol: 'MSFT', name: 'Microsoft', dividendYield: 0.7 },
];
