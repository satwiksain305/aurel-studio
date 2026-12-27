type Table = Record<string, Record<string, readonly [number, number]>>;
export function estimate(
  table: Table,
  property: string,
  tier: string,
  input: string,
) {
  if (!/^\d+(\.\d{1,2})?$/.test(input)) return null;
  const area = Math.round(Number(input) * 100);
  const pair = table[property]?.[tier];
  if (!Array.isArray(pair) || area < 100 || area > 10000000) return null;
  const [low, high] = pair;
  if (
    !Number.isInteger(low) ||
    !Number.isInteger(high) ||
    low < 1 ||
    low > high ||
    !Number.isSafeInteger(area * high)
  )
    return null;
  return [Math.floor((area * low) / 100), Math.ceil((area * high) / 100)];
}
