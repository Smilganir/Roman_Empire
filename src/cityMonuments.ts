import type { CityMonument } from "./cityMonumentTypes";

const romeMunicipal = "https://www.sovraintendenzaroma.it/sites/default/files/Timeline%20unica%20foro%20romano-palatino-fori%20imperiali.pdf";
const jerusalemGates = "https://publications.iaa.org.il/cgi/viewcontent.cgi?article=1739&context=atiqot";
const pompeiiPark = "https://pompeiisites.org/wp-content/uploads/Pompeiweb2023.pdf";

/** Dates are openings, dedications or conservative phase thresholds, not uniformly construction starts. */
export const CITY_MONUMENTS: Record<string, readonly CityMonument[]> = {
  Roma: [
    { id:"pompey-theatre", title:"Theatre of Pompey", from:-55, dateLabel:"55 BC", dateNote:"Opened in 55 BC. The footprint and heights shown here are schematic.", source:"https://ancienttheatrearchive.com/theatre/pompey-theatre/", names:["Theatre of Pompey (site)"] },
    { id:"curia", title:"Curia Julia", from:-29, dateLabel:"29 BC", dateNote:"Augustus completed the Senate house in 29 BC. The surviving building was later rebuilt; it is not shown here as an exact Augustan reconstruction.", source:"https://www.sovraintendenzaroma.it/content/la-morte-di-cesare-i-lavori-di-augusto-e-la-curia-iulia", names:["Curia Julia (Senate House)"] },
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
    { id:"caesarea-hippodrome", title:"Herodian Hippodrome", from:-10, dateLabel:"c. 10 BC", dateNote:"Herod’s coastal horse- and chariot-racing track dates to the founding phase of Caesarea. Its roughly 300 m arena is represented without the later Roman central barrier. This is the earlier seafront site, not the eastern hippodrome.", source:"https://pluto.huji.ac.il/~patrichj/my_web_site/hippo-stadium.html", mass:{center:[34.89070,32.49857],span:[49,300],height:8,form:"hippodrome",bearing:12,locationSource:"https://www.openstreetmap.org/way/318664239"} },
    { id:"caesarea-theatre", title:"Roman Theatre", from:-10, dateLabel:"c. 10 BC", dateNote:"The Israel Nature and Parks Authority attributes the theatre’s first phase to Herod. The map uses Caesarea’s founding phase as the display date and does not show the later marble or modern restoration as ancient fabric.", source:"https://www.parks.org.il/reserve-park/%D7%92%D7%9F-%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%A7%D7%99%D7%A1%D7%A8%D7%99%D7%94/", mass:{center:[34.891056,32.495995],span:[87,75],height:13,form:"theatre",bearing:75,locationSource:"https://vici.org/vici/11915"} },
  ],
  Hierosolyma: [
    { id:"jerusalem-first-wall", title:"First Wall site", from:-100, until:70, dateLabel:"By c. 100 BC to AD 70", dateNote:"Approximate site of the excavated Hasmonean city wall in the Citadel's Kishle compound. The date is a late second-century BC threshold; this marker does not trace the full city wall or show today's Ottoman enclosure.", source:"https://biblical-archaeology.org/en/locations/jerusalems-hasmonean-period-city-wall/", locationSource:"https://www.openstreetmap.org/node/9366275301", site:[35.2279867,31.77516] },
    { id:"jerusalem-precinct", title:"Temple Mount precinct", from:17, dateLabel:"Herodian expansion, early 1st c. AD threshold", dateNote:"Work began under Herod around 22 BC and continued after his death. The dashed outline uses the surviving platform as an approximate reference; AD 17 is a conservative display threshold for its later phase. After AD 70 this marks the site of the former precinct, not a standing Temple.", source:"https://www.eisenbrauns.org/sample_chapter/Baruch_Chapter1.pdf", locationSource:"https://www.openstreetmap.org/relation/5862584", names:["Temple Mount platform"] },
    { id:"jerusalem-double-gate", title:"Double Gate site", from:17, until:70, dateLabel:"Herodian phase to AD 70", dateNote:"Site of the western entrance in the precinct's southern wall. AD 17 is the precinct's display threshold, not a known opening date. The marker does not reconstruct today's blocked opening or its later stonework.", source:jerusalemGates, locationSource:"https://www.openstreetmap.org/node/9351190162", site:[35.235881,31.7758378], labelSide:"left" },
    { id:"jerusalem-triple-gate", title:"Triple Gate site", from:17, until:70, dateLabel:"Herodian phase to AD 70", dateNote:"Site of an ancient southern entrance, identified with its excavated Second Temple-period stairway. AD 17 is the precinct's display threshold, not a known opening date. The later sealed facade is not reconstructed.", source:jerusalemGates, locationSource:"https://www.openstreetmap.org/node/9351241949", site:[35.2365811,31.7759467], labelSide:"right" },
    { id:"jerusalem-third-wall", title:"Third Wall findspot", from:66, until:70, dateLabel:"Late Second Temple period, before AD 70", dateNote:"Approximate excavation area in the Russian Compound, where archaeologists found a wall section and tower base. Agrippa I laid the foundations; the viewer shows the late fortification phase from the revolt in AD 66, not a proven completion year.", source:"https://publications.iaa.org.il/atiqot/vol111/iss1/6/", locationSource:"https://www.openstreetmap.org/way/29881869", site:[35.22346,31.78172] },
    { id:"jerusalem-western-wall", title:"Western Wall", from:17, dateLabel:"Early 1st c. AD", dateNote:"This is a section of the Temple Mount retaining wall. Coins from AD 15–16 below foundations near its southwestern end establish that work there continued after Herod. AD 17 is a display threshold after those coins, not a recorded completion date. The surviving outline is a locational reference; the model is not a survey of the ancient wall.", source:"https://bibleinterp.arizona.edu/articles/rep358016", names:["Western Wall"] },
  ],
  Gerasa: [
    { id:"gerasa-theatre", title:"South Theatre", from:92, dateLabel:"c. AD 90–92", dateNote:"The Jordan Tourism Board dates the theatre to AD 90–92 under Domitian. The viewer uses the later end of that range.", source:"https://international.visitjordan.com/wheretogo/jerash/", mass:{center:[35.889214,32.276806],span:[88,69],height:15,form:"theatre",bearing:34,locationSource:"https://vici.org/vici/11885"} },
    { id:"gerasa-plaza", title:"Oval Plaza", from:100, dateLabel:"1st c. AD", dateNote:"The colonnade is dated to the first century AD. AD 100 is an end-of-century display threshold, not a claimed completion year.", source:"https://www.archnet.org/sites/19683", mass:{center:[35.890602,32.277573],span:[80,90],height:7,form:"plaza",bearing:20,locationSource:"https://vici.org/vici/21605/"} },
  ],
};

export const CITY_MONUMENT_NAMES: Record<string, string> = {
  Roma: "Rome", Pompeii: "Pompeii", Ephesus: "Ephesus", "Lepcis Magna": "Lepcis Magna",
  "Heliopolis (Syria)": "Baalbek · Heliopolis", Gerasa: "Gerasa · Jerash",
  "Caesarea Maritima": "Caesarea Maritima", Hierosolyma: "Jerusalem · Hierosolyma",
};

export const CITY_MONUMENT_YEARS = [...new Set(Object.values(CITY_MONUMENTS).flatMap(entries => entries.flatMap(monument => monument.until === undefined ? [monument.from] : [monument.from, monument.until])))].filter(year => year >= -79 && year <= 117);
export const POMPEII_ERUPTION_YEAR = 79;
export function showMonumentAtYear(city: string, milestone: number, year: number, until = Infinity) {
  return year >= milestone && year < until && (city !== "Pompeii" || year < POMPEII_ERUPTION_YEAR);
}
