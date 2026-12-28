/**
 * The fall story: AD 117 to 476.
 *
 * Everything here is data for the second story line of the dashboard. Dates are
 * years; a reign that starts and ends in the same year is a few months long.
 * Reign dates follow the standard chronology (the Wikipedia "List of Roman
 * emperors" table, checked row by row); notes and sources are listed in
 * docs/ROME-FALL.md.
 */

export const FALL_FIRST_YEAR = 117;
export const FALL_LAST_YEAR = 476;

export interface FallChapter {
  id: string;
  from: number;
  to: number;
  roman: string;
  lines: string[];
  summary: string;
}

/** Five chapters, as agreed on 2026-12-27. */
export const FALL_CHAPTERS: FallChapter[] = [
  {
    id: "high",
    from: 117,
    to: 235,
    roman: "Ⅰ",
    lines: ["The High Empire", "117–235"],
    summary:
      "Trajan's conquests are given up east of the Euphrates, the frontier is fortified, and citizenship is extended to every free inhabitant of the empire.",
  },
  {
    id: "crisis",
    from: 235,
    to: 284,
    roman: "Ⅱ",
    lines: ["The Crisis of the", "Third Century 235–284"],
    summary:
      "Soldiers make and unmake emperors. The frontier breaks, the empire splits into three, and one emperor restores it.",
  },
  {
    id: "restoration",
    from: 284,
    to: 376,
    roman: "Ⅲ",
    lines: ["Restoration and the", "Christian Empire 284–376"],
    summary:
      "Diocletian divides the rule, Constantine moves the capital and the empire becomes Christian.",
  },
  {
    id: "gothic",
    from: 376,
    to: 410,
    roman: "Ⅳ",
    lines: ["The Gothic Storm", "376–410"],
    summary:
      "Goths cross the Danube, the Eastern army is destroyed at Adrianople, and Rome is sacked for the first time in eight centuries.",
  },
  {
    id: "last-west",
    from: 410,
    to: 476,
    roman: "Ⅴ",
    lines: ["The Last West", "410–476"],
    summary:
      "The Western provinces fall away one by one. In 476 the last Western emperor is deposed; the Eastern empire stands.",
  },
];

export type Realm = "both" | "west" | "east";

export interface FallEmperor {
  name: string;
  start: number;
  end: number;
  period: string;
  realm: Realm;
}

/** Reign colours, in the same muted family as the rise story's emperor colours. */
export const FALL_PERIOD_COLORS: Record<string, string> = {
  "Nerva–Antonine": "#a0a18f",
  "Year of the Five": "#c4b7a6",
  Severan: "#b3957b",
  "Crisis": "#9c6f6a",
  "Illyrian": "#8d7f86",
  Tetrarchic: "#91b3d7",
  Constantinian: "#d7c1a2",
  Valentinianic: "#b4a1a3",
  Theodosian: "#a8977f",
  "Last West": "#a89888",
  Leonid: "#6f7f9a",
};

