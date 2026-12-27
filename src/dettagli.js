// Dettagli giorno per giorno: orari indicativi, mezzi da prendere e come orientarsi nelle stazioni.
// Chiave = numero del giorno in DAYS.
export const DETTAGLI = {
  1: {
    luoghi: ["Narita Airport Terminal 1", "Keisei Ueno Station", "Iriya Station Tokyo", "Uguisudani Station", "Yanaka Ginza", "Yanaka Cemetery"],
    orario: [
      ["08:40", "Atterraggio a Narita (volo TK50). Immigrazione e ritiro bagagli: conta un'ora."],
      ["09:45", "Prima di uscire dall'aeroporto: contanti al bancomat 7-Eleven e controllo della Suica."],
      ["10:15", "Keisei Skyliner fino a Keisei-Ueno (~41 min, posto assegnato)."],
      ["11:15", "Metro Hibiya da Ueno a Iriya, 1 fermata. Lasci la valigia al Vessel Inn (check-in dalle 15)."],
      ["12:00", "Pranzo leggero in zona, poi passeggiata a Yanaka: Yanaka Ginza e il cimitero, la Tokyo di quartiere vicino all'hotel."],
      ["15:00", "Check-in e doccia. Resisti al pisolino."],
      ["18:30", "Cena vicino all'hotel e a letto presto."],
    ],
    metro: [
      "Skyliner: biglietto alle macchinette o allo sportello Keisei in aeroporto, oppure online. Il posto è assegnato e indicato sul biglietto.",
      "Da Keisei-Ueno alla metro Hibiya (linea grigia, lettera H): segui i cartelli 'Tokyo Metro' nei sotterranei, sono circa 5 minuti a piedi.",
      "Hibiya direzione Kita-Senju, scendi alla prima fermata: Iriya. Uscite 3 o 4 per l'hotel.",
      "Per Yanaka: a piedi in 15-20 minuti, oppure JR Yamanote da Uguisudani a Nippori (1 fermata).",
    ],
    stazioni: [
      "Keisei-Ueno e la stazione JR Ueno sono due stazioni diverse, collegate da sottopassi. Non cercare lo Skyliner nella stazione JR.",
      "Uguisudani (JR Yamanote) è a circa 10 minuti a piedi dall'hotel: per Harajuku, Shibuya e Shinjuku evita il cambio a Ueno.",
    ],
  },
  2: {
    luoghi: ["Asakusa Station Ginza Line", "Kaminarimon", "Senso-ji", "Nakamise-dori", "Ueno Park", "Tokyo National Museum", "Ameyoko", "Akihabara Station", "Super Potato Akihabara", "Akihabara Radio Kaikan", "Kagetsudo Melon Pan Asakusa", "Mandarake Complex Akihabara", "Surugaya Akihabara", "Yellow Submarine Akihabara RPG Shop", "Final Fantasy Eorzea Cafe Akihabara", "EXBAR TOKYO plus Akihabara", "Izumo Ikebukuro UNAGI", "Cadota Toshima Tokyo"],
    orario: [
      ["08:15", "Hibiya da Iriya a Ueno (1 fermata), poi linea Ginza fino ad Asakusa (3 fermate)."],
      ["08:45", "Kaminarimon, Senso-ji e Nakamise-dori. I negozi della via aprono tra le 9 e le 10. Melon pan da Kagetsudō, dietro il Senso-ji."],
      ["11:00", "Linea Ginza da Asakusa a Ueno. Parco di Ueno nel foliage, Tokyo National Museum se ti va."],
      ["13:00", "Pranzo ad Ameyoko, la via del mercato tra Ueno e Okachimachi."],
      ["15:00", "JR Yamanote o Keihin-Tohoku da Ueno ad Akihabara (2 fermate)."],
      ["15:15", "Akihabara: la domenica Chuo-dori è pedonale nel primo pomeriggio. Super Potato, Radio Kaikan, piani alti dei palazzi. Per i giochi: Mandarake Complex, Suruga-ya e Yellow Submarine. Il Final Fantasy Eorzea Cafe è solo su prenotazione."],
      ["19:00", "Cena a Ikebukuro: JR Yamanote da Akihabara (~25 min). Izumo per l'unagi (c'è coda) oppure Cadota, cucina italiana a due fermate col Seibu, a Higashi-Nagasaki (prenota)."],
      ["21:30", "Yamanote da Ikebukuro a Uguisudani (~15 min), poi a piedi."],
    ],
    metro: [
      "Linea Ginza: arancione, lettera G. Ad Asakusa prendi l'uscita 1 per il Kaminarimon.",
      "Ueno → Akihabara: Yamanote (verde) o Keihin-Tohoku (azzurra), stessi binari affiancati, entrambe vanno bene direzione Tokyo/Akihabara.",
      "Rientro: la Hibiya passa da Akihabara e arriva a Iriya senza cambi.",
    ],
    stazioni: [
      "A Ueno per il parco segui i cartelli 'Ueno Park' o l'uscita JR 'Park exit' (公園口): sbuchi direttamente davanti ai musei.",
      "Ad Akihabara l'uscita giusta è 'Electric Town' (電気街口).",
    ],
  },
  3: {
    luoghi: ["Harajuku Station", "Meiji Jingu", "Takeshita Street", "Omotesando", "Shibuya Scramble Crossing", "Kabe Uranai Shibuya 1-12-24", "Shibuya Sky", "Shinjuku Station West Exit", "Omoide Yokocho", "Tokyu Kabukicho Tower", "Kiddy Land Harajuku", "Japanime Art Gallery Harajuku", "Mandarake Shibuya", "Square Enix Garden Shibuya Sakura Stage", "Yodobashi Camera Shinjuku Watch Building"],
    orario: [
      ["07:30", "A piedi fino a Uguisudani, JR Yamanote direzione Ikebukuro/Shinjuku fino a Harajuku (~30 min, 13 fermate)."],
      ["08:00", "Meiji Jingu: è quasi vuoto a quest'ora. Conta un'ora e mezza."],
      ["10:00", "Takeshita-dori, Japanime Art Gallery e Kiddy Land, poi Omotesando a piedi verso Shibuya."],
      ["12:00", "Pranzo a Shibuya e Crossing. Mandarake Shibuya e Square Enix Garden (Shibuya Sakura Stage, lato sud della stazione)."],
      ["13:30", "Kabe Uranai: ritiri le 9 carte e segui le missioni nel quartiere."],
      ["15:45", "Shibuya Sky: a novembre il sole tramonta verso le 16:35, prenota lo slot delle 15:40-16:00."],
      ["17:30", "Yamanote da Shibuya a Shinjuku (3 fermate)."],
      ["18:00", "Omoide Yokocho per la cena, poi Kabukicho Tower. Yodobashi orologi è sul lato ovest, vicino a Omoide Yokocho."],
      ["22:00", "Yamanote da Shinjuku a Uguisudani, diretta (~27 min)."],
    ],
    metro: [
      "La Yamanote è un anello: a Uguisudani prendi il binario con scritto 'per Ikebukuro, Shinjuku'. È più corta dell'altra direzione.",
      "Harajuku → Shibuya: 20 minuti a piedi lungo Omotesando o Meiji-dori, oppure 1 fermata di Yamanote.",
      "Shibuya → Shinjuku: Yamanote direzione Shinjuku/Ikebukuro, 3 fermate (Harajuku, Yoyogi, Shinjuku).",
    ],
    stazioni: [
      "Shibuya è un cantiere aperto e i percorsi cambiano spesso: per il Crossing segui 'Hachiko exit', per lo Shibuya Sky segui 'Shibuya Scramble Square'.",
      "Shinjuku è la stazione più trafficata del mondo. Scegli l'uscita prima di salire: 'West exit' (西口) per Omoide Yokocho, 'East exit' (東口) per Kabukicho.",
      "A Shinjuku JR, Odakyu, Keio e metro hanno tornelli separati. Se ti perdi, torna ai cartelli gialli delle uscite e cerca il nome giusto.",
    ],
  },
  4: {
    luoghi: ["Tsukiji Station", "Tsukiji Outer Market", "Ginza Station", "Ginza Six", "Kamiyacho Station", "teamLab Borderless Azabudai Hills", "Roppongi Station", "Pokemon Center DX Nihonbashi", "Nidaime Maguro OTORI Kamiosaki", "Takanawa Gateway City"],
    orario: [
      ["07:00", "Hibiya da Iriya a Tsukiji, diretta (~20 min)."],
      ["07:30", "Mercato esterno di Tsukiji: colazione a pezzi tra sushi, tamagoyaki e spiedini."],
      ["10:15", "A piedi fino a Ginza (15 min). I grandi magazzini aprono alle 10-11."],
      ["13:00", "Pranzo a Ginza. Il Pokémon Center DX è al Takashimaya di Nihonbashi, una fermata di linea Ginza."],
      ["14:30", "Hibiya da Ginza a Kamiyacho (4 fermate), teamLab Borderless ad Azabudai Hills nell'orario prenotato."],
      ["17:30", "Roppongi a piedi (10 min), oppure cena da Nidaime Maguro OTORI a Meguro: Hibiya fino a Ebisu, poi una fermata di Yamanote. È aperto fino a tardi."],
      ["21:00", "Rientro: da Roppongi Hibiya diretta fino a Iriya (~30 min), da Meguro Yamanote fino a Uguisudani (~35 min)."],
    ],
    metro: [
      "Tutta la giornata sulla linea Hibiya (grigia, H) senza cambi: Iriya, Ueno, Akihabara, Ginza, Tsukiji, Kamiyacho e Roppongi sono sulla stessa linea.",
      "Direzione verso sud: 'per Naka-meguro'. Per tornare: 'per Kita-Senju'.",
    ],
    stazioni: [
      "A Tsukiji l'uscita 1 sbuca davanti al mercato esterno.",
      "A Kamiyacho l'uscita 5 porta dentro Azabudai Hills: segui poi i cartelli teamLab.",
    ],
  },
  5: {
    luoghi: ["Kita-Senju Station", "Tobu-Nikko Station", "Shinkyo Bridge Nikko", "Rinnoji Temple", "Nikko Toshogu", "Futarasan Shrine", "Taiyuin Nikko"],
    orario: [
      ["06:45", "Hibiya da Iriya a Kita-Senju (3 fermate)."],
      ["07:10", "Treno Tobu da Kita-Senju a Tobu-Nikko (Limited Express ~1h40 con posto riservato, oppure treni rapidi più economici con cambio, ~2h)."],
      ["09:00", "Bus Tobu dalla stazione al ponte Shinkyo (~10 min) oppure 30 minuti a piedi in salita."],
      ["09:15", "Shinkyo, Rinnoji, Toshogu (conta 2 ore), Futarasan, Taiyuin."],
      ["13:30", "Pranzo con lo yuba lungo la via principale."],
      ["15:00", "A piedi o in bus verso la stazione, treno per Tokyo."],
      ["17:30", "Rientro a Kita-Senju, Hibiya fino a Iriya."],
    ],
    metro: [
      "A Kita-Senju dalla Hibiya non esci dai tornelli per prendere i treni Tobu: segui i cartelli 'Tobu Line' e 'Limited Express'.",
      "Alla stazione Tobu chiedi il 'Nikko World Heritage Area Pass': comprende treno e bus nella zona dei templi. Confronta il prezzo con i biglietti singoli.",
    ],
    stazioni: [
      "A Nikko ci sono due stazioni, JR Nikko e Tobu-Nikko, a 200 metri l'una dall'altra. Il tuo treno è il Tobu.",
      "Il Toshogu chiude alle 16 tra novembre e marzo: non lasciarlo per ultimo.",
    ],
  },
  6: {
    luoghi: ["Nakano Station", "Nakano Broadway", "Mandarake Nakano", "Koenji Station", "Shimokitazawa Station", "Shinjuku Station Odakyu", "Jindaiji Temple Chofu"],
    orario: [
      ["10:30", "Partenza con calma: a Nakano molti negozi aprono a mezzogiorno."],
      ["11:00", "Da Uguisudani Yamanote fino a Shinjuku, poi JR Chuo Rapid (arancione) fino a Nakano (1 fermata)."],
      ["11:30", "Nakano Broadway: si entra dalla galleria Sun Mall all'uscita nord. Mandarake apre alle 12."],
      ["13:30", "Pranzo a Nakano."],
      ["15:00", "Chuo Rapid da Nakano a Koenji (1 fermata): vintage e dischi usati. In alternativa Jindaiji: Chuo fino a Kichijoji, poi bus (~20 min) per il tempio e la soba della zona."],
      ["17:30", "Chuo fino a Shinjuku, poi Odakyu fino a Shimokitazawa (~8 min)."],
      ["21:30", "Odakyu fino a Shinjuku, Yamanote fino a Uguisudani. Prepara lo zaino per Takayama e spedisci la valigia a Kanazawa."],
    ],
    metro: [
      "Il Chuo Rapid nei weekend non ferma a Koenji, ma l'11 novembre è giovedì: ferma.",
      "Da Shimokitazawa alternativa per il rientro: linea Keio Inokashira fino a Shibuya, poi Yamanote.",
      "Stasera spedisci la valigia con il Takkyubin dalla reception dell'hotel all'Hotel Forza di Kanazawa, con consegna il 15/11 (scrivi la data sul modulo, 配達日 15日). A Takayama vai con lo zaino e il cambio per 3 notti.",
    ],
    stazioni: [
      "A Shinjuku l'Odakyu ha tornelli suoi: dalla JR segui 'Odakyu Line' (linea blu).",
      "A Shimokitazawa i binari Odakyu sono sottoterra e profondi: per uscire segui 'East exit' o 'South West exit' a seconda di dove vuoi andare.",
    ],
  },
  7: {
    luoghi: ["Shinjuku Station", "Matsumoto Station", "Matsumoto Castle", "Nawate-dori Matsumoto", "Nakamachi-dori Matsumoto", "Matsumoto Bus Terminal", "Takayama Nohi Bus Center"],
    orario: [
      ["07:00", "Check-out. Da Uguisudani Yamanote fino a Shinjuku (~27 min)."],
      ["08:00", "Limited Express Azusa da Shinjuku a Matsumoto (~2h40, posto riservato)."],
      ["10:40", "Matsumoto: zaino nei coin locker o al deposito bagagli."],
      ["11:00", "Castello di Matsumoto (15 min a piedi). All'interno le scale sono ripide e si sale senza scarpe."],
      ["12:30", "Soba di Shinshu, poi Nawate-dori e Nakamachi-dori."],
      ["14:30", "Bus Alpico/Nohi dal Matsumoto Bus Terminal a Takayama (~2h30)."],
      ["17:00", "Takayama Nohi Bus Center, a 2 minuti dal Kuretakeso. Check-in e prima passeggiata a Sanmachi."],
    ],
    metro: [
      "Azusa: prenota su JR-EAST Train Reservation e ritira il biglietto alle macchinette verdi JR con la carta usata per prenotare.",
      "Il binario dell'Azusa a Shinjuku è indicato sul biglietto e sui tabelloni arancioni dei Limited Express.",
    ],
    stazioni: [
      "A Shinjuku arriva 20 minuti prima: dai binari della Yamanote a quelli dei Limited Express si cammina.",
      "Il Matsumoto Bus Terminal è a pochi minuti a piedi dall'uscita est della stazione (lato castello).",
    ],
  },
  8: {
    luoghi: ["Miyagawa Morning Market", "Sanmachi Suji Takayama", "Takayama Jinya", "Jinya-mae Morning Market"],
    orario: [
      ["07:00", "Mercato di Miyagawa lungo il fiume, aperto fino a mezzogiorno."],
      ["09:00", "Sanmachi Suji: birrerie di sake con le sfere di cedro, street food di Hida beef."],
      ["12:00", "Pranzo con Hoba Miso o sushi di Hida beef."],
      ["14:00", "Takayama Jinya, poi mercato davanti al Jinya."],
      ["18:30", "Cena yakiniku di Hida beef."],
    ],
    metro: ["Tutto a piedi: dalla stazione a Sanmachi sono 10 minuti."],
    stazioni: ["Per il centro storico usa l'uscita est della stazione di Takayama."],
  },
  9: {
    luoghi: ["Hida Folk Village", "Takayama Festival Floats Exhibition Hall", "Higashiyama Walking Course Takayama", "Shiroyama Park Takayama"],
    orario: [
      ["09:00", "Bus Nohi dal Bus Center all'Hida Folk Village (~10 min), oppure 30 minuti a piedi."],
      ["11:30", "Rientro in centro, Museo Yatai Kaikan."],
      ["13:00", "Pranzo."],
      ["14:00", "Higashiyama Temple Walk (~2 ore), fino al parco Shiroyama."],
      ["18:00", "Cena e zaino pronto per domani: la valigia ti aspetta già a Kanazawa."],
    ],
    metro: [
      "Hida Folk Village: bus Nohi 'Sarubobo' o linea per Hida no Sato dalla piattaforma del Bus Center.",
      "Se scegli Okuhida: bus Nohi per Hirayu/Shin-Hotaka, circa 1h30, conviene il pass della zona venduto al Bus Center.",
    ],
    stazioni: ["Il Nohi Bus Center è attaccato alla stazione JR: biglietti e orari allo sportello."],
  },
  10: {
    luoghi: ["Takayama Nohi Bus Center", "Shirakawago bus terminal", "Shiroyama Viewpoint Shirakawago", "Wada House Shirakawago", "Kanazawa Station East Exit Tsuzumi Gate", "Musashigatsuji bus stop Kanazawa", "Higashi Chaya District"],
    orario: [
      ["08:30", "Al Nohi Bus Center con lo zaino (la valigia ti aspetta all'Hotel Forza, spedita da Tokyo)."],
      ["08:50", "Bus Nohi per Shirakawago (~50 min, posto prenotato)."],
      ["09:45", "Navetta o 20 minuti a piedi fino allo Shiroyama Viewpoint, poi giù nel villaggio."],
      ["11:00", "Wada House, case gassho, pranzo nel villaggio."],
      ["14:00", "Bus per Kanazawa (~1h15)."],
      ["15:30", "Kanazawa, uscita Est della stazione. A piedi fino all'Hotel Forza (~15 min) o bus fino a Musashigatsuji."],
      ["17:30", "Higashi Chaya al tramonto, cena di pesce."],
    ],
    metro: [
      "Dall'hotel a Higashi Chaya: 15-20 minuti a piedi, oppure bus da Musashigatsuji a Hashibacho (~5 min).",
      "A Kanazawa non c'è metro: si gira a piedi e con i bus Hokutetsu, tra cui il Kanazawa Loop Bus. Con la Suica paghi anche sui bus.",
    ],
    stazioni: [
      "A Kanazawa i bus partono dalla piazza dell'uscita Est, quella col grande portale Tsuzumi-mon. Ogni piattaforma ha un numero: controlla sul tabellone quale serve per la tua destinazione.",
    ],
  },
  11: {
    luoghi: ["Kenrokuen", "Kanazawa Castle Park", "Omicho Market", "Nagamachi Samurai District", "21st Century Museum of Contemporary Art Kanazawa"],
    orario: [
      ["08:00", "Kenrokuen all'apertura (a novembre apre alle 8). Bus o 20 minuti a piedi dall'hotel."],
      ["10:00", "Castello di Kanazawa e parco, attaccati al giardino."],
      ["12:00", "Pranzo a Omicho, vicino all'hotel."],
      ["14:00", "Nagamachi, il quartiere dei samurai."],
      ["15:30", "Museo d'Arte Contemporanea del 21° Secolo (chiuso il lunedì, oggi è martedì)."],
      ["19:00", "Curry nero di Kanazawa o izakaya."],
    ],
    metro: ["Tutto a piedi in un anello di circa 2 km. I bus servono solo se piove."],
    stazioni: ["Le botteghe di Higashi Chaya chiudono verso le 17: il gelato alla foglia d'oro va preso entro il pomeriggio."],
  },
  12: {
    luoghi: ["Myoryuji Ninja Temple", "Nishi Chaya District", "Hakuza Higashiyama Kanazawa", "D.T. Suzuki Museum", "Katamachi Kanazawa"],
    orario: [
      ["09:00", "Prima di uscire: valigia alla reception del Forza col Takkyubin per il Tabist kiki di Kyoto, così arriva domani. Il corriere passa a ritirare in giornata: se la consegni la sera parte il giorno dopo. Oggi e domani ti basta lo zaino."],
      ["09:30", "Myoryuji, il Tempio Ninja, all'orario prenotato. Nishi Chaya è a 5 minuti."],
      ["12:00", "Pranzo a Omicho: il mercoledì alcuni banchi sono chiusi."],
      ["14:00", "Laboratorio di foglia d'oro (Higashi Chaya) o di Kaga-yuzen."],
      ["16:00", "Museo D.T. Suzuki."],
      ["19:00", "Katamachi per izakaya e jibuni."],
    ],
    metro: ["Myoryuji è oltre il fiume Sai: 25 minuti a piedi dall'hotel o bus fino a Hirokoji."],
    stazioni: ["Domani viaggi solo con lo zaino: al cambio di Tsuruga hai pochi minuti di margine."],
  },
  13: {
    luoghi: ["Kanazawa Station", "Tsuruga Station", "Kyoto Station", "Gojo Station Kyoto", "Kiyomizu-Gojo Station", "Kiyomizu-dera", "Sannenzaka", "Ninenzaka", "Yasaka Shrine", "Gion Kyoto", "Pontocho"],
    orario: [
      ["10:00", "A piedi alla stazione di Kanazawa (~15 min) o in bus."],
      ["10:30", "Hokuriku Shinkansen fino a Tsuruga (~45 min), cambio, Thunderbird fino a Kyoto (~55 min)."],
      ["12:45", "Kyoto: metro Karasuma da Kyoto a Gojo (1 fermata), zaino in deposito al Tabist kiki (check-in dalle 15). La valigia arriva col Takkyubin da Kanazawa."],
      ["13:30", "Verso Kiyomizu-dera: taxi (~15 min) oppure Keihan fino a Kiyomizu-Gojo e 20 minuti in salita."],
      ["14:00", "Kiyomizu-dera, poi giù per Sannenzaka e Ninenzaka."],
      ["17:00", "Yasaka, Gion all'imbrunire, cena a Pontocho."],
      ["21:00", "A piedi fino all'hotel (~20 min) o metro da Shijo a Gojo."],
    ],
    metro: [
      "La metro Karasuma (verde, K) attraversa Kyoto da nord a sud: Kyoto, Gojo, Shijo, Karasuma Oike, Kitaoji. È la tua linea di casa.",
      "Hokuriku One-way Ticket: compralo online su JR-WEST e ritiralo alla macchinetta di Kanazawa. Contiene sia lo Shinkansen sia il Thunderbird.",
    ],
    stazioni: [
      "A Tsuruga lo Shinkansen arriva ai piani alti e il Thunderbird parte dal piano terra: scendi con le scale mobili seguendo 'Limited Express Thunderbird', 8-20 minuti di coincidenza.",
      "A Kyoto Station la metro è sotto la stazione JR: segui i cartelli verdi 'Subway Karasuma Line' dall'uscita centrale.",
    ],
  },
  14: {
    luoghi: ["Kitaoji Station Bus Terminal", "Kinkaku-ji", "Ryoan-ji", "Nishiki Market", "Teramachi Shopping Street Kyoto", "Eikan-do Zenrin-ji", "Kodai-ji", "Mandarake Kyoto"],
    orario: [
      ["08:00", "Metro Karasuma da Gojo a Kitaoji (~10 min), poi bus 204 o 205 fino a Kinkakuji-michi (~15 min)."],
      ["09:00", "Kinkaku-ji all'apertura."],
      ["10:30", "Ryoan-ji: 20 minuti a piedi sulla Kinukake-no-michi, oppure bus 59."],
      ["12:00", "Bus 59 fino a Shijo Kawaramachi (~40 min)."],
      ["13:00", "Nishiki Market per pranzare a pezzi, poi Teramachi e Mandarake Kyoto, in zona Kawaramachi."],
      ["17:30", "Illuminazione serale a Eikan-do (bus 5 fino a Nanzenji-Eikando-michi) o a Kodai-ji (a piedi da Gion)."],
      ["21:00", "Rientro in bus o taxi."],
    ],
    metro: [
      "Bus di Kyoto: sali dalla porta posteriore, paghi scendendo davanti con la Suica. Oggi la corsa costa ¥230. Kyoto ha in programma tariffe più alte per i turisti, ¥350-400, forse già nel 2027.",
      "Nelle ore di punta i bus verso i templi sono pieni: dove puoi usa metro più un tratto a piedi.",
    ],
    stazioni: ["A Kitaoji i bus partono dal terminal sopra la metro: segui 'Bus Terminal' e cerca la piattaforma del 204/205 direzione Kinkakuji."],
  },
  15: {
    luoghi: ["Inari Station JR", "Fushimi Inari Taisha", "Tofukuji Station", "Tofuku-ji", "Kyoto Ramen Koji", "Saga-Arashiyama Station", "Tenryu-ji", "Arashiyama Bamboo Grove", "Togetsukyo Bridge", "Nijo Station JR", "Kyo-no-Yakinikudokoro HIRO Senbon-sanjo", "Odai Sushi 大鯛寿司 Kyoto"],
    orario: [
      ["05:30", "Primo treno: metro Karasuma da Gojo a Kyoto (1 fermata), poi JR Nara line fino a Inari (2 fermate). In alternativa taxi, ~15 min."],
      ["06:00", "Fushimi Inari: salita fino in cima e ritorno, ~2 ore."],
      ["08:15", "JR Nara line da Inari a Tofukuji (1 fermata verso Kyoto)."],
      ["08:30", "Tofuku-ji all'apertura, ponte Tsutenkyo."],
      ["10:30", "JR da Tofukuji a Kyoto (1 fermata). Ramen al Kyoto Ramen Koji, 10° piano della stazione."],
      ["12:30", "JR Sagano line da Kyoto a Saga-Arashiyama (~15 min)."],
      ["13:00", "Tenryu-ji, foresta di bambù, ponte Togetsukyo."],
      ["17:30", "JR Sagano da Saga-Arashiyama a Nijo (~10 min), poi 10 minuti a piedi: cena di wagyu da Kyo-no-Yakiniku HIRO a Senbon-Sanjo. Meglio prenotare."],
      ["20:00", "Metro Tozai da Nijo a Karasuma-Oike, poi Karasuma fino a Gojo (~15 min)."],
    ],
    metro: [
      "JR Nara line: solo i treni 'Local' fermano a Inari e Tofukuji. Il Rapid salta queste stazioni.",
      "Sagano line (San'in line): binari 31-33 sul lato ovest di Kyoto Station.",
      "È sabato in pieno picco: Arashiyama sarà affollatissima. Se vuoi meno gente, inverti con la giornata di domani.",
    ],
    stazioni: [
      "A Kyoto Station i binari della Sagano line sono in fondo, sul lato ovest: dall'ingresso centrale sono 5-7 minuti a piedi.",
      "A Saga-Arashiyama esci dal lato sud per la foresta di bambù e il Tenryu-ji.",
    ],
  },
  16: {
    luoghi: ["Kyoto Station Hachijo Exit", "To-ji", "Keage Station", "Nanzen-ji", "Philosopher's Path", "Ginkaku-ji", "Byodo-in Uji", "Sanzen-in Ohara", "Hieizan-Sakamoto Station", "teuchisoba tsuruki Sakamoto Otsu", "Hiyoshi Taisha"],
    orario: [
      ["07:00", "Metro da Gojo a Kyoto, poi 15 minuti a piedi verso sud dall'uscita Hachijo fino al Toji."],
      ["07:30", "Kobo-ichi: giro dei banchi, colazione al mercato."],
      ["11:00", "Rientro a Kyoto Station, JR Kosei line fino a Hieizan-Sakamoto (~20 min)."],
      ["11:45", "A piedi in salita (~20 min) fino a Teuchisoba Tsuruki (鶴屋喜八), soba fatta a mano dal XVII secolo, con giardino. Apre alle 11, chiuso il martedì: all'ora di pranzo c'è coda."],
      ["13:30", "Hiyoshi Taisha, a pochi minuti: migliaia di aceri, a fine novembre al massimo. Se avanza tempo, funivia di Sakamoto per l'Enryaku-ji sul monte Hiei."],
      ["16:30", "JR da Hieizan-Sakamoto a Kyoto."],
      ["18:00", "Cena e rientro. Stasera prepara la valigia per il Takkyubin verso Osaka."],
    ],
    metro: [
      "Philosopher's Path: metro Tozai fino a Keage, a piedi passando da Nanzen-ji e poi lungo il canale fino a Ginkaku-ji. È più comodo del bus 100, sempre pieno.",
      "Uji: JR Nara line Rapid da Kyoto a Uji, ~17 minuti.",
      "Ohara: bus Kyoto 17 da Kyoto Station, circa 1 ora.",
      "Sakamoto: JR Kosei line da Kyoto a Hieizan-Sakamoto. Philosopher's Path, Uji e Ohara restano alternative se cambi idea.",
    ],
    stazioni: ["L'uscita Hachijo (八条口) è sul lato sud di Kyoto Station, opposta alla torre di Kyoto."],
  },
  17: {
    luoghi: ["Kyoto Station", "Kinosaki Onsen Station", "Otani River Kinosaki"],
    orario: [
      ["10:00", "Check-out. La valigia parte col Takkyubin verso l'Arty Inn di Osaka con consegna il 24/11, tu viaggi con lo zaino."],
      ["10:30", "Limited Express Kinosaki da Kyoto (~2h30). Controlla l'orario esatto: ci sono solo 5 treni al giorno."],
      ["13:30", "Kinosaki Onsen. Molti ryokan vengono a prenderti alla stazione, altrimenti sono 5-10 minuti a piedi."],
      ["15:00", "Check-in, yukata, primi bagni."],
      ["18:00", "Cena kaiseki in ryokan."],
    ],
    metro: ["Il Limited Express Kinosaki parte dai binari della San'in line, sul lato ovest di Kyoto Station (gli stessi della Sagano line)."],
    stazioni: ["Kinosaki Onsen è una stazione piccola: esci, attraversi la piazza e sei sulla via principale."],
  },
  18: {
    luoghi: ["Kinosaki Onsen Ropeway", "Onsenji Temple Kinosaki", "Ichinoyu Kinosaki", "Gosho-no-yu Kinosaki", "Kinosaki Onsen Station"],
    orario: [
      ["08:00", "Colazione in ryokan."],
      ["09:30", "Funivia del Monte Daishi, fermata a metà per il tempio Onsenji."],
      ["12:00", "Pranzo di sushi."],
      ["14:00", "Giro dei bagni che ti mancano."],
      ["18:00", "Seconda cena o birreria."],
    ],
    metro: ["Tutto a piedi: il paese è lungo circa un chilometro e mezzo."],
    stazioni: ["Lo yumepa ricevuto al check-in si avvicina al lettore all'ingresso di ogni bagno."],
  },
  19: {
    luoghi: ["Kinosaki Onsen Station", "Osaka Station", "Umeda Station Midosuji Line", "Shinsaibashi Station", "Dobutsuen-mae Station", "Shinsekai", "Tsutenkaku", "Nippombashi Station", "Dotonbori", "Glico Sign Osaka"],
    orario: [
      ["10:00", "Check-out."],
      ["10:30", "Limited Express Kounotori fino a Osaka (~2h40)."],
      ["13:15", "Osaka Station: a piedi alla metro Midosuji Umeda (~10 min), poi fino a Shinsaibashi (3 fermate)."],
      ["14:00", "Pranzo, check-in all'Arty Inn dalle 15. La valigia arriva col Takkyubin."],
      ["15:30", "Midosuji da Shinsaibashi a Dobutsuen-mae (3 fermate): Shinsekai e Tsutenkaku."],
      ["18:30", "Sakaisuji line da Ebisucho a Nippombashi (1 fermata), Dotonbori a piedi."],
    ],
    metro: [
      "Linea Midosuji: rossa, lettera M. È la spina dorsale di Osaka: Shin-Osaka, Umeda, Shinsaibashi, Namba, Tennoji.",
      "Shinsekai si raggiunge anche con la Sakaisuji line (marrone, K) fino a Ebisucho.",
    ],
    stazioni: [
      "A Osaka 'Osaka Station' (JR) e 'Umeda' (metro) sono lo stesso posto con nomi diversi. Per la Midosuji segui i cartelli rossi 'Midosuji Line'.",
      "Umeda sotterranea è un labirinto: se ti perdi, sali in superficie e usa Google Maps per tornare all'ingresso giusto.",
    ],
  },
  20: {
    luoghi: ["Minoh-Kayano Station", "Katsuo-ji", "Minoo Falls", "Minoh Station Hankyu", "Ishibashi Handai-mae Station", "Osaka-umeda Station Hankyu", "Nihonshu Ponytail Tenjinbashi Osaka", "雷ぞう 大阪 福島"],
    orario: [
      ["08:30", "Midosuji da Shinsaibashi fino al capolinea Minoh-Kayano (~40 min). Prendi un treno con destinazione Minoh-Kayano: alcuni si fermano prima."],
      ["09:15", "Bus Hankyu n. 30 dalla fermata 8 fino a Katsuo-ji (~25 min, ¥800, solo pagamento senza contanti)."],
      ["09:45", "Katsuo-ji: daruma, aceri, giro del tempio."],
      ["11:30", "Taxi dal tempio al parcheggio della cascata di Minoo (~10 min, ~¥1.500), poi 10 minuti a piedi."],
      ["12:00", "Cascata e momiji tempura."],
      ["13:30", "Discesa a piedi lungo il torrente fino alla stazione Hankyu Minoh (~40 min)."],
      ["14:30", "Hankyu Minoo line fino a Ishibashi Handai-mae, cambio sulla Takarazuka line fino a Osaka-umeda (~30 min)."],
      ["18:00", "Cena: Nihonshu Ponytail a Tenjinbashi 3-chome, sake e piatti piccoli (~15 min a piedi da Umeda), oppure Raizō a Fukushima, una fermata di JR da Osaka."],
      ["21:00", "Midosuji da Umeda a Shinsaibashi (~8 min)."],
    ],
    metro: [
      "Non c'è un bus diretto tra Katsuo-ji e la cascata: il taxi è la soluzione più semplice. Al tempio c'è un posteggio taxi con un telefono per chiamarli.",
      "Gli orari del bus 30 sono sul sito Hankyu Bus: nei giorni feriali passa 2 volte l'ora.",
    ],
    stazioni: [
      "La stazione Hankyu Osaka-umeda è a nord della stazione JR: passi su una passerella sopra la strada, 5-10 minuti a piedi dalla Midosuji.",
    ],
  },
  21: {
    luoghi: ["Nakazakicho Osaka", "Tenjinbashisuji Shopping Street", "Tenjinbashisuji 6-chome Station", "Ebisucho Station", "Den Den Town", "Midosuji Avenue", "Hozenji Yokocho", "Dotonbori", "Ramen Chonmage Osaka Tenroku", "Big Magic Namba"],
    orario: [
      ["09:00", "Midosuji fino a Umeda, a piedi verso est fino a Nakazakicho (~15 min)."],
      ["09:30", "Nakazakicho: caffè e negozi vintage nelle case di legno."],
      ["11:30", "A piedi fino a Tenjinbashisuji (~10 min), pranzo lungo la galleria: Ramen Chonmage è vicino a Tenjinbashisuji 6-chome."],
      ["14:00", "Sakaisuji line da Tenjinbashisuji 6-chome a Ebisucho, diretta: Den Den Town. Big Magic per le carte è verso Namba."],
      ["16:30", "A piedi verso Namba e Shinsaibashi lungo il viale Midosuji: tax-free shopping."],
      ["19:00", "Hozenji Yokocho, cena d'addio a Dotonbori."],
    ],
    metro: ["Sakaisuji line (marrone, K): collega Tenjinbashisuji 6-chome, Nippombashi ed Ebisucho senza cambi."],
    stazioni: ["Nakazakicho ha anche una fermata della metro Tanimachi (viola, T), a una fermata da Higashi-Umeda."],
  },
  22: {
    luoghi: ["Shinsaibashi Arty Inn", "Kuromon Market", "Namba Parks", "Nankai Namba Station", "Kansai International Airport Terminal 1"],
    orario: [
      ["11:00", "Check-out, valigia in deposito alla reception."],
      ["11:30", "Ultima giornata libera: Kuromon Market, ultimi acquisti, Namba Parks."],
      ["18:30", "Ritiri la valigia."],
      ["19:00", "A piedi o una fermata di Midosuji fino a Namba, poi Nankai fino a Kansai Airport."],
      ["20:00", "Check-in Turkish al Terminal 1. Volo TK87 alle 22:45."],
      ["05:50", "Domenica 28: arrivo a Istanbul. Scalo di 13 ore: tour gratuito Touristanbul 08:00-11:30 (desk agli arrivi 30 minuti prima)."],
      ["19:10", "TK1465 Istanbul → Bari, arrivo alle 19:15."],
    ],
    metro: [
      "Nankai Rapi:t da Namba: ~35 minuti, posto riservato, circa ¥1.700 in tutto. In alternativa il Nankai Airport Express, senza supplemento, ~45 minuti e circa ¥1.000.",
      "L'Haruka JR parte da Tennoji o Shin-Osaka, non da Namba: da Shinsaibashi il Nankai è più comodo.",
    ],
    stazioni: [
      "Nankai Namba è al 3° piano del grande edificio Namba City, diverso dalla stazione metro Namba: segui i cartelli 'Nankai' e 'Kansai Airport'.",
    ],
  },
};

