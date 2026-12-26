import type { CityMonument } from "./cityMonumentTypes";

const romeMunicipal = "https://www.sovraintendenzaroma.it/sites/default/files/Timeline%20unica%20foro%20romano-palatino-fori%20imperiali.pdf";
const spartaTheatre = "https://diazoma.gr/en/theaters/ancient-theatre-sparta/";
const spartaTheatreMass = { center:[22.42357,37.0822659] as [number, number], span:[112,78] as [number, number], height:10, bearing:7, locationSource:"https://www.openstreetmap.org/way/245265003" };
const pompeiiPark = "https://pompeiisites.org/wp-content/uploads/Pompeiweb2023.pdf";

/** Dates are openings, dedications or conservative phase thresholds, not uniformly construction starts. */
export const CITY_MONUMENTS: Record<string, readonly CityMonument[]> = {
  Roma: [
    { id:"pompey-theatre", title:"Theatre of Pompey", from:-55, dateLabel:"55 BC", dateNote:"Opened in 55 BC. The footprint and heights shown here are schematic.", source:"https://ancienttheatrearchive.com/theatre/pompey-theatre/", names:["Theatre of Pompey (site)"] },
    { id:"curia", title:"Curia Julia", from:-29, dateLabel:"29 BC", dateNote:"Augustus completed the Senate house in 29 BC. The surviving building was later rebuilt; it is not shown here as an exact Augustan reconstruction.", source:"https://www.sovraintendenzaroma.it/content/la-morte-di-cesare-i-lavori-di-augusto-e-la-curia-iulia", names:["Curia Julia (Senate House)"] },
    { id:"caesar-forum", title:"Caesar’s Forum", from:-46, dateLabel:"46 BC", dateNote:"Inaugurated in 46 BC before completion. The footprint is schematic; later rebuilding and temple fabric are not represented as the original phase.", source:romeMunicipal, names:["Forum of Caesar"] },
    { id:"augustus-forum", title:"Augustus’ Forum", from:-2, dateLabel:"2 BC", dateNote:"Augustus inaugurated the forum and its Temple of Mars Ultor in 2 BC. The monument uses a simplified footprint and temple mass.", source:romeMunicipal, names:["Forum of Augustus","Temple of Mars Ultor"] },
    { id:"peace-forum", title:"Temple of Peace", from:75, dateLabel:"AD 75", dateNote:"Vespasian’s complex was inaugurated in AD 75. The footprint represents the precinct approximately and does not include its later reconstructions.", source:romeMunicipal, names:["Temple of Peace"] },
    { id:"nerva-forum", title:"Nerva’s Forum", from:97, dateLabel:"AD 97", dateNote:"Started under Domitian and inaugurated under Nerva in AD 97. Only a schematic footprint of the narrow forum is shown.", source:romeMunicipal, names:["Forum of Nerva"] },
    { id:"colosseum", title:"Colosseum", from:80, dateLabel:"AD 80", dateNote:"Inaugural games under Titus in AD 80; the building continued to change afterward.", source:"https://colosseo.it/en/event/blood-and-the-arena/", names:["Colosseum","Colosseum (arena)"] },
    { id:"trajan-forum", title:"Trajan’s Forum", from:112, dateLabel:"AD 112", dateNote:"The main forum complex dates to AD 112. The Column has its own later date.", source:romeMunicipal, names:["Trajan's Forum","Basilica Ulpia"] },
    { id:"trajan-column", title:"Trajan’s Column", from:113, dateLabel:"AD 113", dateNote:"The column was dedicated in AD 113, after the forum opened.", source:romeMunicipal, names:["Trajan's Column"] },
  ],
  Pompeii: [
    { id:"pompeii-forum", title:"Forum", from:-100, dateLabel:"by 100 BC", dateNote:"The paved, porticoed layout developed in the third and second centuries BC. This is an end-of-century display threshold, not a founding year.", source:pompeiiPark, names:["Forum"] },
    { id:"pompeii-amphitheatre", title:"Amphitheatre", from:-70, dateLabel:"c. 70 BC", dateNote:"The archaeological park dates the Roman amphitheatre to around 70 BC.", source:pompeiiPark, names:["Amphitheatre","Amphitheatre (arena)"] },
    { id:"insula-v1", title:"Insula V 1 house", from:62, dateLabel:"by AD 62", dateNote:"The House of Caecilius Iucundus was an early Imperial residence. Its surviving transaction records span AD 52–62, so AD 62 is a conservative date for showing the occupied house, not its construction. The mass is one parcel in V 1, not a reconstruction of the whole block.", source:"https://www.pompei.numismaticadellostato.it/tappa05.html?lang=en", mass:{center:[14.48596,40.751999],span:[25,45],height:7,form:"insula",bearing:164,locationSource:"https://vici.org/vici/105060"} },
  ],
  Ephesus: [
    { id:"ephesus-theatre", title:"Great Theatre", from:85, dateLabel:"AD 85 phase", dateNote:"This shows a Roman phase anchored to the dated stage-building inscription. An earlier Hellenistic theatre stood here, and the Roman seating changed again after AD 85.", source:"https://www.ephesus.net/great-theatre/", names:["Great Theatre"] },
    { id:"celsus", title:"Library of Celsus", from:117, dateLabel:"c. AD 117 phase", dateNote:"The facade's building inscription is dated AD 112 to about 117. The viewer shows the project by that approximate date, not a verified opening or completion. Archaeological estimates for completion differ.", source:"https://www.livius.org/pictures/turkey/selcuk-ephesus/ephesus-library-of-celsus/ephesus-library-of-celsus-latin-inscription/", names:["Library of Celsus"] },
  ],
  "Lepcis Magna": [
    { id:"lepcis-market", title:"Macellum", from:-8, dateLabel:"8 BC", dateNote:"The market's dedication to Augustus is dated to 8 BC. The two pavilions are simplified massing.", source:"https://inslib.kcl.ac.uk/irt2009/IRT319.html", mass:{center:[14.291996,32.638248],span:[62,71],height:5,form:"market",bearing:-14,locationSource:"https://vici.org/vici/18033"} },
    { id:"lepcis-theatre", title:"Theatre", from:2, dateLabel:"AD 1–2", dateNote:"The dedicatory inscription dates to AD 1–2. The viewer uses the later end of that range.", source:"https://inslib.kcl.ac.uk/irt2009/IRT321.html", names:["Theatre"] },
    { id:"lepcis-trajan", title:"Arch of Trajan", from:110, dateLabel:"AD 110", dateNote:"The dedicatory inscription dates to AD 110. This is not the later Arch of Septimius Severus.", source:"https://inslib.kcl.ac.uk/irt2009/IRT353.html", mass:{center:[14.291628,32.637531],span:[9,5],height:9,form:"arch",bearing:-14,locationSource:"https://vici.org/vici/18032/?lang=en"} },
  ],
  "Heliopolis (Syria)": [
    { id:"jupiter-baalbek", title:"Temple of Jupiter", from:60, dateLabel:"c. AD 60", dateNote:"The threshold refers to the main temple's later Julio-Claudian phase, not the start of the sanctuary or completion of its later courts.", source:"https://arxiv.org/pdf/1606.05888", mass:{center:[36.203289,34.00679],span:[50,88],height:29,form:"temple",bearing:76,locationSource:"https://vici.org/vici/16415/"} },
  ],
  "Caesarea Maritima": [
    { id:"caesarea-palace", title:"Promontory Palace", from:-10, dateLabel:"Herodian founding phase, c. 10 BC", dateNote:"Excavators identify the Lower Palace with Herod's founding phase. The dashed footprint is a locational outline of the surviving lower site, not a reconstruction of all the palace or later governor’s buildings.", source:"https://journalofromanarchaeology.com/wp-content/uploads/2020/07/v11_02-Gleason.pdf", locationSource:"https://www.openstreetmap.org/way/96066573", names:["Promontory Palace site"] },
    { id:"caesarea-temple-platform", title:"Temple of Rome and Augustus", from:-10, dateLabel:"Herodian founding phase, c. 10 BC", dateNote:"Herod’s temple stood on a raised platform overlooking the harbor. This marks its approximate site, not the later octagonal church or a reconstruction of the temple.", source:"https://cris.huji.ac.il/en/publications/the-ascent-to-the-temple-platform-in-caesarea-from-the-harbor-sid/", locationSource:"https://vici.org/vici/17856", site:[34.891815,32.501122] },
    { id:"caesarea-sebastos", title:"Sebastos harbor", from:-10, dateLabel:"Inaugurated c. 10 BC", dateNote:"Approximate harbor site. Archaeology distinguishes several basins and breakwater phases. The point does not draw the full ancient shoreline or imply that all surviving breakwater remains belong to Herod’s first phase.", source:"https://www.mdpi.com/2077-1312/13/5/940", locationSource:"https://www.ancientportsantiques.com/a-few-ports/caesarea-maritima/", site:[34.890,32.503] },
    { id:"caesarea-hippodrome", title:"Herodian Hippodrome", from:-10, dateLabel:"c. 10 BC", dateNote:"Herod’s coastal horse- and chariot-racing track dates to the founding phase of Caesarea. Its roughly 300 m arena is represented without the later Roman central barrier. This is the earlier seafront site, not the eastern hippodrome.", source:"https://pluto.huji.ac.il/~patrichj/my_web_site/hippo-stadium.html", mass:{center:[34.89070,32.49857],span:[49,300],height:8,form:"hippodrome",bearing:12,locationSource:"https://www.openstreetmap.org/way/318664239"} },
    { id:"caesarea-theatre", title:"Roman Theatre", from:-10, dateLabel:"c. 10 BC", dateNote:"The Israel Nature and Parks Authority attributes the theatre’s first phase to Herod. The map uses Caesarea’s founding phase as the display date and does not show the later marble or modern restoration as ancient fabric.", source:"https://www.parks.org.il/reserve-park/%D7%92%D7%9F-%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%A7%D7%99%D7%A1%D7%A8%D7%99%D7%94/", mass:{center:[34.891056,32.495995],span:[87,75],height:13,form:"theatre",bearing:75,locationSource:"https://vici.org/vici/11915"} },
  ],
  Hierosolyma: [
    { id:"jerusalem-western-wall", title:"Western Wall", from:17, dateLabel:"Early 1st c. AD", dateNote:"This is a section of the Temple Mount retaining wall. Coins from AD 15–16 below foundations near its southwestern end establish that work there continued after Herod. AD 17 is a display threshold after those coins, not a recorded completion date. The surviving outline is a locational reference; the model is not a survey of the ancient wall.", source:"https://bibleinterp.arizona.edu/articles/rep358016", names:["Western Wall"] },
  ],
  Sparta: [
    { id:"sparta-theatre-early", title:"Sparta Theatre", from:-20, until:78, dateLabel:"c. 30–20 BC phase", dateNote:"The surviving hillside theatre developed around 30–20 BC. Its earlier mobile stage is described by the excavators but is not reconstructed here. The seating is schematic.", source:spartaTheatre, mass:{...spartaTheatreMass, form:"theatre-no-stage"} },
    { id:"sparta-theatre-flavian", title:"Sparta Theatre", from:78, dateLabel:"AD 78 stage phase", dateNote:"A fixed Roman stage building was added in AD 78. The stage and seating are illustrated as simple volumes, not an exact façade or reconstruction.", source:spartaTheatre, mass:{...spartaTheatreMass, form:"theatre"} },
    { id:"sparta-athena", title:"Athena Chalkioikos site", from:-79, dateLabel:"Older sanctuary, present at timeline start", dateNote:"The sanctuary of Athena of the Bronze House occupied the hill above the theatre. This shows the known cult site, not a surviving temple building or an AD-era construction date.", source:"https://www.archaeology.wiki/wp-content/uploads/2025/12/%CE%A4123_Ancient_Sparta_small_guide.pdf", locationSource:"https://www.openstreetmap.org/way/1448624898", site:[22.4233684,37.0827056] },
    { id:"sparta-orthia", title:"Artemis Orthia site", from:-79, dateLabel:"Older sanctuary, present at timeline start", dateNote:"This marks the earlier sanctuary near the Eurotas, not the third-century AD amphitheatre that was added later.", source:"https://intarch.ac.uk/journal/issue67/19/", locationSource:"https://www.openstreetmap.org/way/359399494", site:[22.4350964,37.0828774] },
  ],
  Gerasa: [
    { id:"gerasa-theatre", title:"South Theatre", from:92, dateLabel:"c. AD 90–92", dateNote:"The Jordan Tourism Board dates the theatre to AD 90–92 under Domitian. The viewer uses the later end of that range.", source:"https://international.visitjordan.com/wheretogo/jerash/", mass:{center:[35.889214,32.276806],span:[88,69],height:15,form:"theatre",bearing:34,locationSource:"https://vici.org/vici/11885"} },
    { id:"gerasa-plaza", title:"Oval Plaza", from:100, dateLabel:"1st c. AD", dateNote:"The colonnade is dated to the first century AD. AD 100 is an end-of-century display threshold, not a claimed completion year.", source:"https://www.archnet.org/sites/19683", mass:{center:[35.890602,32.277573],span:[80,90],height:7,form:"plaza",bearing:20,locationSource:"https://vici.org/vici/21605/"} },
  ],
};

export const CITY_MONUMENT_NAMES: Record<string, string> = {
  Roma: "Rome", Pompeii: "Pompeii", Ephesus: "Ephesus", "Lepcis Magna": "Lepcis Magna",
  "Heliopolis (Syria)": "Baalbek · Heliopolis", Gerasa: "Gerasa · Jerash",
  "Caesarea Maritima": "Caesarea Maritima", Sparta: "Sparta", Hierosolyma: "Jerusalem · Hierosolyma",
};

export const CITY_MONUMENT_YEARS = [...new Set(Object.values(CITY_MONUMENTS).flatMap(entries => entries.flatMap(monument => monument.until === undefined ? [monument.from] : [monument.from, monument.until])))].filter(year => year >= -79 && year <= 117);
export const POMPEII_ERUPTION_YEAR = 79;
export function showMonumentAtYear(city: string, milestone: number, year: number, until = Infinity) {
  return year >= milestone && year < until && (city !== "Pompeii" || year < POMPEII_ERUPTION_YEAR);
}
