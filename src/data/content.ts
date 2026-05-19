export const site = {
  name: "Futon-Haus",
  tagline: "Die Schlafwerkstatt",
  description:
    "Seit 1985 Eigene Herstellung und Direktverkauf. Individuelle Schlafberatung, Probeliegen vor Ort oder zu Hause, 4-Wochen-Testphase.",
  phoneDisplay: "06221 760538",
  phoneHref: "+496221760538",
  email: "info@futon-haus.de",
  address: "Mannheimer Str 288 (Nebengebäude), 69123 Heidelberg",
  mapsUrl: "https://maps.app.goo.gl/7WJs4DJo8Ap64dQf9",
};

export const navLinks = [
  { href: "/", label: "Startseite" },
  { href: "/konzept", label: "Konzept" },
  { href: "/produkte", label: "Produkte" },
  { href: "/angebot", label: "Angebot" },
  { href: "/beratung", label: "Beratung" },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/kontakt", label: "Kontakt" },
];

export const marqueeItems = [
  "Seit 1985 eigene Herstellung und Direktverkauf",
  "Probeliegen in Heidelberg oder zu Hause",
  "Futon-Schlafsysteme und Naturmatratzen",
  "Schlafberatung nach Ihren Bedürfnissen",
  "4-Wochen-Testphase ohne Risiko",
  "Alle Größen möglich",
];

export const phases = [
  {
    step: "",
    title: "Schlafberatung",
    text: "Individuelle Lösungen statt Standard. Wir analysieren Ihre Schlafsituation und empfehlen nur, was wirklich passt.",
  },
  {
    step: "",
    title: "Eigene Herstellung",
    text: "Seit 1985 stellen wir unsere Futons in Heidelberg her. Alle Größen, alle Anforderungen — auch ungewöhnliche.",
  },
  {
    step: "",
    title: "4-Wochen-Testphase",
    text: "Der Kauf ist erst endgültig, wenn Sie nach vier Wochen zu Hause wirklich zufrieden aufwachen.",
  },
];

export const locations = [
  {
    title: "Heidelberg",
    subtitle: "Showroom & Schlafwerkstatt",
    address: site.address,
    hours: "Termine nach Vereinbarung bis 20:00 Uhr",
    cta: "Route planen",
    href: "/heidelberg",
  },
  {
    title: "Freiburg",
    subtitle: "Regionale Beratung",
    address:
      "Alle vier Wochen vor Ort. Lassen Sie sich vor Ort beraten und testen.",
    hours: "Nach Vereinbarung",
    cta: "Beratung",
    href: "/beratung",
  },
  {
    title: "Stuttgart bis München",
    subtitle: "Regionale Touren",
    address:
      "Freitags an der A81, Samstag und Sonntag bis München. Beratung und teilweise direkte Lieferung.",
    hours: "Nach Vereinbarung",
    cta: "Beratung",
    href: "/beratung",
  },
];

export const painPoints = [
  "Sie suchen eine neue Matratze und mögen die üblichen Systeme nicht?",
  "Sie sind auf Ihrem Gabbeh-Teppich eingeschlafen und haben wunderbar geschlafen?",
  "Eine Isomatte fühlt sich besser an als Ihr Bett zu Hause?",
  "Ihre Rückenschmerzen sind morgens schlimmer als am Rest des Tages?",
  "Ein teures Boxspring­bett hat nicht geholfen?",
  "Physiotherapie ist für kurze Zeit wirksam, aber nicht dauerhaft?",
  "Der Orthopäde findet keine Ursache, aber die Beschwerden bleiben?",
  "Die Bilder von der MRT-Untersuchung helfen nicht weiter?",
];

