const test = require('node:test');
const assert = require('node:assert/strict');
const { stations, series, weekly } = require('./counts.js');

test('known zero contributes a reported day; missing days do not', () => {
  assert.deepEqual(weekly([0, null, 6, 4, null, 10, null]), [
    { reported: 4, total: 20, dailyMean: 5 }
  ]);
});
test('a fully missing week has no total or mean', () => {
  assert.deepEqual(weekly(Array(7).fill(null)), [{ reported: 0, total: null, dailyMean: null }]);
});
test('partial daily coverage is reported per station and per week', () => {
  assert.equal(stations.length, series.length);
  assert.deepEqual(series.map(s => weekly(s).map(x => x.reported)), [[7, 6, 7, 7], [7, 7, 7, 7], [7, 0, 7, 7]]);
  assert.deepEqual(weekly(series[0])[1], { reported: 6, total: 1235, dailyMean: 1235 / 6 });
});
test('invalid shape or measurements are rejected', () => {
  assert.throws(() => weekly([1]), RangeError);
  for (const invalid of [-1, '2', 2.5, NaN, undefined]) {
    assert.throws(() => weekly([invalid, 0, 1, 2, 3, 4, 5]), RangeError);
  }
});
