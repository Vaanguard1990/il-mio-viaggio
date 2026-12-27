import { useState, useEffect } from "react";
import { DETTAGLI, GUIDA_STAZIONI, hotelDelGiorno, maps, telJP } from "./dettagli.js";
import { Meteo, useCambio, Convertitore, Biglietti, NumeriUtili, ManholeCard, Cibo } from "./extra.jsx";

// Salvataggio sul telefono: può fallire in modalità privata, quindi ogni accesso è protetto.
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue];
}

const TRIP_START = new Date(2027, 10, 6);
// Indice del giorno di viaggio per una data (0 = 6 novembre); fuori dal viaggio è <0 o >21.
export function tripDayIndex(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((d - TRIP_START) / 86400000);
}

const DAYS = [
  { day: 1, data: "Sab 6 nov", city: "Tokyo", icon: "✈️", title: "Arrivo a Tokyo",
    description: "Con il volo TK50 (prenotazione RD7IZN) arrivi a Narita alle 08:40. Trasferimento al Vessel Inn Ueno Iriya Station (prenotato, High Floor Single con vista Skytree e colazione inclusa): Keisei Skyliner fino a Keisei-Ueno (~41 min), poi una fermata di linea Hibiya da Ueno a Iriya, uscita 3 o 4, oppure 15 minuti a piedi. Il check-in è nel pomeriggio: lasci i bagagli in hotel e resti in zona, senza programmi pesanti.",
    tips: "Ricarica la Suica del viaggio precedente alle macchinette: resta valida 10 anni dall'ultimo uso, ma se è rimasta ferma a lungo potrebbe essere in dormienza: in quel caso la riattivano in 30 secondi al banchetto accanto ai tornelli. Preleva contanti ai bancomat 7-Eleven (accettano carte internazionali). Il jet lag è tosto: resta sveglio fino a sera, non cedere al pisolino.",
    budget: "Trasferimento aeroporto: ~€25" },
  { day: 2, data: "Dom 7 nov", city: "Tokyo", icon: "🏯", title: "Tokyo, asse nord-est: Asakusa → Ueno → Akihabara",
    description: "Mattina: Senso-ji ad Asakusa e Nakamise-dori, con street food lungo la via. Metro Ginza fino a Ueno (5 min): parco nel foliage, musei se ti va, e pranzo ad Ameyoko Market tra le bancarelle. Yamanote fino ad Akihabara (3 min): pomeriggio e sera tra figure, manga, retro gaming e trading card.",
    tips: "Le tre tappe sono in fila sulla stessa direttrice: in tutto ti sposti per meno di 10 minuti. Ad Asakusa arriva prima delle 9. Akihabara è messa in coda apposta: i negozi restano aperti fino alle 20-21 e le insegne al neon rendono al buio, mentre Ameyoko chiude verso le 19. Esplora i piani alti dei palazzi, dal terzo al sesto si nasconde il meglio. Super Potato è il tempio del retro gaming.",
    budget: "Metro: ~€4-6 | Street food e pranzo: ~€20" },
  { day: 3, data: "Lun 8 nov", city: "Tokyo", icon: "🌆", title: "Tokyo, asse ovest: Meiji Jingu → Shibuya → Shinjuku",
    description: "Mattina presto: Meiji Jingu, l'ingresso è a due passi dall'uscita di Harajuku. Poi Takeshita-dori e Omotesando. A piedi o una fermata fino a Shibuya: pranzo, Crossing, shopping. Dopo pranzo passa dal Kabe Uranai, il muro della fortuna: per ¥999 ti dà 9 carte, anche in inglese, con missioni che ti portano in angoli poco turistici di Shibuya. Pomeriggio: Shibuya Sky al tramonto. Tre fermate di Yamanote fino a Shinjuku per la sera: Omoide Yokocho e Kabukicho Tower per arcade e gaming.",
    tips: "Tutto su una tratta di tre fermate della Yamanote, e Harajuku-Shibuya si fa anche a piedi in 20 minuti lungo Omotesando. Fai il Meiji Jingu per primo, verso le 8: è dentro una foresta e a quell'ora è quasi vuoto, mentre Takeshita-dori si riempie dalle 11. Prenota Shibuya Sky online per lo slot del tramonto, si esaurisce. Kabe Uranai: 1-12-24 Shibuya. Sali per Miyamasuzaka, gira a sinistra all'Excelsior Caffè e poi prendi la prima a destra: il muro è accanto al ristorante Center Beef. È aperto 24 ore e si paga solo senza contanti (Suica, carta o QR). Per rientrare in hotel: Yamanote da Shinjuku a Uguisudani (~27 min), poi una decina di minuti a piedi.",
    budget: "Shibuya Sky: ~€13 | Kabe Uranai: ¥999 (~€6) | Cena yakitori: ~€10-15" },
  { day: 4, data: "Mar 9 nov", city: "Tokyo", icon: "🐟", title: "Tokyo, linea Hibiya: Tsukiji → Ginza → teamLab",
    description: "Mattina presto: mercato esterno di Tsukiji per colazione, sushi, tamagoyaki e street food. Due fermate di Hibiya (o venti minuti a piedi) fino a Ginza: passeggiata e grandi magazzini. Pomeriggio: ancora Hibiya fino a Kamiyacho per teamLab Borderless, dentro Azabudai Hills. Sera libera: Roppongi è lì accanto, oppure rientro in zona hotel.",
    tips: "L'intera giornata sta su una sola linea metro, la Hibiya, senza cambi: Tsukiji, Ginza e Kamiyacho sono tutte lì. Attenzione a non confondere le due sedi teamLab: Borderless si è spostata ad Azabudai Hills nel 2024 e non è più a Odaiba, mentre Planets è a Toyosu. Prenota online con anticipo, in autunno si esauriscono. A Tsukiji vai tra le 7 e le 8. In alternativa al pomeriggio: Jimbocho per i manga usati, a due passi da Akihabara.",
    budget: "Sushi a Tsukiji: ~€15-25 | teamLab Borderless: ~¥3.800 (~€23)" },
  { day: 5, data: "Mer 10 nov", city: "Nikko", icon: "🍁", title: "Gita a Nikko: Templi nel foliage",
    description: "Gita in giornata. Da Iriya linea Hibiya fino a Kita-Senju (3 fermate, 6 minuti), poi treno Tobu per Nikko (~1h50). Santuario Toshogu: il complesso più decorato del Giappone, patrimonio UNESCO, con le tre scimmie sagge e il gatto dormiente. Tempio Rinnoji, Santuario Futarasan, mausoleo Taiyuin. Ponte Shinkyo. Pranzo con yuba, la specialità locale. Rientro a Tokyo in serata.",
    tips: "Sei nel periodo giusto: Nikko città raggiunge il picco del foliage tra il 5 e il 12 novembre. Parti col treno delle 7-8. Salta Oku-Nikko (Chuzenji/Kegon): a metà novembre è già sfiorito e l'Irohazaka rischia code. Il Taiyuin è molto meno affollato del Toshogu e altrettanto bello.",
    budget: "Treni A/R: ~¥5.800 (~€35) | Toshogu: ~¥1.600 (~€10)" },
  { day: 6, data: "Gio 11 nov", city: "Tokyo", icon: "🎮", title: "Tokyo, asse ovest: Nakano → Koenji → Shimokitazawa",
    description: "Giornata nei quartieri dove vivono i tokyoti. Mattina: Nakano Broadway, cinque piani di negozi per collezionisti: figure, manga d'epoca, retro gaming, orologi e cimeli. Pranzo in zona. Primo pomeriggio: Koenji, una fermata più avanti sulla Chuo, regno del vintage e dei dischi usati. Tardo pomeriggio e sera: Shimokitazawa, caffè indipendenti, abbigliamento di seconda mano, piccoli teatri e locali di curry. Rientro in hotel per preparare i bagagli.",
    tips: "Tutti e tre i quartieri sono entro quindici minuti da Shinjuku, e Nakano e Koenji sono sulla stessa linea Chuo. A Nakano Broadway i prezzi sono più bassi che ad Akihabara e il Mandarake occupa diversi piani: è il posto giusto per il pezzo da collezione che stai cercando. Shimokitazawa dalla Chuo si raggiunge via Shinjuku con la Odakyu, sette minuti. Se piove va bene lo stesso: è quasi tutta al coperto.",
    budget: "Trasporti: ~€5 | Shopping: variabile" },
  { day: 7, data: "Ven 12 nov", city: "Matsumoto", icon: "🏯", title: "Tokyo → Matsumoto → Takayama",
    description: "Mattina: Limited Express Azusa da Shinjuku → Matsumoto (~2h40). Bagaglio nei coin locker. Castello di Matsumoto: il 'Castello del Corvo', torre originale del 1594, esterno nero con le Alpi sullo sfondo. Nawate-dori ('Frog Street') e Nakamachi-dori. Pranzo con soba di Shinshū. Pomeriggio: bus Matsumoto → Takayama (~2h30, panoramico). Sera: prima passeggiata a Sanmachi Suji.",
    tips: "Da Matsumoto a Takayama prendi il BUS: il treno impiega quasi 5 ore perché gira via Nagoya. Attenzione: la linea bus opera in 'green season' fino a metà novembre. Il 12 dovrebbe esserci ancora, ma verifica l'orario su alpico.co.jp quando prenoti. Posti obbligatoriamente riservati.",
    budget: "Azusa: ~¥6.620 (~€40) | Bus: ~¥4.400 (~€27) | Castello: ~¥1.300 (~€8)" },
  { day: 8, data: "Sab 13 nov", city: "Takayama", icon: "🏔️", title: "Takayama: Mercato, old town e Hida Beef",
    description: "Mattina presto: mercato di Miyagawa lungo il fiume. Sanmachi Suji: degustazioni di sake, street food di Hida beef (sushi su cracker di riso, gyuman, kushiyaki). Pomeriggio: Takayama Jinya, l'ex ufficio governativo del periodo Edo. Sera: cena yakiniku di Hida beef.",
    tips: "Il mercato apre alle 7, vai a stomaco vuoto. Cerca le sfere di cedro (sugidama) appese alle porte: indicano le birrerie di sake con assaggi gratuiti. Prova l'Hoba Miso, manzo e miso cotti su foglia di magnolia sopra il braciere.",
    budget: "Takayama Jinya: ~¥440 (~€3) | Hida beef yakiniku: ~€20-30" },
  { day: 9, data: "Dom 14 nov", city: "Takayama", icon: "⛩️", title: "Takayama: Giornata extra",
    description: "Giornata con più respiro. Hida Folk Village: museo all'aperto con case dai tetti di paglia, laboratori artigianali e aceri intorno. Higashiyama Temple Walk: sentiero di 3,5 km tra templi e santuari sulle colline, fino alle rovine del castello. Museo Yatai Kaikan coi carri del festival. Alternativa: gita alle onsen di Okuhida (~1h di bus) per un bagno all'aperto tra le montagne.",
    tips: "L'Higashiyama Temple Walk passa da una decina di templi e ci trovi poca gente, al contrario di Sanmachi. I carri dello Yatai Kaikan hanno marionette che richiedono 8 burattinai e 36 fili ciascuna.",
    budget: "Hida Folk Village: ~¥700 (~€4) | Yatai Kaikan: ~¥1.000 (~€6)" },
  { day: 10, data: "Lun 15 nov", city: "Kanazawa", icon: "🛖", title: "Takayama → Shirakawago → Kanazawa",
    description: "Mattina: bus Nohi Takayama → Shirakawago (~50 min). Villaggio UNESCO con le case gassho-zukuri di oltre 250 anni. Shiroyama Viewpoint per il panorama dall'alto, Wada House per gli interni originali. Pranzo nel villaggio. Pomeriggio: bus Shirakawago → Kanazawa (~1h15). Check-in. Sera: Higashi Chaya, il quartiere delle geisha, e cena di pesce dal Mar del Giappone.",
    tips: "Prenota i bus Nohi appena possibile su nouhibus.co.jp: si esauriscono. La valigia arriva a Kanazawa direttamente da Tokyo: su bus e a Shirakawago hai solo lo zaino. A Shirakawago bastano 3-4 ore.",
    budget: "Bus Takayama→Shirakawago→Kanazawa: ~¥5.200 (~€32)" },
  { day: 11, data: "Mar 16 nov", city: "Kanazawa", icon: "🦀", title: "Kanazawa: Giardini, samurai e sushi",
    description: "Mattina: Kenrokuen, uno dei tre grandi giardini storici del Giappone, con gli aceri al picco. Castello di Kanazawa e parco. Pranzo: mercato Omicho, kaisendon con granchio, ricci e sashimi. Pomeriggio: quartiere samurai Nagamachi, Museo d'Arte Contemporanea del 21° Secolo. Sera: gelato alla foglia d'oro a Higashi Chaya.",
    tips: "Il Kenrokuen a metà novembre è al massimo: aceri rossi riflessi negli stagni e gli yukitsuri, le corde coniche che proteggono gli alberi dalla neve, già montate. Al Museo del 21° Secolo c'è la celebre piscina di Leandro Erlich. Prova anche il curry nero di Kanazawa.",
    budget: "Kenrokuen: ~¥320 (~€2) | Kaisendon: ~¥2.500 (~€15)" },
  { day: 12, data: "Mer 17 nov", city: "Kanazawa", icon: "🎨", title: "Kanazawa: Giornata extra",
    description: "Mattina: Myoryuji, il 'Tempio Ninja', pieno di scale nascoste, stanze segrete e trappole (prenotazione obbligatoria). Nishi Chaya, il terzo quartiere delle geisha, quasi senza turisti. Pranzo: secondo giro a Omicho o curry nero. Pomeriggio: laboratorio di foglia d'oro o tintura Kaga-yuzen, Museo D.T. Suzuki. Sera: Katamachi per izakaya e vita notturna locale.",
    tips: "Il Tempio Ninja va prenotato per telefono con anticipo e la visita è guidata in giapponese (ti danno un foglio in inglese). Al Museo D.T. Suzuki c'è una grande vasca d'acqua con le panchine intorno: anche solo sedersi lì 20 minuti ripaga l'ingresso. A Katamachi prova il jibuni, stufato d'anatra locale.",
    budget: "Tempio Ninja: ~¥1.200 (~€7) | Laboratorio artigianale: ~¥2.500 (~€15)" },
  { day: 13, data: "Gio 18 nov", city: "Kyoto", icon: "🚄", title: "Kanazawa → Kyoto",
    description: "Hokuriku Shinkansen Kanazawa → Tsuruga (~45 min), cambio, poi Limited Express Thunderbird → Kyoto (~55 min). Circa 2h in totale. Arrivo a pranzo. Pomeriggio a Higashiyama: Kiyomizu-dera con la terrazza sospesa sul foliage, vicoli di Ninenzaka e Sannenzaka. Sera: Gion e cena su Pontocho lungo il Kamogawa.",
    tips: "Da marzo 2024 serve il cambio a Tsuruga: stazione piccola, due scale mobili e sei al binario, 8-20 minuti di coincidenza. Il Thunderbird è tutto a posti riservati. Per stranieri esiste l'Hokuriku One-way Ticket a ¥6.500 invece di ¥7.710: conviene.",
    budget: "Treno: ~¥6.500-7.710 (~€40-47) | Kiyomizu-dera: ~€3" },
  { day: 14, data: "Ven 19 nov", city: "Kyoto", icon: "🍂", title: "Kyoto: Nord-ovest, centro e illuminazioni",
    description: "Mattina: Kinkaku-ji, il Padiglione d'Oro, e Ryoan-ji col giardino zen di rocce, a dieci minuti di bus l'uno dall'altro. Pranzo e pomeriggio in centro: Nishiki Market per street food e souvenir gastronomici, Teramachi per lo shopping coperto. Sera: illuminazione notturna a Eikan-do o Kodai-ji, sul lato est.",
    tips: "La giornata va da nord-ovest verso il centro e poi a est, senza mai tornare indietro. Nishiki Market chiude verso le 17-18, quindi passaci prima delle illuminazioni. Le illuminazioni serali durano fino alle 21 e in alcuni templi vanno prenotate: sei in pieno picco, quindi aspettati code anche di sera.",
    budget: "Kinkaku-ji: ~€3 | Ryoan-ji: ~€3 | Illuminazione serale: ~€8" },
  { day: 15, data: "Sab 20 nov", city: "Kyoto", icon: "⛩️", title: "Kyoto, sud e ovest: Fushimi Inari → Tofuku-ji → Arashiyama",
    description: "Alba: Fushimi Inari Taisha, migliaia di torii rossi sulla montagna, salita completa ~2h. Una sola fermata di treno a nord: Tofuku-ji, uno dei posti più famosi di Kyoto per il foliage: dal ponte Tsutenkyo guardi dall'alto una valle di aceri. Pranzo: ramen a Kyoto Station, che è sulla stessa linea. Pomeriggio: linea Sagano fino ad Arashiyama: foresta di bambù, ponte Togetsukyo, tempio Tenryu-ji. Sera: passeggiata lungo il fiume nel foliage.",
    tips: "Fushimi Inari e Tofuku-ji sono stazioni adiacenti sulla linea JR Nara: metterli insieme evita di attraversare Kyoto due volte. Fushimi Inari è gratuito e aperto 24h, vai alle 5:30-6:00 e avrai i torii tutti per te. A Tofuku-ji sii lì per l'apertura delle 8:30: a novembre entro le 10 è già coda. Ad Arashiyama il bambù dalle 10 in poi è un fiume di gente, ma nel pomeriggio si sfolla.",
    budget: "Fushimi Inari: gratuito | Tofuku-ji: ~€3 | Tenryu-ji: ~€4" },
  { day: 16, data: "Dom 21 nov", city: "Kyoto", icon: "🏮", title: "Kyoto: Kobo-ichi al Toji e soba a Sakamoto",
    description: "Mattina: Kobo-ichi al tempio Toji, il mercato che si tiene il 21 di ogni mese per l'anniversario della morte di Kobo Daishi. Mille-milleduecento bancarelle di antiquariato, ceramiche, kimono usati, utensili e cibo di strada, dentro il recinto UNESCO con la pagoda a cinque piani più alta del Giappone. Lo stesso giorno si celebra il rito Mieku e la statua normalmente nascosta resta esposta. Pomeriggio a Sakamoto, ai piedi del monte Hiei: pranzo da Teuchisoba Tsuruki, soba fatta a mano nello stesso posto da quasi quattro secoli, e Hiyoshi Taisha con gli aceri. Se cambi idea restano Philosopher's Path e Ginkaku-ji, Uji per il Byodo-in o Ohara.",
    tips: "Il Toji è a 15 minuti a piedi da Kyoto Station. Vai tra le 7 e le 8: i banchi sono riforniti, si contratta meglio e alcuni chiudono già nel primo pomeriggio. Porta contanti, le carte lì non esistono. Il mercato raccoglie circa 200.000 persone al mese, quasi tutte giapponesi venute a comprare, molti antiquari di mestiere.",
    budget: "Soba da Tsuruki: ~¥1.500-2.500 (~€9-15) | JR per Sakamoto: ~€5 A/R" },
  { day: 17, data: "Lun 22 nov", city: "Kinosaki", icon: "♨️", title: "Kyoto → Kinosaki Onsen",
    description: "Limited Express Kinosaki da Kyoto (~2h30) attraverso le montagne del Tanba fino alla costa del Mar del Giappone. Check-in in ryokan, yukata e geta forniti. Pomeriggio: inizio del giro dei 7 bagni termali pubblici (sotoyu meguri). Passeggiata lungo il canale Otani coi salici. Sera: cena kaiseki in ryokan con Tajima beef e granchio Matsuba.",
    tips: "Solo 5 treni diretti al giorno e tutti a posti riservati: prenota con largo anticipo, perché a fine novembre la stagione del granchio è in pieno svolgimento e i treni si riempiono. La città funziona come un unico grande ryokan: si gira per strada in yukata e col check-in ricevi lo yumepa, il pass per tutti e 7 i bagni.",
    budget: "Treno: ~¥5.500 (~€33) | Ryokan con cena e colazione: budget ~€500 per 2 notti" },
  { day: 18, data: "Mar 23 nov", city: "Kinosaki", icon: "🦀", title: "Kinosaki: Onsen, granchio e montagna",
    description: "Colazione tradizionale in ryokan. Mattina: funivia al Monte Daishi per la vista su Kinosaki e il mare, premiata dalla Guida Michelin. Tempio Onsenji. Pranzo: sushi da Orizuru (dal 1942) o al mercato Okesho. Pomeriggio: completa il giro dei 7 onsen, pediluvi lungo la via, shopping di dolci e birra artigianale. Sera: seconda cena kaiseki o birreria Gubigabu.",
    tips: "Vale la pena farli tutti e 7 perché sono diversi tra loro: uno è in grotta, uno all'aperto, uno panoramico. La funivia chiude verso le 16:30, vai la mattina. Il granchio Matsuba si mangia crudo, grigliato, bollito e in hotpot: provalo in più forme.",
    budget: "Funivia: ~¥900 (~€5) | Pranzo sushi: ~€10-20" },
  { day: 19, data: "Mer 24 nov", city: "Osaka", icon: "🏮", title: "Kinosaki → Osaka",
    description: "Colazione in ryokan. Limited Express Kounotori → Osaka (~2h40). Arrivo a pranzo, check-in a Shinsaibashi. Pomeriggio: Shinsekai, quartiere retrò degli anni Sessanta rimasto com'era, con la Tsutenkaku Tower e i locali storici di kushikatsu. Sera: Dotonbori, con insegne al neon, takoyaki, okonomiyaki, gyoza.",
    tips: "Regola del kushikatsu: si intinge nella salsa una volta sola, mai due. È scritto ovunque e i locali ci tengono. Il Glico Running Man è sul ponte Ebisubashi. Prepara uno zaino per domani e lascia la valigia in hotel.",
    budget: "Treno: ~¥6.000 (~€37) | Kushikatsu e street food: ~€20-25" },
  { day: 20, data: "Gio 25 nov", city: "Osaka", icon: "🍁", title: "Minoo Park e Katsuo-ji: foliage sulle montagne",
    description: "Giornata fuori città sulle colline a nord. Mattina: bus fino a Katsuo-ji, il tempio dei daruma, con migliaia di bamboline rosse infilate in ogni fessura tra gli aceri. Pomeriggio: taxi fino alla cascata di Minoo, 33 metri, poi tre chilometri a piedi lungo il torrente fino alla stazione, tra centinaia di aceri. Specialità da provare lungo il percorso: il momiji tempura, foglie d'acero fritte nella pastella. Rientro a Umeda in serata.",
    tips: "Il parco è gratuito, Katsuo-ji costa ~¥500. Si arriva con la Midosuji fino a Minoh-Kayano e il bus 30, si torna con la Hankyu da Minoh. Fai Katsuo-ji per primo, al mattino, quando sei fresco e i bus sono più comodi, poi scendi a Minoo con calma. Le montagne di Minoo colorano tra metà e fine novembre, e la zona della cascata raggiunge il picco proprio da fine novembre in avanti. È giovedì, quindi eviti la folla dei weekend. Se piove, scambia questa giornata con quella di domani.",
    budget: "Metro, bus, taxi e Hankyu: ~¥3.000 (~€17) | Katsuo-ji: ~¥500 (~€3)" },
  { day: 21, data: "Ven 26 nov", city: "Osaka", icon: "🎮", title: "Osaka locale: quartieri, otaku e ginkgo",
    description: "Mattina: Nakazakicho, vecchie case di legno sopravvissute ai bombardamenti e diventate caffè indipendenti e negozi vintage, a due passi da Umeda ma con l'aria di un paese. Poi Tenjinbashisuji, la galleria coperta più lunga del Giappone, 2,6 km dove Osaka fa la spesa. Pranzo lì. Pomeriggio: Den Den Town per figure, retro gaming e manga usati, poi tax-free shopping a Shinsaibashi scendendo lungo il viale Midosuji, coi ginkgo dorati. Sera: Hozenji Yokocho per la statua di Fudo Myoo ricoperta di muschio, poi cena d'addio a Dotonbori.",
    tips: "Il viale Midosuji è gratis e ci passi comunque: i ginkgo ingialliscono tra fine novembre e inizio dicembre, quindi il 26 dovrebbero essere già colorati. Den Den Town è meno turistica di Akihabara e si vede sui prezzi, soprattutto su Super Famicom, PC Engine e Neo Geo. Fai il tax-free oggi e non domani: serve il passaporto e vale sopra ¥5.500 per negozio. Don Quijote a Dotonbori è aperto 24h.",
    budget: "Metro: ~€5 | Shopping: variabile" },
  { day: 22, data: "Sab 27 nov", city: "Osaka", icon: "✈️", title: "Partenza da Osaka (KIX)",
    description: "Il volo TK87 parte alle 22:45 e arrivi a Bari domenica 28 alle 19:15, dopo 13 ore di scalo a Istanbul: lasci la valigia in hotel dopo il check-out delle 11 e hai la giornata libera a Osaka. Il Nankai collega Namba a KIX in 35-45 minuti, quindi parti dall'hotel verso le 19.",
    tips: "Calcola 3 ore di anticipo per un volo internazionale. A KIX trovi Kit-Kat nei gusti regionali, yatsuhashi di Kyoto e dolci del Kansai. Tieni la Suica per la prossima volta: resta valida 10 anni dall'ultimo utilizzo. Atterri a Bari domenica 28 alle 19:15, dopo lo scalo di 13 ore a Istanbul.",
    budget: "Nankai Rapi:t: ~¥1.700 (~€10), Airport Express ~¥1.000" },
];

