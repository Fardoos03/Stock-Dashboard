import { clamp } from './formatters';

export const randomBetween = (min, max) => Math.random() * (max - min) + min;

export const last30Days = () => {
  const days = [];
  for (let i = 29; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
};

export const generateMockHistory = (startPrice, type = 'stock') => {
  let cursor = startPrice;
  const volatility = type === 'crypto' ? 0.03 : type === 'metal' ? 0.01 : 0.015;

  return last30Days().map((date) => {
    const drift = randomBetween(-volatility, volatility);
    cursor = Math.max(1, cursor * (1 + drift));

    return {
      fullDate: date,
      date: date.slice(5),
      price: Number(cursor.toFixed(2)),
    };
  });
};

export const normalizeAsset = (asset) => ({
  ...asset,
  price: asset.seedPrice,
  changePercent: asset.seedChange,
});

export const simulateTick = (asset) => {
  const volatility = asset.type === 'crypto' ? 0.025 : asset.type === 'metal' ? 0.006 : 0.008;
  const tick = randomBetween(-volatility, volatility);
  const nextPrice = Math.max(0.5, asset.price * (1 + tick));
  const nextChange = clamp(asset.changePercent + tick * 100, -15, 15);

  return {
    ...asset,
    price: Number(nextPrice.toFixed(2)),
    changePercent: Number(nextChange.toFixed(2)),
  };
};
