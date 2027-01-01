import { CENTRAL_MONUMENTS } from "./centralMonuments";

// Editorial selection from the reviewed ancient-city shortlist. The marker is
// a category, not a ranking or a second population/area scale.
export const CENTRAL_CITIES: ReadonlySet<string> = new Set([
  "Roma", "Alexandria (Aegyptus)", "Antiochia (Syria)", "Carthago", "Ephesus",
  "Hierosolyma", "Lepcis Magna", "Lugdunum", "Corinthia", "Londinium",
  "Rhodus", "Athenae", "Syracusae", "Capua", "Pompeii", "Caesarea Maritima", "Ostia",
]);

type Story = { from: number; text: string; source: string };
type Venue = { id: string; alternate?: Venue; caption: string; text: string; zoom: number; narrowZoom: number; bearing: number };
type Pilot = { venue?: Venue; center: [number, number]; zoom: number; bearing: number; compact?: { center?: [number, number]; zoom: number; bearing?: number }; stories: Story[] };
const captions: Readonly<Record<string,string>> = {
  "alex-pharos":"The Ptolemaic lighthouse still guarded Roman Alexandria. This is a schematic tower on today’s shoreline.",
  "alex-heptastadion":"The causeway joined Pharos to the mainland. Its line is approximate: the ancient mole has silted into the modern peninsula.",
  "alex-serapeum":"The sanctuary on Rhakotis hill. The precinct here is schematic; the standing pillar is a late Roman addition and is not shown.",
  "antioch-porticoes":"The Roman street had narrow porticoes and shops. This short segment shows the corridor, not its exact footprint.",
  "carthage-byrsa":"Augustan fills supported a forum terrace. The later basilica is not shown.",
  "corinth-peirene":"Six openings fronted older Greek water chambers. The drawing omits later apses and columns.",
  "rhodes-stadium":"The Hellenistic stadium sat below the acropolis. Its rounded southern end follows the slope.",
  "athens-agora":"The western gate was dedicated in 11/10 BC. The later marble paving is left out.",
  "lyon-theatre":"The early theatre had two seating tiers. The later third tier is not shown.",
  "london-arena":"The first amphitheatre was built in timber around AD 74. The stone rebuild came later.",
  "capua-campanian":"Around AD 100, a larger arena began replacing the Republican one. Later decoration is omitted.",
  "syracuse-theatre":"The Hellenistic theatre was cut into the south slope. Its later Roman stage is not shown.",
};
const extended = (name: string, center: [number, number], zoom: number, compactZoom: number, bearing: number,
  anchor: string, caption: string, venueZoom: number, geographicIntro: Story, venueBearing = bearing): Pilot => {
  const entries = CENTRAL_MONUMENTS[name];
  const venueEntry = entries.find(entry => entry.id === anchor)!;
  const alternate = name === "Capua" ? {id:"capua-old-arena",caption:"See the Republican arena",text:"Excavated remains mark the earlier arena. The low ellipse does not reconstruct its lost elevation.",zoom:17.65,narrowZoom:17.2,bearing:30} : undefined;
  // Rhodus: the acropolis stadium and Apollo temple sit west of the town, so the
  // phone camera keeps both in frame instead of centring on the houses alone.
  const compact = name === "Rhodus" ? {center:[28.2145,36.4405] as [number,number],zoom:13.75,bearing:-18}
    // Athens: the outline fit pulls back to the whole ancient circuit, which
    // leaves the Acropolis and the Roman Agora as small labels in a pale field.
    // The phone camera sits just south of the Acropolis so the hill fills the
    // frame and the Agora stays in the upper half.
    : name === "Athenae" ? {center:[23.7257,37.9708] as [number,number],zoom:15.60}
    // Alexandria: a straight fit showed a block carpet with nothing in frame. The
    // phone camera now holds the shore, so the Great Harbour, the Pharos and the
    // Caesareum read together instead of inland blocks.
    : name === "Alexandria (Aegyptus)" ? {center:[29.893,31.200] as [number,number],zoom:13.75,bearing:-16}
    // Capua and Pompeii: the outline fit leaves the drawn city as a small patch
    // in a pale field, so both get a camera on the city itself.
    : name === "Capua" ? {center:[14.2515,41.0848] as [number,number],zoom:14.60}
    : name === "Pompeii" ? {center:[14.4886,40.7510] as [number,number],zoom:14.85}
    // Corinth: the outline fit ran the block carpet off every edge, so the phone
    // camera frames the whole drawn city, monuments included, with the
    // Acrocorinth ridge filling the foreground.
    : name === "Corinthia" ? {center:[22.8795,37.9058] as [number,number],zoom:14.95}
    : {zoom:compactZoom};
  return { center, zoom, bearing, compact,
    venue:{id:venueEntry.id,alternate,caption,text:captions[anchor] ?? venueEntry.dateNote,zoom:venueZoom,narrowZoom:venueZoom-.45,bearing:venueBearing},
    stories:[geographicIntro,...entries.filter(entry=>entry.from>=-79).sort((a,b)=>a.from-b.from)
      .map(entry=>({from:entry.from,text:captions[entry.id] ?? `${entry.title}: ${entry.dateLabel}.`,source:entry.source}))],
  };
};
const intro = (text:string,source:string): Story => ({from:-Infinity,text,source});
const romeForums = "https://www.sovraintendenzaroma.it/sites/default/files/Timeline%20unica%20foro%20romano-palatino-fori%20imperiali.pdf";
const pompeiiPark = "https://pompeiisites.org/wp-content/uploads/Pompeiweb2023.pdf";
const templePlatform = "https://www.eisenbrauns.org/sample_chapter/Baruch_Chapter1.pdf";
const ephesusTheatre = "https://www.ephesus.net/great-theatre/";