// Costi del viaggio esclusi cibo, shopping e ingressi (quelli stanno nel tab Spese).
// stato: pagato = già addebitato; prenotato = addebito futuro già fissato; previsto = stima, da prenotare.
const COSTI_PRENOTAZIONI = [
  { voce: "Hotel Tokyo, Vessel Inn Ueno Iriya", dettaglio: "6→12 nov · ¥84.688", eur: 462, stato: "pagato" },
  { voce: "Hotel Takayama, Kuretakeso", dettaglio: "12→15 nov · ¥47.000", eur: 269, stato: "pagato" },
  { voce: "Hotel Kanazawa, Forza", dettaglio: "15→18 nov · ¥25.746 (col buono Agoda), €147 addebitati", eur: 147, stato: "pagato" },
  { voce: "Hotel Kyoto, Tabist kiki", dettaglio: "18→22 nov · ¥53.907, addebito 14/11/2027", eur: 309, stato: "prenotato" },
  { voce: "Ryokan Kinosaki", dettaglio: "22→24 nov · camere in vendita da lug-ago 2027", eur: 500, stato: "previsto" },
  { voce: "Hotel Osaka, Shinsaibashi Arty Inn", dettaglio: "24→27 nov · ¥19.131, addebito 20/11/2027", eur: 110, stato: "prenotato" },
  { voce: "Volo Turkish Bari → Tokyo, Kansai → Bari", dettaglio: "RD7IZN · FlexFly, 2 bagagli da 23 kg, pagato l'8/12/2026", eur: 1312.76, stato: "pagato" },
];

