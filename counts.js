/* Fictional daily counts. No official Berlin data. AI-assisted portfolio demo. */
(function () {
  const stations = ['North route', 'Canal route', 'West route'];
  const series = [
    [220, 240, 235, 250, 270, 190, 180, 240, 250, null, 265, 280, 200, 0, 245, 260, 275, 270, 290, 218, 200, 250, 255, 280, 295, 300, 230, 210],
    [180, 190, 200, 192, 225, 170, 155, 190, 200, 200, 218, 225, 175, 172, 200, 205, 220, 230, 238, 182, 180, 209, 212, 225, 235, 245, 195, 190],
    [110, 120, 125, 128, 140, 90, 88, null, null, null, null, null, null, null, 122, 131, 130, 145, 153, 105, 96, 125, 130, 138, 148, 150, 110, 100]
  ];
  function weekly(values) {
    if (values.length % 7 !== 0 || Array.from(values).some(x => x !== null && (!Number.isSafeInteger(x) || x < 0))) {
      throw new RangeError('Use complete seven-slot weeks with nonnegative integer counts or null.');
    }
    const weeks = [];
    for (let i = 0; i < values.length; i += 7) {
      const seen = values.slice(i, i + 7).filter(x => x !== null);
      const total = seen.reduce((sum, x) => sum + x, 0);
      weeks.push({ reported: seen.length, total: seen.length ? total : null, dailyMean: seen.length ? total / seen.length : null });
    }
    return weeks;
  }
  const api = { stations, series, weekly };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else globalThis.CycleCounts = api;
}());
