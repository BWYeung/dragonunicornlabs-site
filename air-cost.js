/* Missed-calls cost for the AI Receptionist page. Uses only the two numbers the visitor types;
   nothing is stored or sent. Whole numbers only (no fraction of a call), capped at 100 calls a week
   and $10,000 a job. A week = calls x job value; a month = the week x 52 / 12, to the nearest $100. */
(function (root) {
  var MAX_CALLS = 100, MAX_VALUE = 10000;
  function clean(v, max) {
    if (v === '' || v === null || v === undefined) return null;
    var n = Number(v);
    if (!isFinite(n)) return null;
    return Math.min(Math.max(Math.floor(n), 0), max);
  }
  function weeklyCost(callsPerWeek, jobValue) {
    var c = clean(callsPerWeek, MAX_CALLS), v = clean(jobValue, MAX_VALUE);
    if (c === null || v === null) return null;
    return c * v > 0 ? c * v : null;
  }
  function missedCost(callsPerWeek, jobValue) {
    var w = weeklyCost(callsPerWeek, jobValue);
    return w === null ? null : Math.round((w * 52 / 12) / 100) * 100;
  }
  function formatMoney(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  var api = { weeklyCost: weeklyCost, missedCost: missedCost, formatMoney: formatMoney, MAX_CALLS: MAX_CALLS, MAX_VALUE: MAX_VALUE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AIRCost = api;
})(this);
