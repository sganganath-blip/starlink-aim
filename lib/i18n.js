/* Language layer: the page text is written in Danish; English is applied to the DOM text. */
const LANG=(()=>{const q=new URLSearchParams(location.search).get("lang");let s=null;try{s=localStorage.getItem("lang")}catch(e){}
  const v=q||s||(/^da\b/i.test(navigator.language||"")?"da":"en");return v==="da"?"da":"en"})();
const LOC=LANG==="da"?"da-DK":undefined;
const EX={
"skålretning":"dish aim","Placering":"Placement","Montering":"Mounting","Satellitter nu":"Satellites now",
"Henter banedata…":"Loading orbit data…","Find":"Find","Placering af skål":"Dish placement",
"Skålens vinkel over horisonten":"Dish angle above the horizon","Vender mod":"Facing","Starlink-model":"Starlink model",
"Monteringsmetode":"Mounting method","Synsfelt (°)":"Field of view (°)","90° – flad (peger lige op)":"90° – flat (points straight up)",
"Hvad blokerer udsynet?":"What blocks the view?","Ikke angivet":"Not entered","Vælg din model…":"Choose your dish model…","Frit":"Clear","Lavt hegn (~10°)":"Low fence (~10°)",
"Træ / tagryg (~25°)":"Tree / roof ridge (~25°)","Høj bygning (~45°)":"Tall building (~45°)",
"Mulige måder at montere skålen på":"Possible ways to mount the dish","I synsfeltet":"In view","Retning (over grænsen)":"Direction (above the limit)",
"Højeste 8":"Highest 8","Sat.":"Sat.","Retning":"Direction","Højde":"Elevation","Afstand":"Distance","Højde (sat.)":"Altitude (sat.)",
"Anbefalet til dig":"Recommended for you","✔ Du bruger allerede den anbefalede":"✔ You are already using the recommended one",
"Brug anbefalingen":"Use the recommendation","Hæld mere":"Tilt more","Hæld mindre":"Tilt less","horisonten":"horizon",
"Tegning – ikke et foto":"Drawing – not a photo","Peger lige op":"Points straight up","Sådan monterer du":"How to mount it",
"Bekræft på stedet":"Confirm on site","Himlen er ikke fri – find et andet sted":"The sky is not clear – find another spot",
"Mål med telefonen":"Measure with the phone","Start kompas og vinkel":"Start compass and angle","Stop":"Stop",
"Venter på sensorer…":"Waiting for sensors…","Ingen hældning.":"No tilt.","Beregner døgnet…":"Calculating the day…",
"Mange satellitter i synsfeltet":"Many satellites in view","Få satellitter i synsfeltet":"Few satellites in view","Færre satellitter i synsfeltet":"Fewer satellites in view",
"Hold frit:":"Keep clear:","ingen retning dominerer":"no direction dominates","ingen – peger lige op":"none – points straight up",
"Placering (bredde, længde)":"Position (latitude, longitude)","Retning (kompas, hvor skålen vender hen)":"Direction (compass, where the dish faces)",
"Vinkel over horisonten":"Angle above the horizon","Hældning fra vandret":"Tilt from horizontal",
"Andel af døgnets passager i synsfeltet":"Share of the day's passes in view","Montering – tal til installatøren":"Mounting – numbers for the installer",
"Flad – vandret, peger lige op":"Flat – horizontal, points straight up","Min position":"My location","Starlink-appens forhindringstjek":"the Starlink app's obstruction check",
"Banedata kunne ikke hentes.":"Orbit data could not be loaded.","Banedata er ikke tilgængelige lige nu.":"Orbit data is not available right now.",
"Skålen er vandret":"The dish is level","Vinkel målt og afkrydset nedenfor.":"Angle measured and ticked below.",
"Adresse eller koordinat":"Address or coordinates","Starlink":"Starlink"};
const RX=[
[/Model ikke valgt – der regnes med Starlink Mini \(110° synsfelt\)\. Vælg din model for et rigtigt tal\./,"Dish model not chosen – calculating with Starlink Mini (110° field of view). Choose your model for a real number."],
[/Ingen forhindringer angivet – tallet er højst, hvis intet blokerer udsynet\. Angiv dem under Placering\./,"No obstacles entered – the number is at its highest, assuming nothing blocks the view. Enter them under Placement."],
[/– døgnet rundt, for det valgte sted/,"– around the clock, for the chosen spot"],
[/– vælg for hver retning/,"– choose for each direction"],
[/af de satellit-passager, der er over (\d+)° højde\. Gennemsnit/,"of the satellite passes that are above $1° elevation. Average"],
[/– træk i tegningerne: kompasset drejer, den store tegning hælder/,"– drag the drawings: the compass turns, the large drawing tilts"],
[/\(kompas (\d+)°\) – brug en kompas-app på telefonen\./,"(compass $1°) – use a compass app on the phone."],
[/\((\d+)° fra vandret\)\./,"($1° from horizontal)."],
[/Retningen betyder næsten ingenting her \(under (\d+) procentpoint\)\. Vælg den retning, hvor du har mest frit udsyn\./,"Direction hardly matters here (under $1 percentage points). Pick the direction where you have the clearest view."],
[/Klik på kortet, eller søg en adresse, for at se hvilken vej og i hvilken vinkel satellitterne står\./,"Click the map, or search an address, to see which way and at what angle the satellites are."],
[/Vælg et sted: tillad positionen, tryk på kortet eller søg en adresse\./,"Pick a spot: allow your location, tap the map or search an address."],
[/ – døgnet rundt, for det valgte sted/,"  – around the clock, for the chosen spot"],
[/Mål, synsfelt og monteringsmetoder for Mini, Standard og Flat High Performance er læst fra Starlinks datablade\. High Performance er ikke bekræftet \(mål og monteringsmetode ukendte, 140° fra tredjepart\)\./,"Size, field of view and mounting methods for Mini, Standard and Flat High Performance are read from Starlink's data sheets. High Performance is not confirmed (size and mounting method unknown, 140° from a third party)."],
[/ – vælg for hver retning/," – choose for each direction"],
[/Hvad blokerer udsynet i hver retning\? Vinklen måles /,"What blocks the view in each direction? The angle is measured "],
[/fra horisonten og op/,"from the horizon upwards"],
[/: 0° = horisonten, 90° = lige op\. En knyttet næve på strakt arm er ca\. 10°\./,": 0° = horizon, 90° = straight up. A closed fist at arm's length is about 10°."],
[/Sorteret efter hvor mange af døgnets satellit-passager skålen kan bruge \(med dine forhindringer og synsfelt\)\. Tryk på en linje for at se den på kortet\./,"Sorted by how many of the day's satellite passes the dish can use (with your obstacles and field of view). Tap a line to see it on the map."],
[/Flad = på et fladt tag eller en lodret stang\. Hældet = fx beslag på en væg eller et skråt tag\. Om den valgte skål selv kan dreje sig, har jeg ikke kontrolleret\./,"Flat = on a flat roof or a vertical pole. Tilted = e.g. a bracket on a wall or a sloping roof. I have not checked whether the chosen dish can turn itself."],
[/(\d+)° over horisonten, vender mod (\S+)/,"$1° above the horizon, facing $2"],
[/Beregner satellitternes baner for dit sted…/,"Calculating the satellite orbits for your spot…"],
[/Det tager ca\. 20–30 sekunder\. Siden er ikke gået i stå\./,"This takes about 20–30 seconds. The page has not frozen."],
[/satellitter over (\d+)° højde \(min grænse\)/,"satellites above $1° elevation (my limit)"],
[/(\d+) over horisonten i alt · højde over horisonten (.*)/,"$1 above the horizon in total · elevation $2"],
[/Himlen set nedefra\. Midten = lige op, kanten = horisonten\. Grøn = over (\d+)°\./,"The sky seen from below. Centre = straight up, edge = horizon. Green = above $1°."],
[/Ingen over (\d+)° højde lige nu/,"None above $1° elevation right now"],
[/retning (\d+)° (\S+), højde (\d+)°/,"direction $1° $2, elevation $3°"],
[/Det er satellitternes /,"This is the satellites' "],[/^placering$/,"position"],
[/ beregnet ud fra offentlige banedata \(CelesTrak\)\. Det viser /," calculated from public orbit data (CelesTrak). It does "],[/^ikke$/,"not"],
[/, hvilken satellit en given skål bruger, eller om der er frit udsyn – træer og bygninger i den retning kan blokere\. Nøjagtighed: typisk få km på satellittens position, dårligere jo ældre banedata er\. Kun Starlink-satellitter i banefilen er med; satellitter mærket \[DTC\] er til direkte kontakt med mobiltelefoner, ikke til skåle\./," show which satellite a given dish uses, or whether the view is clear – trees and buildings in that direction can block it. Accuracy: typically a few km on the satellite's position, worse the older the orbit data is. Only Starlink satellites in the orbit file are included; satellites marked [DTC] are for direct contact with mobile phones, not for dishes."],
[/Bedst ud fra satellitternes baner over (.*): (\d+)% i synsfeltet \(ikke Starlinks tilgængelighed\)\. Du behøver ikke vide noget om satellitter – følg tegningerne nedenfor\./,"Best based on the satellite orbits over $1: $2% in view (not Starlink availability). You do not need to know anything about satellites – follow the drawings below."],
[/^dit sted$/,"your spot"],
[/Montér skålen /,"Mount the dish "],[/^vandret$/,"level"],[/, så den peger lige op\./,", so it points straight up."],
[/Vend skålen mod /,"Turn the dish to face "],[/ og hæld den, så den peger /," and tilt it so it points "],[/(\d+)° over horisonten$/,"$1° above the horizon"],
[/^(✔ )?(Mange satellitter i synsfeltet|Færre satellitter i synsfeltet|Få satellitter i synsfeltet) – (\d+)% i synsfeltet$/,(m,a,b,c)=>(a||"")+EX[b]+" – "+c+"% in view"],
[/Grøn: mange satellitter i synsfeltet med denne montering\./,"Green: many satellites are in the dish's view with this mounting."],
[/Ikke grøn endnu: træk i tegningerne nedenfor \(eller tryk 'Brug anbefalingen'\) og find et sted, hvor banneret bliver grønt\./,"Not green yet: drag in the drawings below (or press 'Use the recommendation') until the banner turns green."],
[/ – træk i tegningerne: kompasset drejer, den store tegning hælder/," – drag in the drawings: the compass turns, the big drawing tilts"],
[/(\d+)° over horisonten · peger lige op/,"$1° above the horizon · points straight up"],[/(\d+)° over horisonten · vender mod (\S+)/,"$1° above the horizon · facing $2"],
[/Blå kegle = skålens synsfelt \((\d+)°\)\. Hold den fri for forhindringer\./,"Blue cone = the dish's field of view ($1°). Keep it free of obstacles."],
[/Mål ikke bekræftet\. /,"Size not confirmed. "],[/Skålen er (\d+) cm bred\. /,"The dish is $1 cm wide. "],[/Fast retning \(kan ikke hældes\)\. /,"Fixed direction (cannot be tilted). "],
[/Hvid kegle = synsfelt \((\d+)°\)\. Træk for at hælde\./,"White cone = field of view ($1°). Drag to tilt."],
[/Rørmontering \(pipe adapter\)/,"Pipe adapter"],[/Kickstand/,"Kickstand"],[/Flad montering \(flat mount\)/,"Flat mount"],[/Stang \(ikke bekræftet\)/,"Pole (not confirmed)"],[/Kilemontering \(wedge mount\)/,"Wedge mount"],
[/Vender mod (\S+) \((\d+)°\)/,"Facing $1 ($2°)"],
[/Find stedet: /,"Find the spot: "],[/Montér skålen vandret, så den peger lige op\./,"Mount the dish level, so it points straight up."],
[/Drej skålens forside mod /,"Turn the front of the dish to face "],[/ \(kompas (\d+)°\) – brug en kompas-app på telefonen\./," (compass $1°) – use a compass app on the phone."],
[/Hæld skålen så den peger /,"Tilt the dish so it points "],[/ \((\d+)° fra vandret\)\./," ($1° from horizontal)."],
[/Hold hele synsfeltet \((\d+)°\) frit for træer, tag og bygninger\. Tjek med /,"Keep the whole field of view ($1°) clear of trees, roofs and buildings. Check with "],[/Starlink-appens forhindringstjek\./,"the Starlink app's obstruction check."],
[/Jeg har kigget mod (\S+): himlen er fri ned til (\d+)° over horisonten \(ingen træer\/bygninger i synsfeltet\)/,"I have looked towards $1: the sky is clear down to $2° above the horizon (no trees/buildings in the field of view)"],
[/Jeg har kigget mod himlen: himlen/,"I have looked at the sky: the sky"],
[/Jeg har målt skålens vinkel: (\d+)° over horisonten \((\d+)° fra vandret\)/,"I have measured the dish angle: $1° above the horizon ($2° from horizontal)"],
[/✔ Bekræftet – klar til at fastgøre skålen\./,"✔ Confirmed – ready to fix the dish in place."],[/Afkryds begge, når du har tjekket på stedet\./,"Tick both when you have checked on site."],
[/Beregningen bruger satellitternes baner lige nu \(24 timer\)\. Starlink flytter og tilføjer satellitter over måneder, så tallet er et øjebliksbillede – ikke en garanti for måneder frem\. Retningen \(fx syd\) og et frit syn mod himlen holder normalt bedst; tjek igen om nogle måneder\./,"The calculation uses the satellites' orbits right now (24 hours). Starlink moves and adds satellites over months, so the number is a snapshot – not a guarantee for months ahead. The direction and a clear view of the sky usually last best; check again in a few months."],
[/Tryk et nyt sted på kortet \(eller flyt nålen\)\. Kontrollen starter forfra\./,"Tap a new spot on the map (or move the pin). The check starts over."],
[/Mindst (\d+) satellitter i synsfeltet på noget tidspunkt \(gennemsnit (\d+)\)\. Tidspunkter uden nogen: (\d+) af (\d+)\./,"At least $1 satellites in view at any time (average $2). Moments with none: $3 of $4."],[/Andel af døgnets satellit-passager i synsfeltet: (\d+)% – ikke tilgængelighed\./,"Share of the day's satellite passes in view: $1% – not availability."],
[/ i synsfeltet, færrest /," in view, fewest "],[/(\d+) af (\d+) tidspunkter uden nogen/,"$1 of $2 moments with none"],
[/Himlen set nedefra \(midten = lige op\)\. Blå = hvor satellitterne er i døgnet \(mørk = sjældent, kraftig = ofte\)\. Rød = blokeret af forhindring\. Mørk = uden for skålens synsfelt\. Stiplet ring = (\d+)° højde\./,"The sky seen from below (centre = straight up). Blue = where the satellites are during the day (dark = rarely, strong = often). Red = blocked by an obstacle. Dark = outside the dish's field of view. Dashed ring = $1° elevation."],
[/Pas på: (.*) er delvist blokeret eller uden for skålens synsfelt\./,"Watch out: $1 is partly blocked or outside the dish's field of view."],
[/Vejledende: procenten er andelen af satellit-passager i skålens synsfelt – ikke Starlinks tilgængelighed, hastighed eller en garanti\. Betegnelserne er min tommelfingerregel, ikke Starlinks krav\. Beregningen viser, hvor satellitterne er \(banedata fra CelesTrak, 24 timer frem i trin på 10 min\) – ikke om træer eller bygninger faktisk blokerer\. Skålens synsfelt og om den kan stå flad\/hældet afhænger af modellen\. Tjek lokale regler \(kommune, fredede bygninger\) før montering\. Starlink-appens forhindringstjek på den rigtige skål er den endelige test\./,"Guide only: the percentage is the share of satellite passes in the dish's view – not Starlink availability, speed or a guarantee. The labels are my rule of thumb, not a Starlink requirement. The calculation shows where the satellites are (orbit data from CelesTrak, 24 hours ahead in 10-minute steps) – not whether trees or buildings actually block. The dish's field of view and whether it can be mounted flat/tilted depends on the model. Check local rules (municipality, listed buildings) before mounting. The Starlink app's obstruction check on the real dish is the final test."],
[/Lad telefonen vise, om skålen peger rigtigt\. Læg telefonen /,"Let the phone show whether the dish points correctly. Lay the phone "],[/^fladt på skålens forside$/,"flat on the front of the dish"],[/, med telefonens /,", with the phone's "],[/^top pegende ned ad skråningen$/,"top pointing down the slope"],[/ \(den vej skålen vender\)\./," (the way the dish faces)."],
[/Virker kun på en telefon med sensorer\. Uden telefon: brug en kompas-app og tegningerne nedenfor\./,"Only works on a phone with sensors. Without a phone: use a compass app and the drawings below."],
[/Telefonen sender ingen sensordata\. Brug en telefon, og tillad adgang til bevægelse og retning\./,"The phone sends no sensor data. Use a phone, and allow access to motion and orientation."],
[/Adgang til sensorerne blev afvist\./,"Access to the sensors was refused."],[/Kunne ikke få adgang til sensorerne\./,"Could not get access to the sensors."],
[/Ingen kompas i denne telefon – brug en kompas-app og vend mod (\S+) \((\d+)°\)/,"No compass in this phone – use a compass app and face $1 ($2°)"],
[/Retning OK \((\d+)°, mål (\d+)°\)/,"Direction OK ($1°, target $2°)"],
[/Drej (\d+)° mod (højre|venstre) \(nu (\d+)°, mål (\d+)°\)/,(m,a,d,n,t)=>`Turn ${a}° ${d==="højre"?"right":"left"} (now ${n}°, target ${t}°)`],
[/Gør skålen vandret \((\d+)° fra vandret\)/,"Make the dish level ($1° from level)"],[/Hældning OK \((\d+)° fra vandret\)/,"Tilt OK ($1° from horizontal)"],
[/Hæld (\d+)° (mindre|mere) \(nu (\d+)°, mål (\d+)°\)/,(m,a,d,n,t)=>`Tilt ${a}° ${d==="mindre"?"less":"more"} (now ${n}°, target ${t}°)`],
[/Tolerance: ±10° retning, ±5° hældning \(min tommelfingerregel\)\./,"Tolerance: ±10° direction, ±5° tilt (my rule of thumb)."],
[/ Ikke testet på en rigtig telefon endnu\./," Not tested on a real phone yet."],
[/Kompasset viser magnetisk nord, rettet til rigtig nord med modellen WMM2025 \((.*)\)\./,"The compass shows magnetic north, corrected to true north with the WMM2025 model ($1)."],
[/Kompasset viser magnetisk nord\. Der er ikke rettet for misvisning\./,"The compass shows magnetic north. No correction for declination has been applied."],
[/misvisning ([+\-−]?[\d.,]+)°/,"declination $1°"],
[/ satellitter · banedata fra ca\. /," satellites · orbit data from about "],[/ \((\d+) t gammel\)/," ($1 h old)"],[/– forældet, positionerne kan være upræcise/,"– outdated, the positions may be imprecise"],
[/Adressen blev ikke fundet\. Klik på kortet i stedet\./,"The address was not found. Tap the map instead."],
[/Adressesøgningen er ikke tilgængelig lige nu\. Klik på kortet i stedet\./,"Address search is not available right now. Tap the map instead."],
[/Din browser kan ikke finde din position\./,"Your browser cannot find your position."],[/Positionen blev ikke delt\./,"The location was not shared."]
];
function tx(s){
  if(LANG==="da"||!s)return s;
  const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2];
  if(!core)return s;
  if(EX[core]!==undefined)return m[1]+EX[core]+m[3];
  let r=core;for(const [a,b] of RX)r=r.replace(a,b);
  return r===core?s:m[1]+r+m[3];
}
function trTree(root){
  if(LANG==="da")return;
  if(root.nodeType===3){const v=tx(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return}
  if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){const v=tx(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
  const els=[root,...root.querySelectorAll("[placeholder],[title]")];
  for(const e of els)for(const a of ["placeholder","title"])if(e.hasAttribute&&e.hasAttribute(a)){const v=tx(e.getAttribute(a));if(v!==e.getAttribute(a))e.setAttribute(a,v)}
}
if(LANG==="en"){
  document.documentElement.lang="en";
  const oa=window.alert;window.alert=m=>oa.call(window,tx(String(m)));
  new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")trTree(m.target);else m.addedNodes.forEach(trTree)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
  trTree(document.body);
}
function setLang(v){try{localStorage.setItem("lang",v)}catch(e){}location.reload()}
