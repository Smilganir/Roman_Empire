# Rome, AD 117–476: the fall story

A second story line for the dashboard, on branch `rome-fall` and its own pull request.
Never merged; nothing in it goes to production without Nir's word.

## What it is

The same dashboard, switched to a second story: from Trajan's death in 117 to the deposition
of Romulus Augustulus in 476. The Eastern empire is still standing at the end of the line and
stays on the map.

- A five-chapter timeline: 117–235, 235–284, 284–376, 376–410, 410–476.
- Every emperor from Hadrian to Zeno, with reign bars coloured by period; after 395 the Western
  emperors sit on the upper half of the reign track and the Eastern ones below it.
- 50 map events with dates and places.
- A one-line note on every reign, shown when a reign bar is hovered or tapped.
- Eight dated territory stages: 117, 118, 165, 300, 395 (West and East), 410, 439, 476.

## How much material there is (assessment)

**Enough for a strong second story, with one real gap: dated borders after AD 200.**

- **Emperors.** Complete and unambiguous: about 75 reigns between Hadrian and Zeno, with
  co-emperors and usurpations. The Wikipedia "List of Roman emperors" table carries reign,
  succession and life details for every one of them; I parsed it and checked the rows used here.
  This is the strongest material of the three.
- **Events.** Rich and well dated. Every event on the map was checked against its Wikipedia
  article (dates and places; the list is at the bottom of this file).