const COSTI_IN_LOCO = [
  { voce: "Treni e bus tra le città", dettaglio: "Dettaglio tratta per tratta nel tab Logistica", eur: 273, stato: "previsto" },
  { voce: "Trasporti locali", dettaglio: "Suica per metro e bus, Takkyubin per le valigie", eur: 110, stato: "previsto" },
  { voce: "Tasse di soggiorno", dettaglio: "~¥4.100, si pagano in hotel", eur: 25, stato: "previsto" },
  { voce: "eSIM", dettaglio: "20-25 giorni di dati", eur: 20, stato: "previsto" },
];

const TRANSFERS = [
  { g: "G5", tratta: "Tokyo → Nikko → Tokyo", mezzo: "Tobu/JR, A/R", tempo: "2h a tratta", yen: "¥5.800", eur: "~€35", nota: "Gita in giornata, parti alle 7-8" },
  { g: "G7", tratta: "Shinjuku → Matsumoto", mezzo: "LEX Azusa", tempo: "2h40", yen: "¥6.620", eur: "~€40", nota: "Posto riservato consigliato" },
  { g: "G7", tratta: "Matsumoto → Takayama", mezzo: "Bus Alpico/Nohi", tempo: "2h30", yen: "¥4.400", eur: "~€27", nota: "Il treno impiega 5h: prendi il bus. Prenotazione obbligatoria" },
  { g: "G10", tratta: "Takayama → Shirakawago", mezzo: "Bus Nohi", tempo: "50 min", yen: "¥2.600", eur: "~€16", nota: "Prenota su nouhibus.co.jp, si esaurisce" },
  { g: "G10", tratta: "Shirakawago → Kanazawa", mezzo: "Bus Nohi", tempo: "1h15", yen: "¥2.600", eur: "~€16", nota: "Stesso operatore, biglietto combinabile" },
  { g: "G13", tratta: "Kanazawa → Tsuruga → Kyoto", mezzo: "Shinkansen + Thunderbird", tempo: "~2h", yen: "¥6.500-7.710", eur: "~€40-47", nota: "Cambio a Tsuruga. Hokuriku One-way Ticket per stranieri: ¥6.500" },
  { g: "G17", tratta: "Kyoto → Kinosaki Onsen", mezzo: "LEX Kinosaki", tempo: "2h30", yen: "¥5.170-5.770", eur: "~€32-35", nota: "Solo 5 treni al giorno, tutti riservati. Prenota presto" },
  { g: "G19", tratta: "Kinosaki → Osaka", mezzo: "LEX Kounotori", tempo: "2h40", yen: "~¥6.000", eur: "~€37", nota: "Posti riservati" },
  { g: "G20", tratta: "Shinsaibashi → Katsuo-ji → Minoo → Umeda", mezzo: "Midosuji + bus 30 + taxi + Hankyu", tempo: "giornata", yen: "~¥3.000", eur: "~€17", nota: "Bus 30 da Minoh-Kayano solo senza contanti. Taxi tempio-cascata ~¥1.500" },
  { g: "G22", tratta: "Namba → KIX", mezzo: "Nankai Rapi:t", tempo: "35 min", yen: "~¥1.700", eur: "~€10", nota: "Airport Express Nankai senza supplemento: ~¥1.000, 45 min" },
];