// Hotel per ogni notte: giorno (incluso) fino al quale si dorme lì.
export const HOTEL = [
  [6, "Vessel Inn Ueno Iriya Station", "Vessel Inn Ueno Iriya Station Tokyo", "03-5603-7411"],
  [9, "Hotel Kuretakeso Takayama Ekimae", "Hotel Kuretakeso Takayama Ekimae", "0577-33-7111"],
  [12, "Hotel Forza Kanazawa", "Hotel Forza Kanazawa", "076-222-7411"],
  [16, "Tabist kiki HOTEL KYOTO Gojo Karasuma", "kiki HOTEL KYOTO Gojo Karasuma", "075-361-2500"],
  [18, "Ryokan a Kinosaki (da prenotare)", "Kinosaki Onsen", ""],
  [21, "Shinsaibashi Arty Inn", "Shinsaibashi Arty Inn Osaka", "06-6211-8100"],
];
// Il 4° campo è il telefono nel formato giapponese; telJP lo rende chiamabile dall'estero.
export const telJP = n => "+81" + n.replace(/\D/g, "").slice(1);
export const hotelDelGiorno = day => HOTEL.find(([fino]) => day <= fino);

// Link a Google Maps per nome: sul telefono si apre l'app Maps.
export const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

// Regole generali per orientarsi nelle stazioni giapponesi.
export const GUIDA_STAZIONI = [
  { titolo: "Ogni linea ha colore, lettera e numero", testo: "A Tokyo la Hibiya è grigia (H), la Ginza arancione (G), la Yamanote JR verde. A Osaka la Midosuji è rossa (M). Ogni stazione ha un codice, per esempio H-18: se sai il numero di partenza e quello di arrivo, capisci subito direzione e fermate." },
  { titolo: "Si sceglie la direzione dal capolinea", testo: "Sui cartelli dei binari è scritto il capolinea ('for Kita-Senju', 'for Naka-meguro') e l'elenco delle fermate successive. Prima di scendere le scale controlla che la tua fermata sia nell'elenco." },
  { titolo: "Le uscite sono gialle e numerate", testo: "Le uscite hanno numeri e lettere (A1, 3, East exit). Google Maps indica l'uscita migliore: sceglila prima di salire, perché nelle stazioni grandi un'uscita sbagliata vuol dire 10 minuti a piedi in più." },
  { titolo: "JR, metro e ferrovie private sono aziende diverse", testo: "Per cambiare da una all'altra passi dai tornelli. Spesso ci sono tornelli arancioni di trasferimento. La Suica funziona ovunque e scala il prezzo giusto: tienila carica con almeno ¥2.000." },
  { titolo: "Usa i segni sul pavimento", testo: "Sui marciapiedi sono segnati i punti delle porte e il numero di carrozza. Le app NAVITIME o Japan Transit Planner ti dicono in quale carrozza salire per avere le scale vicine al cambio." },
  { titolo: "Locale, Rapid ed Express non fermano negli stessi posti", testo: "Il colore e la scritta sul tabellone indicano il tipo di treno. Se la tua fermata è piccola, prendi il Local." },
  { titolo: "Orari da evitare", testo: "Dalle 7:30 alle 9:30 i treni di Tokyo e Osaka sono pieni: nei giorni feriali parti dopo. Le carrozze rosa con 'Women Only' sono riservate alle donne nelle ore di punta. Gli ultimi treni partono intorno a mezzanotte." },
  { titolo: "Se ti perdi", testo: "Ogni stazione ha una mappa vicino ai tornelli e un ufficio informazioni. In alternativa torna in superficie e riparti da Google Maps: sotto terra il GPS spesso sbaglia." },
];

