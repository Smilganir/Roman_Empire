// Editorial selection from the reviewed ancient-city shortlist. The marker is
// a category, not a ranking or a second population/area scale.
export const CENTRAL_CITIES: ReadonlySet<string> = new Set([
  "Roma", "Alexandria (Aegyptus)", "Antiochia (Syria)", "Carthago", "Ephesus",
  "Hierosolyma", "Lepcis Magna", "Lugdunum", "Corinthia", "Londinium",
  "Rhodus", "Athenae", "Syracusae", "Capua", "Pompeii",
]);

type Story = { from: number; text: string };
type Pilot = { center: [number, number]; zoom: number; bearing: number; stories: Story[] };
export const CITY_PILOTS: Readonly<Record<string, Pilot>> = {
  Ephesus: {
    // Focus between the theatre and library rather than fitting all the archaeological city blocks.
    center: [27.34184, 37.94013], zoom: 15.9, bearing: -22,
    stories: [
      { from: -Infinity, text: "A Hellenistic theatre stood on the slope above Ephesus before its Roman rebuilding." },
      { from: 85, text: "An inscription dates a Roman phase of the Great Theatre’s stage building to AD 85." },
      { from: 117, text: "The Great Theatre already had a Roman stage building. An inscription dates work on the Library of Celsus to around AD 117." },
    ],
  },
  "Lepcis Magna": {
    center: [14.29132, 32.63807], zoom: 15.95, bearing: -24,
    stories: [
      { from: -8, text: "The market was dedicated to Augustus in 8 BC. Its two pavilions are shown in simplified form." },
      { from: 2, text: "The market was dedicated in 8 BC. The theatre’s surviving inscription dates its dedication to AD 1–2." },
      { from: 110, text: "The market and theatre were already in use when an arch was dedicated to Trajan in AD 110." },
    ],
  },
};

// Historical notes follow the dated, sourced milestones in cityMonuments.ts.
export function centralCityStory(city: string, year: number) {
  return CITY_PILOTS[city]?.stories.filter(story => year >= story.from).at(-1)?.text;
}