export const FALL_EMPERORS: FallEmperor[] = [
  { name: "Hadrian", start: 117, end: 138, period: "Nerva–Antonine", realm: "both" },
  { name: "Antoninus Pius", start: 138, end: 161, period: "Nerva–Antonine", realm: "both" },
  { name: "Marcus Aurelius", start: 161, end: 180, period: "Nerva–Antonine", realm: "both" },
  { name: "Lucius Verus", start: 161, end: 169, period: "Nerva–Antonine", realm: "both" },
  { name: "Commodus", start: 180, end: 192, period: "Nerva–Antonine", realm: "both" },
  { name: "Pertinax", start: 193, end: 193, period: "Year of the Five", realm: "both" },
  { name: "Didius Julianus", start: 193, end: 193, period: "Year of the Five", realm: "both" },
  { name: "Septimius Severus", start: 193, end: 211, period: "Severan", realm: "both" },
  { name: "Caracalla", start: 211, end: 217, period: "Severan", realm: "both" },
  { name: "Geta", start: 211, end: 211, period: "Severan", realm: "both" },
  { name: "Macrinus", start: 217, end: 218, period: "Severan", realm: "both" },
  { name: "Elagabalus", start: 218, end: 222, period: "Severan", realm: "both" },
  { name: "Severus Alexander", start: 222, end: 235, period: "Severan", realm: "both" },
  { name: "Maximinus Thrax", start: 235, end: 238, period: "Crisis", realm: "both" },
  { name: "Gordian I", start: 238, end: 238, period: "Crisis", realm: "both" },
  { name: "Gordian II", start: 238, end: 238, period: "Crisis", realm: "both" },
  { name: "Pupienus", start: 238, end: 238, period: "Crisis", realm: "both" },
  { name: "Balbinus", start: 238, end: 238, period: "Crisis", realm: "both" },
  { name: "Gordian III", start: 238, end: 244, period: "Crisis", realm: "both" },
  { name: "Philip I", start: 244, end: 249, period: "Crisis", realm: "both" },
  { name: "Philip II", start: 247, end: 249, period: "Crisis", realm: "both" },
  { name: "Decius", start: 249, end: 251, period: "Crisis", realm: "both" },
  { name: "Herennius Etruscus", start: 251, end: 251, period: "Crisis", realm: "both" },
  { name: "Hostilian", start: 251, end: 251, period: "Crisis", realm: "both" },
  { name: "Trebonianus Gallus", start: 251, end: 253, period: "Crisis", realm: "both" },
  { name: "Volusianus", start: 251, end: 253, period: "Crisis", realm: "both" },
  { name: "Aemilianus", start: 253, end: 253, period: "Crisis", realm: "both" },
  { name: "Valerian", start: 253, end: 260, period: "Crisis", realm: "both" },
  { name: "Gallienus", start: 253, end: 268, period: "Crisis", realm: "both" },
  { name: "Claudius Gothicus", start: 268, end: 270, period: "Illyrian", realm: "both" },
  { name: "Quintillus", start: 270, end: 270, period: "Illyrian", realm: "both" },
  { name: "Aurelian", start: 270, end: 275, period: "Illyrian", realm: "both" },
  { name: "Tacitus", start: 275, end: 276, period: "Illyrian", realm: "both" },
  { name: "Florian", start: 276, end: 276, period: "Illyrian", realm: "both" },
  { name: "Probus", start: 276, end: 282, period: "Illyrian", realm: "both" },
  { name: "Carus", start: 282, end: 283, period: "Illyrian", realm: "both" },
  { name: "Carinus", start: 283, end: 285, period: "Illyrian", realm: "both" },
  { name: "Numerian", start: 283, end: 284, period: "Illyrian", realm: "both" },
  { name: "Diocletian", start: 284, end: 305, period: "Tetrarchic", realm: "both" },
  { name: "Maximian", start: 286, end: 305, period: "Tetrarchic", realm: "both" },
  { name: "Galerius", start: 305, end: 311, period: "Tetrarchic", realm: "both" },
  { name: "Constantius I", start: 305, end: 306, period: "Tetrarchic", realm: "both" },
  { name: "Severus II", start: 306, end: 307, period: "Tetrarchic", realm: "both" },
  { name: "Maxentius", start: 306, end: 312, period: "Tetrarchic", realm: "west" },
  { name: "Licinius", start: 308, end: 324, period: "Tetrarchic", realm: "east" },
  { name: "Constantine I", start: 306, end: 337, period: "Constantinian", realm: "both" },
  { name: "Constantine II", start: 337, end: 340, period: "Constantinian", realm: "west" },
  { name: "Constans", start: 337, end: 350, period: "Constantinian", realm: "west" },
  { name: "Constantius II", start: 337, end: 361, period: "Constantinian", realm: "east" },
  { name: "Magnentius", start: 350, end: 353, period: "Constantinian", realm: "west" },
  { name: "Julian", start: 361, end: 363, period: "Constantinian", realm: "both" },
  { name: "Jovian", start: 363, end: 364, period: "Constantinian", realm: "both" },
  { name: "Valentinian I", start: 364, end: 375, period: "Valentinianic", realm: "west" },
  { name: "Valens", start: 364, end: 378, period: "Valentinianic", realm: "east" },
  { name: "Gratian", start: 375, end: 383, period: "Valentinianic", realm: "west" },
  { name: "Valentinian II", start: 375, end: 392, period: "Valentinianic", realm: "west" },
  { name: "Magnus Maximus", start: 383, end: 388, period: "Valentinianic", realm: "west" },
  { name: "Eugenius", start: 392, end: 394, period: "Valentinianic", realm: "west" },
  { name: "Theodosius I", start: 379, end: 395, period: "Theodosian", realm: "both" },
  { name: "Arcadius", start: 395, end: 408, period: "Theodosian", realm: "east" },
  { name: "Honorius", start: 395, end: 423, period: "Theodosian", realm: "west" },
  { name: "Theodosius II", start: 408, end: 450, period: "Theodosian", realm: "east" },
  { name: "Valentinian III", start: 425, end: 455, period: "Theodosian", realm: "west" },
  { name: "Marcian", start: 450, end: 457, period: "Theodosian", realm: "east" },
  { name: "Petronius Maximus", start: 455, end: 455, period: "Last West", realm: "west" },
  { name: "Avitus", start: 455, end: 456, period: "Last West", realm: "west" },
  { name: "Majorian", start: 457, end: 461, period: "Last West", realm: "west" },
  { name: "Libius Severus", start: 461, end: 465, period: "Last West", realm: "west" },
  { name: "Anthemius", start: 467, end: 472, period: "Last West", realm: "west" },
  { name: "Glycerius", start: 473, end: 474, period: "Last West", realm: "west" },
  { name: "Julius Nepos", start: 474, end: 475, period: "Last West", realm: "west" },
  { name: "Romulus Augustulus", start: 475, end: 476, period: "Last West", realm: "west" },
  { name: "Leo I", start: 457, end: 474, period: "Leonid", realm: "east" },
  { name: "Leo II", start: 474, end: 474, period: "Leonid", realm: "east" },
  { name: "Zeno", start: 474, end: 491, period: "Leonid", realm: "east" },
];

