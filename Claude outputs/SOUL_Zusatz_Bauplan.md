# Bauplan: SOUL-Zusatz-App (Arbeitstitel)

Stand: 07.11.2026 · Entwurf zur Durchsicht · Noch nichts gebaut

Eine neue Progressive Web-App (PWA) für alle SOUL-Klassenstufen. Sie bietet **Zusatzbausteine** für Kinder, die mit ihren Bausteinen früher fertig sind. Schwerpunkte sind sinnerfassendes Lesen (Deutsch, Englisch) und Knobelaufgaben (Mathe), dazu Grammatik und Rechtschreibung, eingebaut in Geschichten.

---

## 1. Festgelegte Entscheidungen

| Thema | Entscheidung |
|---|---|
| App | Eigene, neue SOUL-App (nicht Teil des Deutsch-Trainings) |
| Klassenstufen | Alle Klassenstufen; „leicht / mittel / schwer" orientiert sich an den Klassenstufen |
| Startseite | Fünf Fächerkacheln: Deutsch, Englisch, Mathe, Biologie, Geografie. Ob es für Biologie und Geografie Zusatzbausteine gibt, ist noch offen |
| Bausteine | Jeder Baustein steht für sich. Es gibt **keine** Reihenfolge und nichts baut aufeinander auf |
| Schwierigkeit | Schalter leicht / mittel / schwer. Das Niveau bleibt innerhalb einer Stufe **nahezu gleich** (nur minimaler Anstieg) |
| Punkte | Punkte schalten Spiele frei |
| Speichern | Eingabe **nur des Vornamens** beim Start, **keine Codes**. Der Spielstand wird automatisch geladen. Ein **Wiederherstellen verlorener Punkte gibt es bewusst nicht**; die Kinder müssen die App auf dem Home-Bildschirm speichern |
| Inhalte | Als Dateien, damit neue Kapitel ohne Umbau der App ergänzt werden können |
| Deutsch | Alle drei Szenarien (D1, D2, D3) |
| Englisch | Alle drei Szenarien (E1, E2, E3) |
| Mathe | Alle acht Bausteine (M1–M8) gewünscht, siehe Abschnitt 10; die Inhalte legt Anka Baustein für Baustein fest |
| Spiele | Murdoku, Mini-Escape-Rooms, Sudoku, Korb-Fangspiel, Vier gewinnt, weitere zur Auswahl |
| Nicht dabei | Satzpuzzle, Wort-Memory, die 13 Spiele aus dem Deutsch-Training |
| Optik | Neuer Look, kein Aquarell. Realistische Optik mit „Baustein"-Motiv (siehe Bildprompts) |
| Lehrkraft-Bereich | Gemeinsame PIN für alle Lehrkräfte; Übersicht, Auswertung je Kind, Einstellungen (siehe 4.3). Kein Wiederherstellen von Punkten |
| Punkte je Stufe | Gleich viele Punkte in leicht, mittel und schwer |
| Vorlesen | Für Deutsch und Englisch: ein Symbolknopf (Lautsprecher) direkt neben dem Text, vorgelesen wird nur nach Tippen, kein Punkteabzug |
| Ton | Keine Töne oder Effekte beim Lösen, keine Hintergrundmusik. Ton gibt es nur beim Vorlesen |
| Hilfe-Tier | Wird immer angezeigt (nicht ausblendbar) |
| Lernwerkstatt | Eigener Bereich für die Kinder im I-Bereich, für alle sichtbar, mit denselben Fächerkacheln und Bausteinen mit einfacheren Aufgaben |
| Weitermachen | Die App merkt sich, wo das Kind aufgehört hat |
| Namensseite | Hintergrund ist das Bausteinbild |

---

## 2. Offene Punkte

1. **Zusatzbausteine für Biologie und Geografie:** Die Kacheln sind aufgenommen. Anka fragt nach, ob es dafür Zusatzbausteine geben soll. Bis dahin bleiben die Kacheln leer oder werden mit „Bald mehr" gefüllt.
2. **Inhalte der Lernwerkstatt:** Anka legt die Aufgaben später fest (siehe 3.4).
3. **Hintergründe der Bausteine:** Jeder Baustein bekommt eine eigene filmische, fotorealistische Szene, die je nach Situation wechselt (Übersicht, Rätsel, Geschafft, Spielelounge). Deutsch (D1–D3) dient als Muster, die übrigen Bausteine folgen im selben Stil.


---

## 3. Aufbau der App

### 3.1 Bildschirme

