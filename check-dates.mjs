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

// Self-check di giorniA (stessa formula di src/App.jsx)
const giorniA = (iso, oggi) => { const [y, m, d] = iso.split("-").map(Number); return Math.round((new Date(y, m - 1, d) - new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate())) / 86400000); };
assert.equal(giorniA("2026-12-07", new Date(2026, 11, 1, 23, 50)), 6);
assert.equal(giorniA("2027-03-28", new Date(2027, 2, 27, 12)), 1); // cambio ora legale
assert.equal(giorniA("2026-12-01", new Date(2026, 11, 1, 0, 1)), 0);
assert.equal(giorniA("2026-11-30", new Date(2026, 11, 1)), -1);
console.log("scadenze OK");

// Self-check: hotel giusto per ogni notte
const { hotelDelGiorno } = await import("./src/dettagli.js");
assert.match(hotelDelGiorno(6)[1], /Vessel/);
assert.match(hotelDelGiorno(7)[1], /Kuretakeso/);
assert.match(hotelDelGiorno(13)[1], /Tabist/);
assert.match(hotelDelGiorno(21)[1], /Arty/);
assert.equal(hotelDelGiorno(22), undefined);
console.log("hotel OK");

import { telJP, HOTEL as H2 } from "./src/dettagli.js";
console.assert(telJP("06-6211-8100") === "+81662118100" && telJP("0577-33-7111") === "+81577337111", "telJP");
console.log(H2.filter(h => h[3]).every(h => /^0\d{1,4}-\d{1,4}-\d{4}$/.test(h[3])) ? "telefoni OK" : "telefoni KO");

import { CIBO } from "./src/dettagli.js";
const righeCibo = CIBO.flatMap(([, p]) => p);
console.log(righeCibo.every(r => r.length === 7 && r[6] && (r[5] === null || (r[5] >= 1 && r[5] <= 22))) ? `cibo OK (${righeCibo.length})` : "cibo KO");
