import { useEffect, useMemo, useState } from 'react';
import { AIChatPanel } from './components/AIChatPanel';
import { AssetDiscoveryPanel } from './components/AssetDiscoveryPanel';
import { DashboardHeader } from './components/DashboardHeader';
import { DividendLeaderboard } from './components/DividendLeaderboard';
import { MoversPanel } from './components/MoversPanel';
import { PriceHistoryPanel } from './components/PriceHistoryPanel';
import { SearchBar } from './components/SearchBar';
import { TickerGrid } from './components/TickerGrid';
import { WatchlistSnapshot } from './components/WatchlistSnapshot';
import { useMarketData } from './hooks/useMarketData';
import { buildAssistantReply } from './utils/marketAssistant';
import { filterAssetsByQuery, normalizeQuery } from './utils/assetSearch';

export default function App() {
  const [searchInput, setSearchInput] = useState('');
  const {
    apiKeyPresent,
    universe,
    watchlistAssets,
    watchlistSymbols,
    dividends,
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
  } = useMarketData();

  const searchQuery = useMemo(() => normalizeQuery(searchInput), [searchInput]);

  const filteredWatchlistAssets = useMemo(
    () => filterAssetsByQuery(watchlistAssets, searchQuery),
    [watchlistAssets, searchQuery],
  );

  const discoveryAssets = useMemo(() => filterAssetsByQuery(universe, searchQuery), [universe, searchQuery]);

  const watchlistSet = useMemo(() => new Set(watchlistSymbols), [watchlistSymbols]);

  useEffect(() => {
    if (!filteredWatchlistAssets.length) return;

    const selectedStillVisible = filteredWatchlistAssets.some((asset) => asset.symbol === selectedSymbol);
    if (!selectedStillVisible) {
      setSelectedSymbol(filteredWatchlistAssets[0].symbol);
    }
  }, [filteredWatchlistAssets, selectedSymbol, setSelectedSymbol]);

  const askAssistant = (message) =>
    buildAssistantReply({
      message,
      assets: watchlistAssets,
      historyBySymbol,
    });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <DashboardHeader
          apiKeyPresent={apiKeyPresent}
          lastUpdated={lastUpdated}
          watchlistCount={watchlistAssets.length}
        />

        {syncError ? (
          <div className="mb-4 rounded-xl border border-amber-600/50 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
            {syncError}
          </div>
        ) : null}

        <SearchBar
          query={searchInput}
          onQueryChange={setSearchInput}
          resultCount={filteredWatchlistAssets.length}
          totalCount={watchlistAssets.length}
        />

        <AssetDiscoveryPanel matches={discoveryAssets} watchlistSet={watchlistSet} onFollow={addToWatchlist} />

        <TickerGrid
          assets={filteredWatchlistAssets}
          selectedSymbol={selectedSymbol}
          onSelect={setSelectedSymbol}
          onUnfollow={removeFromWatchlist}
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <PriceHistoryPanel asset={selectedAsset} history={selectedHistory} />

          <aside className="space-y-4 lg:col-span-4">
            <MoversPanel assets={filteredWatchlistAssets} />
            <DividendLeaderboard rows={dividends} />
          </aside>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <WatchlistSnapshot assets={watchlistAssets} onSelect={setSelectedSymbol} />
          <AIChatPanel onAsk={askAssistant} />
        </div>

        <footer className="mt-5 text-xs text-slate-500">
          {isSyncing ? 'Syncing Alpha Vantage snapshot...' : 'Auto-refreshing every 30 seconds.'}
        </footer>
      </main>
    </div>
  );
}