// Numeri da avere sottomano. tel: in formato internazionale, così funziona anche con la SIM italiana.
export const NUMERI_UTILI = [
  ["Polizia", "110", "110"],
  ["Ambulanza e vigili del fuoco", "119", "119"],
  ["Polizia di Tokyo in inglese, 24h", "03-3501-0110", "+81335010110"],
  ["Japan Visitor Hotline (JNTO), 24h, in inglese", "050-3816-2787", "+815038162787"],
  ["Consulto medico non urgente (solo in alcune città, con la SIM italiana può non funzionare)", "#7119", "#7119"],
  ["Assistenza Heymondo 24h (polizza HEY2682772)", "+39 02 2412 8782", "+390224128782"],
  ["Ambasciata d'Italia a Tokyo", "03-3453-5291", "+81334535291"],
  ["Ambasciata, cellulare per emergenze", "090-3908-1006", "+819039081006"],
  ["Consolato Generale d'Italia a Osaka", "06-4706-5820", "+81647065820"],
];

// Coordinate per il meteo, per città dell'itinerario.
export const COORD = {
  Tokyo: [35.68, 139.77], Nikko: [36.75, 139.6], Matsumoto: [36.24, 137.97], Takayama: [36.14, 137.25],
  Kanazawa: [36.56, 136.66], Kyoto: [35.0, 135.76], Kinosaki: [35.62, 134.81], Osaka: [34.67, 135.5],
};