const PRENOTAZIONI = [
  { quando: "Fatto", cosa: "Volo Turkish RD7IZN, FlexFly: Bari 5/11 09:30 → Narita 6/11 08:40 (TK1446 + TK50). Kansai sab 27/11 22:45 → Bari dom 28/11 19:15 (TK87 + TK1465, scalo di 13 ore a Istanbul: Touristanbul gratuito). €1.312,76 pagati con Revolut l'8/12/2026. Posto sull'Istanbul → Bari da scegliere quando apre la mappa", urgenza: "bassa" },
  { quando: "Fatto", cosa: "Tokyo: Toshi Center cancellato. Prenotato Vessel Inn Ueno Iriya Station 6→12 novembre, High Floor Single con colazione, ¥84.688 pagati (≈€462, 1.000 punti usati), cancellazione gratuita fino al 4 novembre 2027 alle 23:59 ora giapponese", urgenza: "bassa" },
  { quando: "Fatto", cosa: "Takayama: Hotel Kuretakeso Takayama Ekimae (Agoda), 12→15 novembre, Twin non fumatori con colazione, ¥47.000 (≈€269) pagati, cancellazione gratuita fino al 9 novembre 2027. Check-in 15:00, check-out 10:00, a 190 m dalla stazione e dal terminal bus Nohi", urgenza: "bassa" },
  { quando: "Fatto", cosa: "Kanazawa: Hotel Forza Kanazawa (Agoda), 15→18 novembre, Camera Forza Doppia, ¥25.746 pagati in yen con Revolut (buono Agoda −¥1.254), cancellazione gratuita fino al 14 novembre 2027. Tassa di soggiorno ~€3,45 in hotel. Vicino al mercato di Omicho", urgenza: "bassa" },
  { quando: "Fatto", cosa: "Kyoto: Tabist kiki HOTEL KYOTO Gojo Karasuma (Agoda), 18→22 novembre, Superior Twin 18 m², ¥53.907 (≈€309, coupon app −¥3.693) addebitati il 14 novembre 2027, cancellazione gratuita fino al 15 novembre", urgenza: "bassa" },
  { quando: "Fatto", cosa: "Osaka: Shinsaibashi Arty Inn (Agoda), 24→27 novembre, Semi Doppia non fumatori 13 m², Long Stay senza pulizia giornaliera, sauna. ¥19.131 (≈€110) addebitati il 20 novembre 2027, cancellazione gratuita fino al 23 novembre. Check-in 15:00, check-out 11:00", urgenza: "bassa" },
  { quando: "Fatto", cosa: "Assicurazione: Heymondo Viaggio Premium, 5→27 novembre 2027 (il 28, scalo a Istanbul e volo per Bari, lo copre Revolut Metal: mediche fino a €10 milioni, bagaglio fino a €1.000), stipulata il 29/11/2026, €87,31 pagati con carta di credito, fuori dal budget di €3.500. Assistenza 24h +39 02 2412 8782 (o dall'app Heymondo). Sinistri: sinistri.heymondo@imaitalia.it. Annullamento coperto da Revolut Metal (XCover) fino a €5.000: volo e hotel vanno pagati con Revolut e il piano Metal deve restare attivo fino al rientro", urgenza: "bassa" },
  { quando: "Lug-ago 2027", cosa: "Ryokan a Kinosaki: le camere escono 3-4 mesi prima. Appena aprono, prenota", urgenza: "alta" },
  { quando: "Set-ott 2027", cosa: "Bus Matsumoto→Takayama e bus Nohi per Shirakawago", urgenza: "media" },
  { quando: "Ottobre 2027", cosa: "LEX Kinosaki e Thunderbird (posti riservati)", urgenza: "media" },
  { quando: "Ottobre 2027", cosa: "Tempio Ninja a Kanazawa (prenotazione telefonica)", urgenza: "bassa" },
  { quando: "Prima di partire", cosa: "eSIM", urgenza: "alta" },
];

const TASSE = [
  { luogo: "Tokyo", notti: 6, regola: "Dal 2027 passa al 3% del prezzo camera, esente sotto ¥13.000/persona", stima: "¥0-1.700", nota: "Vessel Inn: notti 7 e 8 esenti; 6, 9, 10 e 11 vicine o sopra soglia (~¥400-500 ciascuna se tassate). Si paga in hotel" },
  { luogo: "Takayama", notti: 3, regola: "In vigore da ottobre 2025, a scaglioni", stima: "~¥600", nota: "Circa ¥200/notte nella fascia media" },
  { luogo: "Kanazawa", notti: 3, regola: "Esente sotto ¥5.000. ¥200 fino a ¥20.000, ¥500 oltre", stima: "~¥600", nota: "In vigore dal 2019" },
  { luogo: "Kyoto", notti: 4, regola: "Nessuna esenzione! ¥200 sotto ¥6.000, ¥400 da ¥6.000 a ¥20.000, ¥1.000 oltre", stima: "~¥1.600", nota: "La più cara del Giappone, riformata a marzo 2026. Paga anche un letto in ostello" },
  { luogo: "Kinosaki", notti: 2, regola: "Hyogo non ha tassa di soggiorno, ma c'è la tassa termale (nyuto-zei)", stima: "~¥300", nota: "~¥150/notte, si paga in tutti gli alloggi con onsen" },
  { luogo: "Osaka", notti: 3, regola: "Esente sotto ¥5.000. ¥200 fino a ¥15.000, ¥400 fino a ¥20.000, ¥500 oltre", stima: "~¥600", nota: "Soglie abbassate da fine 2025" },
];

// Scadenze di prenotazioni e pagamenti: compaiono in cima all'app nei 30 giorni prima.
const SCADENZE = [
  { data: "2027-07-01", testo: "Kinosaki: iniziano a uscire le camere per il 22→24/11, prenota appena disponibili" },
  { data: "2027-10-12", testo: "Aprono le prenotazioni per il 12/11: Azusa Shinjuku → Matsumoto (JR-EAST, alle 10 giapponesi = 3:00 in Italia) e bus Matsumoto → Takayama" },
  { data: "2027-10-15", testo: "Aprono i bus Nohi del 15/11: Takayama → Shirakawago e Shirakawago → Kanazawa (due biglietti separati)" },
  { data: "2027-10-18", testo: "Apre la vendita per il 18/11: Hokuriku One-way Ticket Kanazawa → Kyoto (JR-WEST, alle 10 giapponesi = 3:00 in Italia)" },
  { data: "2027-10-22", testo: "Apre la vendita del LEX Kinosaki del 22/11 (JR-WEST, alle 10 giapponesi = 3:00 in Italia): solo 5 treni al giorno" },
  { data: "2027-10-24", testo: "Apre il Kounotori del 24/11 (JR-WEST, 3:00 in Italia). Alle 17:00 italiane escono i biglietti Shibuya Sky dell'8/11: il tramonto va esaurito in pochi minuti" },
  { data: "2027-11-04", testo: "Vessel Inn Tokyo: ultimo giorno di cancellazione gratuita" },
  { data: "2027-11-09", testo: "Kuretakeso Takayama: ultimo giorno di cancellazione gratuita" },
  { data: "2027-11-14", testo: "Tabist kiki Kyoto: addebito di ¥53.907 (~€309) su Revolut" },
  { data: "2027-11-14", testo: "Hotel Forza Kanazawa: ultimo giorno di cancellazione gratuita" },
  { data: "2027-11-15", testo: "Tabist kiki Kyoto: ultimo giorno di cancellazione gratuita" },
  { data: "2027-11-20", testo: "Arty Inn Osaka: addebito di ¥19.131 (~€110) su Revolut" },
  { data: "2027-11-23", testo: "Arty Inn Osaka: ultimo giorno di cancellazione gratuita" },
];

