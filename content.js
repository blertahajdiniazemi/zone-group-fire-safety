/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP FIRE & SAFETY — SKEDARI I PËRMBAJTJES
   =====================================================================
   Ky është skedari i vetëm që ju duhet të ndryshoni.

   Këtu ndodhen: numri i telefonit, email-i, shërbimet, objektet,
   arsyet, hapat e punës dhe opsionet e formularit.

   Struktura e faqes (index.html), dizajni (style.css) dhe animacionet
   (safety.js) nuk kanë nevojë të preken.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI
   DISPLAY_PHONE  — si e sheh vizitori. Formatojeni si të doni.
   CALL_PHONE     — si telefonohet vërtet: kodi i shtetit, pastaj shifra,
                    pa hapësira. Përdoret edhe për WhatsApp.
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const CONTACT_EMAIL = "info@zonegroup-ks.com";

const AREA         = "Kosovë";
const SUPPORT_NOTE = "E hënë – e shtunë";
const LAST_UPDATED = "2026";

/* ---------------------------------------------------------------------
   2. FJALËT E NDËRFAQES
   Ndryshojini vetëm nëse doni formulim tjetër në gjithë faqen.
   --------------------------------------------------------------------- */
const TEXT = {
  shikoDetajet:   "Shiko detajet për",
  meShume:        "Më shumë",
  cfarePerfshin:  "Çfarë përfshin",
  kuPerdoret:     "Ku përdoret zakonisht",
  kerkoOferte:    "Kërko ofertë për këtë",
  telefono:       "Telefono",
  mbyll:          "Mbyll",
  shtoFoto:       "PAMJE E SISTEMIT",
  sisteme:        "9 sisteme",
  kopjuar:        "Teksti u kopjua",
  kopjoTekstin:   "Kopjo tekstin"
};

/* ---------------------------------------------------------------------
   3. SHËRBIMET
   Secili bllok bëhet një kartelë në faqe dhe një panel me detaje.

     title    — titulli i kartelës
     tag      — etiketa e vogël mbi foto
     summary  — një ose dy fjali në kartelë
     points   — tre pika të shkurtra në kartelë
     image    — skedari në dosjen images/
     details  — teksti i gjatë kur hapet paneli
     includes — lista "Çfarë përfshin"
     where    — një fjali "Ku përdoret zakonisht"

   Për të shtuar një shërbim: kopjoni një bllok nga { deri te }, bashkë
   me presjen pas tij, dhe ndryshoni vlerat.
   --------------------------------------------------------------------- */
