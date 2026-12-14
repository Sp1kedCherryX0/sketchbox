# SketchBox – M346 / Auftrag 16.2

SketchBox ist eine kleine Next.js-App zum Hochladen und Teilen von Zeichnungen und Architekturskizzen. Die Anwendung wird auf Vercel bereitgestellt; UploadThing speichert die Bilder.

**Live-App:** https://sketchbox-opal.vercel.app

## Entscheidung (drei Sätze)

Unsere App SketchBox hilft Lernenden dabei, Zeichnungen und Architekturskizzen einfach miteinander zu teilen. Eine Person lädt ein Bild hoch und erhält einen Link, über den das Bild auf einem zweiten Gerät geöffnet werden kann. Wir verwenden Vercel für das Hosting und UploadThing für die Speicherung der Bilder, weil wir dadurch keinen eigenen Dateiserver betreiben müssen.

## Funktionen

- Bilder per Dateiauswahl oder Drag-and-drop hochladen.
- Ein Bild pro Upload, maximal 4 MB.
- Nach erfolgreichem Upload: Bildvorschau und öffentliche URL.
- Link kopieren oder Bild in einem neuen Tab öffnen.
- Rückmeldungen zu Upload-Erfolg und Fehlern.
- Responsive Oberfläche im Dark Mode.

## Technologien

| Technologie | Aufgabe |
| --- | --- |
| Next.js / React / TypeScript | Oberfläche und serverseitige Upload-API |
| Vercel | Hosting, Builds und serverseitige Laufzeit |
| UploadThing | Upload-Freigabe, Dateispeicher und Auslieferung |
| GitHub | Versionsverwaltung und Deployment-Quelle |

## Architektur

```mermaid
flowchart LR
    B["Browser / Computer"] -->|"HTTPS: Seite, Upload-Anfrage"| V["Vercel: Next.js + API"]
    V -->|"Serverseitiger Token, Upload-Freigabe anfordern"| U["UploadThing"]
    U -->|"Signierte Upload-URL"| V
    V -->|"Upload-Freigabe"| B
    B -->|"Bilddatei direkt hochladen"| U
    U -->|"Abschluss-Callback"| V
    U -->|"Bild-URL und Bilddaten"| B
    B -.->|"Öffentlichen Bildlink teilen"| H["Smartphone / zweites Gerät"]
    H -->|"HTTPS: Bild abrufen"| U
    U -->|"Gespeichertes Bild"| H
    G["GitHub"] -->|"Code / Deployment"| V
```

Die Skizze zeigt die logischen Datenflüsse vereinfacht. Die Bilddatei wird vom Browser direkt zu UploadThing übertragen, nicht dauerhaft auf Vercel gespeichert. Die öffentliche Bild-URL wird nach erfolgreichem Upload in der App angezeigt. Das zweite Gerät kann die Datei über diese URL direkt beim Speicherdienst abrufen.

| Dienst | Anbieter betreibt | Wir konfigurieren |
| --- | --- | --- |
| Vercel | Hosting, HTTPS, Build und Laufzeit | Projekt, GitHub-Verbindung, Code, Environment Variable |
| UploadThing | Upload-Infrastruktur, Dateispeicher und Dateiauslieferung | App, Token, Bildtyp, Dateianzahl und Grössenlimit |
| GitHub | Repository-Infrastruktur | Repository, Commits und Pushes |

## Lokal starten (PowerShell)

Voraussetzungen: Node.js (mindestens 20.9 gemäss package.json), npm und Git.

```powershell
git clone https://github.com/Sp1kedCherryX0/sketchbox.git
cd sketchbox
npm ci
Copy-Item .env.example .env.local
notepad .env.local
```

In der lokalen Datei den eigenen vollständigen UploadThing-V7-Token hinterlegen:

```dotenv
UPLOADTHING_TOKEN=DEIN_EIGENER_TOKEN
```

```powershell
npm run dev
```

Website: http://localhost:3000. Mit Ctrl+C wird nur der lokale Server beendet. Die Vercel-App läuft unabhängig davon.

Falls npm auf dem Arbeitsgerät einen E401 meldet, die erlaubte Registry-Konfiguration prüfen. Im Unterricht funktionierte (sofern erlaubt) die öffentliche Registry:

```powershell
npm ci --registry=https://registry.npmjs.org/
```

## Deployment

Das Repository ist mit Vercel verbunden. Für Production muss `UPLOADTHING_TOKEN` als geheime Environment Variable gesetzt sein. Nach einer Änderung der Variable ist ein neues Deployment notwendig. Details zur erfolgreichen CLI-Fehlerbehebung: [LERNDOKU.md](LERNDOKU.md).

## Sicherheit und Grenzen

- Token nur serverseitig verwenden; kein NEXT_PUBLIC_-Präfix. .env.local ist in .gitignore ausgeschlossen. Die Vorlage .env.example enthält keinen Schlüssel.
- Nur öffentliche Testbilder verwenden. Jeder mit dem Bildlink kann das Bild abrufen.
- Kein Login und keine Benutzerverwaltung: Die öffentlich erreichbare Upload-Route ist nur für die Unterrichts-Demo gedacht. Nach der Demo Uploads deaktivieren oder Zugriff absichern und nicht mehr benötigte Testbilder löschen.
- App-Limit: ein Bild mit maximal 4 MB pro Upload. Der bisher dokumentierte UploadThing-Free-Tarif nennt 2 GB Speicher über alle Apps; die tatsächlich gültigen Tarifgrenzen im Dashboard prüfen.
- npm-Sicherheitsmeldungen wurden mit gezielten Dependency-Overrides bearbeitet; die letzte Audit-Ausgabe wurde nicht separat festgehalten. Siehe Lerndokumentation.

## Teststand und Abgabe

Der lokale Upload ist per Screenshot belegt. Vercel-Deployment und erfolgreicher Cloud-Upload wurden bestätigt. Der Bildlink wurde auf einem Smartphone erfolgreich geöffnet (Nutzerbestätigung vom 14.12.2026). Auch nach dem Neuladen auf dem Smartphone blieb das Bild abrufbar (Nutzerbestätigung vom 14.12.2026). Damit ist der geforderte Test auf dem zweiten Gerät bestanden.

- [Lerndokumentation](LERNDOKU.md)
- [Testprotokoll](TESTPROTOKOLL.md)
- Abgabe in Teams: Vercel-URL, Entscheidung in drei Sätzen, Foto der Architekturkarte und Testnotiz.

## Quellen

- Schulauftrag 16.2, PaaS Plattformen – App bauen, Kapitel 3–5.
- [UploadThing – Next.js App Router](https://docs.uploadthing.com/getting-started/appdir)
- [UploadThing – Uploading files](https://docs.uploadthing.com/uploading-files)
- [UploadThing](https://uploadthing.com/)
- [Vercel – Environment Variables](https://vercel.com/docs/environment-variables)
- [Vercel CLI](https://vercel.com/docs/cli)
