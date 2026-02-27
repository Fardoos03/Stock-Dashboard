export const normalizeQuery = (value) => value.trim().toLowerCase();

export const assetMatchesQuery = (asset, query) => {
  if (!query) return true;

  const searchable = `${asset.symbol} ${asset.name} ${asset.type}`.toLowerCase();
  return searchable.includes(query);
};

export const filterAssetsByQuery = (assets, query) => assets.filter((asset) => assetMatchesQuery(asset, query));