export type BlogPost = {
  title: string;
  slug: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "10 Jahre und länger — immer wieder gut aufwachen",
    slug: "10-jahre-und-laenger-und-immer-wieder-gut-aufwachen",
    date: "2026-03-11",
    category: "Schlafberatung",
    excerpt: "Futons halten deutlich länger als viele Menschen denken. Ein Überblick über Lebensdauer und Wertstabilität.",
    content: `Futons und Futon-Matratzen können wirtschaftlich die bessere Entscheidung sein. In unserer Erfahrung zeigen sich zwei typische Zeiträume sehr deutlich: Viele moderne Matratzen werden nach vier bis sieben Jahren problematisch. Gute Futon-Systeme werden dagegen oft zehn, zwölf oder sogar sechzehn Jahre genutzt.

Wenn Menschen zum ersten Mal zu uns kommen, berichten sie häufig von Beschwerden im unteren Rücken oder entlang der Wirbelsäule. Besonders auffällig: Die Probleme sind morgens am stärksten. Nach dem Aufstehen und etwas Bewegung wird es meistens besser. Wird dann nach dem Alter der Matratze gefragt, liegt die Antwort oft genau in diesem Bereich von vier bis sieben Jahren.

Ganz anders hören sich Gespräche mit langjährigen Futon-Haus Kunden an. Manche melden sich nach zehn oder zwölf Jahren, weil sie irgendwo gehört haben, eine Matratze müsse aus hygienischen Gründen nach acht bis zehn Jahren ersetzt werden. Im Gespräch zeigt sich dann oft: Der Futon sieht gut aus, der Schlaf ist weiterhin gut und eigentlich möchte niemand „jetzt schon“ etwas Neues kaufen.

Entscheidend ist nicht eine allgemeine Empfehlung, sondern die eigene Erfahrung. Wenn Sie regelmäßig gut aufwachen, wenn der Futon funktioniert und keine Probleme macht, ist das ein starkes Zeichen. Angst entsteht oft durch pauschale Aussagen. Guter Schlaf ist dagegen eine konkrete Erfahrung.`,
  },
  {
    title: "Weg mit dem Bett",
    slug: "weg-mit-dem-bett",
    date: "2025-02-12",
    category: "Allgemein",
    excerpt: "Welche Schlafformen funktionieren wirklich? Und warum ist die Bettkonstruktion oft das Problem.",
    content: `Problemfälle sind oft das klassische Doppelbett und das schmale Einzelbett. Kurz gesagt: In unserer Verkaufsstatistik sind die zufriedensten Kunden meistens diejenigen, die unseren Empfehlungen bei Größe und Aufbau weitgehend folgen können. Wenn zwei Personen in einem üblichen Doppelbett schlafen oder eine Einzelperson auf 90 x 200 cm liegt, werden die gewünschten Effekte oft nur teilweise erreicht.

Ein Bettmaß von 180 x 200 cm ist im Alltag nicht automatisch wirklich 180 x 200 cm nutzbare Liegefläche. Nach dem Einschlafen orientiert sich der Körper an Bettkante und Nachbarschläfer. Die Bettkante wirkt wie ein stiller Risikofaktor: Arm, Bein oder Decke könnten herausrutschen. Natürlich passiert selten etwas Dramatisches, aber der Körper arbeitet trotzdem mit.

Diese unbewusste Arbeit kostet Ruhe. Unsere Sensorik sorgt in der Nacht dafür, dass nichts passiert. Bei wenig Platz bedeutet das: Muskeln bleiben aktiv, Positionen werden kontrolliert, Bewegungen eingeschränkt. Gerade bei dauerhaft knappen Schlafsituationen kann das den Schlaf stören.

Darum betrachten wir äußere Faktoren wie Bettkante, enge Maße oder störende Konstruktionen als mögliche Schlafstörung. „Weg mit dem Bett“ bedeutet nicht zwangsläufig auf dem Boden schlafen. Es bedeutet: verstehen, welche Faktoren den Körper in seinen natürlichen Prozessen stören, und die nutzbare Schlaffläche sinnvoll gestalten.`,
  },
  {
    title: "Wenn Futon-Füllungen auseinanderfallen",
    slug: "wenn-futon-fuellungen-auseinanderfallen",
    date: "2025-01-30",
    category: "Werkstattgeflüster",
    excerpt: "Naturfasern verändern sich über die Zeit. Das ist völlig normal. Was Sie darüber wissen sollten.",
    content: `Futons verändern sich mit der Zeit. Das liegt in der Natur der verwendeten Fasern. Im ursprünglichen Kulturraum solcher Polster war es normal, Futons nach einigen Jahren aufzuarbeiten, zu regenerieren oder zu ersetzen. Heute erwarten viele Menschen, dass ein Schlafsystem deutlich länger hält.

Damit das gelingt, braucht es eine gute Materialauswahl und eine sinnvolle Konstruktion. Naturfasern setzen sich, werden fester und dichter. Das ist kein Fehler, sondern ein normaler Prozess. Problematisch wird es erst, wenn Füllungen ungleichmäßig altern, verklumpen oder durch Feuchtigkeit geschädigt werden.

Wichtig ist darum die richtige Pflege: regelmäßiges Lüften, Wenden und eine geeignete Unterlage. Wer versteht, dass Naturfasern leben und arbeiten, kann die Lebensdauer eines Futons deutlich verlängern.`,
  },
  {
    title: "Baumwoll-Futon vs. FH3",
    slug: "baumwoll-futon-vs-fh3-wolle-kokos-baumwolle",
    date: "2024-05-28",
    category: "Werkstattgeflüster",
    excerpt: "Ein Vergleich: einfacher Baumwollfuton oder aufwändige Mehrschichtenlösung? Was passt zu Ihnen.",
    content: `Alle Naturfasern unterliegen Setzungseffekten. Futons werden im Laufe der Zeit dünner und fester. Das wird häufig als Nachteil gesehen, ist aber zunächst einmal normal.

Ein reiner Baumwoll-Futon ist einfach, direkt und traditionell. Für manche Menschen ist genau das richtig. In kühlen oder feuchten Räumen kann Baumwolle aber problematisch sein, weil sie Feuchtigkeit stärker hält.

Ein Aufbau wie FH3 mit Wolle, Kokos und Baumwolle ist aufwändiger. Wolle verbessert das Klima, Kokos stabilisiert, Baumwolle sorgt für den typischen Futon-Charakter. Welche Variante passt, hängt von Raumklima, Körpergewicht, Liegegefühl und Nutzungsweise ab.`,
  },
  {
    title: "Sinn und Unsinn von Toppern",
    slug: "sinn-und-unsinn-von-sognannten-toppern",
    date: "2024-05-19",
    category: "Werkstattgeflüster",
    excerpt: "Wann helfen Auflagen wirklich? Und wann überdecken sie nur das eigentliche Problem.",
    content: `Topper sind stark in Mode gekommen. Die Idee ist eine weiche, angenehme Oberfläche auf einer festen Basis. Das kann funktionieren, wenn die Basis darunter wirklich stimmt.

Viele Topper werden aber gekauft, weil die Matratze nicht passt. Dann wird versucht, ein Grundproblem von oben zu kaschieren. Das bringt selten dauerhaft Ruhe. Eine zu weiche, instabile oder schlecht belüftete Unterlage bleibt auch mit Topper problematisch.

Sinnvoll ist ein Topper nur, wenn klar ist, welche Aufgabe er erfüllen soll: etwas mehr Oberflächenkomfort, bessere Klimaregulierung oder eine kleine Korrektur. Er ersetzt keine gute Liegebasis.`,
  },
  {
    title: "Was genau ist gut geschlafen?",
    slug: "was-genau-ist-eine-gute-matratze",
    date: "2023-12-23",
    category: "Schlafberatung",
    excerpt: "Guter Schlaf zeigt sich am Morgen: Erholung, Beweglichkeit, Wohlbefinden. Ein Gedanke zu echtem Schlafkomfort.",
    content: `Gut geschlafen zu haben, zeigt sich direkt nach dem Aufwachen. Man fühlt sich beweglich, klar und grundsätzlich bereit aufzustehen. Viele Menschen kennen dieses Gefühl nur noch selten.

Komfort am Abend ist nicht dasselbe wie guter Schlaf. Was sich im ersten Moment weich und angenehm anfühlt, kann im Verlauf der Nacht instabil werden. Der Körper muss dann arbeiten, ausgleichen, halten und korrigieren.

Eine gute Matratze oder ein gutes Futon-System unterstützt, ohne den Körper festzuhalten. Am Morgen sollte nicht die Matratze im Mittelpunkt stehen, sondern das Gefühl: Ich bin erholt.`,
  },
  {
    title: "Moderne Matratzen und die Hitze",
    slug: "moderne-matratzen-und-die-hitze",
    date: "2023-06-20",
    category: "Werkstattgeflüster",
    excerpt: "Schaumstoffe und Sommerhitze — warum dieser Mix zu Schlafproblemen führt und was hilft.",
    content: `Der Sommer und moderne Schaumstoffe haben oft keine gute Beziehung. Kaltschaum, Polyetherschaum, visco-elastische Schäume und auch Latex können bei hohen Temperaturen ein feucht-warmes Schlafklima begünstigen.

Das führt bei vielen Menschen zu unruhigem Schlaf. Man deckt sich auf, kühlt ab, wacht wieder auf und findet keine stabile Ruhe. Das Problem ist nicht nur die Temperatur, sondern auch die Feuchtigkeit im Schlafsystem.

Naturfasern wie Wolle, Kokos und Baumwolle verhalten sich anders. Sie nehmen Feuchtigkeit auf, geben sie wieder ab und sorgen für ein trockeneres, ruhigeres Schlafklima. Gerade im Sommer kann das den Unterschied machen.`,
  },
  {
    title: "Nach vier Nächten wussten wir es",
    slug: "futon_haus-schlafsystem-talalay-merino",
    date: "2023-03-29",
    category: "Schlafberatung",
    excerpt: "Ein Kundenzeugnis: Wie sich die richtige Liegebasis nach wenigen Tagen bemerkbar macht.",
    content: `Bei passenden Systemen zeigt sich die Wirkung oft erstaunlich schnell. Nach wenigen Nächten merken viele Menschen, ob die Liegebasis ihnen Ruhe gibt oder nicht.

Im Beispiel ging es um das FUTON_HAUS Schlafsystem Talalay/Merino. Nach vier Nächten kam bereits eine Rückmeldung: Das Liegen fühlte sich deutlich anders an, entspannter und stabiler als vorher.

Solche Erfahrungen sind wichtig, weil sie nicht im Showroom entstehen, sondern im echten Alltag. Genau dafür ist die Testphase gedacht: Nicht nur kurz probieren, sondern mehrere Nächte erleben.`,
  },
  {
    title: "Nicht Sie sind das Problem — sondern die Matratze",
    slug: "nicht-du-sondern-die-matratze-ist-das-problem",
    date: "2023-02-02",
    category: "Schlafberatung",
    excerpt: "Viele Menschen geben sich selbst Schuld. Dabei ist oft die Liegebasis das eigentliche Problem.",
    content: `In vielen Beratungsgesprächen kommt irgendwann der Moment, in dem Menschen sagen: Ich dachte lange, ich bewege mich zu wenig, sitze zu viel oder mache sonst etwas falsch. Später wird klar: Das Bett oder die Matratze ist ein wesentlicher Teil des Problems.

Wenn Beschwerden morgens stärker sind als am Vormittag nach etwas Bewegung, sollte man die Nacht genauer betrachten. Dann kann der Untergrund die Bedingungen setzen, unter denen der Körper nicht wirklich entspannen kann.

Statt sich zu erholen, arbeitet der Körper. Er schützt Gelenke, stabilisiert auf zu weichem oder instabilem Untergrund und hält Spannung. Am Anfang spürt man das vielleicht nur als Steifigkeit, später als Schmerz.

Wahrheit bringt Klarheit: Wenn Sie morgens regelmäßig schlechter aufwachen, als Sie eingeschlafen sind, lohnt es sich, das Schlafsystem zu prüfen.`,
  },
  {
    title: "Preisvergleich: Was ist wirklich Wert?",
    slug: "preis-leistungsvergleiche-aus-unserer-erfahrung-futon_haus-schlafsysteme-vs-monstermatratzen",
    date: "2023-01-04",
    category: "Werkstattgeflüster",
    excerpt: "Teurere Matratzen sind nicht automatisch besser. Ein Überblick über Kosten, Haltbarkeit und echten Wert.",
    content: `Viele Besucher berichten, welche Summen sie in den vergangenen Jahren für bekannte Produkte aus Internet oder Fachhandel bezahlt haben. Oft war die Enttäuschung groß: Trotz hoher Preise wurde der Schlaf nicht besser.

Preis allein ist kein zuverlässiges Qualitätsmerkmal. Entscheidend ist, ob Material, Aufbau, Größe und Liegegefühl zur Person passen. Eine teure Matratze kann falsch sein. Eine einfachere Lösung kann richtig sein.

Wert entsteht durch Haltbarkeit, Anpassbarkeit und gute Beratung. Ein Schlafsystem muss im Alltag funktionieren, nicht nur im Verkaufsgespräch.`,
  },
  {
    title: "Endlich die richtige Matratze",
    slug: "endlich-die-richtige-matratze-eine-kunden-nachricht-und-meine-einschaetzung",
    date: "2022-12-19",
    category: "Schlafberatung",
    excerpt: "Eine Kundennachricht zeigt, wie Schlafqualität sich verändert, wenn alles passt.",
    content: `Eine Kundennachricht nach knapp einer Woche auf einem passenden Futon-System zeigt gut, worum es geht: Die ersten Nächte waren sehr gut, das Liegen fühlte sich leicht an und der Futon darunter war kaum störend spürbar.

Solche Rückmeldungen sind nicht nur ein Lob. Sie zeigen, dass Unterbau und Matratze zusammenpassen. Wenn der Körper nicht gegen die Liegefläche arbeiten muss, wird Schlaf ruhiger.

Die richtige Matratze ist daher nicht die weichste, die teuerste oder die am stärksten beworbene. Sie ist die, auf der der Körper loslassen kann.`,
  },
  {
    title: "5 Gründe für den schnellen Verschleiß eines Baumwoll-Futons",
    slug: "5-gruende-fuer-den-schnellen-tod-eines-baumwoll-futons",
    date: "2022-11-29",
    category: "Werkstattgeflüster",
    excerpt: "Typische Fehler bei der Nutzung, die Futons schneller verschleißen lassen, als nötig.",
    content: `Baumwoll-Futons sind nicht immer eine gute Idee, besonders nicht in kühlen oder feuchten Räumen. Baumwolle kann Feuchtigkeit aufnehmen und braucht dann gute Bedingungen, um wieder zu trocknen.

Ein häufiger Fehler ist zu wenig Lüftung. Wird ein Futon dauerhaft auf einer schlecht belüfteten Fläche genutzt, leidet das Material. Auch kalte Räume, zu wenig Wenden und eine unpassende Unterlage können die Lebensdauer deutlich verkürzen.

Das bedeutet nicht, dass Baumwoll-Futons schlecht sind. Sie müssen nur passend eingesetzt werden. Raumklima, Nutzung und Pflege entscheiden darüber, ob ein Futon lange gut bleibt oder schnell Probleme macht.`,
  },
  {
    title: "Kopfkissen — Komfort oder Folter?",
    slug: "kopfkissen-folter-oder-wohltat",
    date: "2022-09-30",
    category: "Schlafberatung",
    excerpt: "Warum die Kissenhöhe so wichtig ist und wann weniger tatsächlich mehr ist.",
    content: `Kopfkissen werden oft unterschätzt oder überschätzt. Zu hohe, zu feste oder zu große Kissen können den Nacken in eine ungünstige Position bringen. Dann wird aus Komfort schnell Spannung.

Das richtige Kissen ist nicht automatisch teuer. Entscheidend ist, dass Kopf, Hals und Wirbelsäule in einer sinnvollen Linie liegen. Besonders bei stabileren Liegeflächen braucht man oft weniger Kissenhöhe als gedacht.

Ein gutes Kissen unterstützt, ohne zu drücken. Es soll den Schlaf nicht dominieren, sondern ruhig im Hintergrund funktionieren.`,
  },
  {
    title: "5 Gründe für einen Futon (Teil 2)",
    slug: "5-gruende-einen-futon-zu-kaufen",
    date: "2022-09-19",
    category: "Werkstattgeflüster",
    excerpt: "Warum Menschen von klassischen Betten zu Futon-Lösungen wechseln und davon profitieren.",
    content: `Ein häufiger Grund für den Wechsel zum Futon ist die Enttäuschung mit sogenannten ergonomischen Matratzen. Viele Menschen haben Zonenkern, Taschenfederkern, Boxspring oder Spezialmatratzen ausprobiert und schlafen trotzdem schlecht.

Dann entsteht die Suche nach etwas anderem. Ein Futon wirkt im Vergleich einfacher, direkter und ehrlicher. Weniger Technik, weniger Versprechen, mehr Materialverständnis.

Für viele ist genau das der Wendepunkt: eine stabile Liegebasis, natürliche Materialien und ein Schlafgefühl, das nicht ständig korrigiert werden muss.`,
  },
  {
    title: "5 Gründe für einen Futon (Teil 1)",
    slug: "test",
    date: "2022-09-16",
    category: "Werkstattgeflüster",
    excerpt: "Viele Menschen entdecken Futons erst dann, wenn sie anderswo wirklich gut schlafen.",
    content: `Viele Menschen kommen auf Futons, weil sie plötzlich an einem ungewöhnlichen Ort gut geschlafen haben. Auf einem Teppich, auf einer Matte, auf einer einfacheren Unterlage. Besser als im eigenen Bett.

Das führt zur Frage: Warum funktioniert etwas Schlichtes manchmal besser als ein aufwändiges Schlafsystem? Oft liegt die Antwort in Stabilität, Übersichtlichkeit und weniger Störung.

Ein Futon kann genau dieses einfache, ruhige Liegen wieder möglich machen. Nicht für jeden Menschen gleich, aber für viele eine echte Alternative.`,
  },
];