// Giorni da oggi a una data ISO (negativo se passata), contati sulle date locali.
export function giorniA(iso, oggi = new Date()) {
  const [y, m, d] = iso.split("-").map(Number);
  return Math.round((new Date(y, m - 1, d) - new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate())) / 86400000);
}

const quando = g => (g === 0 ? "oggi" : g === 1 ? "domani" : g > 0 ? `tra ${g} giorni` : `${-g} giorni fa`);
const dataIt = iso => new Date(iso + "T12:00").toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" });

function AvvisiScadenze() {
  const vicine = SCADENZE.filter(s => { const g = giorniA(s.data); return g >= 0 && g <= 30; });
  if (!vicine.length) return null;
  return (
    <div role="alert" className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
      <h2 className="text-sm font-bold text-red-800 mb-2">Scadenze in arrivo</h2>
      {vicine.map(s => (
        <div key={s.data + s.testo} className="text-sm text-red-900 py-1">
          <span className="font-semibold">{quando(giorniA(s.data))}</span> ({dataIt(s.data)}) · {s.testo}
        </div>
      ))}
    </div>
  );
}

function ElencoScadenze() {
  return (
    <div className="bg-white rounded-[20px] p-5">
      <h2 className="text-lg font-bold text-amber-900 mb-1">Scadenze</h2>
      <p className="text-xs text-gray-500 mb-3">Nei 30 giorni prima compaiono anche in cima all'app.</p>
      {SCADENZE.map(s => {
        const g = giorniA(s.data);
        return (
          <div key={s.data + s.testo} className={`flex gap-3 py-2 border-b border-amber-50 ${g < 0 ? "opacity-40" : ""}`}>
            <div className="w-24 flex-shrink-0">
              <div className="text-sm font-medium text-gray-800">{dataIt(s.data)}</div>
              <div className={`text-xs ${g >= 0 && g <= 30 ? "text-red-600 font-semibold" : "text-gray-400"}`}>{quando(g)}</div>
            </div>
            <div className="text-sm text-gray-700">{s.testo}</div>
          </div>
        );
      })}
    </div>
  );
}

const STATI = {
  pagato: { label: "Pagato", cls: "bg-green-100 text-green-800" },
  prenotato: { label: "Prenotato", cls: "bg-blue-100 text-blue-800" },
  previsto: { label: "Previsto", cls: "bg-amber-100 text-amber-800" },
};

function TabellaCosti({ titolo, sottotitolo, righe, budget }) {
  const somma = stato => righe.filter(r => !stato || r.stato === stato).reduce((t, r) => t + r.eur, 0);
  const totale = somma();
  return (
    <div className="bg-white rounded-[20px] p-5">
      <h2 className="text-lg font-bold text-amber-900 mb-1">{titolo}</h2>
      <p className="text-xs text-gray-500 mb-3">{sottotitolo}</p>
      {righe.map(r => (
        <div key={r.voce} className="flex items-start gap-3 py-2 border-b border-amber-50">
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-800">{r.voce}</div>
            <div className="text-xs text-gray-500">{r.dettaglio}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-800 whitespace-nowrap">{r.stato === "previsto" ? "~" : ""}€{r.eur.toLocaleString("it-IT")}</div>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${STATI[r.stato].cls}`}>{STATI[r.stato].label}</span>
          </div>
        </div>
      ))}
      <div className="mt-3 space-y-1 text-sm">
        {Object.keys(STATI).map(k => somma(k) > 0 && (
          <div key={k} className="flex justify-between text-gray-600"><span>{STATI[k].label}</span><span>€{somma(k).toLocaleString("it-IT")}</span></div>
        ))}
        <div className="flex justify-between font-bold text-amber-900 border-t-2 border-amber-300 pt-1">
          <span>Totale</span><span>€{totale.toLocaleString("it-IT")}</span>
        </div>
        {budget && (
          <div className={`text-xs ${budget >= totale ? "text-green-700" : "text-orange-600"}`}>
            Budget €{budget.toLocaleString("it-IT")}: {budget >= totale ? `margine di €${(budget - totale).toLocaleString("it-IT")}` : `sfori di €${(totale - budget).toLocaleString("it-IT")}`}
          </div>
        )}
      </div>
    </div>
  );
}

function BudgetSection() {
  return (
    <div className="space-y-4">
      <ElencoScadenze />
      <TabellaCosti titolo="Prenotazioni e volo" budget={3500}
        sottotitolo="Quello che si prenota da casa, pagato con Revolut. Gli importi in yen sono convertiti al cambio dell'addebito o stimati."
        righe={COSTI_PRENOTAZIONI} />
      <TabellaCosti titolo="Da pagare in loco"
        sottotitolo="Spostamenti e tasse pagati con i contanti portati in viaggio (€1.500, insieme a cibo, shopping e ingressi)."
        righe={COSTI_IN_LOCO} />
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 text-xs text-blue-800">
        <strong>Fuori budget:</strong> assicurazione Heymondo Premium, €87,31 pagati con carta di credito. Cibo, shopping, musei e templi li segni nel tab Spese.
      </div>
    </div>
  );
}

