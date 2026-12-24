(function () {
  "use strict";

  const q = (id, level, category, prompt, answer, options, explanation) =>
    ({ id, level, category, prompt, answer, options: options || null, explanation });

  window.LANDSHUTER_HOCHZEIT = Object.freeze({
    sources: [
      "https://www.landshuter-hochzeit.de/",
      "https://www.landshuter-hochzeit.de/landshuter-hochzeit-1475",
      "https://www.landshuter-hochzeit.de/die-hochzeiter",
      "https://www.landshuter-hochzeit.de/geschichte-des-vereins",
      "https://www.landshuter-hochzeit.de/hintergrundinfos"
    ],
    units: [
      { id:1, title:"Ankunft im Mittelalter", icon:"⚔", text:"Antonia und Johannes stehen in der Altstadt. Kein Auto ist zu hören, Pferdegetrappel kommt näher. Lena und Sebastian schauen aus einem großen Korb. Die Kinder sind 1475 gelandet! Diese Zeitreise ist erfunden; alle folgenden historischen Hinweise sind belegt.", fact:"Die gotische Martinskirche prägt bis heute die Altstadt.", age:"Die Menschen lebten meist in kleinen Gemeinschaften und arbeiteten überwiegend in Handwerk oder Landwirtschaft." },
      { id:2, title:"Das große Brautpaar", icon:"♛", text:"Hedwig ist die Tochter des polnischen Königs Kasimir IV. Herzog Georg der Reiche empfängt sie in Landshut.", fact:"Georgs Beinamen „der Reiche“ erhielt er wegen des wohlhabenden Herzogtums Bayern-Landshut.", age:"Hedwigs Reise war lang und diplomatisch wichtig." },
      { id:3, title:"Kirche, Burg und Hof", icon:"⛪", text:"Die Hochzeit wurde in der Martinskirche gefeiert. Von dort führte der Weg zum gesellschaftlichen Leben in der Stadt und zur Burg Trausnitz.", fact:"Die Martinskirche war und ist das zentrale Gotteshaus der Altstadt.", age:"Die Burg Trausnitz war die Herzogsresidenz und Familiensitz der Landshuter Linie." },
      { id:4, title:"Alltag und Turnier", icon:"♞", text:"Auf dem Markt verkaufen Handwerker Brot, Stoffe und Werkzeug. Ritter zeigen ihre Geschicklichkeit bei Turnieren.", fact:"Beim historischen Festzug gibt es viele dargestellte Berufs- und Adelsgruppen.", age:"Kleidung und Speisen waren einfacher als heute, aber für Festtage auch besonders prachtvoll." },
      { id:5, title:"Die Hochzeit lebt weiter", icon:"🎺", text:"Seit 1903 wird das Ereignis als großes Fest gespielt. Der Verein „Die Förderer“ hält die Tradition ehrenamtlich wach.", fact:"Heute treten alle vier Jahre rund 2.500 Mitwirkende auf.", age:"Der traditionelle Festesruf lautet „Himmel Landshut, tausend Landshut!“" }
    ],
    questions: [
      q("lho-001",3,"Wissensquiz","In welchem Jahr fand die historische Hochzeit statt?","1475",["1475","1495","1575","1903"],"Die Hochzeit fand am 14. November 1475 statt."),
      q("lho-002",3,"Multiple Choice","Wer heiratete Hedwig?","Herzog Georg","Herzog Georg","König Ludwig","Ritter Roland","Markgraf Anton","Georg von Bayern-Landshut war der Bräutigam."),
      q("lho-003",3,"Multiple Choice","Woher kam Prinzessin Hedwig?","Aus Polen","Aus Polen","Aus Italien","Aus Frankreich","Aus Dänemark","Hedwig war die Tochter des polnischen Königs."),
      q("lho-004",3,"Richtig oder falsch","Die Hochzeit war ein Ereignis von europäischer Bedeutung.","Richtig",["Richtig","Falsch"],"Fürstliche Gäste und Politik machten die Hochzeit europaweit bedeutsam."),
      q("lho-005",3,"Lückentext","Hedwig kam aus ____.","Polen",["Bayern","Polen","Sachsen","Österreich"],"Hedwig stammte aus Polen."),
      q("lho-006",3,"Zuordnung","Ordne zu: Martinskirche gehört zur …","Kirche",["Kirche","Burg","Markt","Turnier"],"Die Martinskirche ist eine Kirche."),
      q("lho-007",3,"Multiple Choice","Wo stand die Herzogsresidenz der Landshuter Linie?","Burg Trausnitz","Burg Trausnitz","Martinskirche","Marktplatz","Isarbrücke","Die Burg Trausnitz war Familiensitz."),
      q("lho-008",3,"Bilderrätsel","Welches Symbol passt am besten zu einem Ritter?","♞",["♞","🌻","🧵","🥖"],"Das Pferd steht hier für Ritter und Turniere."),
      q("lho-009",3,"Mittelalter oder Gegenwart?","Pferd als wichtiges Verkehrsmittel","Mittelalter",["Mittelalter","Gegenwart"],"Pferde waren im Mittelalter wichtige Reittiere und Zugtiere."),
      q("lho-010",3,"Multiple Choice","Wie wurden viele Waren früher hergestellt?","Von Handwerkern","Von Handwerkern","Von Smartphones","Von Maschinen","Von Flugzeugen","Handwerker machten Waren und Werkzeuge von Hand."),
      q("lho-011",3,"Richtig oder falsch","Kinder des Mittelalters hatten dieselben Smartphones wie heute.","Falsch",["Richtig","Falsch"],"Smartphones wurden erst Jahrhunderte später erfunden."),
      q("lho-012",3,"Zuordnung","Ordne zu: Bäcker – …","Brot",["Brot","Rüstung","Stoff","Urkunde"],"Der Bäcker stellte Brot her."),
      q("lho-013",3,"Wissensquiz","Wo wurde Hedwig und Georgs Ehe kirchlich geschlossen?","Martinskirche","Martinskirche","Burg Trausnitz","Polnisches Königsschloss","Stadttor","Die Trauung fand in der Martinskirche statt."),
      q("lho-014",3,"Chronologie","Ordne: Hochzeit, 1903er Aufführung, heutiges Fest","1475 – 1903 – heute",["1475 – 1903 – heute","1903 – heute – 1475","Heute – 1475 – 1903"],"Geschichtlich folgen 1475, die Wiederbelebung 1903 und das heutige Fest."),
      q("lho-015",3,"Multiple Choice","Welcher Verein organisiert das Fest heute?","Die Förderer","Die Förderer","Die Ritterburg","Die Isarwacht","Die Pferdefreunde","Der veranstaltende Verein heißt „Die Förderer“ e.V."),
      q("lho-016",3,"Lückentext","Das Fest findet ungefähr alle ____ Jahre statt.","vier",["zwei","vier","zehn","zwanzig"],"Seit 1981 wird die Aufführung alle vier Jahre gespielt."),
      q("lho-017",3,"Richtig oder falsch","Der traditionelle Ruf lautet „Himmel Landshut, tausend Landshut!“","Richtig",["Richtig","Falsch"],"Dieser historische Huldigungsruf wird heute beim Fest gerufen."),
      q("lho-018",3,"Mittelalter oder Gegenwart?","Autos auf den Straßen","Gegenwart",["Mittelalter","Gegenwart"],"Autos gibt es erst in der Neuzeit."),
      q("lho-019",3,"Bilderrätsel","Welches Bild passt zu Essen aus dem Mittelalter?","🥖",["🥖","🚗","💻","✈️"],"Brot gehörte zur mittelalterlichen Nahrung."),
      q("lho-020",3,"Multiple Choice","Was zeigten Ritterturniere?","Geschicklichkeit und Kampfkunst","Geschicklichkeit und Kampfkunst","Einkaufspreise","Wettervorhersagen","Computerwissen","Turniere waren Wettkämpfe zu Pferd und mit Waffen."),
      q("lho-021",3,"Zuordnung","Ordne zu: Schneider – …","Kleidung",["Kleidung","Backwaren","Medizin","Bücher"],"Schneider nähten Kleidung."),
      q("lho-022",3,"Richtig oder falsch","Die erste Aufführung des heutigen Festes war 1903.","Richtig",["Richtig","Falsch"],"1903 wurde die erste Aufführung als Rahmenprogramm veranstaltet."),
      q("lho-023",3,"Lückentext","Georg wird „der ____“ genannt.","Reiche",["Reiche","Kleine","Neue","Starke"],"Herzog Georg der Reiche gab dem Herzogtum seinen Beinamen."),
      q("lho-024",3,"Multiple Choice","Wie reiste Hedwig wahrscheinlich nach Landshut?","Mit einem großen Gefolge","Mit einem großen Gefolge","Allein mit dem Fahrrad","Mit einem Flugzeug","Mit einer U-Bahn","Fürstliche Reisen erfolgten damals mit Gefolge und Wagen."),
      q("lho-025",3,"Wissensquiz","Wie nennt man das feierliche Umzugsprogramm heute?","Historischer Hochzeitszug","Historischer Hochzeitszug","Karnevalszug","Weihnachtsmarkt","Radrennen","Der historische Hochzeitszug bildet das Festgeschehen ab."),
      q("lho-026",3,"Zuordnung","Ordne zu: Trausnitz – …","Burg","Burg","Kirche","Mühle","Turnier","Die Trausnitz ist eine Burg."),
      q("lho-027",4,"Multiple Choice","Warum hatte die Hochzeit politische Bedeutung?","Sie stärkte Bündnisse und Herrschaft","Sie stärkte Bündnisse und Herrschaft","Sie erfand Bayern","Sie beendete das Mittelalter","Sie machte alle Bauern reich","Die Ehe verband fürstliche Häuser und stärkte den Einfluss der Herzogslinie."),
      q("lho-028",4,"Chronologie","Ordne die Ereignisse: 1475er Hochzeit, erste Aufführung, alle vier Jahre","1475 – 1903 – 1981",["1475 – 1903 – 1981","1903 – 1475 – 1981","1981 – 1475 – 1903"],"Die Hochzeit fand 1475 statt, 1903 begann die Nachstellung, seit 1981 alle vier Jahre."),
      q("lho-029",4,"Richtig oder falsch","Das Fest beginnt in der heutigen Zeit ohne historischen Bezug.","Falsch",["Richtig","Falsch"],"Das heutige Fest greift das historische Ereignis von 1475 wieder auf."),
      q("lho-030",4,"Lückentext","Die erste Aufführung hatte 248 ____.","Mitwirkende",["Mitwirkende","Ritterturniere","Kirchen","Autos"],"Im Jahr 1903 traten 248 Mitwirkende auf."),
      q("lho-031",4,"Zuordnung","Ordne zu: Hedwig – …","Polen",["Polen","Bayern","Österreich","Schweden"],"Hedwig war die polnische Königstochter."),
      q("lho-032",4,"Wissensquiz","Wie viele Mitwirkende treten ungefähr bei der heutigen Aufführung auf?","2.500","2.500","250","25","250.000","Die offizielle Website nennt rund 2.500 Mitwirkende."),
      q("lho-033",4,"Multiple Choice","Warum wird die Martinskirche hervorgehoben?","Dort fand die Trauung statt","Dort fand die Trauung statt","Dort lag die Burg","Dort lebten alle Handwerker","Dort wurden Turniere geritten","In der Martinskirche wurde das Brautpaar getraut."),
      q("lho-034",4,"Mittelalter oder Gegenwart?","Dorfhandwerker stellen Waren selbst her","Mittelalter",["Mittelalter","Gegenwart"],"Im Mittelalter wurde ein großer Teil des täglichen Bedarfs handwerklich hergestellt."),
      q("lho-035",4,"Wissensquiz","Wie heißt die Residenz auf dem Berg?","Burg Trausnitz","Burg Trausnitz","Neue Burg","Burg Niederbayern","Burg Salzburg","Die Herzogsresidenz ist die Burg Trausnitz."),
      q("lho-036",4,"Richtig oder falsch","Der Verein entstand bereits vor der ersten Aufführung.","Richtig",["Richtig","Falsch"],"Die Förderer wurden 1902 gegründet, die erste Aufführung war 1903."),
      q("lho-037",4,"Chronologie","Ordne die Reise: Polen – Grenzorte – Landshut","Polen – Grenzorte – Landshut",["Polen – Grenzorte – Landshut","Landshut – Polen – Grenzorte","Grenzorte – Landshut – Polen"],"Die Prinzessin reiste von Polen über mehrere Etappen nach Landshut."),
      q("lho-038",4,"Zuordnung","Ordne zu: Ritter – …","Ritterturnier","Ritterturnier","Markt","Kirche","Burgbrunnen","Ritter zeigten ihre Fähigkeiten bei Turnieren."),
      q("lho-039",4,"Multiple Choice","Wie lange dauert das heutige Fest ungefähr?","Drei Wochen","Drei Wochen","Einen Tag","Ein Jahr","Eine Stunde","Das heutige Fest erstreckt sich laut Vereinsseite über drei Wochen."),
      q("lho-040",4,"Bilderrätsel","Welches Symbol passt zur Martinskirche?","⛪",["⛪","⚔","🐎","🥖"],"Das Kirchensymbol passt zur Trauungsstätte."),
      q("lho-041",4,"Richtig oder falsch","Eine Kleidung aus Seide war für alle gleich günstig.","Falsch",["Richtig","Falsch"],"Edle Stoffe waren teuer und zeigten sozialen Status."),
      q("lho-042",4,"Lückentext","Der Verein heißt „Die ____“.","Förderer",["Förderer","Reiter","Hochzeiter","Landshuter"],"Der Verein „Die Förderer“ e.V. organisiert das Fest."),
      q("lho-043",4,"Multiple Choice","Welche Aussage beschreibt die heutige Nachstellung am besten?","Eine ehrenamtlich organisierte historische Aufführung","Eine zufällige Touristenparty","Eine neue politische Wahl","Ein Lebensmittelmarkt","Eine moderne Rockband","Das Fest wird von engagierten Ehrenamtlichen und Vereinsmitgliedern dargestellt."),
      q("lho-044",4,"Wissensquiz","Wie lautete der historische Huldigungsruf?","Himmel Landshut, tausend Landshut","Himmel Landshut, tausend Landshut","Sieg Heil Bayern","Hoch die Schule","München schlägt Landshut","Der offizielle traditionelle Ruf lautet „Himmel Landshut, tausend Landshut!“"),
      q("lho-045",4,"Zuordnung","Ordne zu: Tuchmacher – …","Stoff",["Stoff","Brot","Hufeisen","Urkunde"],"Tuchmacher stellten Stoff her."),
      q("lho-046",4,"Mittelalter oder Gegenwart?","Fotografie und Social Media","Gegenwart",["Mittelalter","Gegenwart"],"Fotografie und digitale Medien gibt es erst seit moderneren Zeiten."),
      q("lho-047",4,"Richtig oder falsch","Die Stadt Landshut war Kulisse des historischen Festes.","Richtig",["Richtig","Falsch"],"Die Altstadt und ihre Gebäude bilden die Kulisse."),
      q("lho-048",4,"Multiple Choice","Welche Aussage über Berufe ist sachlich richtig?","Berufe waren oft in Zünften organisiert","Jeder hatte einen Manager","Alle waren Internetprogrammierer","Es gab keine Handwerke","Berufe wechselten täglich zufällig","Handwerk und Zünfte waren im Mittelalter wichtige gesellschaftliche Formen."),
      q("lho-049",4,"Lückentext","Hedwig war eine ____ Königstochter.","polnische",["polnische","deutsche","französische","englische"],"Hedwig kam aus dem polnischen Königshaus."),
      q("lho-050",4,"Multiple Choice","Was unterscheidet 1475 von heute besonders deutlich?","Technik und Lebensalltag","Nur die Farbe der Häuser","Die Lage von Landshut","Dass es keine Menschen gab","Dass es keine Burg gab","Heute prägen moderne Technik und Versorgung den Alltag."),
      q("lho-051",4,"Chronologie","Ordne: 1475 – 1903 – 1981","Hochzeit – erste Aufführung – Rhythmus alle vier Jahre",["Hochzeit – erste Aufführung – Rhythmus alle vier Jahre","Rhythmus – Hochzeit – Aufführung","Aufführung – Rhythmus – Hochzeit"],"Diese Reihenfolge zeigt die zentrale Entwicklung."),
      q("lho-052",4,"Wissensquiz","Welche Rolle spielte die Burg Trausnitz 1475?","Residenz und Herrschaftssitz","Markthalle","Fabrik","Flughafen","Schule","Die Burg war Herzogsresidenz und wichtiger Familiensitz."),
      q("lho-053",4,"Zuordnung","Ordne zu: 1475 – …","historisches Ereignis",["historisches Ereignis","heutiges Festspiel","Smartphone","Bahnstrecke"],"1475 war das historische Ereignis."),
      q("lho-054",4,"Zuordnung","Ordne zu: 1903 – …","Wiederbelebung des Festes",["Wiederbelebung des Festes","Hochzeitsreise","Burgbau","Erster Weltkrieg"],"Im Jahr 1903 wurde die Hochzeit erstmals wieder aufgeführt."),
      q("lho-055",4,"Richtig oder falsch","Das historische Fest kann als Teil des bayerischen und deutschen Kulturerbes bezeichnet werden.","Richtig",["Richtig","Falsch"],"Die offizielle Website nennt es bayerisches und deutsches Kulturerbe."),
      q("lho-056",4,"Wissensquiz","Welche Farbe nennt der Verein als Vereinsfarbe?","Ochsenblutrot","Ochsenblutrot","Himmelblau","Sonnengelb","Salbeigrün","Ochsenblutrot wird auf der Vereinsseite als Vereinsfarbe genannt.")
    ]
  });
})();
