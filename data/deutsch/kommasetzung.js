(function () {
  "use strict";

  function deriveCommas(solution) {
    const positions = [];
    const parts = solution.split(",");
    let words = 0;
    for (let i = 0; i < parts.length - 1; i++) {
      const prefix = parts[i].trim();
      words += prefix ? prefix.split(/\s+/).length : 0;
      positions.push(words);
    }
    return positions;
  }

  function makeTask(id, level, classes, category, solution, tip, explanation, optional) {
    const correctCommas = deriveCommas(solution);
    return {
      id,
      level,
      recommendedClass: classes,
      category,
      solution,
      plainSentence: solution.replace(/,/g, ""),
      correctCommas,
      tip,
      explanation,
      optional: !!optional
    };
  }

  const tasks = [];
  let n = 1;

  const easyLists = [
    ["Antonia kauft Äpfel Birnen Bananen und Erdbeeren", "Bei einer Aufzählung setzt man vor das letzte und kein Komma."],
    ["Johannes packt sein Heft seinen Stift und sein Lineal ein", "Ein Komma trennt Wörter in einer Aufzählung. Vor und kommt kein Komma."],
    ["Papa Michael kocht Kartoffeln Gemüse und Fisch", "Nenne die einzelnen Teile der Aufzählung."],
    ["Mama Marianne stellt Teller Becher und Gläser auf den Tisch", "Ein Komma trennt gleiche Satzteile."],
    ["Lena frisst Karotten Salat und Kräuter", "Die drei Dinge gehören in eine Aufzählung."],
    ["Sebastian springt über einen Ball eine Kiste und einen kleinen Tunnel", "Mehrere Dinge werden durch Kommas getrennt."],
    ["Antonia malt einen Vogel einen Baum und eine Sonne", "Zwischen den drei Bildern stehen Kommas."],
    ["Johannes sucht in Landshut einen Park einen Spielplatz und ein Museum", "Sammle die Orte einzeln."],
    ["Die Familie fährt zum Strandsee zur Burg und zum Garten", "Zwei Kommas trennen die Aufzählung."],
    ["Am Samstag spielen wir Fußball lesen Bücher und backen Kuchen", "Die Tätigkeiten werden aufgezählt."],
    ["Papa Michael bringt Äpfel Birnen und Nüsse mit", "Vor dem letzten und steht kein Komma."],
    ["Mama Marianne wäscht Hemden Hosen und Socken", "Trenne die einzelnen Kleidungsstücke."],
    ["Antonia sortiert rote blaue und grüne Stifte", "Die Farben gehören zu einer Aufzählung."],
    ["Johannes sammelt Kastanien Blätter und Zweige", "Setze Kommas zwischen die drei Gegenstände."],
    ["Am Morgen putzt Lena ihren Käfig Sebastian putzt seinen Käfig", "Hier werden zwei Handlungen nicht durch ein Komma getrennt."],
    ["In der Schule lernen wir Lesen Schreiben und Rechnen", "Aufzählungen werden durch Kommas getrennt."],
    ["Bei der Wanderung sehen wir Kühe Pferde und Ziegen", "Drei Tiere in einer Aufzählung."],
    ["Onkel Peter bringt Karten Würfel und Buntstifte", "Trenne die Spieleausrüstung."],
    ["Die Geschwister lachen springen und tanzen", "Die Tätigkeiten folgen aufeinander."],
    ["Für das Frühstück braucht Mama Marianne Milch Brot und Marmelade", "Zwischen den Nahrungsmitteln stehen Kommas."],
    ["In Landshut besuchen wir die Altstadt die Isar und die Burg Trausnitz", "Aufzählung von bekannten Orten."],
    ["Johannes liebt Pizza Nudeln und Kartoffelpuffer", "Vor und steht kein Komma."],
    ["Antonia darf ihr Buch ihren Turnbeutel und ihre Brotdose packen", "Drei Dinge werden aufgezählt."],
    ["Die Hasen mögen Möhren Gurken und Petersilie", "Kommas trennen die drei Nahrungsmittel."],
    ["Wir pflanzen Blumen Kräuter und kleine Sträucher", "Trenne die Pflanzennamen."],
    ["Papa Michael repariert das Rad den Lampenschirm und die Gartenbank", "Mehrere Dinge nach einer Tätigkeit."],
    ["Mama Marianne liest Zeitungen Kochbücher und Kinderbücher", "Zwei Kommas in der Aufzählung."],
    ["Antonia und Johannes packen ihre Taschen ihre Jacken und ihre Schuhe", "Die drei Begriffe bilden eine Aufzählung."],
    ["In der Pause essen wir Äpfel Kekse und Joghurt", "Setze die Kommas in der Aufzählung."],
    ["Nach dem Ausflug waren Antonia müde Johannes hungrig und Mama Marianne glücklich", "Mehrere Zustände werden aufgezählt."]
  ];
  easyLists.forEach(([plain, tip], i) => {
    let solution = plain;
    if (plain.includes(" Äpfel ") && plain.includes(" Erdbeeren")) solution = plain.replace(" Äpfel Birnen Bananen und Erdbeeren", " Äpfel, Birnen, Bananen und Erdbeeren");
    else if (plain.includes(" Heft seinen ")) solution = plain.replace(" Heft seinen Stift und sein Lineal", " Heft, seinen Stift und sein Lineal");
    else if (plain.includes(" Kartoffeln Gemüse ")) solution = plain.replace("Kartoffeln Gemüse und Fisch", "Kartoffeln, Gemüse und Fisch");
    else if (plain.includes(" Teller Becher ")) solution = plain.replace("Teller Becher und Gläser", "Teller, Becher und Gläser");
    else if (plain.includes(" Karotten Salat ")) solution = plain.replace("Karotten Salat und Kräuter", "Karotten, Salat und Kräuter");
    else if (plain.includes(" Ball eine Kiste ")) solution = plain.replace("Ball eine Kiste und einen kleinen Tunnel", "Ball, eine Kiste und einen kleinen Tunnel");
    else if (plain.includes(" Vogel einen Baum ")) solution = plain.replace("Vogel einen Baum und eine Sonne", "Vogel, einen Baum und eine Sonne");
    else if (plain.includes(" Park einen Spielplatz ")) solution = plain.replace("Park einen Spielplatz und ein Museum", "Park, einen Spielplatz und ein Museum");
    else if (plain.includes(" zum Strandsee zur Burg ")) solution = plain.replace("zum Strandsee zur Burg und zum Garten", "zum Strandsee, zur Burg und zum Garten");
    else if (plain.includes(" Fußball lesen ")) solution = plain.replace("Fußball lesen Bücher und backen Kuchen", "Fußball, lesen Bücher und backen Kuchen");
    else if (plain.includes(" Äpfel Birnen ")) solution = plain.replace("Äpfel Birnen und Nüsse", "Äpfel, Birnen und Nüsse");
    else if (plain.includes(" Hemden Hosen ")) solution = plain.replace("Hemden Hosen und Socken", "Hemden, Hosen und Socken");
    else if (plain.includes(" rote blaue ")) solution = plain.replace("rote blaue und grüne", "rote, blaue und grüne");
    else if (plain.includes(" Kastanien Blätter ")) solution = plain.replace("Kastanien Blätter und Zweige", "Kastanien, Blätter und Zweige");
    else if (plain.includes(" Lesen Schreiben ")) solution = plain.replace("Lesen Schreiben und Rechnen", "Lesen, Schreiben und Rechnen");
    else if (plain.includes(" Kühe Pferde ")) solution = plain.replace("Kühe Pferde und Ziegen", "Kühe, Pferde und Ziegen");
    else if (plain.includes(" Karten Würfel ")) solution = plain.replace("Karten Würfel und Buntstifte", "Karten, Würfel und Buntstifte");
    else if (plain.includes(" lachen springen ")) solution = plain.replace("lachen springen und tanzen", "lachen, springen und tanzen");
    else if (plain.includes(" Milch Brot ")) solution = plain.replace("Milch Brot und Marmelade", "Milch, Brot und Marmelade");
    else if (plain.includes(" Altstadt die Isar ")) solution = plain.replace("Altstadt die Isar und die Burg Trausnitz", "Altstadt, die Isar und die Burg Trausnitz");
    else if (plain.includes(" Pizza Nudeln ")) solution = plain.replace("Pizza Nudeln und Kartoffelpuffer", "Pizza, Nudeln und Kartoffelpuffer");
    else if (plain.includes(" ihr Buch ihren Turnbeutel ")) solution = plain.replace("ihr Buch ihren Turnbeutel und ihre Brotdose", "ihr Buch, ihren Turnbeutel und ihre Brotdose");
    else if (plain.includes(" Möhren Gurken ")) solution = plain.replace("Möhren Gurken und Petersilie", "Möhren, Gurken und Petersilie");
    else if (plain.includes(" Blumen Kräuter ")) solution = plain.replace("Blumen Kräuter und kleine Sträucher", "Blumen, Kräuter und kleine Sträucher");
    else if (plain.includes(" das Rad den Lampenschirm ")) solution = plain.replace("das Rad den Lampenschirm und die Gartenbank", "das Rad, den Lampenschirm und die Gartenbank");
    else if (plain.includes(" Zeitungen Kochbücher ")) solution = plain.replace("Zeitungen Kochbücher und Kinderbücher", "Zeitungen, Kochbücher und Kinderbücher");
    else if (plain.includes(" ihre Taschen ihre Jacken ")) solution = plain.replace("ihre Taschen ihre Jacken und ihre Schuhe", "ihre Taschen, ihre Jacken und ihre Schuhe");
    else if (plain.includes(" Äpfel Kekse ")) solution = plain.replace("Äpfel Kekse und Joghurt", "Äpfel, Kekse und Joghurt");
    else if (plain.includes(" müde Johannes hungrig ")) solution = plain.replace("müde Johannes hungrig und Mama Marianne glücklich", "müde, Johannes hungrig und Mama Marianne glücklich");
    tasks.push(makeTask(`k-${String(n++).padStart(3,"0")}`, "leicht", [3,4], "Aufzählung", solution, tip,
      "In dieser Aufzählung werden mehrere gleichartige Satzteile durch Kommas getrennt. Vor und steht in der Regel kein Komma."));
  });

  const easyNoComma = [
    "Die beiden Hasen sitzen im Garten und knabbern am Gras",
    "Antonia und Johannes gehen gemeinsam in die Schule",
    "Onkel Peter besucht Antonia und Johannes in Landshut",
    "Mama Marianne und Papa Michael essen zusammen",
    "Lena und Sebastian schlafen in ihrem Gehege",
    "Johannes spielt mit Antonia im Garten",
    "Die Familie fährt mit dem Zug nach München",
    "Antonia liest ein Buch und trinkt Tee",
    "Der Fußball rollt über die Wiese",
    "Am Nachmittag räumt Johannes sein Zimmer auf"
  ];
  easyNoComma.forEach((solution, i) => {
    tasks.push(makeTask(`k-${String(n++).padStart(3,"0")}`, "leicht", [3,4], i < 5 ? "Kein Komma" : "Aufzählung",
      solution, "Prüfe, ob and wirklich eine Aufzählung ohne Nebensatz bildet.",
      "Hier ist kein Komma nötig. Die Verbindungen gehören zusammen oder enthalten kein nebeneinander stehendes Satzglied."));
  });

  const mediumComma = [
    ["Mama Marianne möchte spazieren gehen, aber Papa Michael ist müde", "aber", "Ein Komma trennt zwei vollständige Sätze vor aber."],
    ["Johannes möchte Eis essen, sondern wählt einen Apfel", "sondern", "Vor sondern steht bei einem Gegensatz ein Komma."],
    ["Antonia freut sich, weil die Sonne scheint", "weil", "Vor dem Nebensatz mit weil steht ein Komma."],
    ["Papa Michael kocht, während Mama Marianne den Tisch deckt", "während", "Der Nebensatz beginnt nach dem Komma."],
    ["Wenn Johannes seine Hausaufgaben erledigt hat, darf er spielen", "wenn", "Steht der Nebensatz am Satzanfang, folgt ein Komma."],
    ["Weil es regnet, bleiben die Hasen im Stall", "weil", "Bei einem Nebensatz am Satzanfang steht das Komma dahinter."],
    ["Dass Antonia gewonnen hat, freut die Familie", "dass", "Der Nebensatz mit dass steht am Anfang."],
    ["Antonia weiß, dass Johannes morgen turnt", "dass", "Vor einem Nebensatz mit dass steht ein Komma."],
    ["Johannes fragt, ob Antonia mitspielen möchte", "ob", "Der Nebensatz beginnt mit ob."],
    ["Mama Marianne liest, bevor die Kinder ins Bett gehen", "bevor", "Ein Nebensatz wird durch ein Komma abgetrennt."],
    ["Nachdem Papa Michael die Tasche gepackt hat, fahren wir los", "nachdem", "Am Satzanfang trennt das Komma den Nebensatz vom Hauptsatz."],
    ["Die Kinder gehen ins Haus, weil es dunkel wird", "weil", "Vor dem Nebensatz mit weil steht ein Komma."],
    ["Antonia putzt ihre Schuhe, aber Johannes vergisst seine", "aber", "Vor aber steht ein Komma bei einem Gegensatz."],
    ["Sebastian sitzt still, sondern springt plötzlich los", "sondern", "Vor sondern wird ein Gegensatz gekennzeichnet."],
    ["Wir bleiben zu Hause, denn es ist sehr kalt", "denn", "Denn verbindet zwei selbstständige Aussagen und wird mit Komma getrennt."],
    ["Johannes sucht sein Heft, das auf dem Tisch liegt", "Relativsatz", "Der Nebensatz mit das wird abgetrennt."],
    ["Die Burg Trausnitz liegt auf dem Hügel, den wir sehen", "Relativsatz", "Der Satzteil nach dem Nomen wird mit Komma abgetrennt."],
    ["An der Isar bleiben wir lange, obwohl es kühl ist", "obwohl", "Vor dem Nebensatz mit obwohl steht ein Komma."],
    ["Obwohl es kühl ist, bleiben wir lange an der Isar", "obwohl", "Der Nebensatz am Satzanfang wird abgetrennt."],
    ["Sobald die Sonne scheint, gehen die Hasen in den Garten", "sobald", "Ein Nebensatz am Anfang endet mit einem Komma."],
    ["Die Kinder räumen auf, damit der Raum ordentlich ist", "damit", "Der Nebensatz mit damit wird abgetrennt."],
    ["Lena wartet geduldig, bis Sebastian aus seinem Häuschen kommt", "bis", "Vor bis steht ein Komma, weil ein Nebensatz folgt."],
    ["Papa Michael backt einen Kuchen, den Mama Marianne liebt", "Relativsatz", "Der Nebensatz beschreibt den Kuchen näher."],
    ["Johannes erzählt, wie er den Ball gefangen hat", "wie", "Vor dem Nebensatz mit wie steht ein Komma."],
    ["Antonia erklärt, wo die Burg Trausnitz steht", "wo", "Fragesätze als Nebensätze werden abgetrennt."],
    ["Wenn es morgen nicht regnet, fahren wir zur Isar", "wenn", "Der Nebensatz am Anfang braucht ein Komma."],
    ["Während Antonia malt, baut Johannes einen Turm", "während", "Zwei nebeneinander stehende Handlungen werden abgetrennt."],
    ["Die Mutter öffnet die Tür, als die Kinder kommen", "als", "Der Nebensatz wird durch ein Komma abgetrennt."],
    ["Als die Kinder kommen, öffnet die Mutter die Tür", "als", "Steht als-Satz am Anfang, folgt das Komma."],
    ["Antonia hilft beim Kochen, denn sie möchte lernen", "denn", "Vor denn steht ein Komma."],
    ["Johannes darf fernsehen, aber zuerst räumt er auf", "aber", "Ein Gegensatz wird durch ein Komma abgetrennt."],
    ["Mama Marianne sucht die Mütze, die Antonia vermisst hat", "Relativsatz", "Das Komma trennt den eingeschobenen Nebensatz."]
  ];
  mediumComma.forEach(([solution, cat, explanation], i) => {
    const tip = cat === "aber" ? "Achte auf das Gegensatzwort aber." :
      cat === "sondern" ? "Vor sondern steht ein Komma." :
      cat === "Relativsatz" ? "Suche den Nebensatz nach dem Hinweiswort." :
      `Achte auf das Wort ${cat}. Danach folgt oft ein Nebensatz.`;
    tasks.push(makeTask(`k-${String(n++).padStart(3,"0")}`, "mittel", [3,4], cat, solution, tip, explanation));
  });

  const mediumNoComma = [
    "Die Hasen hören die Kinder kommen",
    "Antonia und Johannes fahren mit Papa Michael zur Schule",
    "Mama Marianne kocht Reis mit Gemüse",
    "Johannes spielt gerne in seinem Zimmer",
    "Die Familie besucht Freunde in Landshut",
    "Antonia liest jeden Tag eine Seite",
    "Sebastian und Lena bleiben gern in ihrem Gehege",
    "Papa Michael läuft schnell zum Bahnhof"
  ];
  mediumNoComma.forEach(solution => {
    tasks.push(makeTask(`k-${String(n++).padStart(3,"0")}`, "mittel", [3,4], "Kein Komma", solution,
      "Prüfe, ob alle Satzteile zusammenpassen und kein Nebensatz folgt.",
      "Dieser Satz enthält keine durch Kommas abzutrennende Aufzählung und keinen Nebensatz."));
  });

  const hardComma = [
    ["Wenn Johannes die Gemüsepfanne kocht, darf Antonia Äpfel Birnen und Bananen schneiden", "Kombination"],
    ["Antonia packt Papier Stifte und Kleber ein, weil sie ein Bild gestalten möchte", "Aufzählung und weil"],
    ["Weil Papa Michael müde ist, bleiben Mama Marianne Antonia und Johannes zu Hause", "Nebensatz am Anfang"],
    ["Am Samstag kaufen wir Brot Käse und Gemüse, dann backen wir Pizza", "Mehrere Kommas"],
    ["Johannes liest ein Buch, das spannend ist, bevor er einschläft", "Mehrere Nebensätze"],
    ["Wenn die Sonne scheint, fahren wir zur Isar, aber wir nehmen Jacken mit", "mehrere Regeln"],
    ["Mama Marianne sagt, dass Antonia und Johannes das Zimmer aufräumen sollen", "dass"],
    ["Das Frühstück steht bereit, aber Lena Sebastian und die anderen Hasen warten draußen", "aber und Aufzählung"],
    ["Obwohl es regnet, packen wir Regenmäntel Brote und Wasser ein", "obwohl und Aufzählung"],
    ["Nachdem Papa Michael die Karten geholt hat, spielt die Familie Karten Würfel und Memory", "Mehrere Kommas"],
    ["Antonia möchte zeichnen, während Johannes Wörter lesen, zählen und schreiben übt", "mehrere Aufzählungen"],
    ["Johannes erklärt, dass in Landshut die Isar durch die Stadt fließt", "dass"],
    ["Wenn Antonia die Hasen füttert, gibt Johannes ihnen Heu Wasser und Möhren", "Aufzählung"],
    ["Die Familie plant einen Ausflug, aber das Wetter kann wechseln", "aber"],
    ["Lena kommt zu Mama Marianne, weil sie Hunger hat", "weil"],
    ["Sebastian läuft zum Hasenkörbchen, das neben der Gartenbank steht", "Relativsatz"],
    ["Als wir an der Isar sind, beobachten wir Enten Fische und Boote", "Nebensatz und Aufzählung"],
    ["Papa Michael sagt, dass die Burg Trausnitz gut erreichbar ist", "dass"],
    ["Johannes sortiert seine Hefte seine Bücher und seinen Turnbeutel, sobald die Schule beginnt", "Aufzählung und sobald"],
    ["Antonia malt die Burg, die am Hügel steht, und die Isar", "eingeschobener Nebensatz"],
    ["Damit alle rechtzeitig kommen, setzt Mama Marianne auf den Tisch Teller Gläser und Besteck", "damit und Aufzählung"],
    ["Ob Antonia gewonnen hat, weiß Johannes erst, wenn die Zahlen gezählt sind", "mehrere Nebensätze"],
    ["Die Kinder gehen zur Schule, die nahe am Marktplatz liegt, wenn der Sommer beginnt", "Relativsatz und wenn"],
    ["Nachdem die Hunde leise gebellt haben, lachen Antonia Johannes und Onkel Peter", "nachdem und Aufzählung"],
    ["Während Lena frisst, putzt Sebastian seinen Käfig und springt in die Box", "während und Aufzählung"],
    ["Papa Michael bringt Äpfel Birnen und Trauben mit, weil Mama Marianne einen Kuchen backen möchte", "Aufzählung und weil"],
    ["Wir fahren nicht mit dem Bus, sondern mit dem Fahrrad, wenn es warm ist", "sondern und wenn"],
    ["Antonia schreibt einen Bericht, den sie vorgestern begonnen hat, und malt eine Zeichnung dazu", "Relativsatz und Aufzählung"],
    ["Wenn Johannes nicht vorsichtig ist, fällt die Tasse um, aber Papa Michael kann sie retten", "mehrere Nebensätze"],
    ["Dass die Kinder stolz sind, freut Mama Marianne, denn sie haben fleißig geübt", "mehrere Regeln"],
    ["Johannes sucht einen Stift einen Radiergummi und ein Lineal, obwohl die Tasche schon voll ist", "Aufzählung und obwohl"],
    ["Die Familie besucht das Museum, das am Marktplatz steht, und geht danach zur Isar", "Relativsatz und Aufzählung"]
  ];
  hardComma.forEach(([solution, cat]) => {
    const optional = cat.includes("freiwillig");
    tasks.push(makeTask(`k-${String(n++).padStart(3,"0")}`, "schwer", [4], cat, solution,
      "Markiere zuerst den Nebensatz oder den Hauptsatz und dann die Aufzählung.",
      "Bei dieser Aufgabe müssen mehrere Kommaregeln richtig kombiniert werden. Nebensätze werden abgetrennt und Aufzählungen werden durch Kommas gegliedert.",
      optional));
  });

  const hardNoComma = [
    "Die Kinder laufen durch den Garten und lachen",
    "Mama Marianne möchte einen Kuchen backen",
    "Johannes liest die Aufgabe sorgfältig",
    "Antonia nimmt ihren Stift und malt ein Bild",
    "Die Hasen schlafen friedlich nebeneinander",
    "Papa Michael hilft beim Aufräumen",
    "Die Familie bleibt heute in Landshut",
    "Onkel Peter spielt mit den Kindern"
  ];
  hardNoComma.forEach(solution => {
    tasks.push(makeTask(`k-${String(n++).padStart(3,"0")}`, "schwer", [4], "Kein Komma", solution,
      "Lies den Satz laut: Ist ein Nebensatz oder eine Aufzählung vorhanden?",
      "Dieser Satz braucht kein Komma. Der und-Ausdruck oder die gemeinsame Aussage bilden keine abgetrennte Satzgruppe."));
  });

  window.KOMMASETZUNG_DATA = Object.freeze({
    id: "kommasetzung",
    title: "Kommasetzung",
    tasks: Object.freeze(tasks)
  });
})();
