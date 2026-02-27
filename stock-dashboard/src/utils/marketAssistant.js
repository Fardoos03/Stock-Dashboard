import { currencyFormatter, formatPercent } from './formatters';

const normalize = (value) => value.toLowerCase().trim();

const getTopGainer = (assets) => [...assets].sort((a, b) => b.changePercent - a.changePercent)[0];
const getTopLoser = (assets) => [...assets].sort((a, b) => a.changePercent - b.changePercent)[0];

const findAssetInPrompt = (message, assets) => {
  const text = normalize(message);

  return assets.find((asset) => {
    const symbolMatch = text.includes(asset.symbol.toLowerCase());
    const nameMatch = text.includes(asset.name.toLowerCase());
    return symbolMatch || nameMatch;
  });
};

const getThirtyDayDelta = (history = []) => {
  if (history.length < 2) return null;

  const first = history[0].price;
  const last = history[history.length - 1].price;
  if (!first) return null;

  const pct = ((last - first) / first) * 100;
  return {
    start: first,
    end: last,
    percent: pct,
  };
};

const getWatchlistBreakdown = (assets) => {
  const counts = { stock: 0, crypto: 0, metal: 0 };

  assets.forEach((asset) => {
    counts[asset.type] += 1;
  });

  return counts;
};

export const buildAssistantReply = ({ message, assets, historyBySymbol }) => {
  if (!assets.length) {
    return 'Din watchlist er tom lige nu. Søg efter symboler og tryk Follow for at få live status.';
  }

  const text = normalize(message);
  const assetMatch = findAssetInPrompt(text, assets);

  if (assetMatch) {
    const dayDirection = assetMatch.changePercent >= 0 ? 'steget' : 'faldet';
    const dayMove = `${assetMatch.symbol} er ${dayDirection} ${formatPercent(Math.abs(assetMatch.changePercent))} i dag og handler omkring ${currencyFormatter.format(assetMatch.price)}.`;
    const thirtyDay = getThirtyDayDelta(historyBySymbol[assetMatch.symbol]);

    if (!thirtyDay) {
      return `${dayMove} Jeg mangler dog komplet 30-dages historik for en dybere trendvurdering.`;
    }

    const monthDirection = thirtyDay.percent >= 0 ? 'oppe' : 'nede';
    return `${dayMove} Over 30 dage er den ${monthDirection} ${formatPercent(Math.abs(thirtyDay.percent))} (${currencyFormatter.format(thirtyDay.start)} → ${currencyFormatter.format(thirtyDay.end)}).`;
  }

  if (text.includes('gainer') || text.includes('vinder') || text.includes('størst op')) {
    const top = getTopGainer(assets);
    return `Dagens stærkeste i din watchlist er ${top.symbol} (${top.name}) med ${formatPercent(top.changePercent)}.`;
  }

  if (text.includes('loser') || text.includes('taber') || text.includes('størst ned')) {
    const top = getTopLoser(assets);
    return `Dagens svageste i din watchlist er ${top.symbol} (${top.name}) med ${formatPercent(top.changePercent)}.`;
  }

  if (text.includes('watchlist') || text.includes('oversigt') || text.includes('status')) {
    const breakdown = getWatchlistBreakdown(assets);
    const gainer = getTopGainer(assets);
    const loser = getTopLoser(assets);

    return `Du følger ${assets.length} aktiver: ${breakdown.stock} aktier, ${breakdown.crypto} krypto og ${breakdown.metal} metaller. Top performer er ${gainer.symbol} (${formatPercent(gainer.changePercent)}), mens ${loser.symbol} er svagest (${formatPercent(loser.changePercent)}).`;
  }

  return 'Jeg kan hjælpe med status på et specifikt symbol (fx "Hvordan går TSLA?") eller en hurtig oversigt over top gainer/loser i din watchlist.';
};