// Manhole card lungo l'itinerario: [giorno, città, dove, orari, query Maps]. Fonte: GKP e siti dei comuni, dicembre 2026.
export const MANHOLE = [
  [1, "Tokyo 23 quartieri", "Tokyo Tourist Information Center, davanti ai tornelli di Keisei Ueno", "9:30-18:30", "東京観光情報センター 京成上野"],
  [2, "Taito-ku (Sarazanmai)", "Taito Lifelong Learning Center, Nishi-Asakusa 3-25-16, vicino a Kappabashi", "9:00-20:00, chiuso il 1°, 3° e 5° lunedì del mese", "台東区生涯学習センター"],
  [7, "Matsumoto", "Centro informazioni turistiche, 50 m a sud del castello (non quello della stazione)", "9:00-17:45", "松本市観光情報センター"],
  [8, "Takayama", "Nakabashi Tourist Information, accanto al ponte rosso", "9:00-18:00", "中橋観光案内所 高山"],
  [11, "Kanazawa", "Kanazawa Central Tourist Information, Minamicho 4-1, tra Omicho e Korinbo", "10:00-21:00", "金沢中央観光案内所"],
  [14, "Kyoto", "Lake Biwa Canal Museum, vicino al Nanzen-ji", "9:00-16:30, chiuso il lunedì", "琵琶湖疏水記念館"],
  [21, "Osaka", "Osaka City Sewerage Science Museum (anche al municipio o all'ATC)", "orari da verificare", "大阪市下水道科学館"],
];

