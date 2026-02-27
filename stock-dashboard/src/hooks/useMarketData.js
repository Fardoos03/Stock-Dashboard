import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  API_KEY,
  ASSET_UNIVERSE,
  DEFAULT_DIVIDENDS,
  DEFAULT_WATCHLIST_SYMBOLS,
  REFRESH_INTERVAL_MS,
} from '../constants/marketData';
import { fetchAssetHistory, fetchMarketSnapshot } from '../services/alphaVantage';
import { generateMockHistory, normalizeAsset, simulateTick } from '../utils/marketMocks';

const WATCHLIST_STORAGE_KEY = 'pulseboard.watchlist.v1';

const ASSETS_BY_SYMBOL = ASSET_UNIVERSE.reduce((lookup, asset) => {
  lookup[asset.symbol] = asset;
  return lookup;
}, {});

let cachedInitialWatchlist = null;

const getStoredWatchlist = () => {
  if (cachedInitialWatchlist) return cachedInitialWatchlist;

  if (typeof window === 'undefined') {
    cachedInitialWatchlist = DEFAULT_WATCHLIST_SYMBOLS;
    return cachedInitialWatchlist;
  }

  try {
    const raw = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!raw) {
      cachedInitialWatchlist = DEFAULT_WATCHLIST_SYMBOLS;
      return cachedInitialWatchlist;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) {
      cachedInitialWatchlist = DEFAULT_WATCHLIST_SYMBOLS;
      return cachedInitialWatchlist;
    }

    const validSymbols = parsed.filter((symbol) => ASSETS_BY_SYMBOL[symbol]);
    cachedInitialWatchlist = validSymbols.length ? validSymbols : DEFAULT_WATCHLIST_SYMBOLS;
    return cachedInitialWatchlist;
  } catch {
    cachedInitialWatchlist = DEFAULT_WATCHLIST_SYMBOLS;
    return cachedInitialWatchlist;
  }
};

const buildInitialAssetMap = () => {
  const map = {};

  ASSET_UNIVERSE.forEach((asset) => {
    map[asset.symbol] = normalizeAsset(asset);
  });

  return map;
};

const buildInitialHistoryMap = () => {
  const map = {};

  ASSET_UNIVERSE.forEach((asset) => {
    map[asset.symbol] = generateMockHistory(asset.seedPrice, asset.type);
  });

  return map;
};

const mergeAssets = (currentMap, incomingAssets) => {
  if (!incomingAssets.length) return currentMap;

  const nextMap = { ...currentMap };
  incomingAssets.forEach((asset) => {
    nextMap[asset.symbol] = asset;
  });

  return nextMap;
};

const persistWatchlist = (symbols) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(symbols));
};

const pickAssetsFromSymbols = (symbols, bySymbol) => symbols.map((symbol) => bySymbol[symbol]).filter(Boolean);

const toRealtimeCandidates = (symbols, bySymbol) =>
  symbols
    .map((symbol) => bySymbol[symbol])
    .filter(Boolean)
    .map(simulateTick);

