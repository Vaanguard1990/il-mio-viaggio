// Self-check della logica "Oggi": node check-dates.mjs
import assert from "node:assert";
const TRIP_START = new Date(2027, 10, 6);
const idx = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - TRIP_START) / 86400000);
assert.equal(idx(new Date(2027, 10, 6, 0, 5)), 0);
assert.equal(idx(new Date(2027, 10, 27, 23, 59)), 21);
assert.equal(idx(new Date(2027, 10, 5)), -1);
assert.equal(idx(new Date(2027, 10, 28)), 22);
assert.equal(idx(new Date(2026, 10, 30)), -341);
console.log("date OK");