const services = [

  {
    title: "Detektim zjarri",
    tag: "Detektim",
    summary: "Detektorë temperature, multisensor dhe butona manualë, të lidhur në një panel që di saktësisht cila zonë ka raportuar.",
    points: ["Sisteme konvencionale", "Sisteme adresabile", "Zonim sipas objektit"],
    image: "images/detektim-zjarri.svg",
    details: "Sistemi i detektimit është pjesa që vëren i pari. Detektorët e temperaturës reagojnë ndaj rritjes së shpejtë të nxehtësisë, detektorët multisensor kombinojnë disa parametra për të zvogëluar alarmet e rreme, dhe butonat manualë i japin mundësi çdo personi të japë alarmin vetë. Të gjitha lidhen në panelin e kontrollit, i cili tregon nga cila zonë erdhi sinjali — informacion që kursen kohë në momentin kur koha ka më së shumti rëndësi. Nëse sistemi është konvencional apo adresabil vendoset sipas madhësisë dhe ndarjes së objektit, jo sipas parapëlqimit.",
    includes: [
      "Detektorë temperature",
      "Detektorë multisensor",
      "Butona manualë alarmi",
      "Panele kontrolli",
      "Sisteme loop dhe zonim",
      "Konfigurim dhe testim fillestar"
    ],
    where: "Në objekte ku hapësirat janë të ndara në zona dhe ku identifikimi i shpejtë i vendit ka rëndësi — hotele, zyra, shkolla, objekte industriale."
  },

  {
    title: "Detektim tymi",
    tag: "Tym",
    summary: "Detektorë tymi të zgjedhur dhe të vendosur sipas llojit të hapësirës, jo sipas një rregulli të vetëm për të gjitha rastet.",
    points: ["Vlerësim i hapësirës", "Mbulim i llogaritur", "Zvogëlim i alarmeve të rreme"],
    image: "images/detektim-tymi.svg",
    details: "Tymi shfaqet zakonisht para flakës, prandaj detektimi i tij është mënyra më e hershme e paralajmërimit në shumicën e hapësirave. Por një detektor i vendosur gabim ose i zgjedhur pa marrë parasysh mjedisin krijon dy probleme njëkohësisht: nuk vëren atë që duhet dhe jep alarme kur nuk duhet. Prandaj lloji i detektorit, lartësia e tavanit, qarkullimi i ajrit, pluhuri, avulli dhe përdorimi i hapësirës vlerësohen para se të propozohet zgjidhja. Nuk japim garanci të përgjithshme pa e parë objektin.",
    includes: [
      "Vlerësim i hapësirës në terren",
      "Zgjedhje e llojit të detektorit",
      "Plan i vendosjes dhe mbulimit",
      "Instalim dhe lidhje në panel",
      "Testim i funksionimit",
      "Udhëzime për përdorim"
    ],
    where: "Zyra, hotele, koridore, dhoma teknike, depo, hapësira komerciale dhe objekte publike — secila me kërkesa të ndryshme."
  },

  {
    title: "Alarm për zjarr",
    tag: "Alarm",
    summary: "Sinjalizim akustik dhe vizual që njofton qartë të gjithë brenda objektit dhe personelin përgjegjës.",
    points: ["Sirena dhe zile", "Indikatorë vizualë", "Zonim i sinjalizimit"],
    image: "images/alarm-zjarri.svg",
    details: "Sinjalizim i qartë kur çdo sekondë ka rëndësi. Sistemi i alarmit është hallka që e kthen një sinjal teknik në një veprim njerëzor: sirenat dëgjohen në gjithë objektin, indikatorët vizualë e bëjnë alarmin të kuptueshëm edhe në mjedise të zhurmshme ose për persona me dëgjim të kufizuar, dhe zonimi lejon që njoftimi të bëhet i shkallëzuar kur projekti e kërkon. Gjendja e sistemit mund të monitorohet nga paneli, dhe testimi periodik konfirmon se sinjalizimi dëgjohet dhe shihet kudo ku duhet.",
    includes: [
      "Sirena dhe zile alarmi",
      "Indikatorë vizualë (strobe)",
      "Zonim i sinjalizimit",
      "Integrim me pajisjet ekzistuese",
      "Monitorim i gjendjes së sistemit",
      "Testim dhe mirëmbajtje periodike"
    ],
    where: "Kudo ku ka njerëz brenda — nga ndërtesat e banimit te qendrat tregtare dhe objektet industriale me zhurmë të lartë."
  },

  {
    title: "Ndriçim emergjent",
    tag: "Ndriçim",
    summary: "Ndriçim që ndizet kur energjia ndërpritet, për të mbajtur rrugën e daljes të dukshme dhe të kalueshme.",
    points: ["Ndriçim i rrugës së daljes", "Ndriçim rezervë", "Testim periodik"],
    image: "images/ndricim-emergjent.svg",
    details: "Dukshmëri dhe orientim edhe kur energjia mungon. Në momentin kur ndërpritet energjia, një korridor i njohur bëhet i panjohur. Ndriçimi emergjent ndizet automatikisht dhe mban të ndriçuar rrugën drejt daljes, shkallët, kthesat dhe pikat ku njerëzit ndalen për t'u orientuar. Autonomia e baterive, shpërndarja e trupave ndriçues dhe niveli i ndriçimit projektohen sipas objektit. Bateritë humbin kapacitet me kohën, prandaj testimi periodik nuk është formalitet — është e vetmja mënyrë për të ditur nëse sistemi do të punojë.",
    includes: [
      "Trupa ndriçues emergjentë",
      "Ndriçim i rrugës së evakuimit",
      "Ndriçim rezervë për hapësira kritike",
      "Kontroll dhe ndërrim i baterive",
      "Testim i autonomisë",
      "Mirëmbajtje periodike"
    ],
    where: "Korridore, shkallë, dalje, parkime nëntokësore, salla me kapacitet të madh dhe hapësira pa dritë natyrore."
  },

  {
    title: "Sinjalistikë dhe evakuim",
    tag: "Evakuim",
    summary: "Shenja dalje, drejtim evakuimi dhe pikë grumbullimi — të lexueshme shpejt, pa u menduar.",
    points: ["Tabela dalje", "Shenja drejtimi", "Pikë grumbullimi"],
    image: "images/sinjalistike-evakuim.svg",
    details: "Evakuim i organizuar. Orientim i qartë. Sinjalistika është udhëzuesi i vetëm që funksionon kur njerëzit nuk kanë kohë të mendojnë. Tabelat e daljes, shenjat e drejtimit dhe shenjat e pajisjeve kundër zjarrit vendosen përgjatë rrugës së evakuimit në lartësi dhe distanca ku shihen edhe në kushte të vështira. Pikat e grumbullimit jashtë objektit shënohen qartë, që pas daljes njerëzit të dinë ku të shkojnë. Sistemet e njoftimit zanor mund të shtohen kur projekti dhe kërkesat teknike e parashikojnë.",
    includes: [
      "Tabela dalje emergjente",
      "Shenja drejtimi evakuimi",
      "Shenja pikë grumbullimi",
      "Sinjalistikë për pajisjet kundër zjarrit",
      "Shenja paralajmëruese",
      "Plan i vendosjes sipas rrugës së daljes"
    ],
    where: "Në çdo objekt me qarkullim njerëzish — hotele, shkolla, spitale, qendra tregtare, zyra dhe objekte publike."
  },

  {
    title: "Pajisje kundër zjarrit",
    tag: "Pajisje",
    summary: "Fikëse zjarri, kabinete me zorrë dhe pajisje mbështetëse, të përshtatura sipas rrezikut të objektit.",
    points: ["Fikëse sipas klasës", "Kabinete me zorrë", "Aksesorë dhe mbajtëse"],
    image: "images/pajisje-zjarri.svg",
    details: "Pajisjet e para që përdoren janë ato që dikush mund t'i marrë në dorë brenda pak sekondash. Fikëset e zjarrit zgjidhen sipas llojit të rrezikut në atë hapësirë, jo si një model i vetëm për gjithë objektin, dhe vendosen aty ku janë të arritshme dhe të dukshme. Kabinetet me zorrë, batanijet kundër zjarrit dhe aksesorët mbështetës plotësojnë grupin. Struktura e ofertës përshtatet sipas asaj që kërkon objekti dhe sipas gamës që disponojmë në momentin e kërkesës — konfirmohet gjithmonë para porosisë.",
    includes: [
      "Fikëse zjarri sipas klasës së rrezikut",
      "Kabinete me zorrë zjarri",
      "Batanije kundër zjarrit",
      "Mbajtëse dhe kabinete",
      "Sinjalistikë për pajisjet",
      "Kontroll dhe rimbushje periodike"
    ],
    where: "Kuzhina profesionale, depo, dhoma teknike, parkime, zyra, objekte industriale dhe hapësira publike."
  },

  {
    title: "Integrim i sistemeve",
    tag: "Integrim",
    summary: "Sistemi i zjarrit mund të komunikojë me sistemet e tjera të ndërtesës, sipas projektit dhe kërkesave teknike.",
    points: ["Kontroll qasjeje", "Ventilim dhe HVAC", "Monitorim teknik"],
    image: "images/integrim-sistemesh.svg",
    details: "Në ndërtesat moderne siguria rrallë qëndron e vetme. Paneli i zjarrit mund të integrohet me kontrollin e qasjes për lirimin e dyerve, me ashensorët për kthimin në katin e daljes, me ventilimin dhe HVAC për menaxhimin e tymit, me ndriçimin emergjent dhe me sistemet e monitorimit teknik ose BMS. Cilat integrime bëhen vendoset sipas projektit dhe kërkesave teknike të objektit — jo çdo integrim është i nevojshëm dhe jo çdo integrim është i mundur në çdo instalim ekzistues. E vlerësojmë paraprakisht dhe ju themi qartë çfarë ka kuptim.",
    includes: [
      "Lidhje me kontrollin e qasjes",
      "Lirim i dyerve emergjente",
      "Komunikim me ashensorë",
      "Lidhje me ventilim dhe HVAC",
      "Integrim me ndriçimin emergjent",
      "Monitorim teknik dhe BMS"
    ],
    where: "Ndërtesa administrative, hotele, spitale, qendra tregtare dhe objekte me menaxhim të centralizuar teknik."
  },

  {
    title: "Inspektim dhe testim",
    tag: "Verifikim",
    summary: "Kontroll i plotë i sistemit ekzistues: çfarë punon, çfarë nuk punon dhe çfarë duhet ndërruar.",
    points: ["Kontroll vizual", "Testim funksional", "Raport i gjetjeve"],
    image: "images/inspektim-testim.svg",
    details: "Siguria nuk mbaron me instalimin. Një sistem mund të duket i rregullt dhe të mos jetë — bateri të shkarkuara, detektorë të mbuluar gjatë renovimeve, sirena të shkëputura, panele me defekte të pashfaqura. Inspektimi kalon nëpër çdo hallkë: kontroll vizual i pajisjeve, testim i detektorëve, testim i alarmit, kontroll i baterive dhe i autonomisë, testim i ndriçimit emergjent, kontroll i paneleve dhe diagnostikim i defekteve. Në fund merrni një pasqyrë të qartë të gjendjes dhe një listë me atë që duhet rregulluar, me prioritete.",
    includes: [
      "Kontroll vizual i pajisjeve",
      "Testim i detektorëve",
      "Testim i sinjalizimit",
      "Kontroll i baterive dhe autonomisë",
      "Testim i ndriçimit emergjent",
      "Diagnostikim dhe raport i gjetjeve"
    ],
    where: "Objekte ekzistuese, objekte para dorëzimit, objekte pas renovimit dhe kudo ku sistemi nuk është testuar prej kohësh."
  },

  {
    title: "Mirëmbajtje dhe servis",
    tag: "Mirëmbajtje",
    summary: "Kontroll periodik, riparime dhe modernizim — që sistemi të mos jetë i harruar deri ditën kur duhet.",
    points: ["Kontroll periodik", "Riparime dhe komponentë", "Modernizim"],
    image: "images/mirembajtje-servis.svg",
    details: "Sistemet e sigurisë së jetës janë ndër të paktat pajisje në një objekt që duhet të punojnë përsosmërisht pikërisht ditën kur askush nuk e priste. Mirëmbajtja preventive i mban ato në gjendje pune: kontroll periodik i pajisjeve dhe paneleve, diagnostikim i defekteve, riparime, ndërrim i komponentëve të konsumuar dhe testim pas çdo ndërhyrjeje. Kur sistemi është i vjetër ose objekti ka ndryshuar përdorim, propozojmë modernizim me hapa të planifikuar, që puna të mos ndalet dhe kostoja të shpërndahet.",
    includes: [
      "Mirëmbajtje preventive",
      "Kontroll periodik i planifikuar",
      "Diagnostikim i defekteve",
      "Riparime dhe ndërrim komponentësh",
      "Modernizim i sistemeve ekzistuese",
      "Mbështetje teknike"
    ],
    where: "Për çdo objekt me sistem të instaluar — veçanërisht hotele, spitale, shkolla, depo dhe objekte industriale."
  }

];

