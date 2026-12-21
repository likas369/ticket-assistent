# Ticket-Assistent

KI-gestützte Hilfeseite für Support-Anfragen: Kunden schildern ihr Problem, die KI ordnet die Anfrage einer Kategorie zu, bewertet die Priorität und erstellt eine automatische Eingangsbestätigung mit passendem Tipp.

**Live-Demo:** [ticket-assistent-d0cf3.web.app](https://ticket-assistent-d0cf3.web.app)

![Screenshot des Ticket-Assistenten](docs/screenshot.png)

## Funktionen

- Support-Anfrage eingeben und mit einem Klick absenden
- **Kategorie** (Login-Problem, Rechnung, Technischer Fehler, Feature-Wunsch, Sonstiges)
- **Priorität** (niedrig, mittel, hoch), farblich hervorgehoben
- **Automatische Eingangsbestätigung** mit Ticketnummer, in der Sie-Form und mit einem Tipp für die Wartezeit. Demo-Info zeigt Kategorie und Priorität, die im echten Betrieb nur das Support-Team sähe.
- Ladeanzeige, verständliche Fehlermeldungen und ein Button zum Zurücksetzen
- Automatische Wiederholung bei Überlastung

## Technik

| Bereich     | Eingesetzt                                                               |
| ----------- | ------------------------------------------------------------------------ |
| Frontend    | Nuxt 4, Vue 3 (`script setup`), TypeScript                               |
| UI          | Vuetify mit eigenem Theme, Schrift Plus Jakarta Sans                     |
| KI          | Gemini (`gemini-3.5-flash-lite`) über Firebase AI Logic                  |
| Absicherung | Firebase App Check mit Google Cloud Fraud Defense (reCAPTCHA Enterprise) |
| Hosting     | Firebase Hosting (statisch generiert mit `nuxt generate`)                |

## Aufbau

```
app/
  app.vue                      Hilfeseite mit Kopfzeile, Eingabe, Ladezustand, Fehlerbehandlung und Fußzeile
  components/ErgebnisKarte.vue Eingangsbestätigung mit Ticketnummer und Demo-Info
  plugins/firebase.client.ts   Firebase, App Check und Gemini-Modell
  types/ticket.ts              TypeScript-Typ für das Ergebnis
  assets/main.css              Schriftart
```

**Ablauf:** Die Anfrage geht direkt aus dem Browser über Firebase AI Logic an Gemini. Ein festes JSON-Schema (`responseSchema`) sorgt dafür, dass Gemini immer genau `kategorie`, `prioritaet` und `antwortentwurf` zurückgibt, wobei Kategorie und Priorität nur feste Werte annehmen können. Die App kann die Antwort so direkt als TypeScript-Objekt weiterverwenden.

## Entscheidungen

- **Firebase AI Logic statt eigenem Backend:** Kein eigener Server nötig, der API-Schlüssel liegt nicht im Frontend-Code, und das Projekt läuft im kostenlosen Spark-Tarif.
- **App Check:** Nur Anfragen von dieser Website werden an Gemini weitergeleitet. Das schützt das kostenlose Kontingent vor Missbrauch. Lokal wird ein Debug-Token verwendet.
- **Gemini Flash-Lite:** Im kostenlosen Kontingent deutlich mehr Anfragen pro Tag als die größeren Modelle und für diese Aufgabe völlig ausreichend.
- **Strukturierte Ausgabe statt Freitext:** Feste Kategorien und Prioritäten machen das Ergebnis zuverlässig auswertbar.
- **Testmodus:** Über eine Konstante in `app.vue` lässt sich die Oberfläche mit Beispieldaten testen, ohne das KI-Kontingent zu verbrauchen.
- **Automatische Wiederholung bei Überlastung:** Beim Fehler 503 (Server überlastet) gibt es automatisch bis zu 2 Wiederholungen, wobei sich die Wartezeit verdoppelt (1 s, 2 s). Das lohnt sich, da die Überlastung meist nach kurzer Zeit vorbei ist. Beim Fehler 429 (Tageslimit erreicht) wird bewusst auf eine Wiederholung verzichtet, da hier kurzes Warten nicht hilft.
- **Feste Satzstruktur per Systemanweisung:** Die Eingangsbestätigung folgt immer derselben Reihenfolge (Begrüßung, Verständnis, Weiterleitung, Tipp). So wirkt sie einheitlich wie eine echte Support-Mail.
- **Keine Anführungszeichen im KI-Text:** Anführungszeichen haben die strukturierte JSON-Ausgabe vorzeitig beendet und den Text abgeschnitten. Die Systemanweisung schließt sie deshalb aus.
- **Minimales Thinking:** Gemini überspringt den internen Denkschritt weitgehend, das verkürzt die Antwortzeit. Für diese einfache Aufgabe reicht das.

## Grenzen

- Läuft im kostenlosen Kontingent von Gemini. Bei kurzer Überlastung wiederholt die App automatisch. Erst wenn das nicht hilft oder das Tageslimit erreicht ist, erscheint ein Hinweis, es später erneut zu versuchen.
- Demo: Die Ticketnummer ist zufällig, die Anfrage wird nicht wirklich weitergeleitet.

## Lokal starten

Voraussetzung: ein eigenes Firebase-Projekt mit aktiviertem AI Logic und App Check.

```bash
npm install
```

Datei `.env` im Projektordner anlegen:

```
NUXT_PUBLIC_FIREBASE_API_KEY=...
NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NUXT_PUBLIC_FIREBASE_PROJECT_ID=...
NUXT_PUBLIC_FIREBASE_APP_ID=...
NUXT_PUBLIC_GEMINI_MODEL=gemini-3.5-flash-lite
NUXT_PUBLIC_RECAPTCHA_SITE_KEY=...
```

```bash
npm run dev
```

Beim ersten Start erscheint in der Browser-Konsole ein App-Check-Debug-Token. Dieser muss in der Firebase Console unter App Check → Apps → Debug-Tokens verwalten eingetragen werden.

## Deployment

```bash
npm run generate
firebase deploy --only hosting
```