export const useMarketData = () => {
  const initialWatchlist = useMemo(() => getStoredWatchlist(), []);

  const [assetsBySymbol, setAssetsBySymbol] = useState(buildInitialAssetMap);
  const [watchlistSymbols, setWatchlistSymbols] = useState(initialWatchlist);
  const [selectedSymbol, setSelectedSymbol] = useState(initialWatchlist[0] || '');
  const [historyBySymbol, setHistoryBySymbol] = useState(buildInitialHistoryMap);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const fetchedHistoryRef = useRef(new Set());

  const universe = useMemo(() => Object.values(assetsBySymbol), [assetsBySymbol]);
  const watchlistAssets = useMemo(
    () => pickAssetsFromSymbols(watchlistSymbols, assetsBySymbol),
    [watchlistSymbols, assetsBySymbol],
  );

  useEffect(() => {
    persistWatchlist(watchlistSymbols);
  }, [watchlistSymbols]);

  const addToWatchlist = useCallback((symbol) => {
    setWatchlistSymbols((current) => {
      if (current.includes(symbol)) return current;
      return [...current, symbol];
    });
  }, []);

  const removeFromWatchlist = useCallback((symbol) => {
    setWatchlistSymbols((current) => {
      if (!current.includes(symbol)) return current;
      if (current.length === 1) return current;
      return current.filter((item) => item !== symbol);
    });
  }, []);

  useEffect(() => {
    if (watchlistSymbols.includes(selectedSymbol)) return;
    setSelectedSymbol(watchlistSymbols[0] || '');
  }, [watchlistSymbols, selectedSymbol]);

  const syncWatchlistSnapshot = useCallback(async () => {
    if (!API_KEY) return;

    const assetsToSync = pickAssetsFromSymbols(watchlistSymbols, ASSETS_BY_SYMBOL);
    if (!assetsToSync.length) return;

    setIsSyncing(true);
    setSyncError('');

    try {
      const { assets, historyBySymbol: fetchedHistory } = await fetchMarketSnapshot({
        assets: assetsToSync,
        apiKey: API_KEY,
      });

      setAssetsBySymbol((current) => mergeAssets(current, assets));
      setHistoryBySymbol((current) => ({ ...current, ...fetchedHistory }));
      setLastUpdated(new Date());
    } catch {
      setSyncError('Alpha Vantage sync hit a free-tier limit. Dashboard continues with live mock ticks.');
    } finally {
      setIsSyncing(false);
    }
  }, [watchlistSymbols]);

  const syncHistoryForSelected = useCallback(async (asset) => {
    if (!API_KEY) return;

    try {
      const rows = await fetchAssetHistory({ asset, apiKey: API_KEY });
      if (!rows.length) return;

      setHistoryBySymbol((current) => ({ ...current, [asset.symbol]: rows }));
    } catch {
      // Keep current history if API fails.
    }
  }, []);

  useEffect(() => {
    syncWatchlistSnapshot();
  }, [syncWatchlistSnapshot]);

  useEffect(() => {
    if (!selectedSymbol) return;

    const selectedAsset = assetsBySymbol[selectedSymbol];
    if (!selectedAsset) return;

    if (API_KEY) {
      if (fetchedHistoryRef.current.has(selectedAsset.symbol)) return;

      fetchedHistoryRef.current.add(selectedAsset.symbol);
      syncHistoryForSelected(selectedAsset);
      return;
    }

    if (!historyBySymbol[selectedAsset.symbol]) {
      setHistoryBySymbol((current) => ({
        ...current,
        [selectedAsset.symbol]: generateMockHistory(selectedAsset.price, selectedAsset.type),
      }));
    }
  }, [assetsBySymbol, historyBySymbol, selectedSymbol, syncHistoryForSelected]);

  useEffect(() => {
    const timerId = setInterval(() => {
      let realtimeTickedAssets = [];

      setAssetsBySymbol((current) => {
        realtimeTickedAssets = toRealtimeCandidates(watchlistSymbols, current);
        return mergeAssets(current, realtimeTickedAssets);
      });

      setHistoryBySymbol((current) => {
        if (!realtimeTickedAssets.length) return current;

        const next = { ...current };
        realtimeTickedAssets.forEach((asset) => {
          const series = current[asset.symbol] || [];
          if (!series.length) return;

          next[asset.symbol] = [
            ...series.slice(-29),
            {
              fullDate: new Date().toISOString(),
              date: new Date().toISOString().slice(5, 10),
              price: asset.price,
            },
          ];
        });

        return next;
      });

      setLastUpdated(new Date());
    }, REFRESH_INTERVAL_MS);

    return () => clearInterval(timerId);
  }, [watchlistSymbols]);

  const selectedAsset = useMemo(
    () => watchlistAssets.find((asset) => asset.symbol === selectedSymbol) || watchlistAssets[0],
    [watchlistAssets, selectedSymbol],
  );

  const selectedHistory = selectedAsset ? historyBySymbol[selectedAsset.symbol] || [] : [];

  return {
    apiKeyPresent: Boolean(API_KEY),
    universe,
    watchlistAssets,
    watchlistSymbols,
    dividends: DEFAULT_DIVIDENDS,
    selectedSymbol,
    setSelectedSymbol,
    selectedAsset,
    selectedHistory,
    historyBySymbol,
    addToWatchlist,
    removeFromWatchlist,
    isSyncing,
    syncError,
    lastUpdated,
  };
};
