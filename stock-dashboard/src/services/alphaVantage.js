import { parseFloatSafe } from '../utils/formatters';

const toAscendingDates = (series) => Object.keys(series).sort((a, b) => (a > b ? 1 : -1));
const toDescendingDates = (series) => Object.keys(series).sort((a, b) => (a < b ? 1 : -1));

const mapLast30Rows = (series, priceKey) =>
  toAscendingDates(series)
    .slice(-30)
    .map((date) => ({
      fullDate: date,
      date: date.slice(5),
      price: parseFloatSafe(series[date][priceKey]),
    }));

const getSeedSnapshot = (asset) => ({
  ...asset,
  price: asset.seedPrice,
  changePercent: asset.seedChange,
});

const buildSnapshotFromLatestValues = ({ asset, latestPrice, previousPrice }) => ({
  ...asset,
  price: latestPrice,
  changePercent: previousPrice ? ((latestPrice - previousPrice) / previousPrice) * 100 : asset.seedChange,
});

export const callAlphaVantage = async (params, apiKey) => {
  const query = new URLSearchParams({ ...params, apikey: apiKey });
  const response = await fetch(`https://www.alphavantage.co/query?${query.toString()}`);
  const payload = await response.json();

  if (payload['Error Message']) {
    throw new Error(payload['Error Message']);
  }
  if (payload.Note || payload.Information) {
    throw new Error(payload.Note || payload.Information);
  }

  return payload;
};

const fetchStockSnapshot = async (asset, apiKey) => {
  const payload = await callAlphaVantage(
    {
      function: 'GLOBAL_QUOTE',
      symbol: asset.symbol,
    },
    apiKey,
  );

  const quote = payload['Global Quote'];
  if (!quote) return null;

  return {
    snapshot: {
      ...asset,
      price: parseFloatSafe(quote['05. price'], asset.seedPrice),
      changePercent: parseFloatSafe(quote['10. change percent']?.replace('%', ''), asset.seedChange),
    },
  };
};

const fetchCryptoSnapshot = async (asset, apiKey) => {
  const payload = await callAlphaVantage(
    {
      function: 'DIGITAL_CURRENCY_DAILY',
      symbol: asset.symbol,
      market: 'USD',
    },
    apiKey,
  );

  const series = payload['Time Series (Digital Currency Daily)'];
  if (!series) return null;

  const dates = toDescendingDates(series);
  const latest = series[dates[0]];
  const previous = series[dates[1]];

  const latestPrice = parseFloatSafe(latest?.['4a. close (USD)'], asset.seedPrice);
  const previousPrice = parseFloatSafe(previous?.['4a. close (USD)'], latestPrice);

  return {
    snapshot: buildSnapshotFromLatestValues({ asset, latestPrice, previousPrice }),
    history: mapLast30Rows(series, '4a. close (USD)'),
  };
};

const fetchMetalSnapshot = async (asset, apiKey) => {
  const payload = await callAlphaVantage(
    {
      function: 'FX_DAILY',
      from_symbol: asset.baseSymbol,
      to_symbol: 'USD',
      outputsize: 'compact',
    },
    apiKey,
  );

  const series = payload['Time Series FX (Daily)'];
  if (!series) return null;

  const dates = toDescendingDates(series);
  const latest = series[dates[0]];
  const previous = series[dates[1]];

  const latestPrice = parseFloatSafe(latest?.['4. close'], asset.seedPrice);
  const previousPrice = parseFloatSafe(previous?.['4. close'], latestPrice);

  return {
    snapshot: buildSnapshotFromLatestValues({ asset, latestPrice, previousPrice }),
    history: mapLast30Rows(series, '4. close'),
  };
};

const fetchersByType = {
  stock: fetchStockSnapshot,
  crypto: fetchCryptoSnapshot,
  metal: fetchMetalSnapshot,
};

export const fetchMarketSnapshot = async ({ assets, apiKey }) => {
  const settled = await Promise.allSettled(
    assets.map((asset) => {
      const fetchByType = fetchersByType[asset.type];
      if (!fetchByType) return Promise.resolve(null);
      return fetchByType(asset, apiKey);
    }),
  );

  const snapshotsBySymbol = {};
  const historyBySymbol = {};

  settled.forEach((result, index) => {
    const asset = assets[index];

    if (result.status === 'fulfilled' && result.value?.snapshot) {
      snapshotsBySymbol[asset.symbol] = result.value.snapshot;

      if (result.value.history?.length) {
        historyBySymbol[asset.symbol] = result.value.history;
      }
      return;
    }

    snapshotsBySymbol[asset.symbol] = getSeedSnapshot(asset);
  });

  return {
    assets: assets.map((asset) => snapshotsBySymbol[asset.symbol]),
    historyBySymbol,
  };
};

const fetchStockHistory = async (asset, apiKey) => {
  const payload = await callAlphaVantage(
    {
      function: 'TIME_SERIES_DAILY_ADJUSTED',
      symbol: asset.symbol,
      outputsize: 'compact',
    },
    apiKey,
  );

  const series = payload['Time Series (Daily)'];
  if (!series) return [];

  return mapLast30Rows(series, '4. close');
};

const fetchCryptoHistory = async (asset, apiKey) => {
  const payload = await callAlphaVantage(
    {
      function: 'DIGITAL_CURRENCY_DAILY',
      symbol: asset.symbol,
      market: 'USD',
    },
    apiKey,
  );

  const series = payload['Time Series (Digital Currency Daily)'];
  if (!series) return [];

  return mapLast30Rows(series, '4a. close (USD)');
};

const fetchMetalHistory = async (asset, apiKey) => {
  const payload = await callAlphaVantage(
    {
      function: 'FX_DAILY',
      from_symbol: asset.baseSymbol,
      to_symbol: 'USD',
      outputsize: 'compact',
    },
    apiKey,
  );

  const series = payload['Time Series FX (Daily)'];
  if (!series) return [];

  return mapLast30Rows(series, '4. close');
};

const historyFetchersByType = {
  stock: fetchStockHistory,
  crypto: fetchCryptoHistory,
  metal: fetchMetalHistory,
};

export const fetchAssetHistory = async ({ asset, apiKey }) => {
  const fetchHistory = historyFetchersByType[asset.type];
  if (!fetchHistory) return [];
  return fetchHistory(asset, apiKey);
};