// Posti dove mangiare salvati su Google Maps: [nome, cosa, zona, prezzo, nota, giorno o null, query Maps]. Letti il 27/12/2026.
export const CIBO = [
  ["Tokyo", [
    ["Kagetsudō", "Melon pan", "Asakusa, dietro il Senso-ji", "fino a ¥1.000", "Apre alle 9", 2, "Kagetsudo Melon Pan Asakusa 2-7-13"],
    ["Final Fantasy Eorzea Cafe", "Café a tema", "Akihabara", "¥2.000-5.000", "Da prenotare online", 2, "Final Fantasy Eorzea Cafe Akihabara"],
    ["EXBAR TOKYO plus", "Bar", "Akihabara, passaggio est-ovest della stazione", "¥1.000-5.000", "Apre alle 10", 2, "EXBAR TOKYO plus Akihabara"],
    ["Izumo", "Unagi, izakaya", "Ikebukuro, uscita ovest", "¥2.000-3.000", "11:30-23:00, ultimo ordine alle 22. C'è coda", 2, "Izumo Ikebukuro UNAGI"],
    ["Cadota", "Italiano", "Higashi-Nagasaki, due fermate col Seibu da Ikebukuro", "¥6.000-10.000", "17-22, chiuso il lunedì. Da prenotare", 2, "Cadota 4-9-3 Nagasaki Toshima Tokyo"],
    ["Nishiki Sushi", "Sushi", "Shiinamachi, una fermata col Seibu da Ikebukuro", "¥1.000-2.000", "12-14 e 17-20:30, il lunedì solo la sera", 2, "Nishiki Sushi 錦寿司 1-1-15 Nagasaki Toshima Tokyo"],
    ["Beasty Coffee", "Caffè", "Tomigaya, tra Yoyogi e Shibuya", "¥1.000-2.000", "Apre alle 9", 3, "Beasty Coffee cafe laboratory Tomigaya"],
    ["Nidaime Maguro OTORI", "Tonno, izakaya", "Kamiosaki, vicino a Meguro", "¥4.000-9.000", "Apre alle 18, chiude tardi. Meglio prenotare", 4, "Nidaime Maguro OTORI Kamiosaki"],
    ["Ota Sushi", "Sushi", "Ningyocho, linea Hibiya", "¥4.000-5.000", "11-14 e 18-21, il lunedì solo la sera. Chiuso sabato e domenica", 4, "Ota Sushi 太田鮨 Nihonbashi Ningyocho Tokyo"],
    ["Toyosu Senkyaku Banrai", "Mercato con tanti banchi", "Accanto al mercato di Toyosu", "", "Apre alle 9", null, "Toyosu Senkyaku Banrai"],
    ["Panzerotteria Shoto", "Panzerotti, italiano", "Shoto, a ovest di Shibuya", "", "Lunedì e martedì sembra chiuso: controlla prima", null, "Panzerotteria Shoto Shibuya Tokyo"],
    ["Kanimamire", "Granchio", "Higashi-Ikebukuro", "oltre ¥10.000", "Apre alle 16. Il granchio lo mangi già a Kinosaki", null, "Kanimamire Tokyo Ikebukuro"],
  ]],
  ["Kyoto e Otsu", [
    ["Odai Sushi", "Sushi", "Vicino alla stazione di Saga-Arashiyama", "¥4.000-5.000", "Apre alle 11, il lunedì sembra chiuso", 15, "Odai Sushi 大鯛寿司 Kyoto"],
    ["HIRO", "Wagyu alla griglia", "Senbon-Sanjo, vicino a Nijo", "¥3.000-7.000", "Apre alle 17. Meglio prenotare", 15, "Kyo-no-Yakinikudokoro HIRO Senbon-sanjo"],
    ["Teuchisoba Tsuruki", "Soba fatta a mano", "Sakamoto, Otsu", "¥1.000-2.000", "Apre alle 11, chiuso il martedì. A pranzo c'è coda", 16, "teuchisoba tsuruki Sakamoto Otsu"],
  ]],
  ["Osaka", [
    ["Nihonshu Ponytail", "Sake e piatti piccoli", "Tenjinbashi 3-chome", "¥1.000-2.000", "", 20, "Nihonshu Ponytail Tenjinbashi Osaka"],
    ["Raizō 雷ぞう", "Izakaya", "Fukushima, secondo piano", "¥5.000-6.000", "Chiude alle 23", 20, "雷ぞう 大阪 福島"],
    ["Ramen Chonmage", "Ramen", "Tenjinbashi 6-chome", "¥1.000-2.000", "Apre alle 11:30", 21, "Ramen Chonmage Osaka Tenroku"],
  ]],
];
