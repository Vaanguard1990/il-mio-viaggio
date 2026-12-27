import { useState, useEffect } from "react";
import { COORD, NUMERI_UTILI, HOTEL, telJP, MANHOLE, CIBO, maps } from "./dettagli.js";

const label = "text-[13px] font-semibold tracking-wider uppercase text-amber-700";
const card = "bg-white rounded-[20px] p-[18px]";

function leggi(key, init) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : init; } catch { return init; } }
function scrivi(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }

// ---------- Meteo (Open-Meteo, senza chiave). Si aggiorna aprendo l'app con internet, al massimo una volta l'ora.
const METEO = [[0, "Sereno"], [1, "Poco nuvoloso"], [3, "Nuvoloso"], [45, "Nebbia"], [51, "Pioggerella"], [61, "Pioggia"],
  [66, "Pioggia gelata"], [71, "Neve"], [80, "Rovesci"], [95, "Temporale"]];
export const descriviMeteo = code => [...METEO].reverse().find(([c]) => code >= c)?.[1] ?? "—";

export function Meteo({ city, iso }) {
  const key = "gp-meteo-" + city;
  const [dati, setDati] = useState(() => leggi(key, null));
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    setDati(leggi(key, null));
    const c = COORD[city];
    const vecchio = leggi(key, null);
    if (!c || !navigator.onLine || (vecchio && Date.now() - vecchio.ts < 3600000)) return;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${c[0]}&longitude=${c[1]}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=16`;
    fetch(url).then(r => r.json()).then(j => {
      if (!j.daily) throw new Error();
      const v = { ts: Date.now(), daily: j.daily };
      scrivi(key, v); setDati(v); setErrore(false);
    }).catch(() => setErrore(true));
  }, [city]);

  const i = dati?.daily?.time?.indexOf(iso) ?? -1;
  const disponibileDal = new Date(new Date(iso + "T12:00") - 15 * 86400000).toLocaleDateString("it-IT", { day: "numeric", month: "long" });
  const ora = dati ? new Date(dati.ts).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
  return (
    <section className={card}>
      <h2 className={`${label} m-0 mb-2`}>Meteo a {city}</h2>
      {i >= 0 ? (
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[15px] font-medium">{descriviMeteo(dati.daily.weather_code[i])}</div>
            <div className="text-sm text-gray-500">Probabilità di pioggia: {dati.daily.precipitation_probability_max[i] ?? "—"}%</div>
          </div>
          <div className="text-right">
            <span className="text-[28px] font-bold font-display">{Math.round(dati.daily.temperature_2m_max[i])}°</span>
            <span className="text-lg text-gray-500"> / {Math.round(dati.daily.temperature_2m_min[i])}°</span>
          </div>
        </div>
      ) : (
        <p className="m-0 text-[15px] leading-relaxed">Le previsioni coprono 16 giorni: per questa data arrivano dal {disponibileDal}. A novembre conta 8-17°C di giorno, meno in montagna.</p>
      )}
      {dati && <p className="m-0 mt-2 text-xs text-gray-500">Aggiornato il {ora}{errore ? " · ultimo aggiornamento non riuscito" : ""}</p>}
    </section>
  );
}

// ---------- Cambio BCE (Frankfurter, senza chiave) e convertitore rapido.
export function useCambio() {
  const [cambio, setCambioRaw] = useState(() => leggi("gp-cambio", 170));
  const [info, setInfo] = useState(() => leggi("gp-cambio-info", { fonte: "predefinito", data: "" }));
  const setCambio = (v, i) => { setCambioRaw(v); scrivi("gp-cambio", v); setInfo(i); scrivi("gp-cambio-info", i); };
  const aggiorna = () => fetch("https://api.frankfurter.app/latest?from=EUR&to=JPY").then(r => r.json())
    .then(j => { if (j.rates?.JPY) setCambio(j.rates.JPY, { fonte: "BCE", data: j.date, ts: Date.now() }); })
    .catch(() => {});
  useEffect(() => {
    // Aggiorna da solo, al massimo ogni 12 ore, finché non lo imposti a mano.
    if (info.fonte !== "manuale" && navigator.onLine && !(info.ts && Date.now() - info.ts < 43200000)) aggiorna();
  }, []);
  return { cambio, info, aggiorna, impostaManuale: v => setCambio(v, { fonte: "manuale", data: new Date().toISOString().slice(0, 10) }) };
}

export function Convertitore({ cambio, info, aggiorna }) {
  const [yen, setYen] = useState("");
  const n = parseFloat(String(yen).replace(/\./g, "").replace(",", "."));
  const eur = n > 0 ? n / cambio : 0;
  return (
    <section className={card}>
      <h2 className={`${label} m-0 mb-3`}>Convertitore</h2>
      <div className="flex items-center gap-3">
        <label className="flex-1 min-w-0 flex flex-col gap-1 text-xs font-semibold text-gray-500">Yen
          <input inputMode="decimal" value={yen} onChange={e => setYen(e.target.value)} placeholder="3.800"
            className="h-12 border border-amber-300 rounded-xl px-3 text-xl font-sans text-amber-900 bg-gray-50" />
        </label>
        <div className="text-right">
          <div className="text-xs font-semibold text-gray-500">Euro</div>
          <div className="text-[28px] font-bold font-display">€{eur.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        </div>
      </div>
      <p className="m-0 mt-2 text-xs text-gray-500">
        1 € = ¥{Number(cambio).toLocaleString("it-IT", { maximumFractionDigits: 2 })} · {info.fonte === "BCE" ? `cambio BCE del ${info.data}` : info.fonte === "manuale" ? "impostato a mano" : "valore di partenza"}.{" "}
        <button onClick={aggiorna} className="underline text-red-700 min-h-[32px]">Aggiorna dal cambio BCE</button>
      </p>
    </section>
  );
}

// ---------- Biglietti e QR: salvati solo sul telefono (IndexedDB), mai sul sito pubblico.
function db() {
  return new Promise((ok, ko) => {
    const r = indexedDB.open("gp-biglietti", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("b", { keyPath: "id" });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
}
async function op(mode, fn) {
  const d = await db();
  return new Promise((ok, ko) => {
    const t = d.transaction("b", mode); const req = fn(t.objectStore("b"));
    t.oncomplete = () => ok(req?.result); t.onerror = () => ko(t.error);
  });
}

export function Biglietti({ day }) {
  const [lista, setLista] = useState([]);
  const [aperto, setAperto] = useState(null);
  const [errore, setErrore] = useState("");
  const carica = () => op("readonly", s => s.getAll()).then(all => setLista((all || []).filter(b => b.day === day))).catch(() => setErrore("Archivio non disponibile su questo browser."));
  useEffect(() => { carica(); setAperto(null); }, [day]);
  const aggiungi = async e => {
    const files = [...e.target.files]; e.target.value = "";
    try {
      for (const f of files) await op("readwrite", s => s.put({ id: Date.now() + Math.random(), day, nome: f.name.replace(/\.[^.]+$/, ""), tipo: f.type, blob: f }));
      setErrore(""); carica();
    } catch { setErrore("Non sono riuscito a salvare il file: spazio pieno o archivio bloccato."); }
  };
  const elimina = async b => { if (confirm(`Eliminare "${b.nome}"?`)) { await op("readwrite", s => s.delete(b.id)); setAperto(null); carica(); } };
  const apri = b => {
    const url = URL.createObjectURL(b.blob);
    if (b.tipo === "application/pdf") { window.open(url, "_blank"); return; }
    setAperto({ ...b, url });
  };
  return (
    <section className={card}>
      <h2 className={`${label} m-0 mb-2`}>Biglietti e QR del giorno</h2>
      {lista.length === 0 && <p className="m-0 mb-3 text-sm text-gray-500">Nessun biglietto salvato per questo giorno.</p>}
      <div className="flex flex-col gap-2 mb-3">
        {lista.map(b => (
          <div key={b.id} className="flex items-center gap-2">
            <button onClick={() => apri(b)} className="flex-1 min-w-0 min-h-[44px] text-left px-3 rounded-xl bg-amber-50 border border-amber-200 text-[15px] font-medium truncate">
              {b.tipo === "application/pdf" ? "PDF · " : ""}{b.nome}
            </button>
            <button onClick={() => elimina(b)} aria-label={`Elimina ${b.nome}`} className="w-11 h-11 rounded-xl text-gray-500 hover:text-red-700">✕</button>
          </div>
        ))}
      </div>
      <label className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-red-600 text-white text-[15px] font-semibold cursor-pointer">
        Aggiungi foto o PDF
        <input type="file" accept="image/*,application/pdf" multiple onChange={aggiungi} className="sr-only" />
      </label>
      <p className="m-0 mt-2 text-xs text-gray-500">Restano solo su questo telefono, si aprono anche offline.</p>
      {errore && <p className="m-0 mt-2 text-sm text-red-700">{errore}</p>}
      {aperto && (
        <div role="dialog" aria-label={aperto.nome} className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex items-center justify-between p-3 border-b border-amber-200">
            <span className="font-semibold truncate">{aperto.nome}</span>
            <button onClick={() => { URL.revokeObjectURL(aperto.url); setAperto(null); }} className="min-h-[44px] px-4 rounded-xl bg-amber-100 font-semibold">Chiudi</button>
          </div>
          <img src={aperto.url} alt={aperto.nome} className="flex-1 min-h-0 w-full object-contain bg-white" />
        </div>
      )}
    </section>
  );
}

// ---------- Numeri utili e telefoni degli hotel.
export function NumeriUtili() {
  const riga = (nome, mostra, tel) => (
    <a key={nome} href={`tel:${encodeURIComponent(tel)}`} className="flex items-center justify-between gap-3 min-h-[48px] py-2 border-b border-gray-100 text-amber-900">
      <span className="text-[15px]">{nome}</span>
      <span className="text-[15px] font-semibold text-red-700 whitespace-nowrap">{mostra}</span>
    </a>
  );
  return (
    <section className={card}>
      <h2 className={`${label} m-0 mb-1`}>Numeri utili</h2>
      {NUMERI_UTILI.map(([n, m, t]) => riga(n, m, t))}
      <h2 className={`${label} m-0 mt-4 mb-1`}>Hotel</h2>
      {HOTEL.filter(h => h[3]).map(h => riga(h[1], h[3], telJP(h[3])))}
      <p className="m-0 mt-3 text-xs text-gray-500">Tocca un numero per chiamare. Heymondo si può chiamare anche gratis dall'app, via internet. Carta Revolut persa: bloccala subito dall'app Revolut.</p>
    </section>
  );
}

// ---------- Manhole card: punti di distribuzione lungo l'itinerario.
export function ManholeCard() {
  return (
    <section className={card}>
      <h2 className={`${label} m-0 mb-1`}>Manhole card</h2>
      <p className="m-0 mb-2 text-sm text-gray-500">Gratis, una a persona, solo di persona. Le scorte finiscono: controlla prima di andare.</p>
      {MANHOLE.map(([g, carta, dove, orari, q]) => (
        <a key={carta} href={maps(q)} target="_blank" rel="noopener noreferrer" className="flex gap-3 min-h-[48px] py-2 border-b border-gray-100 text-amber-900">
          <span className="w-9 shrink-0 text-[13px] font-semibold text-red-700 pt-0.5">G{g}</span>
          <span className="flex-1">
            <span className="block text-[15px] font-semibold">{carta}</span>
            <span className="block text-sm">{dove}</span>
            <span className="block text-xs text-gray-500">{orari}</span>
          </span>
        </a>
      ))}
      <a href="https://www.gk-p.jp/mhcard/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] mt-2 text-[15px] font-semibold text-red-700 underline">Scorte e aggiornamenti sul sito ufficiale GKP</a>
    </section>
  );
}

// ---------- Posti dove mangiare, salvati su Google Maps.
export function Cibo({ vaiAlGiorno }) {
  return (
    <div className="space-y-4">
      <p className="m-0 text-sm text-gray-500">I posti che hai salvato su Google Maps. Tocca il nome per aprirli, il giorno per vedere il programma. Orari e prezzi di dicembre 2026: ricontrollali prima di andare.</p>
      {CIBO.map(([citta, posti]) => (
        <section key={citta} className={card}>
          <h2 className={`${label} m-0 mb-1`}>{citta}</h2>
          {posti.map(([nome, cosa, zona, prezzo, nota, giorno, q]) => (
            <div key={nome} className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0">
              <a href={maps(q)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-0 min-h-[44px] text-amber-900">
                <span className="block text-[15px] font-semibold">{nome}</span>
                <span className="block text-sm">{[cosa, prezzo].filter(Boolean).join(" · ")}</span>
                <span className="block text-sm text-gray-500">{zona}</span>
                {nota && <span className="block text-xs text-gray-500">{nota}</span>}
              </a>
              {giorno
                ? <button onClick={() => vaiAlGiorno(giorno)} aria-label={`Apri il giorno ${giorno}`} className="shrink-0 min-w-[44px] min-h-[44px] px-2 rounded-xl bg-red-50 text-[13px] font-semibold text-red-700">G{giorno}</button>
                : <span className="shrink-0 min-h-[44px] flex items-center text-xs text-gray-500">Libero</span>}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