export interface FallEvent {
  year: number;
  label: string;
  text: string;
  lat: number;
  lon: number;
  place: string;
}

/** Map pins. Dates and places as verified against the Wikipedia articles listed
 *  in docs/ROME-FALL.md; coordinates are the site's modern coordinates. */
export const FALL_EVENTS: FallEvent[] = [
  { year: 117, label: "117", place: "Selinus, Cilicia", lat: 36.27, lon: 32.28,
    text: "Trajan dies on the way home from the East. Hadrian gives up the new provinces beyond the Euphrates." },
  { year: 122, label: "122", place: "Hadrian's Wall", lat: 55.02, lon: -2.28,
    text: "Work begins on Hadrian's Wall, the first of the fixed frontiers." },
  { year: 165, label: "165", place: "the empire", lat: 41.89, lon: 12.49,
    text: "The Antonine Plague, brought back from the East, kills a large share of the army and the population." },
  { year: 166, label: "166", place: "Carnuntum", lat: 48.11, lon: 16.86,
    text: "The Marcomannic Wars begin on the Danube; Marcus Aurelius spends the rest of his reign on the frontier." },
  { year: 193, label: "193", place: "Rome", lat: 41.89, lon: 12.49,
    text: "Five emperors in one year. Septimius Severus wins and founds a dynasty." },
  { year: 212, label: "212", place: "Rome", lat: 41.89, lon: 12.49,
    text: "Caracalla's Antonine Constitution makes every free inhabitant of the empire a Roman citizen." },
  { year: 217, label: "217", place: "near Carrhae", lat: 36.86, lon: 39.03,
    text: "Caracalla is murdered on campaign against the Parthians." },
  { year: 235, label: "235", place: "Mogontiacum", lat: 49.99, lon: 8.28,
    text: "The army proclaims Maximinus Thrax. The Crisis of the Third Century begins." },
  { year: 251, label: "251", place: "Abritus", lat: 43.59, lon: 26.37,
    text: "Decius is killed fighting the Goths, the first emperor to die in battle against a foreign enemy." },
  { year: 260, label: "260", place: "Edessa", lat: 37.15, lon: 38.8,
    text: "Valerian is defeated and captured by Shapur I, the only emperor taken prisoner." },
  { year: 260, label: "260", place: "Trier", lat: 49.76, lon: 6.64,
    text: "Postumus sets up the Gallic Empire in the West; Palmyra takes the East." },
  { year: 268, label: "268", place: "Naissus", lat: 43.3, lon: 21.9,
    text: "Gallienus and Aurelian defeat a Gothic coalition at Naissus." },
  { year: 271, label: "271", place: "Sarmizegetusa", lat: 45.51, lon: 22.79,
    text: "Aurelian abandons Dacia north of the Danube and withdraws the army to the river." },
  { year: 272, label: "272", place: "Palmyra", lat: 34.55, lon: 38.27,
    text: "Aurelian takes Palmyra and brings the East back under Rome." },
  { year: 274, label: "274", place: "Rome", lat: 41.89, lon: 12.49,
    text: "The Gallic Empire submits. Aurelian is Restitutor Orbis, restorer of the world." },
  { year: 284, label: "284", place: "Nicomedia", lat: 40.76, lon: 29.92,
    text: "Diocletian is proclaimed. He rebuilds the state, the army and the tax system." },
  { year: 301, label: "301", place: "Nicomedia", lat: 40.76, lon: 29.92,
    text: "The Edict on Maximum Prices tries to stop the inflation of the third century." },
  { year: 303, label: "303", place: "Nicomedia", lat: 40.76, lon: 29.92,
    text: "The Great Persecution: the last and hardest of the persecutions of the Christians." },
  { year: 312, label: "312", place: "Milvian Bridge", lat: 41.94, lon: 12.47,
    text: "Constantine defeats Maxentius outside Rome." },
  { year: 313, label: "313", place: "Milan", lat: 45.46, lon: 9.19,
    text: "Constantine and Licinius agree to tolerate the Christians." },
  { year: 325, label: "325", place: "Nicaea", lat: 40.43, lon: 29.72,
    text: "The first ecumenical council settles the creed and the date of Easter." },
  { year: 330, label: "330", place: "Constantinople", lat: 41.01, lon: 28.98,
    text: "Constantine dedicates his new capital on the site of Byzantium." },
  { year: 337, label: "337", place: "Nicomedia", lat: 40.76, lon: 29.92,
    text: "Constantine dies. His sons divide the empire between them." },
  { year: 363, label: "363", place: "Samarra", lat: 34.2, lon: 43.87,
    text: "Julian dies on campaign in Persia and the army withdraws." },
  { year: 364, label: "364", place: "Sirmium", lat: 44.97, lon: 19.61,
    text: "Valentinian I and Valens divide the rule between West and East." },
  { year: 376, label: "376", place: "Durostorum", lat: 44.12, lon: 27.26,
    text: "Goths fleeing the Huns are allowed across the Danube. The frontier never recovers." },
  { year: 378, label: "378", place: "Adrianople", lat: 41.81, lon: 26.5,
    text: "The Eastern army is destroyed and Valens killed. No emperor had lost such a battle since Cannae." },
  { year: 380, label: "380", place: "Thessalonica", lat: 40.64, lon: 22.94,
    text: "The Edict of Thessalonica makes Nicene Christianity the religion of the empire." },
  { year: 395, label: "395", place: "Milan", lat: 45.46, lon: 9.19,
    text: "Theodosius dies. The empire is divided between his sons and never ruled as one again." },
  { year: 406, label: "406", place: "the Rhine", lat: 49.99, lon: 8.28,
    text: "Vandals, Alans and Suebi cross the frozen Rhine into Gaul." },
  { year: 410, label: "410", place: "Rome", lat: 41.89, lon: 12.49,
    text: "Alaric's Visigoths sack Rome. The city had not fallen to an enemy for eight hundred years." },
  { year: 418, label: "418", place: "Tolosa", lat: 43.62, lon: 1.44,
    text: "The Visigoths are settled in Aquitaine as federates of the empire." },
  { year: 429, label: "429", place: "Tingis", lat: 35.89, lon: -5.32,
    text: "The Vandals cross from Spain into Africa." },
  { year: 439, label: "439", place: "Carthage", lat: 36.85, lon: 10.33,
    text: "Carthage falls to the Vandals, and with it the West's richest provinces." },
  { year: 451, label: "451", place: "Catalaunian Plains", lat: 49.0, lon: 4.5,
    text: "A Roman-Gothic coalition stops Attila's Huns in Gaul." },
  { year: 455, label: "455", place: "Rome", lat: 41.89, lon: 12.49,
    text: "The Vandals sack Rome; the city is stripped again, this time by sea." },
  { year: 468, label: "468", place: "Cape Bon", lat: 37.08, lon: 11.05,
    text: "The last great attempt to retake Africa fails, and the expedition is destroyed at sea." },
  { year: 475, label: "475", place: "Ravenna", lat: 44.42, lon: 12.2,
    text: "Romulus Augustulus, a boy, is put on the Western throne." },
  { year: 476, label: "476", place: "Ravenna", lat: 44.42, lon: 12.2,
    text: "Odoacer deposes Romulus Augustulus and sends the imperial regalia to Constantinople. The Western empire ends." },
];

