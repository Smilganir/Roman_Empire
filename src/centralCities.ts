// Editorial selection from the reviewed ancient-city shortlist. The marker is
// a category, not a ranking or a second population/area scale.
export const CENTRAL_CITIES: ReadonlySet<string> = new Set([
  "Roma", "Alexandria (Aegyptus)", "Antiochia (Syria)", "Carthago", "Ephesus",
  "Hierosolyma", "Lepcis Magna", "Lugdunum", "Corinthia", "Londinium",
  "Rhodus", "Athenae", "Syracusae", "Capua", "Pompeii",
]);

type Story = { from: number; text: string; source: string };
type Venue = { id: string; caption: string; text: string; zoom: number; narrowZoom: number; bearing: number };
type Pilot = { venue?: Venue; center: [number, number]; zoom: number; bearing: number; compact?: { center?: [number, number]; zoom: number; bearing?: number }; stories: Story[] };
const romeForums = "https://www.sovraintendenzaroma.it/sites/default/files/Timeline%20unica%20foro%20romano-palatino-fori%20imperiali.pdf";
const pompeiiPark = "https://pompeiisites.org/wp-content/uploads/Pompeiweb2023.pdf";
const templePlatform = "https://www.eisenbrauns.org/sample_chapter/Baruch_Chapter1.pdf";
const ephesusTheatre = "https://www.ephesus.net/great-theatre/";

export const CITY_PILOTS: Readonly<Record<string, Pilot>> = {
  Roma: {
    center: [12.4891, 41.89245], zoom: 15.65, bearing: 38,
    compact: { center: [12.48883, 41.89245], zoom: 14.28 },
    stories: [
      { from: -Infinity, text: "The Roman Forum was the center of public life. The imperial forums shown in later years had yet to be built.", source: romeForums },
      { from: -46, text: "Caesar inaugurated his new forum in 46 BC while it was still under construction.", source: romeForums },
      { from: -2, text: "Augustus opened his forum and dedicated its Temple of Mars Ultor in 2 BC.", source: romeForums },
      { from: 80, text: "Titus opened the Colosseum with a series of games in AD 80.", source: "https://colosseo.it/en/event/blood-and-the-arena/" },
      { from: 112, text: "Trajan’s Forum opened in AD 112. Its main hall, the Basilica Ulpia, is shown in simplified form.", source: romeForums },
      { from: 113, text: "Trajan’s Column was dedicated in AD 113, a year after the main forum opened.", source: romeForums },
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
    center: [35.23263, 31.77825], zoom: 15.3, bearing: -20,
    compact: { zoom: 14.6 },
    stories: [
      { from: -Infinity, text: "Part of Jerusalem’s First Wall survives in the Citadel excavations, where it is dated to the Hasmonean period.", source: "https://biblical-archaeology.org/en/locations/jerusalems-hasmonean-period-city-wall/" },
      { from: 17, text: "Herod began enlarging the Temple Mount. Coins beneath a section of the Western Wall show work continued after his death.", source: "https://bibleinterp.arizona.edu/articles/rep358016" },
      { from: 70, text: "Roman forces destroyed the Second Temple in AD 70. The map marks the former precinct, not a standing Temple.", source: templePlatform },
    ],
  },
  Ephesus: {
    venue: { id:"ephesus-stadium", caption:"See stadium", text:"Nero’s expansion added stone seating around the long running track. The later arena inside the curved end is not shown.", zoom:16.96, narrowZoom:16.33, bearing:36 },
    center: [27.34248, 37.93879], zoom: 15.76, bearing: -28,
    compact: { center: [27.34246, 37.93846], zoom: 15.44, bearing: -27 },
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
    center: [14.29344, 32.63860], zoom: 15.79, bearing: -29,
    compact: { center: [14.29404, 32.63880], zoom: 15.06, bearing: -36 },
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
