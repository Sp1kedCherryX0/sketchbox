# SketchBox – M346 / Auftrag 16.2

SketchBox lädt Testbilder in die Cloud und zeigt eine öffentliche URL zum Teilen an.

## Entscheidung
Unsere App SketchBox hilft Lernenden dabei, Zeichnungen und Architekturskizzen einfach miteinander zu teilen. Eine Person lädt ein Bild hoch und erhält einen Link, über den das Bild auf einem zweiten Gerät geöffnet werden kann. Wir verwenden Vercel für das Hosting und UploadThing für die Speicherung der Bilder, weil wir dadurch keinen eigenen Dateiserver betreiben müssen.

## Lokaler Start
1. `npm install`
2. `.env.example` nach `.env.local` kopieren und `UPLOADTHING_TOKEN` aus dem UploadThing-Dashboard eintragen.
3. `npm run dev` → http://localhost:3000

## Architektur
Browser → Next.js-API auf Vercel: Upload-Anfrage.
Next.js ↔ UploadThing: Upload-Freigabe, signierte Upload-URL, Abschluss-Callback.
Browser → UploadThing: Bilddatei direkt hochladen.
UploadThing → Browser: öffentliche Bild-URL (SDK); ein zweites Gerät ruft diese URL direkt ab.

## Sicherheit und Grenzen
- Token nur serverseitig: `.env.local` / Vercel Environment Variables. Nicht committen.
- Ein Bild pro Upload, maximal 4 MB. Keine Anmeldung: nur für die Unterrichts-Demo; fremde Personen könnten die Route ebenfalls nutzen. Nach der Demo Deployment entfernen oder Zugriff auf Uploads absichern.
- Bilder sind öffentlich über ihren Link; nur Testdaten. Free-Tarif: 2 GB Speicher über alle Apps, laut Anbieter.
- Vercel betreibt Hosting, Builds, HTTPS und Laufzeit; wir konfigurieren Repo, Umgebung und App-Code.
- UploadThing betreibt Dateispeicher und Auslieferung; wir konfigurieren App, Token und Upload-Regeln.

## Testnotiz
Siehe Abgabevorlage. Ergebnisse müssen am echten Deployment überprüft werden.

## Quellen
- https://docs.uploadthing.com/getting-started/appdir
- https://docs.uploadthing.com/uploading-files
- https://uploadthing.com/
- https://vercel.com/docs/environment-variables
