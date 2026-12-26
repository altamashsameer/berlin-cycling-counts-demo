/* Like-for-like comparison for fictional cycling counts. AI-assisted. */
const { stations, series, weekly } = require('./counts.js');

function compare(previous, current) {
  if (previous.length !== 7 || current.length !== 7) {
    throw new RangeError('Each week must have exactly seven daily slots');
  }
  weekly(previous);
  weekly(current);
  const pairs = previous.map((count, i) => [count, current[i]])
    .filter(([before, after]) => before !== null && after !== null);
  const sum = i => pairs.reduce((total, pair) => total + BigInt(pair[i]), 0n);
  const before = sum(0);
  const after = sum(1);
  if (before > BigInt(Number.MAX_SAFE_INTEGER) || after > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new RangeError('Paired totals exceed the safe integer range');
  }
  return {
    matchedDays: pairs.length,
    previousTrips: pairs.length ? Number(before) : null,
    currentTrips: pairs.length ? Number(after) : null,
    changePct: before > 0n ? 100 * Number(after - before) / Number(before) : null
  };
}

function summarize() {
  return stations.flatMap((counter, index) => {
    const values = series[index];
    return Array.from({ length: values.length / 7 - 1 }, (_, i) => {
      const start = i * 7;
      const previous = values.slice(start, start + 7);
      const current = values.slice(start + 7, start + 14);
      return { counter, previousWeek: i + 1, currentWeek: i + 2, ...compare(previous, current) };
    });
  });
}

if (require.main === module) {
  console.log(JSON.stringify(summarize(), null, 2));
}
module.exports = { compare, summarize };
