# Eventora

Eventora ist eine Webanwendung zur Suche und Buchung von Veranstaltungen. Das Projekt wurde als Lernprojekt entwickelt, um die im Unterricht behandelten React- und TypeScript-Konzepte praktisch anzuwenden.

## Projektziel

Benutzerinnen und Benutzer können Veranstaltungen durchsuchen, nach Kategorien filtern, sortieren und eine Detailseite öffnen. Nach der Anmeldung können sie einen Platz buchen und ihre Buchungen im persönlichen Dashboard ansehen.

## Umgesetzte Funktionen

- responsiver Veranstaltungskatalog mit 15 Veranstaltungen
- Suche nach Veranstaltungstitel
- Filterung nach Kategorie
- Sortierung nach Datum oder Preis
- Zurücksetzen aller Filter
- wiederverwendbare Veranstaltungskarten
- dynamische Detailseite für jede Veranstaltung
- 404-, Lade-, Fehler- und Leerzustände
- Registrierung und Anmeldung mit Clerk
- Buchung nur für angemeldete Benutzer
- Prüfung verfügbarer Plätze
- Schutz vor mehrfacher Buchung derselben Veranstaltung
- persönliches Dashboard mit den Buchungen des aktuellen Benutzers
- lokale REST API mit JSON Server
- Zwischenspeicherung und Aktualisierung von Serverdaten mit TanStack Query

## Verwendete Technologien

- React
- TypeScript
- Vite
- Tailwind CSS
- daisyUI
- TanStack Router
- TanStack Query
- Clerk
- JSON Server
- ESLint

## Architektur

```text
src/
├── api/          # HTTP-Anfragen für Events und Buchungen
├── components/   # Wiederverwendbare UI-Komponenten
├── hooks/        # Custom Hooks und TanStack Query
├── routes/       # Seiten und file-based Routing
└── types/        # TypeScript-Typen und Interfaces
```

Die Anwendung trennt Darstellung, Datenzugriff und Serverzustand:

- Komponenten zeigen Daten an und erhalten sie über Props.
- API-Funktionen enthalten die `fetch`-Anfragen.
- Custom Hooks verbinden die API mit TanStack Query.
- Route-Dateien bilden die Seiten und URLs der Anwendung.
- Clerk stellt den angemeldeten Benutzer und dessen `userId` bereit.

## Datenmodell

Eine Veranstaltung enthält unter anderem Titel, Beschreibung, Bild, Datum, Ort, Kategorie, Preis und verfügbare Plätze.

Eine Buchung verbindet einen Benutzer über `userId` mit einer Veranstaltung über `eventId`. Dadurch müssen die Veranstaltungsdaten nicht in jeder Buchung dupliziert werden.

## Installation

Voraussetzungen:

- Node.js
- npm
- ein Clerk-Konto mit einer Anwendung und einem Publishable Key

Repository klonen und in den Projektordner wechseln:

```bash
git clone <REPOSITORY-URL>
cd eventora
```

Abhängigkeiten installieren:

```bash
npm install
```

Im Projektverzeichnis eine Datei `.env.local` erstellen:

```env
VITE_CLERK_PUBLISHABLE_KEY=dein_clerk_publishable_key
```

Die Datei `.env.local` wird durch `.gitignore` ausgeschlossen. Der Schlüssel wird deshalb nicht im Repository gespeichert.

## Anwendung starten

Für die Entwicklung werden zwei Terminals benötigt.

Terminal 1 – JSON Server:

```bash
npm run server
```

Die REST API läuft anschließend unter:

```text
http://localhost:3001
```

Terminal 2 – React-Anwendung:

```bash
npm run dev
```

Die im Terminal angezeigte Vite-Adresse im Browser öffnen, normalerweise:

```text
http://localhost:5173
```

## Verfügbare Befehle

```bash
npm run dev
```

Startet die Anwendung im Entwicklungsmodus.

```bash
npm run server
```

Startet JSON Server mit den Daten aus `db.json` auf Port 3001.

```bash
npm run build
```

Prüft TypeScript und erstellt die Production-Version im Ordner `dist`.

```bash
npm run lint
```

Prüft den Quellcode mit ESLint.

```bash
npm run preview
```

Startet eine lokale Vorschau der Production-Version.

## Routen

| Route | Beschreibung |
| --- | --- |
| `/` | Veranstaltungskatalog |
| `/events/$eventId` | Detailseite einer Veranstaltung |
| `/dashboard` | Buchungen des angemeldeten Benutzers |

## Buchungslogik

1. Clerk liefert die ID des angemeldeten Benutzers.
2. Vor der Buchung werden freie Plätze und vorhandene Buchungen geprüft.
3. Die Buchung wird per `POST` in `db.json` gespeichert.
4. Die Anzahl freier Plätze wird per `PATCH` reduziert.
5. TanStack Query aktualisiert die betroffenen Daten im Cache.
6. Im Dashboard werden Buchungen und Veranstaltungen über `eventId` verbunden.

## Aktueller Stand

Der Kern des MVP ist umgesetzt: Katalog, Detailansicht, Authentifizierung, Buchung und persönliches Dashboard. Als nächster Schritt wird die Stornierung einer Buchung ergänzt. Danach folgen die abschließende Prüfung und kleinere Verbesserungen an der Benutzeroberfläche.

## Hinweis

JSON Server dient in diesem Lernprojekt als einfache lokale REST API. Er ersetzt kein produktives Backend und führt zusammengehörige Änderungen nicht als Datenbanktransaktion aus.