export const products = [
  {
    id: "latex6",
    title: "Latex 6 Kokos/Merino",
    spec: "6 cm Talalay-Naturlatex, Kokosfaser, Merinowolle",
    description: "Klassische Kombination aus Naturlatex und Naturfasern. Guter Durchlüftung, stabile Liegebasis.",
  },
  {
    id: "futon-system",
    title: "FUTON_HAUS System",
    spec: "2 dünne Polster übereinander",
    description: "Zwei aufeinanderlegende Polster für variable Anpassung und Umkehrmöglichkeiten.",
  },
  {
    id: "aerovital",
    title: "AeroVital Schlafsystem",
    spec: "Auf luftgelagerten Latten mit voller Anpassbarkeit",
    description: "Dynamische Liegebasis mit individuell justierbarem Hartsgrad.",
  },
  {
    id: "oriental",
    title: "Orientalisch/Asiatische Futons",
    spec: "Hauptsächlich Merinowolle",
    description: "Traditionelle Futon-Forme aus hochwertigen Naturmaterialien.",
  },
  {
    id: "tatami",
    title: "Tatami Matten",
    spec: "Nach Wunsch",
    description: "Japanische Unterlagen für minimale Schlafplätze.",
  },
  {
    id: "bettgestelle",
    title: "Bettgestelle",
    spec: "Massivholz, alle Größen",
    description: "Stabile Unterkonstruktionen aus hochwertigen Hölzern.",
  },
];