/** Years the year arrows and the timeline can stop on. */
export const FALL_YEARS: number[] = [
  117, 122, 138, 161, 166, 180, 193, 200, 211, 217, 222, 235, 238, 244, 249, 251,
  253, 260, 268, 270, 271, 274, 284, 300, 301, 303, 312, 313, 325, 330, 337, 363,
  364, 376, 378, 380, 395, 406, 410, 418, 429, 439, 451, 455, 468, 476,
];

export interface FallStage {
  year: number;
  label: string;
  name: string;
  kind: "sourced" | "schematic";
  note: string;
}

/** Territory stages, in order. Each stage's polygons come from
 *  public/data/rome-fall/fall-territory.v1.geojson. */
export const FALL_STAGES: FallStage[] = [
  { year: 117, label: "AD 117", name: "Trajanic extent", kind: "sourced",
    note: "Published AWMC outline." },
  { year: 200, label: "AD 200", name: "Severan extent", kind: "sourced",
    note: "Published AWMC outline." },
  { year: 300, label: "AD 300", name: "Diocletianic extent", kind: "schematic",
    note: "The published AD 200 outline without Dacia and the Agri Decumates, drawn schematically." },
  { year: 395, label: "AD 395", name: "The final division", kind: "schematic",
    note: "The 395 division between West and East, drawn schematically along the documented provincial boundary." },
  { year: 410, label: "AD 410", name: "Britain given up", kind: "schematic",
    note: "The West without Britain, which the empire stopped defending about 410." },
  { year: 439, label: "AD 439", name: "Africa lost", kind: "schematic",
    note: "The West without Britain and without its African provinces, taken by the Vandals by 439." },
  { year: 476, label: "AD 476", name: "The West ends", kind: "schematic",
    note: "The Eastern empire stands; the Western empire is gone." },
];

export function fallStageFor(year: number): FallStage {
  let current = FALL_STAGES[0];
  for (const stage of FALL_STAGES) if (stage.year <= year) current = stage;
  return current;
}

export function fallChapterFor(year: number): FallChapter {
  return FALL_CHAPTERS.find((chapter) => year >= chapter.from && year < chapter.to) ?? FALL_CHAPTERS[FALL_CHAPTERS.length - 1];
}

export function fallReignLabel(emperor: FallEmperor): string {
  return emperor.start === emperor.end ? `${emperor.start} AD` : `${emperor.start}–${emperor.end} AD`;
}