/* ---------------------------------------------------------------------
   4. OBJEKTET
   Ikonat janë emra nga lista brenda script.js:
   building, hotel, home, restaurant, retail, warehouse, factory,
   school, clinic, institution, parking, office
   --------------------------------------------------------------------- */
const sectors = [
  { name: "Shtëpi",            note: "Detektim dhe alarm",       icon: "home" },
  { name: "Ndërtesa banimi",   note: "Zona dhe shkallë",         icon: "building" },
  { name: "Zyra",              note: "Detektim dhe evakuim",     icon: "office" },
  { name: "Hotele",            note: "Zonim dhe sinjalistikë",   icon: "hotel" },
  { name: "Restorante",        note: "Kuzhina dhe salla",        icon: "restaurant" },
  { name: "Qendra tregtare",   note: "Mbulim i gjerë",           icon: "retail" },
  { name: "Depo",              note: "Hapësira të larta",        icon: "warehouse" },
  { name: "Industri",          note: "Rrezik i shtuar",          icon: "factory" },
  { name: "Shkolla",           note: "Evakuim i organizuar",     icon: "school" },
  { name: "Klinika dhe spitale", note: "Kërkesa specifike",      icon: "clinic" },
  { name: "Institucione",      note: "Objekte publike",          icon: "institution" },
  { name: "Parkime",           note: "Ndriçim dhe ventilim",     icon: "parking" }
];