export const redirects = [
  { source: "/konzept/", destination: "/konzept" },
  { source: "/produkte/", destination: "/produkte" },
  { source: "/angebot/", destination: "/angebot" },
  { source: "/anfahrt/", destination: "/heidelberg" },
  { source: "/mobile-beratung", destination: "/beratung" },
  { source: "/heidelberg", destination: "/beratung" },
  { source: "/links/", destination: "/beratung" },
  { source: "/partner-und-links/", destination: "/beratung" },
  { source: "/kontakt/", destination: "/kontakt" },
  { source: "/impressumdatenschutz/", destination: "/datenschutz" },
  { source: "/impressum/", destination: "/impressum" },
  { source: "/blog/", destination: "/ratgeber" },
  { source: "/schlafberatung/", destination: "/ratgeber" },
  { source: "/matratzen-aller-art/", destination: "/produkte" },
  { source: "/das-aero-vital-schlafsystem/", destination: "/produkte" },
  { source: "/zudecken-und-unterbetten/", destination: "/produkte" },
  { source: "/bettwaesche-und-bettroste/", destination: "/produkte" },
  { source: "/bettgestelle-vorwiegend-aus-massivholz/", destination: "/produkte" },
  { source: "/polster-aus-fasern-orient-bis-asien/", destination: "/produkte" },
  { source: "/ein-kinderprogramm/", destination: "/produkte" },
  { source: "/tatami-matten/", destination: "/produkte" },
  { source: "/category/schlafberatung-wahrheit-bringt-klarheit/", destination: "/ratgeber" },
  { source: "/category/werkstattgefluester-unsere-besonderen-futons/", destination: "/ratgeber" },
  { source: "/category/allgemein/", destination: "/ratgeber" },
  { source: "/category/kleine-fluchten-schlafplatzoptimierung/", destination: "/ratgeber" },
  { source: "/category/neustart-ausgeschlafen-gehen-wir-neue-wege/", destination: "/ratgeber" },
];
