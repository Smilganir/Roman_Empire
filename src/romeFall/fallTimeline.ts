/**
 * The fall story's timeline shape, passed to the shared Timeline component.
 *
 * The rise story is the spec: the same track, the same bust row, the same reign
 * bars, era medals and axis. Only the data and the numbers differ, so both
 * stories are one component and one design system.
 */
import type { Emperor, MapEvent, TimelineRow } from "../types";
import type { TimelineConfig } from "../Timeline";
import {
  FALL_CHAPTERS,
  FALL_EMPERORS,
  FALL_EVENTS,
  FALL_FIRST_YEAR,
  FALL_LAST_YEAR,
  FALL_PERIOD_COLORS,
  fallChapterFor,
  fallReignLabel,
} from "./fallData";

/** Portrait files, in public/images/busts-fall. A photographed bust where one
 *  survives, otherwise the coin portrait of the emperor. */
const FALL_BUSTS: Record<string, string> = {
  "Hadrian": "Hadrian",
  "Antoninus Pius": "Antoninus_Pius",
  "Marcus Aurelius": "Marcus_Aurelius",
  "Lucius Verus": "Lucius_Verus",
  "Commodus": "Commodus",
  "Pertinax": "Pertinax",
  "Didius Julianus": "Didius_Julianus",
  "Septimius Severus": "Septimius_Severus",
  "Caracalla": "Caracalla",
  "Geta": "Geta",
  "Macrinus": "Macrinus",
  "Elagabalus": "Elagabalus",
  "Severus Alexander": "Severus_Alexander",
  "Maximinus Thrax": "Maximinus_Thrax",
  "Gordian I": "Gordian_I",
  "Gordian II": "Gordian_II",
  "Pupienus": "Pupienus",
  "Balbinus": "Balbinus",
  "Gordian III": "Gordian_III",
  "Philip I": "Philip_I",
  "Philip II": "Philip_II",
  "Decius": "Decius",
  "Herennius Etruscus": "Herennius_Etruscus",
  "Hostilian": "Hostilian",
  "Trebonianus Gallus": "Trebonianus_Gallus",
  "Volusianus": "Volusianus",
  "Aemilianus": "Aemilianus",
  "Valerian": "Valerian",
  "Gallienus": "Gallienus",
  "Claudius Gothicus": "Claudius_Gothicus",
  "Quintillus": "Quintillus",
  "Aurelian": "Aurelian",
  "Tacitus": "Tacitus",
  "Florian": "Florian",
  "Probus": "Probus",
  "Carus": "Carus",
  "Carinus": "Carinus",
  "Numerian": "Numerian",
  "Diocletian": "Diocletian",
  "Maximian": "Maximian",
  "Galerius": "Galerius",
  "Constantius I": "Constantius_I",
  "Severus II": "Severus_II",
  "Maxentius": "Maxentius",
  "Licinius": "Licinius",
  "Constantine I": "Constantine_I",
  "Constantine II": "Constantine_II",
  "Constans": "Constans",
  "Constantius II": "Constantius_II",
  "Magnentius": "Magnentius",
  "Julian": "Julian",
  "Jovian": "Jovian",
  "Valentinian I": "Valentinian_I",
  "Valens": "Valens",
  "Gratian": "Gratian",
  "Valentinian II": "Valentinian_II",
  "Magnus Maximus": "Magnus_Maximus",
  "Eugenius": "Eugenius",
  "Theodosius I": "Theodosius_I",
  "Arcadius": "Arcadius",
  "Honorius": "Honorius",
  "Theodosius II": "Theodosius_II",
  "Valentinian III": "Valentinian_III",
  "Marcian": "Marcian",
  "Petronius Maximus": "Petronius_Maximus",
  "Avitus": "Avitus",
  "Majorian": "Majorian",
  "Libius Severus": "Libius_Severus",
  "Anthemius": "Anthemius",
  "Glycerius": "Glycerius",
  "Julius Nepos": "Julius_Nepos",
  "Romulus Augustulus": "Romulus_Augustulus",
  "Leo I": "Leo_I",
  "Leo II": "Leo_II",
  "Zeno": "Zeno",
};

/** Chapter start years, as the era medals the rise story uses. */
const FALL_ERAS = FALL_CHAPTERS.map((chapter) => ({
  order: chapter.id,
  year: chapter.from,
  roman: chapter.roman,
  lines: chapter.lines,
}));

/** The five dates the axis carries as bronze beads, one per chapter boundary. */
const FALL_AXIS_MARKS = [
  { year: 117, label: "117 AD" },
  { year: 235, label: "235 AD" },
  { year: 284, label: "284 AD" },
  { year: 337, label: "337 AD" },
  { year: 410, label: "410 AD" },
  { year: 476, label: "476 AD" },
];

export const FALL_EMPEROR_ROWS: Emperor[] = FALL_EMPERORS.map((emperor) => {
  const chapter = fallChapterFor(emperor.start);
  return {
    name: emperor.name,
    alias: emperor.name,
    ruleStart: emperor.start,
    ruleEnd: emperor.end,
    rulingYearsLabel: fallReignLabel(emperor),
    shortSummary: emperor.note ?? null,
    emperorShortSummary: emperor.note ?? null,
    dynasty: chapter.lines[0],
    dynastyOrder: chapter.id,
    dynastyPeriod: `${chapter.from}–${chapter.to} AD`,
    dynastyStart: chapter.from,
    dynastyEnd: chapter.to,
    dynastyDescription: chapter.summary,
    dynastyLabel: chapter.lines.join(" "),
    group: "Empire",
  };
});

/** One row per dated event, so the axis ticks carry the event text on hover. */
export const FALL_TIMELINE_ROWS: TimelineRow[] = FALL_EVENTS.map((event) => ({
  cleanYear: event.year,
  established: `${event.year} AD`,
  emperor: null,
  eventTitle: event.text,
  province: event.place,
}));

export const FALL_TIMELINE_CONFIG: TimelineConfig = {
  min: FALL_FIRST_YEAR,
  max: FALL_LAST_YEAR,
  busts: FALL_BUSTS,
  bustDir: "images/busts-fall",
  // The row holds this many at the 1200 px track; the rest are counted.
  maxBusts: 17,
  eras: FALL_ERAS,
  axisMarks: FALL_AXIS_MARKS,
  colorFor: (name) => {
    const emperor = FALL_EMPERORS.find((entry) => entry.name === name);
    return (emperor && FALL_PERIOD_COLORS[emperor.period]) || "#a0a18f";
  },
  nameMinYears: 20,
  lanes: 3,
  trackLabels: [{ text: "Roman emperors · after 395 West on top, East below", year: FALL_FIRST_YEAR }],
  rootClass: "timeline-fall",
};

export const FALL_MAP_EVENTS: MapEvent[] = FALL_EVENTS.map((event) => ({
  id: `fall-${event.year}-${event.place}`,
  event: event.text,
  yearLabel: event.label,
  eventYear: event.year,
  lat: event.lat,
  lon: event.lon,
  imageUrl: null,
  cloudinaryUrl: null,
  locationNote: event.place,
}));