/* ---------------------------------------------------------------------
   5. PSE ZONE FIRE & SAFETY
   --------------------------------------------------------------------- */
const reasons = [
  {
    title: "Projektim sipas objektit",
    text: "Zgjidhja fillon me objektin, jo me katalogun. Vlerësojmë hapësirat, përdorimin dhe rrugët e daljes para se të propozojmë pajisje."
  },
  {
    title: "Instalime të rregullta",
    text: "Kabllimi, vendosja dhe lidhjet bëhen në mënyrë të organizuar dhe të dokumentuar, që mirëmbajtja e mëvonshme të jetë e thjeshtë."
  },
  {
    title: "Pajisje të përshtatshme",
    text: "Pajisja e duhur për hapësirën e duhur. Nuk propozojmë një model të vetëm për gjithë objektin kur kushtet ndryshojnë nga kati në kat."
  },
  {
    title: "Testim profesional",
    text: "Asnjë sistem nuk dorëzohet pa u testuar hallkë për hallkë — detektim, sinjalizim, ndriçim emergjent dhe funksionim i panelit."
  },
  {
    title: "Sisteme të integruara",
    text: "Aty ku projekti e kërkon, sistemi lidhet me pjesën tjetër të infrastrukturës teknike të ndërtesës në mënyrë të kontrolluar."
  },
  {
    title: "Mirëmbajtje dhe mbështetje",
    text: "Pas dorëzimit mbetemi kontakti juaj teknik: kontroll periodik, diagnostikim, riparime dhe këshillim kur objekti ndryshon."
  }
];