1. **Namensseite (nur beim ersten Öffnen oder nach „Abmelden")**
   Ein Feld (nur der Vorname) und der Knopf „Los geht's". Der Hintergrund ist das Bausteinbild.
2. **Startseite**
   - **Oben links die Schalterleiste** leicht · mittel · schwer (wirkt für alles, jederzeit wechselbar)
   - Begrüßung „Hallo, <Vorname>!", Punktestand und Fortschrittsleiste zur nächsten Freischaltung
   - Große Fächerkacheln in den Fächerfarben, jede mit einem passenden **Symbol**. Die Symbole sind fertig: Deutsch = aufgeschlagenes Buch mit Feder, Englisch = zwei Sprechblasen mit britischer und amerikanischer Flagge, Mathe = Würfel mit Zirkel, Biologie = Blatt mit Wassertropfen, Geografie = Globus mit Kompass, Lernwerkstatt = Holzkiste mit Regenbogen-Stiften, Bausteinen, Lupe und Lineal
   - Knopf **„Weitermachen"**: führt direkt dorthin zurück, wo das Kind aufgehört hat
   - Eingang **Lernwerkstatt** (für alle sichtbar, mit Hinweis „für den I-Bereich"), siehe 3.4
   - Kleine Knöpfe: Spielelounge, Mein Stand, Einstellungen
3. **Bausteinübersicht je Fach**
   Kacheln der Bausteine mit Titel, Bild, Kapitelanzahl und Fortschritt. Alle Bausteine sind sofort frei, die Reihenfolge ist egal.
4. **Kapitelansicht eines Bausteins**
   Eine Art Landkarte oder „Fallakte" mit den Kapiteln. Innerhalb einer Geschichte werden die Kapitel nacheinander gelesen, weil die Handlung weitergeht: Kapitel 2 öffnet sich nach Kapitel 1 usw. **Die App merkt sich den Stand.** Wer nach Kapitel 2 aufhört, kommt später direkt zu Kapitel 3. Wer mitten in einem Kapitel aufhört, macht beim angefangenen Rätsel weiter.
5. **Rätselansicht (Kapitel)**
   Oben der Text bzw. das Material (Brief, Mail, Aussage, Karte …), darunter das Rätsel. Ein Hilfeknopf in Gestalt der Figur des Bausteins gibt Tipps (siehe 3.2). Bei Deutsch und Englisch sitzt **direkt neben dem Text ein Symbolknopf (Lautsprecher)**. Nur wer darauf tippt, bekommt den Text vorgelesen.
6. **Spielelounge**
   Raster aus Spielkacheln. Gesperrte Spiele zeigen ein Schloss und die fehlende Punktzahl.
7. **Mein Stand**
   Punkte, geschaffte Kapitel, Sterne, freigeschaltete Spiele.
8. **Lehrkraft-Bereich** (Abschnitt 4.3)

### 3.2 Hilfe-Figuren

Jeder Baustein hat ein kleines Hilfe-Tier (z. B. Rabe Kasimir in D1). Im Rätsel sitzt das Tier **als kleiner runder Knopf** am Rand. Tippt das Kind darauf, erscheint eine Sprechblase mit einem Tipp. Pro Rätsel gibt es zwei Stufen:
1. **Stufe 1:** Ein Hinweis, wo man suchen soll, die passende Textstelle wird kurz farbig hervorgehoben.
2. **Stufe 2:** Ein stärkerer Hinweis (z. B. grenzt eine falsche Antwort ein).

Jede Hilfe kostet 2 Punkte, aber nie unter 0. Das Tier wird **immer angezeigt** und kann nicht ausgeblendet werden. Es begrüßt außerdem am Kapitelanfang und freut sich bei gelösten Rätseln. In Mathe-Bausteinen gibt es ebenfalls ein Hilfe-Tier oder eine Figur aus dem jeweiligen Rahmen (z. B. Laborassistenz).

### 3.3 Einstellungen (Knopf für die Kinder)

- **Schriftgröße** in drei Stufen und **Zeilenabstand** (mehr Platz zwischen den Zeilen)
- **Ruhiger Modus:** weniger Bewegung und Animationen
- **Vorlesetempo** (das Vorlesen selbst startet am Knopf neben dem Text)
- **Anleitung „Zum Home-Bildschirm hinzufügen"** noch einmal ansehen
- **App aktualisieren** (holt neue Kapitel, wenn du welche ergänzt hast)
- **Abmelden**

Es gibt **keinen Tonschalter**, weil die App sonst nie Töne erzeugt: keine Effekte beim Lösen, keine Hintergrundmusik. Ton gibt es nur beim Vorlesen. Das Hilfe-Tier ist nicht ausschaltbar. Die Stufe (leicht, mittel, schwer) bleibt oben links auf der Startseite.

### 3.4 Lernwerkstatt (Bereich für die Kinder im I-Bereich)

- Auf der Startseite gibt es einen Eingang **„Lernwerkstatt"** mit eigener Kachel. Er ist **für alle Kinder sichtbar** und trägt den Hinweis „für den I-Bereich". Der Name knüpft an die Lernwerkstatt der Schule an.
- Dahinter sehen die Kinder **dieselben fünf Fächerkacheln** wie auf der Startseite. Darin liegen eigene Bausteine mit **einfacheren Aufgaben**.
- Punkte, Spiele und Freischaltungen laufen im **selben Konto**, es gibt keinen getrennten Stand.
- **Inhalte:** Anka legt sie später Baustein für Baustein fest. Als Vorschlag aus deinen bisherigen Vorgaben für differenziertes Material: viel Bildunterstützung (Wort und Bild zuordnen, Kategorien sortieren, mit einer Linie verbinden), nah an bekanntem Wortschatz und bekannten Satzmustern, **kein** freies Schreiben, **keine** Grammatik-Produktion, **keine** Karten-Beschriftung, **kein** Ausschneiden und Kleben.
- Offen: Ob dort der Stufenschalter (leicht, mittel, schwer) gilt, wird mit den Inhalten entschieden.

---

## 4. Profil, Speichern, Datenschutz

### 4.1 Wie das Speichern funktioniert
- Das Kind gibt **nur seinen Vornamen** ein. Beim nächsten Mal gibt es denselben Vornamen wieder ein und landet auf seinem gespeicherten Stand.
- Der Vergleich ist unabhängig von Groß- und Kleinschreibung und Leerzeichen am Rand.
- Es gibt **keine Namensliste** und keine Rückfrage mit Namensvorschlägen, damit niemand fremde Namen sieht.
- **Gleiche Vornamen:** Jedes Kind arbeitet mit einem eigenen Tablet, deshalb hat jede Amelie auf ihrem Tablet ihren eigenen Stand. Nur bei einem geteilten Tablet (z. B. Ersatzgerät) hängt ein Kind den ersten Buchstaben des Nachnamens an („Amelie T."). Das ist ein Hinweis, keine Pflicht.
- „Abmelden" zeigt wieder die Namensseite. Mehrere Kinder können sich dasselbe Tablet teilen.

### 4.2 Datenschutz und Speichern auf dem Tablet
- Es werden **nur Vornamen** gespeichert, keine Nachnamen, keine Klassen. Alles liegt **nur im Speicher des Tablets**. Es gibt keinen Server und keine Datenübertragung.
- **Wichtig für iPads:** Die App muss „Zum Home-Bildschirm" hinzugefügt werden. Sonst kann Safari die gespeicherten Daten nach längerer Nichtnutzung löschen. Beim ersten Start zeigt die App deshalb eine kurze Anleitung in drei Schritten. Den Kindern wird das deutlich gesagt.
- Ein **Wiederherstellen verlorener Punkte gibt es bewusst nicht**. Geht ein Stand verloren, beginnt das Kind neu.
- Auf einem anderen Tablet startet ein Kind ebenfalls bei null.

### 4.3 Lehrkraft-Bereich

**Zugang:** langer Druck auf das Logo, dann eine **gemeinsame PIN für alle Lehrkräfte** (in einer Einstellungsdatei festgelegt und änderbar). Die PIN schützt vor versehentlichem Öffnen, ist aber keine Hochsicherheit.

**Profile**
- Übersicht aller Profile auf diesem Tablet: Vorname, Punkte, geschaffte Kapitel, gewählte Stufe, zuletzt aktiv
- Profil umbenennen oder löschen, auch alle auf einmal zum Schuljahresende

**Auswertung je Kind (nie als Gruppenwert)**
- Welche Rätseltypen fallen leicht oder schwer? (nützlich für die LRS-Arbeit)
- Anzahl Versuche und Hilfen je Kapitel
- Export als Tabelle für die Lernstandsdokumentation

**Einstellungen für einzelne Kinder**
- Vorlese-Knopf anzeigen oder ausblenden
- Schriftgröße
- Stufe festlegen
- Spiele manuell freischalten

**Allgemein**
- Bausteine zeitweise ausblenden
- Freischalt-Schwellen ändern
- PIN ändern

---

## 5. Schwierigkeitsstufen

Die Stufe wird gewählt und **bleibt**. Innerhalb einer Stufe steigt das Niveau nur minimal an, damit die Kinder nicht stecken bleiben.

| | leicht | mittel | schwer |
|---|---|---|---|
| Orientierung | ca. Klasse 5/6 | ca. Klasse 7 | ca. Klasse 8/9 |
| Englisch (GER) | A2 | A2+ / B1 | B1 |
| Textlänge Deutsch | 80–120 Wörter | 150–220 Wörter | 250–350 Wörter |
| Textlänge Englisch | 60–90 Wörter | 100–150 Wörter | 160–250 Wörter |
| Sätze | kurz, einfacher Bau | gemischt | länger, Nebensätze |
| Hinweise im Text | auffällig, nah beieinander | im Text verteilt | versteckt, auch „zwischen den Zeilen" |
| Ablenker | wenige, klar falsch | einige | viele, aber nie unfair |
| Wörter | bekannt, ggf. Bild | einzelne neue, aus dem Zusammenhang erschließbar | auch seltenere Wörter |
| Rätsel pro Kapitel | 4 | 5 | 5–6 |
| Hilfen | 2 Stufen | 2 Stufen | 1 Stufe |

Der Lehrkraft-Bereich kann sehen, welche Stufe ein Kind meistens wählt. Die App **empfiehlt** keine Stufe und zwingt zu nichts.

Für jede Stufe und jedes Kapitel gibt es eigene Texte. Sie unterscheiden sich in Länge und Schwierigkeit, **die Handlung bleibt gleich**.

---

## 6. Punkte und Freischaltung

### 6.1 Punkte pro Rätsel
- Richtig im 1. Versuch: **10**
- Richtig im 2. Versuch: **6**
- Richtig im 3. Versuch: **3**
- Jede benutzte Hilfe: **−2** (nie unter 0)
- Dasselbe Rätsel wiederholen: **0** Punkte (verhindert Punktesammeln)
- Kapitel geschafft: **+20 Bonus**
- Baustein geschafft: **+50 Bonus**

### 6.2 Freischalt-Schwellen
Punkte werden **nicht ausgegeben**. Sie sind Schwellen. Ist die Schwelle erreicht, bleibt das Spiel dauerhaft offen.

| Spiel | Schwelle (Vorschlag) |
|---|---|
| Vier gewinnt | 40 |
| Korb-Fangspiel | 80 |
| Mini-Escape-Room 1 | 120 |
| Murdoku-Rätsel (Paket 1) | 160 |
| Sudoku | 200 |
| Mini-Escape-Room 2 | 250 |
| weitere Spiele | ab 300 |

Schwellen und Reihenfolge sind in einer Datei änderbar.

---

## 7. Rätseltypen (wiederverwendbar)

Jeder Typ wird **einmal** programmiert. Danach stecken nur noch Inhalte (Dateien) in den Kapiteln.

### 7.1 Lesen
| Rätseltyp | Was die Kinder tun | Was es trainiert |
|---|---|---|
| Beweis markieren | Tippen auf die Textstelle, die etwas belegt | Textstellen finden |
| Wer sagt was? | Aussagen den Personen zuordnen | Perspektive, Zuordnen |
| Widerspruch finden | Zwei Aussagen vergleichen, den Widerspruch wählen | Genau lesen, Vergleichen |
| Zwischen den Zeilen | Frage, deren Antwort nicht wörtlich im Text steht | Schlussfolgern |
| Zeitleiste | Ereignisse in die richtige Reihenfolge schieben | Handlung und Zeit verstehen |
| Karte nach Text | Ort auf einer Karte antippen oder Weg nachziehen | Beschreibung → Vorstellung |
| Schnellsuche | Info in begrenzter Zeit im Text finden | Überfliegen |
| Wort erschließen | Lücke oder fremdes Wort mit Hilfe des Zusammenhangs klären | Wortschatz, Kontext |
| Beste Zusammenfassung / Überschrift | Eine von drei Varianten wählen | Kernaussage |
| Wahr / falsch / steht nicht im Text | Aussagen prüfen | Genauigkeit |

### 7.2 Spurensicherung (Grammatik und Rechtschreibung)
Pro Kapitel **eine** Aufgabe, eingebettet in die Handlung. Es werden **keine Fachbegriffe vorher genannt**. Die Kinder entdecken die Regel selbst (induktiv).
- **Fehlerteufel:** Fehler in einem Brief, Aushang oder einer Mail antippen, dann die richtige Schreibweise wählen
- **Zeitform als Alibi:** Welche Aussage passt zu „gestern", welche zu „gerade"?
- **Zeugenaussagen ordnen:** Satzteile in die richtige Reihenfolge ziehen (Satzbau erkennen)
- **Lückentext im Brief** (vor allem Englisch)
- **Wortstellung** (Englisch): Wörter in die richtige Reihenfolge ziehen

### 7.3 Regeln für alle Auswahlaufgaben
- Falsche Antworten passen **erkennbar nicht**. Die richtige ist durch Logik oder Textlesen klar, nicht durch reines Vokabelwissen.
- Antworten stehen bei **mehreren Aufgaben nicht in einem erkennbaren ABAB-Muster**. Die Reihenfolge ist unregelmäßig.
- Keine Rätsel, die nur mit Freitext oder Schreiben zu lösen sind. Es wird getippt, geschoben, gewählt.

---

## 8. Die Geschichten (Deutsch)

Alle Texte werden **neu und original** geschrieben. Orte, Personen und Ereignisse sind erfunden.

### D1: Das Geheimnis im Kurpark

**Ausgangslage:** Die Kinder sind neue Nachwuchsdetektive im Detektivbüro **Lindenblatt**, das im alten Pavillon im Kurpark sitzt. Seit Wochen verschwinden nachts Dinge im Park: Messingschilder an den Bänken, die Uhr am Pavillon steht still, zuletzt fehlt die Gedenktafel am Brunnen.

**Figuren**
- **Frau Dr. Hanna Wiesel**, Leiterin des Büros, ehemalige Kriminalbeamtin, trocken und humorvoll (gibt die Aufträge)
- **Kasimir**, der Rabe des Büros (**Hilfe-Figur**)
- **Opa Gustav**, Dauergast im Park, erzählt gern, mischt Wahres mit Ausgeschmücktem
- **Frau Maiwald**, betreibt den Kiosk, sieht viel
- **Elsa Winter**, Praktikantin im Stadtarchiv, hilfsbereit, wirkt zuerst verdächtig
- **Herr Kessler**, Bauunternehmer, will einen Parkplatz im Kurpark bauen

**Die Lösung (roter Faden):** Herr Kessler hat die Schilder und die Tafel entfernt und die Uhr angehalten, damit der Park „unwichtig" und ohne Denkmal wirkt und die Stadt dem Parkplatz zustimmt. Er verrät sich, weil seine Aussage zum Abend nicht zu seinem Kassenbon und zu einem Foto passt. Elsa hatte nur Briefe aus dem Archiv gebracht, die den Weg zur **Zeitkapsel** von 1911 zeigen. Die Kapsel steckt unter dem Brunnen und enthält Wünsche an die Kinder von heute. Der Park bleibt, Elsa wird Verbündete.

| Kap. | Titel | Material | Rätsel (Auswahl) | Spurensicherung |
|---|---|---|---|---|
| 1 | Der erste Fall | Zeitungsmeldung, Aushang | Beweis markieren, Schnellsuche, wahr/falsch | Fehlerteufel im Aushang |
| 2 | Die Zeugen | Aussagen von Gustav, Maiwald, Kessler, Elsa | Wer sagt was?, Widerspruch finden | Aussagen ordnen (Satzbau) |
| 3 | Der Brief aus dem Hohlraum | Alter Brief (1911) | Wort erschließen, zwischen den Zeilen | Lückentext im Brief |
| 4 | Die Karte im Kurpark | Wegbeschreibung | Karte nach Text, Schnellsuche | Orts-Wörter (auf der Bank / auf die Bank), entdeckend |
| 5 | Das Alibi | Aussagen, Kassenbon, Foto | Widerspruch finden, zwischen den Zeilen | Zeitform als Alibi |
| 6 | Die Zeitkapsel | Briefe und Abschlussbericht | Zeitleiste, beste Zusammenfassung | Fehlerteufel im Bericht |

### D2: Die verschwundene Schülerzeitung

**Ausgangslage:** Die Kinder gehören zur Redaktion der Schulzeitung **„Der Schulfunke"**. Einen Tag vor Druck ist die fertige Titelseite der Jubiläumsausgabe verschwunden.

**Figuren**
- **Mara**, Chefredakteurin, ordentlich und ungeduldig
- **Tobi**, Fotograf, vergisst ständig Dinge, ist aber ehrlich
- **Yusuf**, Layout-Genie, spricht in Fachwörtern
- **Herr Brandt**, betreuende Lehrkraft, ruhig
- **Komma**, der Redaktionskater (**Hilfe-Figur**)
- **Jonas**, Redakteur der Konkurrenz **„Pausenpost"**

**Die Lösung:** Jonas hat die Titelseite im Kopierraum versteckt, weil sein Artikel von Mara stark gekürzt wurde und er sich übergangen fühlte. Verdächtig wirken zunächst Tobi (kein Alibi) und der Hausmeister. Jonas verrät sich durch einen Satz, den nur jemand kennen kann, der die Titelseite gesehen hat. Am Ende nimmt Mara ihn ins Team auf, und sein Artikel erscheint in voller Länge. (Thema: Fehler zugeben, Konflikte lösen.)

| Kap. | Titel | Material | Rätsel | Spurensicherung |
|---|---|---|---|---|
| 1 | Redaktionssitzung | Protokoll | Wahr/falsch/steht nicht im Text, Wer sagt was? | Fehlerteufel im Protokoll |
| 2 | Der Zettel | Anonymer Zettel mit Fehlern | Zwischen den Zeilen, Wort erschließen | Fehlerteufel (typische Rechtschreibfallen) |
| 3 | Interviewnotizen | Fragen und Antworten durcheinander | Zuordnen, Widerspruch finden | Wörtliche Rede ordnen (Zeichen entdecken) |
| 4 | Leserbriefe | Drei Leserbriefe | Meinung oder Tatsache?, beste Überschrift | Zeugenaussagen ordnen |
| 5 | Der Faktencheck | Zwei Zeitungsmeldungen zum selben Ereignis | Widerspruch finden, Schnellsuche | Zeitform als Alibi |
| 6 | Die Enthüllung | Auflösung als Artikel | Zeitleiste, beste Zusammenfassung / Schlagzeile | Fehlerteufel im Artikel |

### D3: Das Archiv der verlorenen Geschichten

**Ausgangslage (Fantasy):** Unter der Stadtbibliothek liegt ein Archiv, in dem Geschichten leben. Seit einiger Zeit verlieren Bücher ihre Wörter: Seiten werden leer. Die Kinder werden Hilfsarchivarinnen und Hilfsarchivare.

**Figuren**
- **Mira Federhold**, die Archivarin, warm und etwas zerstreut
- **Silbe**, der Bücherwurm (**Hilfe-Figur**)
- **Der Staubschatten**, ein dunkles Wesen, das Wörter verschluckt

**Die Lösung:** Der Staubschatten ist eine vergessene Figur aus einem Buch, das nie jemand gelesen hat. Er frisst Wörter, weil er einsam ist und seine eigene Geschichte nicht kennt. Die Kinder lesen ihm seine Geschichte vor (Kap. 6). Er wird zum Wächter des Archivs, und die Seiten füllen sich wieder.

| Kap. | Titel | Material | Rätsel | Spurensicherung |
|---|---|---|---|---|
| 1 | Die Tür im Regal | Märchenanfang | Zeitleiste (Reihenfolge), Beweis markieren | Fehlerteufel |
| 2 | Das Buch ohne Wörter | Text mit Lücken | Wort erschließen, zwischen den Zeilen | Lückentext |
| 3 | Die Fabel | Kurze Fabel | Beste Zusammenfassung (Kernaussage), wahr/falsch | Zeugenaussagen ordnen |
| 4 | Das Tagebuch des Staubschattens | Ich-Text | Wer erzählt?, Gefühle erschließen | Zeitform als Alibi |
| 5 | Das Gedichtschloss | Eigenes Gedicht (original) | Bildsprache verstehen, Reihenfolge | Fehlerteufel im Gedicht |
| 6 | Die letzte Seite | Seine Geschichte | Zeitleiste, beste Zusammenfassung | Satzbau ordnen |

---

## 9. Die Geschichten (Englisch)

Alle Texte original. Sprachniveau wie in Abschnitt 5. Vorwissen aus Klasse 8 (Simple Present/Past, Conditionals) wird aufgegriffen, aber nicht vorausgesetzt.

### E1: Agent Academy – Operation Red Fox (London)

**Ausgangslage:** Die Kinder sind Trainees an der Agent Academy in London. Ein silberner Kompass ist aus dem Kartenraum der Akademie verschwunden.

**Figuren**
- **Agent Wren**, Ausbilderin, ruhig
- **Pidge**, die Taube (**Hilfe-Figur**)
- **Mr. Hale**, Wrens Assistent
- **Dr. Imani Cole**, Archivarin
- **Sam**, Koch im Café der Akademie

**Die Lösung:** Mr. Hale ist der Doppelagent. Er verrät sich, weil er Details kennt, die er nicht kennen kann (Schlussfolgern). Der Kompass ist in einem Café-Schließfach, dessen Code die Kinder über das Café-Rätsel knacken.

| Kap. | Titel | Material | Rätsel | Spurensicherung |
|---|---|---|---|---|
| 1 | The Invitation | E-Mail | Wer/was/wann, wahr/falsch/steht nicht im Text | Lückentext in der Mail |
| 2 | The Briefing | Dossier | Beweis markieren, Wort erschließen | Wortstellung |
| 3 | Train to Brighton | Fahrplan, Durchsagen | Schnellsuche, Zeitleiste | Fehlerteufel |
| 4 | The Café Code | Speisekarte, Notiz | Code lösen, zwischen den Zeilen | Lückentext |
| 5 | The Witnesses | Zeugenaussagen | Widerspruch finden, wer sagt was? | Zeitform als Alibi (Simple Past) |
| 6 | Unmasking | Zeitungsbericht | Zeitleiste, beste Zusammenfassung | Wortstellung |

### E2: The Lighthouse Keeper's Diary (Cornwall)

**Ausgangslage:** Die Kinder verbringen Ferien in einem Küstendorf (**Porthmorrow**, erfunden). In einem alten Leuchtturm finden sie das Tagebuch des Leuchtturmwärters Tom Penrose von 1923.

**Figuren**
- **Morwenna**, Enkelin des Wärters, führt durch den Turm
- **Gully**, die Möwe (**Hilfe-Figur**)
- **Ellie**, Mädchen aus dem Dorf, Freundin
- **Mr. Crane**, Immobilienmakler, will den Turm verkaufen

**Die Lösung:** Der „Schatz" ist die **verschollene Linse** des Leuchtturms. Mit ihr kann das Licht wieder leuchten. Mr. Crane behauptet, der Turm sei nie wichtig gewesen. Sein Datum widerspricht aber dem Tagebuch. Die Kinder finden die Linse und das Dorf behält seinen Turm.

| Kap. | Titel | Material | Rätsel | Spurensicherung |
|---|---|---|---|---|
| 1 | A Letter from Gran | Brief | Wer/was/wann, wahr/falsch | Lückentext im Brief |
| 2 | Diary, 1923 | Tagebuch (Past) | Zeitleiste, Beweis markieren | Zeitform entdecken |
| 3 | The Old Map | Wegbeschreibung | Karte nach Text | Wortstellung |
| 4 | Village Notice Board | Aushänge | Schnellsuche, Wort erschließen | Fehlerteufel |
| 5 | The Fisherman's Story | Dialog | Zwischen den Zeilen, Widerspruch finden | Zeitform als Alibi |
| 6 | The Lens | Abschlussbericht | Zeitleiste, beste Zusammenfassung | Lückentext |

### E3: Museum After Midnight

**Ausgangslage:** Die Kinder sind **Junior Night Guards** im Stadtmuseum. Nachts verschwinden Ausstellungsstücke: eine römische Münze, eine Dino-Kralle und eine Vase.

**Figuren**
- **Ms. Patel**, Kuratorin, elegant und nervös
- **Mr. Okafor**, Nachtwächter, erzählt gern Anekdoten
- **Whiskers**, die Museumskatze (**Hilfe-Figur**)
- **Victor Lane**, neuer Ausstellungsgestalter

**Die Lösung:** Victor Lane hat die Originale gegen **Fälschungen** getauscht. Die Kinder erkennen das, weil die Infotafeln und die Fälschungen kleine Unterschiede haben (Lesen von Details). Er wird anhand des Sicherheitsprotokolls überführt, in dem seine Zeiten nicht stimmen.

| Kap. | Titel | Material | Rätsel | Spurensicherung |
|---|---|---|---|---|
| 1 | Night Guard Handbook | Handbuch | Wahr/falsch, Schnellsuche | Lückentext |
| 2 | Info Labels | Infotafeln, echt und gefälscht | Widerspruch finden, Details vergleichen | Fehlerteufel |
| 3 | The Security Log | Protokoll mit Uhrzeiten | Zeitleiste, wer sagt was? | Zeitform als Alibi (Past Continuous, entdeckend) |
| 4 | Visitor Emails | E-Mails | Zwischen den Zeilen, Wort erschließen | Wortstellung |
| 5 | The Audio Guide | Transkript | Beweis markieren, Karte nach Text | Lückentext |
| 6 | The Fake Exhibit | Abschlussbericht | Zeitleiste, beste Zusammenfassung | Wortstellung |

---

## 10. Mathe-Bausteine

Alle acht Bausteine sind gewünscht. Die Inhalte legt Anka Baustein für Baustein fest, die Tabelle ist ein Vorschlag. Kein Rechenblatt. Jeder Baustein hat **5 Stationen** und einen kleinen Rahmen (Labor, Detektivbüro …). Je Stufe ändern sich Zahlen, Anzahl der Schritte und Hilfen, nicht der Grundgedanke.

| Nr. | Baustein | Stationen (Auswahl) |
|---|---|---|
| M1 | **Code-Knacker** | Caesar-Scheibe, Morsecode und Binärcode, Strichcode- und ISBN-Prüfziffer, Tresorcode mit Hinweisen |
| M2 | **Pixel-Detektiv** | Bild aus Zahlen füllen (Malen nach Zahlen), Binärbilder, Nonogramm-Einstieg, Bildcodierung ohne Computer |
| M3 | **Logik-Labor** | Zuordnungsrätsel, Mathe-Murdoku, Sudoku-Varianten, Wahrheit-oder-Lüge-Rätsel |
| M4 | **Zaubertricks entschlüsselt** | 1089-Trick, Gedankenlesen mit Zahlen, Kartentrick: erst staunen, dann verstehen, warum es klappt |
| M5 | **Knobel-Geometrie** | Tangram, Würfelnetze, Würfelgebäude (Ansichten), Parkettmuster |
| M6 | **Linien-Labor** | Zeichne ohne abzusetzen, Königsberger Brücken, Kartenfärben, kürzester Weg |
| M7 | **Daten-Detektiv** | Irreführende Diagramme entlarven, Mittelwert-Tricks, Umfragen kritisch lesen |
| M8 | **Schätz-Challenge** | Fermi-Fragen (z. B. „Wie viele Brote isst unsere Schule im Jahr?"), Größenordnungen |

Die Stufen unterscheiden sich z. B. so: Caesar-Verschiebung 3 → beliebig → mit Mehrfach-Verschiebung. Pixelbild 8×8 → 12×12 → 16×16. Fermi-Frage mit Anleitung → mit Hinweisen → frei.

---

## 11. Spielelounge

| Spiel | Beschreibung | Anmerkungen |
|---|---|---|
| **Murdoku** | Logik-Krimi nach dem Prinzip „Wer war's?". Pakete in Deutsch, Englisch, Mathe-Logik | Hinweise aus Texten, je Stufe unterschiedlich lang. Passt zur bereits geplanten Murdoku-Idee |
| **Mini-Escape-Rooms** | 4–5 kurze Stationen, ca. 10 Minuten, schnell lösbar | Themen aus den Geschichten (z. B. Kurpark, Museum) |
| **Sudoku** | In mehreren Größen und Stufen | Gut für Mathe-Begeisterte |
| **Korb-Fangspiel** | Gegenstände fallen, das Kind schiebt mit dem Finger einen Korb hin und her | Reines Spaßspiel. Optional später mit Lernbezug |
| **Vier gewinnt** | Gegen den Computer oder zu zweit auf einem Tablet | Zwei Computerstärken |
| **Weitere Vorschläge** | Mastermind (Code knacken), Nonogramme, Türme von Hanoi, Tangram, Labyrinth | Zur Auswahl, nichts davon ist beschlossen |

---

## 12. Technik

- **Technik:** reine Webtechnik (HTML, CSS, JavaScript), kein Baukasten nötig; wartungsarm und offlinefähig
- **PWA:** installierbar über „Zum Home-Bildschirm", funktioniert **ohne Internet** (alle Inhalte werden einmal geladen und gespeichert)
- **Hosting:** wie beim Deutsch-Training über GitHub (neues Repository), Veröffentlichung nach deinem Test
- **Speicher:** Spielstände im Browser-Speicher des Tablets
- **Bedienung:** für Tablets und Finger gebaut (große Knöpfe, Ziehen und Tippen, kein Tippen von langen Texten)
- **Schrift und Lesbarkeit (LRS):** gut lesbare Schrift, Schriftgrößen-Regler, ruhige Seiten
- **Vorlesefunktion (Deutsch und Englisch):** Ein Symbolknopf (Lautsprecher) direkt neben jedem Text oder Absatz. Vorgelesen wird nur nach Tippen, so wird das Lesen nicht ersetzt. Tempo einstellbar. Kein Punkteabzug. Die Stimme kommt vom iPad selbst (funktioniert offline, Klang hängt von den installierten Stimmen ab). Die App erzeugt sonst **keine Töne**.

### Ordnerstruktur der Inhalte
```
content/
  deutsch/
    d1-kurpark/
      baustein.json        (Titel, Figuren, Kapitelliste)
      kap1-leicht.json
      kap1-mittel.json
      kap1-schwer.json
      ...
    d2-schulfunke/
    d3-archiv/
  englisch/
    e1-agent-academy/ ...
  mathe/
    m1-code-knacker/ ...
  spiele/
    murdoku/ escape/ ...
```

### Beispiel eines Rätsels (Idee der Datei)
```
{ "typ": "widerspruch",
  "frage": "Welche zwei Aussagen passen nicht zusammen?",
  "aussagen": ["…", "…", "…"],
  "richtig": [0, 2],
  "hilfe1": "Schau, wann Herr Kessler im Park gewesen sein will.",
  "hilfe2": "Vergleiche seine Uhrzeit mit dem Kassenbon." }
```
Neue Kapitel entstehen, indem Dateien hinzugefügt werden. Die App bleibt gleich.

---

## 13. Bauschritte (Reihenfolge)

Pro Schritt: bauen, von dir testen lassen, erst nach deiner Bestätigung veröffentlichen.

1. **Grundgerüst:** leere PWA, Startseite mit fünf Kacheln, installierbar, offlinefähig
2. **Namensseite und Speichern:** Anmeldung, Spielstand laden und speichern, Abmelden
3. **Schalterleiste und Punkteanzeige**
4. **Bausteinübersicht und Kapitelansicht** (mit Beispielinhalt), Eingang zur Lernwerkstatt
5. **Rätseltypen Lesen** (nacheinander: Auswahl, Markieren, Zuordnen, Zeitleiste, Karte nach Text)
6. **Spurensicherungs-Aufgaben** (Fehlerteufel, Lückentext, Ordnen)
7. **Punktesystem, Hilfen, Freischaltungen**
8. **Lehrkraft-Bereich** (Übersicht, Auswertung, Einstellungen)
9. **Pilot: Baustein D1 komplett** (alle 6 Kapitel, 3 Stufen) und Test mit echten Kindern
10. **Spielelounge** mit den ersten Spielen (Vier gewinnt, Korb-Fangspiel, Sudoku)
11. **Weitere Bausteine:** D2, D3, E1, E2, E3, dann M1–M8
12. **Murdoku und Escape-Rooms**
13. **Feinschliff:** Schrift, Barrierefreiheit, Geschwindigkeit

Wichtig: Vor Schritt 9 steht die **ganze Handlung jedes Bausteins fest**. Das ist hier in Abschnitt 8 und 9 geplant, bevor Kapitel 1 geschrieben wird.

---

## 14. Arbeitsregeln (wie beim Deutsch-Training)

- Ein Schritt nach dem anderen, jeder Schritt wird kurz beschrieben und mit Commit gesichert
- Veröffentlichen (Push) erst nach deinem bestätigten Test
- Technische Schritte (GitHub Desktop, Eingabeaufforderung) werden für Laien einfach und Schritt für Schritt erklärt
- Keine Namen oder Klassen von Kindern im Quelltext oder auf GitHub
- Handlung, Figuren und roter Faden jedes Bausteins sind vor dem Schreiben der Kapitel festgelegt
- Auswahlaufgaben: falsche Antworten passen erkennbar nicht, die Reihenfolge der richtigen Antworten ist unregelmäßig
- Keine Fachbegriffe vorab, Grammatik und Inhalte werden entdeckend erarbeitet
- Nicht gendern
- Vor jedem Einsatz im Unterricht prüfst du die Inhalte noch einmal, Änderungen sind jederzeit möglich

---

## 15. Optik

- **Kein Aquarell.** Realistische Fotooptik mit einem Hintergrund aus **Bausteinen** (passend zu SOUL = Bausteine)
- Fächerfarben bleiben fest: Deutsch #E97063, Englisch #FFFF00, Mathe #00B0F0, Biologie #92D050, Geografie #F2CEED
- Hintergrund (auch Namensseite): Foto von Bausteinen in allen fünf Fächerfarben, über alle vier Ränder verteilt, Mitte frei
- Ruhiger, klarer Aufbau, Schrift gut lesbar, nicht kindisch (die Kinder sind Jugendliche)
- Die Kachel der Lernwerkstatt nutzt **Regenbogenfarben** (statt einer Fächerfarbe) und ein realistisches Symbol im selben Stil wie die Fächerkacheln.
- Der Hintergrund wird per Bildprompt erstellt.
- **Hintergründe je Baustein:** Jeder Baustein hat eine eigene Szene im Stil des Vorbilds (filmisch, fotorealistisch, dramatisches Licht, keine lesbare Schrift) in Hoch- und Querformat. Je Situation wechselt die Stimmung: Übersicht (Hauptbild), Rätsel (dunkler, ruhiger, unscharf, Text bleibt lesbar), Geschafft (Sonnenaufgang, warmes Licht), Spielelounge (heller, verspielter). Über dem Bild liegt in der App eine halbtransparente, farbige Karte für den Text.
- Kachelsymbole: **realistisch**, nicht comicartig, matte Oberflächen, weißer Hintergrund, in der jeweiligen Fächerfarbe. Hilfe-Figuren folgen später als Bildprompts in ganzen Blöcken.