function LogisticsSection() {
  const totale = 32 + 40 + 27 + 16 + 16 + 44 + 17 + 34 + 37 + 10;
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-[20px] p-5">
        <h2 className="text-lg font-bold text-amber-900 mb-3">Come non perdersi nelle stazioni</h2>
        <div className="space-y-3">
          {GUIDA_STAZIONI.map(g => (
            <div key={g.titolo}>
              <h3 className="text-sm font-semibold text-red-700">{g.titolo}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{g.testo}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">Mezzi e uscite giorno per giorno sono nella scheda Itinerario, sotto ogni giornata.</p>
      </div>
      <div className="bg-white rounded-[20px] p-5">
        <h2 className="text-lg font-bold text-amber-900 mb-1">Trasferimenti: tempi e costi</h2>
        <p className="text-xs text-gray-500 mb-4">Tariffe indicative in classe ordinaria. Verifica su JR West Route Finder prima di prenotare: i prezzi cambiano.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr className="border-b-2 border-amber-300">
              <th className="text-left py-2 pr-2 text-amber-900">Gg</th>
              <th className="text-left py-2 pr-2 text-amber-900">Tratta</th>
              <th className="text-right py-2 px-2 text-amber-900">Tempo</th>
              <th className="text-right py-2 px-2 text-amber-900">Costo</th>
            </tr></thead>
            <tbody>
              {TRANSFERS.map((t, i) => (
                <tr key={i} className="border-b border-amber-100 align-top">
                  <td className="py-2 pr-2 text-xs text-gray-400 whitespace-nowrap">{t.g}</td>
                  <td className="py-2 pr-2">
                    <div className="font-medium text-gray-800">{t.tratta}</div>
                    <div className="text-xs text-gray-500">{t.mezzo}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{t.nota}</div>
                  </td>
                  <td className="py-2 px-2 text-right text-gray-700 whitespace-nowrap">{t.tempo}</td>
                  <td className="py-2 px-2 text-right whitespace-nowrap">
                    <div className="text-gray-800 font-medium">{t.eur}</div>
                    <div className="text-xs text-gray-400">{t.yen}</div>
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-amber-400 font-bold">
                <td colSpan={2} className="py-2 pr-2 text-amber-900">TOTALE TRASFERIMENTI</td>
                <td className="py-2 px-2 text-right text-amber-800 whitespace-nowrap">~16h</td>
                <td className="py-2 px-2 text-right text-amber-800 whitespace-nowrap">~€{totale}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 bg-green-50 rounded-lg p-3 border border-green-100 text-xs text-green-800">
          <strong>Niente JR Pass:</strong> con questo itinerario i biglietti singoli costano molto meno del pass, che dopo l'aumento del 2023 conviene solo a chi fa tratte lunghe e frequenti. Usa smart-EX per gli Shinkansen e la Suica per i treni locali.
        </div>
      </div>
      <div className="bg-white rounded-[20px] p-5">
        <h2 className="text-lg font-bold text-amber-900 mb-1">Tasse di soggiorno</h2>
        <p className="text-xs text-gray-500 mb-4">Per persona, per notte, calcolate sul solo prezzo della camera (esclusi pasti e IVA). Si pagano in loco al check-in o check-out, non sono incluse nelle prenotazioni online.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr className="border-b-2 border-amber-300">
              <th className="text-left py-2 pr-2 text-amber-900">Città</th>
              <th className="text-center py-2 px-2 text-amber-900">Notti</th>
              <th className="text-left py-2 px-2 text-amber-900">Regola</th>
              <th className="text-right py-2 pl-2 text-amber-900">Stima</th>
            </tr></thead>
            <tbody>
              {TASSE.map((t, i) => (
                <tr key={i} className="border-b border-amber-100 align-top">
                  <td className="py-2 pr-2 font-medium text-gray-800 whitespace-nowrap">{t.luogo}</td>
                  <td className="py-2 px-2 text-center text-gray-500">{t.notti}</td>
                  <td className="py-2 px-2 text-gray-600 text-xs">
                    {t.regola}
                    <div className="text-gray-400 mt-0.5">{t.nota}</div>
                  </td>
                  <td className="py-2 pl-2 text-right font-medium text-gray-800 whitespace-nowrap">{t.stima}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-amber-400 font-bold">
                <td className="py-2 pr-2 text-amber-900">TOTALE</td>
                <td className="py-2 px-2 text-center text-amber-800">21</td>
                <td className="py-2 px-2 text-xs text-gray-500 font-normal">+ tassa d'uscita ¥3.000, di norma già nel biglietto aereo</td>
                <td className="py-2 pl-2 text-right text-amber-800 whitespace-nowrap">~¥4.100</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 bg-amber-50 rounded-lg p-3 border border-amber-100 text-xs text-amber-900">
          <strong>Da sapere:</strong> tieni contanti da parte, perché i ryokan piccoli spesso accettano solo cash per la voce tassa. Nel 2026 le tasse di soggiorno erano attive in una diciassettina di località e altre sono in arrivo: ricontrolla qualche mese prima di partire.
        </div>
      </div>
      <div className="bg-white rounded-[20px] p-5">
        <h2 className="text-lg font-bold text-amber-900 mb-3">Scaletta prenotazioni</h2>
        <div className="space-y-2">
          {PRENOTAZIONI.map((p, i) => (
            <div key={i} className="flex gap-3 items-start border-b border-amber-50 pb-2">
              <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
                p.urgenza === "alta" ? "bg-red-100 text-red-700"
                : p.urgenza === "media" ? "bg-amber-100 text-amber-700"
                : "bg-gray-100 text-gray-600"}`}>{p.quando}</span>
              <span className="text-sm text-gray-700">{p.cosa}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TipsSection() {
  const tips = [
    { icon: "📅", title: "Perché queste date",
      text: "Da sabato 6 a sabato 27 novembre usi 15 giorni di ferie (i weekend non contano) per 22 giorni in Giappone. Kyoto cade dal 18 al 22 novembre, in pieno picco del koyo, e Nikko il 10 novembre, quando i templi sono al massimo. Rientri a Bari domenica 28 in serata." },
    { icon: "🍂", title: "Foliage lungo il percorso",
      text: "Il fronte del koyo scende da nord a sud e tu lo segui. Nikko città: picco 5-12 novembre. Takayama e le Alpi: prima metà di novembre. Kanazawa: metà-fine novembre. Kyoto: 15-30 novembre. Kinosaki: fine novembre. Le date oscillano di circa una settimana e negli ultimi anni tendono a slittare in avanti, cosa che con queste date ti aiuta." },
    { icon: "🎫", title: "Biglietti treno",
      text: "Registrati prima di partire su JR-WEST ONLINE TRAIN RESERVATION (Thunderbird, Kinosaki, Kounotori e l'Hokuriku One-way Ticket) e su JR-EAST Train Reservation (Azusa). smart-EX non serve: copre solo Tokaido e Sanyo Shinkansen, che non usi. I bus (Matsumoto→Takayama e Nohi per Shirakawago) vanno prenotati a parte e si esauriscono. Per Kanazawa→Kyoto prendi l'Hokuriku One-way Ticket, riservato agli stranieri." },
    { icon: "🏨", title: "Alloggi",
      text: "Tutti gli hotel sono prenotati tranne Kinosaki. Quando confronti i prezzi, paga sempre in yen e mai con la conversione in euro o dollari di Agoda: su Forza la differenza è stata di circa €33. A Kinosaki il ryokan con cena e colazione in stagione granchio va da ¥21.000 (kaiseki senza granchio) a ¥44.000 (menù interamente a base di granchio) a persona." },
    { icon: "🧾", title: "Tasse di soggiorno",
      text: "Quasi tutte le tue tappe hanno una tassa di soggiorno per persona e per notte, che paghi in loco e che non compare nelle prenotazioni online. Sul tuo itinerario sono circa ¥4.100 in totale (~€25), di cui metà solo a Kyoto, che è l'unica città senza soglia di esenzione: paghi anche in ostello. Si calcola sul solo prezzo della camera, quindi a Kinosaki la parte di cena e colazione non conta. Dettaglio completo nel tab Logistica." },
    { icon: "🛡️", title: "Assicurazioni",
      text: "In Giappone la sanità per stranieri è privata e cara: un ricovero di una settimana può superare i €15.000. Hai Heymondo Premium (spese mediche illimitate, bagaglio €4.000): l'assistenza si chiama al +39 02 2412 8782 o dall'app. L'annullamento è coperto da Revolut Metal fino a €5.000, a patto che volo e hotel siano pagati con Revolut." },
    { icon: "📱", title: "Connettività",
      text: "eSIM comprata prima di partire (Ubigi, Airalo): €15-25 per 20-25 giorni. Serve per Google Maps, le app dei treni, le traduzioni e per cercare ristoranti. Il WiFi pubblico giapponese è scarso e spesso richiede registrazione." },
    { icon: "💴", title: "Contanti",
      text: "Molti posti accettano solo contanti, soprattutto a Takayama, Shirakawago, Kinosaki e nei templi. ATM internazionali ai 7-Eleven ovunque. Tieni sempre ¥10.000-20.000 addosso e usa una carta senza commissioni sui prelievi." },
    { icon: "🧳", title: "Bagagli",
      text: "Takkyubin (Yamato Transport) sposta la valigia da hotel a hotel per €12-15, consegna il giorno dopo. Usalo per Tokyo→Kanazawa (a Takayama vai con lo zaino), Kanazawa→Kyoto e Kyoto→Osaka (così a Kinosaki arrivi solo con lo zaino). Coin locker in tutte le stazioni (€3-5) per le gite in giornata." },
    { icon: "🎒", title: "Cosa mettere in valigia",
      text: "Novembre: 8-17°C in pianura, sotto i 5°C la sera a Takayama e Kanazawa. Vestiti a strati, giacca calda, scarpe già rodate (farai 15-25.000 passi al giorno). Ombrello pieghevole, adattatore tipo A, un asciugamano piccolo per gli onsen." },
  ];
  return (
    <div className="space-y-4">
    <NumeriUtili />
    <ManholeCard />
    <div className="bg-white rounded-[20px] p-5">
      <h2 className="text-lg font-bold text-amber-900 mb-4">Consigli pratici</h2>
      <div className="space-y-4">
        {tips.map((t, i) => (
          <div key={i}>
            <h3 className="font-semibold text-red-700 mb-1">{t.icon} {t.title}</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

const CHECKLIST = [
  { group: "Da prenotare", items: [
    "Volo Turkish multi-città Bari → Tokyo 5/11, Kansai → Bari 27/11 (pagare con Revolut)",
    "Heymondo: conferma scritta che il recesso della HEY2682772 è annullato",
    "Ryokan a Kinosaki 22→24/11 (budget €500)",
    "Bus Matsumoto → Takayama (12/11)",
    "Bus Nohi Takayama → Shirakawago → Kanazawa (15/11)",
    "Thunderbird Tsuruga → Kyoto (18/11)",
    "LEX Kinosaki (22/11) e Kounotori (24/11)",
    "Shibuya Sky, slot del tramonto (8/11)",
    "teamLab Borderless (9/11)",
    "Tempio Ninja a Kanazawa, per telefono (17/11)",
  ]},
  { group: "Prima di partire", items: [
    "Passaporto valido",
    "Visit Japan Web compilato",
    "eSIM comprata e installata",
    "Account JR-WEST e JR-EAST per i treni registrati",
    "Messaggio all'Hotel Forza (Agoda): la valigia arriva col Takkyubin da Tokyo prima del check-in del 15/11",
    "Messaggio al Tabist kiki e all'Arty Inn (Agoda): arriva una valigia col Takkyubin il giorno del check-in",
    "App Heymondo installata",
    "Suica controllata (eventuale riattivazione)",
    "Piano Revolut Metal attivo",
    "Contanti: ¥20.000 da avere subito",
  ]},
  { group: "Valigia", items: [
    "Adattatore presa tipo A",
    "Giacca calda e vestiti a strati",
    "Scarpe già rodate",
    "Ombrello pieghevole",
    "Asciugamano piccolo per gli onsen",
    "Zaino per le gite e il Takkyubin",
    "Powerbank e cavi",
    "Farmaci personali",
    "Sacchetto per i rifiuti (in strada non ci sono cestini)",
  ]},
];

function ChecklistSection() {
  const [done, setDone] = useStored("gp-check-done", {});
  const [custom, setCustom] = useStored("gp-check-custom", []);
  const [text, setText] = useState("");
  const groups = [...CHECKLIST, { group: "Aggiunte da te", items: custom }];
  const all = groups.flatMap(g => g.items);
  const count = all.filter(t => done[t]).length;
  const toggle = t => setDone({ ...done, [t]: !done[t] });
  const add = e => {
    e.preventDefault();
    const t = text.trim();
    if (t && !all.includes(t)) setCustom([...custom, t]);
    setText("");
  };
  const remove = t => { setCustom(custom.filter(c => c !== t)); const { [t]: _, ...rest } = done; setDone(rest); };

  return (
    <div className="bg-white rounded-[20px] p-5">
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="text-lg font-bold text-amber-900">Checklist</h2>
        <span className="text-sm text-gray-500">{count}/{all.length}</span>
      </div>
      <div className="h-2 bg-amber-100 rounded-full overflow-hidden mb-4">
        <div className="h-full bg-green-600 transition-all" style={{ width: `${all.length ? (count / all.length) * 100 : 0}%` }} />
      </div>
      {groups.filter(g => g.items.length).map(g => (
        <div key={g.group} className="mb-4">
          <h3 className="text-sm font-semibold text-red-700 mb-1">{g.group}</h3>
          {g.items.map(t => (
            <div key={t} className="flex items-start gap-3 py-1.5 border-b border-amber-50">
              <label className="flex items-start gap-3 flex-1 cursor-pointer">
                <input type="checkbox" checked={!!done[t]} onChange={() => toggle(t)} className="mt-0.5 h-5 w-5 accent-green-600 flex-shrink-0" />
                <span className={`text-sm ${done[t] ? "line-through text-gray-400" : "text-gray-700"}`}>{t}</span>
              </label>
              {custom.includes(t) && (
                <button onClick={() => remove(t)} aria-label={`Elimina ${t}`} className="text-gray-400 hover:text-red-600 px-1">✕</button>
              )}
            </div>
          ))}
        </div>
      ))}
      <form onSubmit={add} className="flex gap-2">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Aggiungi una voce…"
          className="flex-1 min-w-0 border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300" />
        <button className="bg-red-600 text-white rounded-lg px-4 text-sm font-medium">Aggiungi</button>
      </form>
    </div>
  );
}

// Ultimo treno: orari indicativi, quelli veri li dà Maps (in Indicazioni, "Ora di partenza" → "Ultimo").
const RIENTRO = {
  Tokyo: "Gli ultimi treni partono tra mezzanotte e l'una circa, dipende dalla linea. Dopo le 23 apri il pulsante qui sotto e in Maps scegli \"Ultimo\" negli orari di partenza.",
  Kyoto: "La metro Karasuma chiude intorno alle 23:30. Da Gion e Shijo all'hotel sono comunque 20-25 minuti a piedi.",
  Osaka: "Da Dotonbori e Namba all'hotel si va a piedi in 5-10 minuti: nessun problema di orari.",
  Kanazawa: "Dalla stazione e da Omicho all'hotel si va a piedi. I bus della sera passano di rado: dopo cena controlla l'ultimo prima di allontanarti.",
  Takayama: "Il centro è tutto a piedi: dall'hotel a Sanmachi sono 10 minuti.",
};

const CATEGORIE = ["🍜 Cibo", "🚃 Trasporti", "⛩️ Ingressi", "🛍️ Shopping", "🏨 Alloggio e tasse", "📦 Altro"];
const BUDGET_IN_LOCO = 1500;

function todayISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function ExpensesSection() {
  const [spese, setSpese] = useStored("gp-spese", []);
  const { cambio, info, aggiorna, impostaManuale } = useCambio();
  const [form, setForm] = useState({ importo: "", valuta: "JPY", categoria: CATEGORIE[0], nota: "", data: todayISO() });
  const eur = s => (s.valuta === "EUR" ? s.importo : s.importo / cambio);
  const fmtE = n => `€${n.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const fmtY = n => `¥${Math.round(n).toLocaleString("it-IT")}`;
  const totale = spese.reduce((t, s) => t + eur(s), 0);
  const giorni = new Set(spese.map(s => s.data)).size;

  const add = e => {
    e.preventDefault();
    const importo = parseFloat(String(form.importo).replace(",", "."));
    if (!(importo > 0)) return;
    setSpese([{ ...form, importo, id: Date.now() }, ...spese]);
    setForm({ ...form, importo: "", nota: "" });
  };
  const remove = id => { if (confirm("Eliminare questa spesa?")) setSpese(spese.filter(s => s.id !== id)); };
  const esporta = () => {
    const righe = [["data", "categoria", "importo", "valuta", "euro", "nota"],
      ...spese.map(s => [s.data, s.categoria.replace(/^\S+\s/, ""), s.importo, s.valuta, eur(s).toFixed(2), `"${(s.nota || "").replace(/"/g, '""')}"`])];
    const url = URL.createObjectURL(new Blob(["﻿" + righe.map(r => r.join(";")).join("\n")], { type: "text/csv" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "spese-giappone.csv" });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <Convertitore cambio={cambio} info={info} aggiorna={aggiorna} />
      <form onSubmit={add} className="bg-white rounded-[20px] p-5 space-y-3">
        <h2 className="text-lg font-bold text-amber-900">Nuova spesa</h2>
        <div className="flex gap-2">
          <input inputMode="decimal" value={form.importo} onChange={e => setForm({ ...form, importo: e.target.value })}
            placeholder="Importo" aria-label="Importo"
            className="flex-1 min-w-0 border border-amber-200 rounded-lg px-3 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-red-300" />
          <div className="flex rounded-lg border border-amber-200 overflow-hidden">
            {["JPY", "EUR"].map(v => (
              <button type="button" key={v} onClick={() => setForm({ ...form, valuta: v })}
                className={`px-4 text-lg ${form.valuta === v ? "bg-red-600 text-white" : "bg-white text-gray-600"}`}>
                {v === "JPY" ? "¥" : "€"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIE.map(c => (
            <button type="button" key={c} onClick={() => setForm({ ...form, categoria: c })}
              className={`text-xs px-2.5 py-1.5 rounded-full border ${form.categoria === c ? "bg-red-600 text-white border-red-600" : "bg-white text-gray-700 border-amber-200"}`}>
              {c.replace(/^\S+\s/, "")}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={form.nota} onChange={e => setForm({ ...form, nota: e.target.value })} placeholder="Nota (facoltativa)" aria-label="Nota"
            className="flex-1 min-w-0 border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300" />
          <input type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} aria-label="Data"
            className="border border-amber-200 rounded-lg px-2 py-2 text-sm" />
        </div>
        <button className="w-full bg-red-600 text-white rounded-lg py-2.5 font-medium">Aggiungi spesa</button>
      </form>

      <div className="bg-blue-900 text-amber-50 rounded-[20px] p-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[13px] font-semibold tracking-wider uppercase text-blue-200 m-0">Speso finora</h2>
          <label className="text-xs text-blue-200 flex items-center gap-1">
            1 € = ¥
            <input inputMode="decimal" value={cambio} onChange={e => impostaManuale(parseFloat(e.target.value.replace(",", ".")) || 1)}
              aria-label="Cambio euro-yen" className="w-16 border border-blue-600 bg-blue-800 text-amber-50 rounded px-1 py-0.5 text-right" />
          </label>
        </div>
        <div className="text-[40px] leading-tight font-bold font-display mt-2">{fmtE(totale)}</div>
        <div className="text-xs text-blue-200">{fmtY(totale * cambio)} · {giorni ? `media ${fmtE(totale / giorni)} al giorno` : "nessuna spesa ancora"}</div>
        <div className="h-2 bg-blue-600 rounded-full overflow-hidden mt-3">
          <div className={`h-full rounded-full ${totale > BUDGET_IN_LOCO ? "bg-orange-400" : "bg-red-200"}`} style={{ width: `${Math.min(100, (totale / BUDGET_IN_LOCO) * 100)}%` }} />
        </div>
        <div className="text-xs text-blue-200 mt-1">
          {totale <= BUDGET_IN_LOCO ? `Restano ${fmtE(BUDGET_IN_LOCO - totale)} dei €${BUDGET_IN_LOCO} portati per il viaggio` : `Sforato di ${fmtE(totale - BUDGET_IN_LOCO)}`}
        </div>
        <div className="mt-4 space-y-1">
          {CATEGORIE.map(c => {
            const t = spese.filter(s => s.categoria === c).reduce((x, s) => x + eur(s), 0);
            return t > 0 && (
              <div key={c} className="flex justify-between text-sm"><span className="text-blue-200">{c.replace(/^\S+\s/, "")}</span><span className="font-medium">{fmtE(t)}</span></div>
            );
          })}
        </div>
      </div>

      {spese.length > 0 && (
        <div className="bg-white rounded-[20px] p-5">
          <div className="flex items-baseline justify-between mb-2">
            <h2 className="text-lg font-bold text-amber-900">Elenco</h2>
            <button onClick={esporta} className="text-xs text-red-700 underline">Esporta CSV</button>
          </div>
          {spese.map(s => (
            <div key={s.id} className="flex items-center gap-2 py-2 border-b border-amber-50">
              <div className="flex-1 min-w-0">
                <div className="text-sm text-gray-800 truncate">{s.categoria.replace(/^\S+\s/, "")}{s.nota ? ` · ${s.nota}` : ""}</div>
                <div className="text-xs text-gray-400">{new Date(s.data + "T12:00").toLocaleDateString("it-IT", { day: "numeric", month: "short" })}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-800">{s.valuta === "JPY" ? fmtY(s.importo) : fmtE(s.importo)}</div>
                {s.valuta === "JPY" && <div className="text-xs text-gray-400">{fmtE(eur(s))}</div>}
              </div>
              <button onClick={() => remove(s.id)} aria-label="Elimina spesa" className="text-gray-400 hover:text-red-600 px-1">✕</button>
            </div>
          ))}
          <p className="text-xs text-gray-400 mt-3">Le spese restano salvate solo su questo telefono: ogni tanto esporta il CSV come copia di sicurezza.</p>
        </div>
      )}
    </div>
  );
}

export default function JapanItinerary() {
  const todayIdx = tripDayIndex(new Date());
  const inTrip = todayIdx >= 0 && todayIdx < DAYS.length;
  const [activeDay, setActiveDay] = useState(inTrip ? todayIdx : 0);
  const [activeTab, setActiveTab] = useStored("gp-tab", "itinerario");
  useEffect(() => { if (inTrip) setActiveTab("itinerario"); }, []);
  const current = DAYS[activeDay];
  const D = DETTAGLI[current.day];
  const hotel = hotelDelGiorno(current.day);
  const isoGiorno = todayISO(new Date(2027, 10, 6 + activeDay));
  const domani = DAYS[todayIdx + 1];
  useEffect(() => {
    try { document.getElementById("day-" + activeDay)?.scrollIntoView({ inline: "center", block: "nearest" }); } catch {}
  }, [activeDay, activeTab]);
  const label = "text-[13px] font-semibold tracking-wider uppercase text-amber-700";
  const card = "bg-white rounded-[20px] p-[18px]";

  return (
    <div className="min-h-screen pb-28">
      <header className="sticky top-0 z-10 bg-amber-50/95 backdrop-blur px-4 pt-4 pb-3">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center gap-2">
            <div className="text-[13px] font-semibold tracking-wider text-amber-700">GIAPPONE · NOV 2027</div>
            {todayIdx < 0 && (
              <div className="text-[13px] font-semibold text-red-600 bg-red-100 px-2.5 py-1.5 rounded-full">Mancano {-todayIdx} giorni</div>
            )}
            {inTrip && (
              <button onClick={() => { setActiveTab("itinerario"); setActiveDay(todayIdx); }}
                className="text-[13px] font-semibold text-white bg-red-600 px-3 py-1.5 rounded-full min-h-[32px]">
                Oggi: giorno {todayIdx + 1}
              </button>
            )}
          </div>
          {activeTab === "itinerario" && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 mt-3" role="tablist" aria-label="Giorni del viaggio">
              {DAYS.map((d, i) => {
                const [wd, n] = d.data.split(" ");
                const on = i === activeDay;
                return (
                  <button key={i} id={"day-" + i} role="tab" aria-selected={on} onClick={() => setActiveDay(i)}
                    aria-label={`Giorno ${d.day}, ${d.data}, ${d.city}`}
                    className={`relative flex-none w-[52px] h-[62px] rounded-2xl flex flex-col items-center justify-center gap-0.5 ${
                      on ? "bg-red-600 text-white" : "bg-white text-amber-900 border border-amber-200"}`}>
                    <span className="text-[11px] font-semibold uppercase opacity-80">{wd}</span>
                    <span className="text-xl font-bold font-display leading-none">{n}</span>
                    {i === todayIdx && <span className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${on ? "bg-white" : "bg-red-600"}`} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4">
        <AvvisiScadenze />
        {domani && activeTab === "itinerario" && (
          <section className="mt-3 bg-white rounded-[20px] p-[18px] border-l-4 border-red-600">
            <h2 className={`${label} m-0 mb-1`}>Domani · {domani.data}</h2>
            <p className="m-0 text-[15px] font-semibold">{domani.title}</p>
            {DETTAGLI[domani.day]?.orario[0] && (
              <p className="m-0 mt-1 text-[15px]">Si parte alle {DETTAGLI[domani.day].orario[0][0]}: {DETTAGLI[domani.day].orario[0][1]}</p>
            )}
            {hotelDelGiorno(domani.day) !== hotelDelGiorno(domani.day - 1) && (
              <p className="m-0 mt-1 text-[15px] text-red-700 font-medium">Cambio hotel: prepara la valigia stasera.</p>
            )}
          </section>
        )}
        <div className="mt-3">
          {activeTab === "itinerario" && (
            <div className="space-y-4">
              <section>
                <div className="text-[13px] font-semibold text-amber-700">
                  Giorno {current.day} · {current.data} · {current.city}{activeDay === todayIdx ? " · oggi" : ""}
                </div>
                <h1 className="m-0 mt-1 text-[28px] leading-tight font-bold">{current.title}</h1>
                {hotel && (
                  <a href={maps(hotel[2])} target="_blank" rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-white border border-amber-200 text-[13px] font-semibold text-amber-900">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B3261E" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 21V8l9-5 9 5v13" /><path d="M9 21v-6h6v6" /></svg>
                    {hotel[1]}
                  </a>
                )}
                {hotel?.[3] && (
                  <a href={`tel:${telJP(hotel[3])}`} className="mt-3 ml-2 inline-flex items-center min-h-[36px] px-3 rounded-full bg-white border border-amber-200 text-[13px] font-semibold text-red-700">Chiama</a>
                )}
              </section>

              <Meteo city={current.city} iso={isoGiorno} />

              {D && (
                <section className={card}>
                  <h2 className={`${label} m-0 mb-3`}>Ora per ora</h2>
                  <ol className="m-0 p-0 list-none">
                    {D.orario.map(([ora, cosa], i) => (
                      <li key={ora + cosa} className="grid grid-cols-[48px_14px_minmax(0,1fr)] gap-x-2.5">
                        <span className="text-sm font-semibold pt-px">{ora}</span>
                        <span className="flex flex-col items-center" aria-hidden="true">
                          <span className="w-2.5 h-2.5 mt-[5px] rounded-full bg-white ring-[3px] ring-red-600" />
                          {i < D.orario.length - 1 && <span className="flex-1 w-0.5 bg-amber-100 mt-1" />}
                        </span>
                        <span className="pb-4 text-[15px] leading-snug font-medium">{cosa}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <Biglietti day={current.day} />

              {D && (
                <section className={card}>
                  <h2 className={`${label} m-0 mb-2`}>Come muoversi</h2>
                  <ul className="m-0 pl-4 list-disc space-y-1.5 text-[15px] leading-relaxed">
                    {D.metro.map(t => <li key={t}>{t}</li>)}
                  </ul>
                </section>
              )}

              {D && (
                <section className="bg-blue-900 text-amber-50 rounded-[20px] p-[18px]">
                  <h2 className="text-[13px] font-semibold tracking-wider uppercase text-blue-200 m-0 mb-2">In stazione</h2>
                  <ul className="m-0 pl-4 list-disc space-y-1.5 text-[15px] leading-relaxed">
                    {D.stazioni.map(t => <li key={t}>{t}</li>)}
                  </ul>
                </section>
              )}

              {D && (
                <section>
                  <h2 className={`${label} m-0 mb-2.5`}>Su Google Maps</h2>
                  <div className="flex flex-wrap gap-2">
                    {D.luoghi.map(q => (
                      <a key={q} href={maps(q)} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-white border border-amber-200 text-sm font-medium text-amber-900">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B3261E" strokeWidth="2.2" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
                        {q}
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {hotel?.[3] && (
                <section className={card}>
                  <h2 className={`${label} m-0 mb-2`}>Rientro in hotel</h2>
                  {RIENTRO[current.city] && <p className="m-0 mb-3 text-[15px] leading-relaxed">{RIENTRO[current.city]}</p>}
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hotel[2])}&travelmode=transit`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-red-600 text-white text-[15px] font-semibold">Portami in hotel con i mezzi</a>
                </section>
              )}

              <section className={card}>
                <h2 className={`${label} m-0 mb-2`}>Programma</h2>
                <p className="m-0 text-[15px] leading-relaxed">{current.description}</p>
              </section>
              <section className="bg-red-50 rounded-[20px] p-[18px]">
                <h2 className="text-[13px] font-semibold tracking-wider uppercase text-red-700 m-0 mb-2">Da sapere</h2>
                <p className="m-0 text-[15px] leading-relaxed">{current.tips}</p>
              </section>
              <section className={card}>
                <h2 className={`${label} m-0 mb-2`}>Costi</h2>
                <p className="m-0 text-[15px] leading-relaxed">{current.budget}</p>
              </section>
            </div>
          )}
          {activeTab === "logistica" && <LogisticsSection />}
          {activeTab === "cibo" && <Cibo vaiAlGiorno={g => { setActiveDay(g - 1); setActiveTab("itinerario"); window.scrollTo(0, 0); }} />}
          {activeTab === "budget" && <BudgetSection />}
          {activeTab === "consigli" && <TipsSection />}
          {activeTab === "checklist" && <ChecklistSection />}
          {activeTab === "spese" && <ExpensesSection />}
        </div>
      </main>

      <nav aria-label="Sezioni" className="fixed bottom-0 inset-x-0 z-10 bg-white border-t border-amber-200" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="max-w-2xl mx-auto grid grid-cols-7 px-1 pt-2 pb-3">
          {TABS.map(([id, nome, icona]) => {
            const on = activeTab === id;
            return (
              <button key={id} onClick={() => { setActiveTab(id); window.scrollTo(0, 0); }} aria-current={on ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[52px] text-[11px] font-semibold ${on ? "text-red-600" : "text-amber-700"}`}>
                <span className={`w-12 h-7 rounded-full flex items-center justify-center ${on ? "bg-red-100" : ""}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icona} /></svg>
                </span>
                {nome}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

const TABS = [
  ["itinerario", "Giorni", "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4"],
  ["logistica", "Mezzi", "M6 4h12v11H6zM6 10h12M8 19l-2 2M16 19l2 2M9 15h.01M15 15h.01"],
  ["cibo", "Cibo", "M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 3c-2 1-3 4-3 7h3zM17 10v11"],
  ["budget", "Budget", "M3 7h18v12H3zM16 13h2M3 7l4-4h10l4 4"],
  ["consigli", "Info", "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 11v5M12 8h.01"],
  ["spese", "Spese", "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"],
  ["checklist", "Lista", "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"],
];