/* ---------------------------------------------------------------------
   6. SI FUNKSIONON
   --------------------------------------------------------------------- */
const steps = [
  { title: "Na kontaktoni",        text: "Telefonatë ose kërkesë përmes formularit. Na tregoni çfarë dini për objektin." },
  { title: "Analizojmë objektin",  text: "Shikojmë hapësirat, kthesat, shkallët, daljet dhe përdorimin real të çdo pjese." },
  { title: "Vlerësojmë nevojat",   text: "Përcaktojmë çfarë duhet mbrojtur, ku ka rrezik të shtuar dhe cilat zona ndahen." },
  { title: "Projektojmë zgjidhjen", text: "Përgatitim planin e pajisjeve, zonimin dhe rrugët e evakuimit, me ofertë të qartë." },
  { title: "Instalojmë sistemin",  text: "Vendosim pajisjet dhe bëjmë kabllimin në mënyrë të organizuar dhe të dokumentuar." },
  { title: "Konfigurojmë dhe testojmë", text: "Programojmë panelin, testojmë çdo detektor, sirenë dhe trup ndriçues emergjent." },
  { title: "Dokumentojmë dhe dorëzojmë", text: "Merrni dokumentimin e instalimit dhe udhëzimet për përdorim dhe kontroll." },
  { title: "Mirëmbajmë dhe mbështesim", text: "Vazhdojmë me kontroll periodik, servis dhe mbështetje teknike sipas marrëveshjes." }
];

/* ---------------------------------------------------------------------
   7. FORMULARI I OFERTËS
   --------------------------------------------------------------------- */
const buildingTypes = [
  "Shtëpi",
  "Ndërtesë banimi",
  "Zyra",
  "Hotel",
  "Restorant",
  "Qendër tregtare",
  "Depo",
  "Objekt industrial",
  "Shkollë",
  "Klinikë ose spital",
  "Institucion ose objekt publik",
  "Parking",
  "Projekt i ri ndërtimi",
  "Tjetër"
];

const quoteOptions = [
  "Sistem detektimi zjarri",
  "Detektim tymi",
  "Alarm për zjarr",
  "Ndriçim emergjent",
  "Sinjalistikë",
  "Pajisje kundër zjarrit",
  "Sisteme evakuimi",
  "Integrim i sistemeve",
  "Inspektim",
  "Mirëmbajtje",
  "Modernizim",
  "Konsultim teknik"
];

/* --------------------------------------------------------------------- */
window.ZONE_FS = {
  DISPLAY_PHONE, CALL_PHONE, CONTACT_EMAIL,
  AREA, SUPPORT_NOTE, LAST_UPDATED,
  TEXT, services, sectors, reasons, steps, buildingTypes, quoteOptions
};
