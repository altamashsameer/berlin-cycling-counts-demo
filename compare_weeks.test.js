const test = require('node:test');
const assert = require('node:assert/strict');
const { compare, summarize } = require('./compare_weeks.js');

test('uses only weekdays reported in both weeks and retains observed zero', () => {
  const result = compare([10, 10, 99, null, null, null, null], [0, 30, null, 50, null, null, null]);
  assert.deepEqual(result, { matchedDays: 2, previousTrips: 20, currentTrips: 30, changePct: 50 });
});
test('returns an undefined percentage for zero prior volume', () => {
  assert.deepEqual(compare([0, null, null, null, null, null, null], [9, null, null, null, null, null, null]),
    { matchedDays: 1, previousTrips: 0, currentTrips: 9, changePct: null });
});
test('does not compare weeks with no shared observations', () => {
  assert.deepEqual(compare(Array(7).fill(1), Array(7).fill(null)),
    { matchedDays: 0, previousTrips: null, currentTrips: null, changePct: null });
});
test('rejects invalid week lengths and measurements', () => {
  assert.throws(() => compare([], []), RangeError);
  assert.throws(() => compare(Array(7).fill(-1), Array(7).fill(1)), RangeError);
  assert.throws(() => compare(Array(7).fill(Number.MAX_SAFE_INTEGER), Array(7).fill(0)), RangeError);
});
test('checks adjacent weekly coverage in the fictional fixture', () => {
  const rows = summarize();
  assert.equal(rows.length, 9);
  assert.deepEqual(rows.filter(x => x.counter === 'West route').map(x => x.matchedDays), [0, 0, 7]);
  assert.equal(rows[0].matchedDays, 6);
  assert.equal(rows[0].previousTrips, 1350);
  assert.equal(rows[0].currentTrips, 1235);
});