- **Territory, and what the two published outlines actually contain.** Measured, not assumed: the
AWMC AD 117 file carries a single eastern block of about 116,000 km2 reaching to 40.8 N that the
AD 200 file does not have - Trajan's provinces of 114-116, Armenia and Mesopotamia. The AD 200
file carries about 22,000 km2 more in Britain, north to the Antonine Wall, and about 23,000 km2
more on the middle Euphrates. So 117 is drawn as published, 118 is that outline cut back to the
Euphrates (Hadrian's evacuation), and 165 restores upper Mesopotamia after the war of 161-166
(Nisibis stayed Roman from 165, though the province was organised only in 198). From 165 on the
Antonine strip in Britain is cut away again, since Rome gave it up about 162. Point tests on the
finished polygons: Zeugma, Samosata, Melitene and Satala stay inside at 118; Nisibis, Singara,
Amida and Edessa fall outside at 118 and come back at 165.

**Territory.** The real constraint. The Ancient World Mapping Center, which supplies the
  rise story's borders, publishes dated outlines only for 60 BC, 117 and 200. There is no
  published outline for 118, 165, 271, 395 or 476 in that dataset. Those stages had to be
  built by cutting the published outlines along documented boundaries: 118 from the AD 117
  outline, 165 and everything after it from the AD 200 extent. They are labelled schematic in
  the app, the app says so in the About popup, and a schematic stage's area is printed as
  approximate (≈2.2M km²) because the last digits of a hand-drawn cut mean nothing. Only AD 117
  is a published outline printed exactly.
- **Busts.** The rise story's busts come from Nir's Tableau workbook and stop at Trajan, so the
  fall story has no portrait row. Reign bars and period colours carry the timeline instead.
  Adding ~75 portraits would need a new image pipeline and a licence review per image.

## Data and method

- `public/data/rome-fall/fall-territory.v1.geojson` — seven polygons (six stages; 395 has a
  Western and an Eastern part).
  - **117** and **200**: the published AWMC extents, repaired and dissolved, exactly as the
    rise story uses them.
  - **300**: the AD 200 extent minus Dacia (north of the Danube) and the Agri Decumates.
  - **395**: the 300 extent cut West/East along the documented division — Singidunum on the
    Danube, down to the Adriatic, then the Tripolitania boundary in Africa.
  - **410**: the Western part without Britain.
  - **439**: the Western part without Britain or its African provinces.
  - **476**: the Eastern part, unchanged.
  - Geometry simplified to 0.004° for the web; areas recomputed after simplification.
- `src/romeFall/fallData.ts` — chapters, emperors, events, stages.
- `src/romeFall/FallTimeline.tsx`, `FallApp.tsx`, `fall.css` — the fall view.
- `src/App.tsx` — one switch: the fall view is the default on this branch, with a button back
  to the rise story.
- `public/images/frame-background-fall.png` — the dashboard frame with the title line changed
  from "ESTABLISHMENT 79BC-117AD" to "THE FALL OF ROME · AD 117–476".

## Assumptions logged

1. **Where the empire ends.** 476 is the end of the Western empire; the Eastern empire stays
   visible. The map does not draw Odoacer's kingdom or the other successor states as Roman.
2. **Chapter 3 runs 284–376**, not 284–337, to bridge the gap noted in the plan; the East/West
   division of 364 is an event, not a border change.
3. **Schematic cuts.** Dacia, the Agri Decumates, the 395 line and the 439 African loss are
   drawn by hand from documented boundaries. They are marked "schematic" in the stage card.
4. **Britain** is drawn as Roman until 410, when it drops out of the Western stage (a
   hand-drawn cut around the island), and the African provinces drop at 439.
5. **Territory colours** are by era (Empire, West, East), not by conqueror: the fall story is
   not about conquest.
6. **No roads layer.** The rise story's road composite is clipped to its own dated borders;
   showing it here would put roads outside the territory held. The layer switch is present but
   empty, and the About popup says roads are not part of this story yet.
7. **Area totals** are computed from the drawn outlines with an equal-area projection, so they
   are as approximate as the outlines.
8. **Aqueducts, cities and the 3D city views** are the same data as the rise story. The cities
   and their monuments are earlier than the fall years shown; they are context, not evidence of
   what stood in 476.

## Event dates and places checked

117 Trajan dies at Selinus (Wikipedia: Trajan); 122 Hadrian's Wall begun (Hadrian's Wall);
165 Antonine Plague (Antonine Plague); 166 Marcomannic Wars (Marcomannic Wars); 193 Year of the
Five Emperors (Pertinax, Didius Julianus); 212 Antonine Constitution (Caracalla); 217 Caracalla
murdered (Caracalla); 235 Maximinus proclaimed (Maximinus Thrax); 251 Abritus (Battle of
Abritus); 260 Edessa (Battle of Edessa); 260 Gallic Empire (Gallic Empire); 268 Naissus (Battle
of Naissus); 271 Dacia abandoned (Aurelian); 272 Palmyra (Palmyrene Empire); 284 Diocletian
proclaimed (Diocletian); 301 maximum prices (Diocletian); 303 persecution (Diocletian); 312
Milvian Bridge (Battle of the Milvian Bridge); 313 Milan (Edict of Milan); 325 Nicaea (First
Council of Nicaea); 330 Constantinople (Constantine the Great); 337 Constantine dies
(Constantine the Great); 363 Samarra (Battle of Samarra); 364 division (Valentinian I, Valens);
376 Goths cross the Danube (Gothic War 376–382); 378 Adrianople (Battle of Adrianople); 380
Thessalonica (Edict of Thessalonica); 395 Theodosius dies (Theodosius I); 406 Rhine crossing
(Crossing of the Rhine); 410 sack of Rome (Sack of Rome 410); 418 Visigoths in Aquitaine
(Visigothic Kingdom); 429 Vandals in Africa (Vandal Kingdom); 439 Carthage (Capture of Carthage
439); 451 Catalaunian Plains (Battle of the Catalaunian Plains); 455 sack of Rome (Sack of Rome
455); 468 Cape Bon (Vandalic War); 475/476 Romulus Augustulus, Odoacer (Romulus Augustulus);
132 Bar Kokhba revolt (Bar Kokhba revolt); 180 Marcus Aurelius dies at Vindobona (Marcus
Aurelius); 382 Treaty of 382, Goths settled as federates (Treaty of 382); 402 court moves to
Ravenna (Honorius, Ravenna); 408 Stilicho executed (Stilicho); 410 last Roman troops leave
Britain (End of Roman rule in Britain); 435 treaty at Hippo Regius (Vandal conquest of Roman
Africa); 238 Year of the Six Emperors (Year of the Six Emperors); 250 the Decian edict (Decian
persecution); 267 the Heruli raid the Aegean and reach Athens (Heruli); 271 the Aurelian Walls
begun (Aurelian Walls).

Reign dates: Wikipedia "List of Roman emperors", rows checked one by one against the parsed
table (Hadrian to Zeno). The one-line reign notes are the same table's short description of each
reign, trimmed to fit and otherwise unchanged.

Coordinates are the modern coordinates of each site; where the city exists in
`public/data/cities.json` its stored coordinates are used.

## Licence

AWMC geodata is ODbL 1.0, the same as the rise story; attribution and a link to the data are in
the About popup and the footer.