export const CITY_PILOTS: Readonly<Record<string, Pilot>> = {
  "Caesarea Maritima":extended("Caesarea Maritima",[34.8905,32.4995],15.15,14.70,-8,
    "caesarea-temple","See the temple platform",17.35,intro("Herod built Caesarea on the bare shore at Straton's Tower between 22 and 10/9 BC, with an artificial harbour, a street grid, a temple to Rome and Augustus, a theatre and the palace on the promontory. The street grid in this view is schematic: no modern streets survive over the ancient city, so the blocks follow the excavated cardo and decumanus alignment rather than mapped roads.","https://bibleinterp.arizona.edu/articles/pat358031"),-8),
  Ostia:{center:[12.2892,41.7548],zoom:15.55,bearing:-20,compact:{center:[12.28953,41.7552],zoom:15.05},stories:[intro("Ostia was Rome's harbour city at the Tiber mouth, with warehouses, the Forum at the crossing of the Decumanus and Cardo, and the theatre and Square of the Corporations behind the river front. The houses are illustrative. The street lines follow the mapped course of the excavated streets, from the Decumano Massimo and the Cardo Massimo to the minor lanes of the park.","https://www.ostia-antica.org/introduction/ostia-early-imperial.htm")]},
  "Alexandria (Aegyptus)":extended("Alexandria (Aegyptus)",[29.8948,31.1971],13.85,13.42,-16,
    "alex-pharos","See Pharos",17.45,intro("Alexandria stood on a low strip between the Mediterranean and Lake Mareotis. Pharos guarded the harbour entrance. Today’s shore is not the ancient waterfront. The street grid in this view is schematic: a Hellenistic grid with the Canopic Way as its wide main axis, not a survey.","https://www.cealex.org/valorisation/expositions/ports-dalexandrie/antiquite/"),-30),
  "Antiochia (Syria)":extended("Antiochia (Syria)",[36.1749,36.2060],15.23,14.66,27,
    "antioch-porticoes","See the street",17.54,intro("Antioch lay between the Orontes and the steep slopes of Mount Silpius. The later monumental boulevard and its exact ancient road alignment are not reconstructed.","https://topostext.org/place/362362PAnt"),46),
  Carthago:{...extended("Carthago",[10.32458,36.8491],15,14.50,-17,
    "carthage-byrsa","See Byrsa hill",17.1,intro("The Punic harbour basins survived below Byrsa hill. This view leaves the Roman housing off until the Augustan colony; the visible coastline is modern.","https://bollettinodiarcheologiaonline.beniculturali.it/wp-content/uploads/2019/01/6_Hurst_paper.pdf"),29),compact:{center:[10.3247,36.8465] as [number,number],zoom:14.35,bearing:-17}},
  Corinthia:extended("Corinthia",[22.8788,37.9039],15.39,14.95,11,
    "corinth-peirene","See the fountain",17.5,intro("Ancient Corinth occupied an inland terrace below Acrocorinth. The Lechaion Road led north toward the port. The Roman colony dates to 44 BC, not the start of the timeline.","https://ascsa.edu.gr/excavations/ancient-corinth/about-the-excavations-1/history-timeline"),-63),
  Rhodus:extended("Rhodus",[28.2150,36.4421],15.05,14.53,-28,
    "rhodes-stadium","See the stadium",16.96,intro("The city occupied the island’s northern tip. Its Hellenistic acropolis rose west of the harbours. No Colossus is shown standing in the Roman period.","https://www.hh.gr/en/destinations/acropolis-of-rhodes/"),150),
  Athenae:extended("Athenae",[23.7252,37.9736],15.96,15.43,2,
    "athens-agora","See the Roman Agora",17.43,intro("The new Roman marketplace developed below the north slope of the Acropolis, beside the older Greek Agora. Later versions of the Roman market and Odeion are not shown.","https://www.odap.gr/wp-content/uploads/demo_products/012_Romaiki_Agora_Athens_ENG.pdf"),-25),
  Lugdunum:extended("Lugdunum",[4.82498,45.76545],14.82,14.28,40,
    "lyon-theatre","See Fourvière theatre",17.42,intro("The colony occupied Fourvière hill. The Three Gauls arena was outside it on the Croix-Rousse slope. The Rhône and Saône basemap shows modern channels.","https://lugdunum.grandlyon.com/fr/content/download/542/3736/DOSSIER_RESSOURCE_Architecture%20et%20urbanisme.pdf?version=6"),61),
  Londinium:extended("Londinium",[-.08962,51.51225],15.64,15.0,4,
    "london-arena","See the timber arena",17.5,intro("Early Roman London grew at a Thames crossing. The first harbour sat inland of today’s north-bank frontage; the later city walls are left out.","https://www.londonmuseum.org.uk/collections/london-stories/timeline-roman-london-londinium/"),56),
  Capua:extended("Capua",[14.25255,41.0844],15.77,15.35,13,
    "capua-campanian","See the later arena",17.14,intro("Ancient Capua lay on the Campanian plain at present-day Santa Maria Capua Vetere. Its Republican amphitheatre stood just southeast of the arena that replaced it.","https://reggiadicaserta.cultura.gov.it/en/discover-the-complex/the-archaeological-circuit-of-ancient-capua/"),32),
  Syracusae:{...extended("Syracusae",[15.2830,37.0710],14.93,14.38,-34,
    "syracuse-theatre","See Neapolis theatre",17.08,intro("Ortygia sits between the bays. Inland, the Neapolis district’s Hellenistic theatre and long altar survived into the Roman city. The modern quays are not reconstructions.","https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.04.0006%3Aentry%3Dsyracuse"),4),compact:{center:[15.2845,37.0705] as [number,number],zoom:14.9}},
  Roma: {
    center: [12.4817, 41.8952], zoom: 14.15, bearing: 38,
    compact: { center: [12.48883, 41.89245], zoom: 14.15 },
    stories: [
      { from: -Infinity, text: "The Roman Forum was the center of public life. The imperial forums shown in later years had yet to be built.", source: romeForums },
      { from: -46, text: "Caesar inaugurated his new forum in 46 BC while it was still under construction.", source: romeForums },
      { from: -2, text: "Augustus opened his forum and dedicated its Temple of Mars Ultor in 2 BC.", source: romeForums },
      { from: 80, text: "Titus opened the Colosseum with a series of games in AD 80.", source: "https://colosseo.it/en/event/blood-and-the-arena/" },
      { from: 112, text: "Trajan’s Forum opened in AD 112. Its main hall, the Basilica Ulpia, is shown in simplified form.", source: romeForums },
      { from: 113, text: "Trajan’s Column was dedicated in AD 113, a year after the main forum opened.", source: romeForums },
      { from: 117, text: "Nine ancient streets are drawn here from the written sources, not from a survey: the Via Sacra, the Via Nova, the climb up the Capitoline, the climb along the Palatine and the ramp from the Velia onto the Palatine, the Vicus Tuscus, the Vicus Iugarius, the Argiletum as the axis of Nerva’s Forum, and the Via Lata. Their courses are approximate, and streets the sources do not describe are not drawn.", source: "https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/_Texts/PLATOP*/Sacra_Via.html" },
    ],
  },
  Pompeii: {
    center: [14.48965, 40.75038], zoom: 15.3, bearing: -15,
    compact: { zoom: 14.18 },
    stories: [
      { from: -Infinity, text: "A paved, porticoed forum anchored this town below Vesuvius.", source: pompeiiPark },
      { from: -70, text: "An amphitheatre was built on the eastern side of Pompeii around 70 BC. The forum lay to the west.", source: pompeiiPark },
      { from: 79, text: "Vesuvius buried the Roman town in AD 79. The dashed line marks the site; the pre-eruption buildings are no longer shown as standing.", source: "https://pompeiisites.org/en/archaeological-park-of-pompeii/press-kit/" },
    ],
  },
  Hierosolyma: {
    center: [35.2333, 31.7702], zoom: 15.5, bearing: 0,
    // The Temple Mount platform and the Western Wall are the only standing
    // remains at AD 117, so the phone frame sits on them rather than the city.
    compact: { center: [35.2355, 31.7765] as [number, number], zoom: 15.55 },
    stories: [
      { from: -Infinity, text: "Part of Jerusalem’s First Wall survives in the Citadel excavations, where it is dated to the Hasmonean period.", source: "https://biblical-archaeology.org/en/locations/jerusalems-hasmonean-period-city-wall/" },
      { from: 17, text: "Herod began enlarging the Temple Mount. Coins beneath a section of the Western Wall show work continued after his death.", source: "https://bibleinterp.arizona.edu/articles/rep358016" },
      { from: 70, text: "Roman forces destroyed the Second Temple in AD 70. The lower courses of the platform's Herodian retaining wall survive on the west, the south and the east; the western stretch is the Western Wall.", source: templePlatform },
    ],
  },
  Ephesus: {
    venue: { id:"ephesus-stadium", caption:"See stadium", text:"Nero’s expansion added stone seating around the long running track. The later arena inside the curved end is not shown.", zoom:16.96, narrowZoom:16.33, bearing:36 },
    center: [27.34248, 37.93879], zoom: 15.02, bearing: -28,
    compact: { center: [27.34246, 37.93846], zoom: 14.62, bearing: -27 },
    stories: [
      { from: -Infinity, text: "A Hellenistic theatre stood on the slope above Ephesus before its Roman rebuilding.", source: ephesusTheatre },
      { from: -3, text: "The gate at the Commercial Agora was dedicated in 3 BC. The marketplace itself was older.", source: "https://patrimonium.huma-num.fr/documents/apcd101896" },
      { from: 11, text: "The long Basilica Stoa lined the north side of the State Agora from AD 11.", source: "https://www.turkisharchaeonews.net/object/state-agora-ephesus" },
      { from: 85, text: "An inscription dates a Roman phase of the Great Theatre’s stage building to AD 85.", source: ephesusTheatre },
      { from: 90, text: "The Temple of the Sebastoi was dedicated to the Flavian imperial family in AD 89–90.", source: "https://brill.com/display/title/511" },
      { from: 117, text: "The Great Theatre already had a Roman stage building. An inscription dates work on the Library of Celsus to around AD 117.", source: "https://www.livius.org/pictures/turkey/selcuk-ephesus/ephesus-library-of-celsus/ephesus-library-of-celsus-latin-inscription/" },
    ],
  },
  "Lepcis Magna": {
    venue: { id:"lepcis-amphitheatre", caption:"See amphitheatre", text:"Dedicated in AD 56, the amphitheatre was cut into rock. Its two rounded ends meet short straight sides rather than forming an ellipse.", zoom:17.48, narrowZoom:17.12, bearing:-19 },
    center: [14.29650, 32.63400], zoom: 15.42, bearing: -29,
    compact: { center: [14.2935, 32.6364], zoom: 14.45, bearing: -36 },
    stories: [
      { from: -8, text: "The market was dedicated to Augustus in 8 BC. The two pavilion forms are schematic.", source: "https://inslib.kcl.ac.uk/irt2009/IRT319.html" },
      { from: 2, text: "The market was dedicated in 8 BC. The theatre’s surviving inscription dates its dedication to AD 1–2.", source: "https://inslib.kcl.ac.uk/irt2009/IRT321.html" },
      { from: 62, text: "A dedication to Nero dates the portico on the west quay to AD 61–62. The famous Severan harbour came later.", source: "https://ora.ox.ac.uk/objects/uuid:3869afc8-ec12-48a2-8512-95deb184ab7e/files/rns064651f" },
      { from: 110, text: "An arch was dedicated to Trajan in AD 110. The Old Forum and the portico on the west quay were already in use.", source: "https://ora.ox.ac.uk/objects/uuid:3869afc8-ec12-48a2-8512-95deb184ab7e/files/rns064651f" },
    ],
  },
};

export function centralCityStory(city: string, year: number) {
  return CITY_PILOTS[city]?.stories.filter(story => year >= story.from).at(-1);
}
