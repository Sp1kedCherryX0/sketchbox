# Lerndokumentation – M346 Auftrag 16.2

**Datum:** 14.12.2026  
**Projekt:** SketchBox (Idee 3 – Skizzenbox)  
**Repository:** https://github.com/Sp1kedCherryX0/sketchbox  
**Live-App:** https://sketchbox-opal.vercel.app

## 1. Ziel und Entscheidung

Unsere App SketchBox hilft Lernenden dabei, Zeichnungen und Architekturskizzen einfach miteinander zu teilen. Eine Person lädt ein Bild hoch und erhält einen Link, über den das Bild auf einem zweiten Gerät geöffnet werden kann. Wir verwenden Vercel für das Hosting und UploadThing für die Speicherung der Bilder, weil wir dadurch keinen eigenen Dateiserver betreiben müssen.

Das Auswahlkriterium ist der geringe Betriebsaufwand: Die Anbieter übernehmen Hosting bzw. Dateispeicherung. Next.js ist das Framework und kein zusätzlicher Cloud-Dienst. Eine Datenbank wird für diese Aufgabenstellung nicht benötigt.

## 2. Architekturkarte

```mermaid
flowchart TD
    B["Browser / Computer"] -->|"Seite und Upload-Anfrage (HTTPS)"| V["Vercel: Next.js-App / API"]
    V -->|"Upload-Freigabe mit serverseitigem Token"| U["UploadThing: Cloud-Dateispeicher"]
    U -->|"Signierte Upload-URL"| V
    V -->|"Upload-Freigabe"| B
    B -->|"Bilddatei direkt"| U
    U -->|"Callback bei Upload-Abschluss"| V
    U -->|"Datei-URL / Bilddaten"| B
    B -.->|"Bildlink teilen"| H["Smartphone"]
    H -->|"Öffentliche URL abrufen"| U
    U -->|"Bilddaten"| H
    G["GitHub"] -->|"Quellcode, Commits"| V
```

Ablauf: Die Person öffnet die App und wählt ein Bild. Die Next.js-API fordert die Upload-Freigabe an; der Browser überträgt die Datei direkt zu UploadThing. Nach Abschluss erhält die App die öffentliche Bild-URL und zeigt eine Vorschau. Eine andere Person kann über den Link direkt auf das gespeicherte Bild zugreifen. Der Link ist unabhängig vom lokalen Entwicklungsserver.

| Dienst | Was der Anbieter betreibt | Was wir selbst konfigurieren |
| --- | --- | --- |
| Vercel | Hosting, HTTPS, Laufzeit, Build | GitHub-Repository verknüpfen, Projekt, Environment Variable und App-Code |
| UploadThing | Speicherung, Upload-Infrastruktur, Auslieferung | App erstellen, Token, erlaubter Dateityp, Grössenlimit und Anzahl |
| GitHub | Repository und Versionsverwaltung | Dateien, Commits, Branch und Push |

Grenzen: Ein Bild bis 4 MB pro Upload (selbst festgelegt). Der bisher dokumentierte Free-Tarif von UploadThing nennt 2 GB Speicher über alle Apps; aktuelle Tarifgrenzen im Dashboard kontrollieren. Die Demo hat keine Benutzeranmeldung. Das Foto der A4-Architekturkarte muss separat in Teams abgegeben werden.

## 3. Erste Version lokal starten

Das vorbereitete ZIP-Paket wurde heruntergeladen und entpackt. PowerShell befand sich zunächst im Benutzerordner, deshalb wurde der Projektordner nicht gefunden. Folgende Befehle führten zum richtigen Ordner:

```powershell
Expand-Archive -Path "$HOME\Downloads\SketchBox_M346.zip" -DestinationPath "$HOME\Downloads\SketchBox_M346" -Force
cd "$HOME\Downloads\SketchBox_M346\sketchbox-paket\sketchbox"
npm install
```

Bei npm install trat E401 (Authentifizierung) auf. npm config get registry zeigte die interne Registry des Arbeitsgeräts. Die Installation über die öffentliche Registry gelang im Unterricht:

```powershell
npm config get registry
npm install --registry=https://registry.npmjs.org/
npm run dev
```

Ergebnis: 31 Pakete installiert, zunächst 0 gemeldete Schwachstellen, Next.js startete lokal. HTTP 200 und die Startseite wurden per Screenshot bestätigt. Ctrl+C beendete den lokalen Server.

## 4. GitHub und erstes Vercel-Deployment

Ein GitHub-Repository wurde erstellt, ohne zusätzliche README oder .gitignore zu generieren. Der vorhandene Projektcode wurde hochgeladen:

```powershell
git init
git add .
git commit -m "Initial Next.js app"
git branch -M main
git remote add origin https://github.com/Sp1kedCherryX0/sketchbox.git
git push -u origin main
```

Die LF/CRLF-Warnungen waren Hinweise auf Zeilenumbrüche unter Windows; der Push war erfolgreich. In Vercel wurde das Repository importiert (Framework Next.js, Root Directory ./) und Version 1 bereitgestellt. Das Dashboard zeigte "Deployed to Production".

## 5. UploadThing integrieren

In UploadThing wurde eine App eingerichtet und ein V7-Token lokal in .env.local gespeichert. Der Code der zweiten Version war im Upgrade-Ordner vorbereitet:

```powershell
npm install uploadthing@7 @uploadthing/react@7 --registry=https://registry.npmjs.org/
Copy-Item ..\upgrade\app\* .\app -Recurse -Force
Copy-Item ..\upgrade\README.md .\README.md -Force
Copy-Item ..\upgrade\.env.example .\.env.example -Force
Copy-Item .env.example .env.local
notepad .env.local
npm run dev
```

Inhalt der lokalen Datei (nur Platzhalter, kein echter Token):

```dotenv
UPLOADTHING_TOKEN=DEIN_EIGENER_TOKEN
```

Die Upload-API liegt in app/api/uploadthing/route.ts. Sie stellt GET und POST mit createRouteHandler bereit. In core.ts definiert imageUploader ein Bild mit maximal 4 MB. Die Callback-Funktion liefert file.ufsUrl. Die Oberfläche in app/page.tsx nutzt UploadDropzone, zeigt die erhaltene URL und erlaubt das Kopieren.

Ergebnis: Lokale Version 2 und GET /api/uploadthing mit Status 200 wurden angezeigt. Ein UploadThing-Callback mit Status 200 war sichtbar. Später wurde ein erfolgreicher lokaler Upload mit Bildvorschau, URL und Erfolgsmeldung per Screenshot belegt.

## 6. Sicherheitsmeldungen und Abhängigkeiten

Nach der UploadThing-Installation meldete npm fünf Schwachstellen (vier High, eine Moderate). Eine erzwungene Reparatur mit npm audit fix --force hätte laut Ausgabe UploadThing auf Version 6.13.3 heruntergestuft und möglicherweise inkompatiblen Code verursacht.

Stattdessen wurden gezielte Overrides verwendet:

```powershell
npm audit --registry=https://registry.npmjs.org/
npm pkg set "overrides.effect=^3.22.1"
npm install --registry=https://registry.npmjs.org/
npm audit --registry=https://registry.npmjs.org/
npm pkg set "overrides.@effect/platform=0.97.1"
npm install --registry=https://registry.npmjs.org/
npm audit --registry=https://registry.npmjs.org/
npm run build
npm run dev
```

Nach dem ersten Override meldete npm noch drei Moderate und keine High-Schwachstellen. Betroffen war die Abhängigkeitskette @effect/platform → uploadthing → @uploadthing/react. Der zweite Override ist in package.json vorhanden. Die Durchführung der anschliessenden Schritte wurde als erledigt bestätigt; ein separater Screenshot der letzten Audit-Ausgabe fehlt. Deshalb wird kein abschliessender Audit-Wert behauptet. Die Anwendung und der Upload wurden später erfolgreich getestet.

Sicherheitsmeldungen:
- https://github.com/advisories/GHSA-38f7-945m-qr2g
- https://github.com/advisories/GHSA-7589-6fvf-x4pw
- https://github.com/advisories/GHSA-chp3-j5qr-2vfr

## 7. Version 2 veröffentlichen

Der Token wurde zunächst im Vercel-Dashboard als Secret für Production eingerichtet. Vor dem Push wurde empfohlen, den Ausschluss der lokalen Datei zu prüfen:

```powershell
git check-ignore .env.local
git add .
git status
git commit -m "Complete SketchBox with UploadThing integration"
git push
```

Das Vercel-Dashboard zeigte für Commit 3f6f9b2 (main) den Status Ready und die Domain sketchbox-opal.vercel.app. Damit war das Deployment erfolgreich, der Upload allerdings noch nicht.

## 8. Fehlerbehebung: Invalid token / Missing token

### Problem und Vermutung

Auf Vercel schlug der Upload zunächst mit "Invalid token" fehl. Die Fehlermeldung bezog sich auf das erwartete Base64-codierte JSON-Format (apiKey, appId, regions). Später erschien "Missing token": Die Anwendung erhielt keinen verwendbaren Token. Ein erneutes manuelles Eintragen, Importieren und Redeploy waren vorgeschlagene Lösungsversuche; die Fehlermeldung blieb zunächst bestehen.

Die lokale App zeigte anschliessend nach erneutem Start ein erfolgreich hochgeladenes Testbild. Auf der Vercel-URL erschien weiterhin "Missing token". Dadurch wurde das Problem auf die Cloud-Konfiguration eingegrenzt. Ein explizites Übergeben des Tokens im Route-Handler wurde ebenfalls vorgeschlagen, ist aber nicht Bestandteil des überprüften GitHub-Stands; dort verwendet der Handler weiterhin die Standard-Konfiguration.

### Erfolgreicher Lösungsweg mit Vercel CLI

Die Vercel-Anmeldung gelang. Bei npx vercel link trat erneut der npm-E401 auf. Deshalb wurde für die aktuelle PowerShell-Sitzung die öffentliche Registry gesetzt (nur sofern auf dem Arbeitsgerät erlaubt):

```powershell
$env:npm_config_registry = "https://registry.npmjs.org/"
npx --yes vercel@latest login
npx --yes vercel@latest link
```

Beim Linken das bestehende Projekt sketchbox auswählen. Das Herunterladen von Environment Variables ablehnen, damit die funktionierende .env.local nicht überschrieben wird.

Der funktionierende lokale Token wurde direkt an Vercel übertragen, ohne den Wert im Terminal anzuzeigen:

```powershell
node --env-file=.env.local -e "process.stdout.write(process.env.UPLOADTHING_TOKEN.trim())" | npx --yes vercel@latest env add UPLOADTHING_TOKEN production --force --sensitive
npx --yes vercel@latest env ls production
npx --yes vercel@latest deploy --prod --force
```

Ergebnis: Nach diesem Lösungsweg wurde der erfolgreiche Betrieb auf Vercel vom Nutzer bestätigt. Die genaue ursprüngliche Ursache des falschen bzw. fehlenden Werts konnte nicht separat nachgewiesen werden. Der finale CLI-Log wurde nicht als Screenshot festgehalten.

## 9. Datenschutz und Sicherheit

- Nur Testdaten, keine persönlichen oder vertraulichen Bilder.
- UPLOADTHING_TOKEN ist ein serverseitiges Geheimnis und wird nicht im Browsercode verwendet.
- .env.local wird durch .gitignore ausgeschlossen. .env.example enthält nur die Variable ohne Wert.
- Vercel Secret für Production verwenden; nie NEXT_PUBLIC_ für diesen Token.
- Das Bild ist über seinen öffentlichen Link abrufbar.
- Ohne Authentifizierung können fremde Personen die Upload-Route grundsätzlich ebenfalls nutzen. Nach der Demo Zugriff absichern oder Uploads deaktivieren und Testbilder löschen.

## 10. Test und Live-Demo

Die bestätigten und offenen Ergebnisse sind in [TESTPROTOKOLL.md](TESTPROTOKOLL.md) dokumentiert. Am 14.12.2026 wurde bestätigt, dass der Bildlink auch auf dem Smartphone funktioniert. Auch das erneute Laden des Bildes auf dem Smartphone wurde erfolgreich bestätigt. Damit ist der geforderte Test auf einem zweiten Gerät bestanden (Nutzerbestätigung).

Vorgesehene 3-Minuten-Demo: App auf Vercel öffnen, Testbild hochladen, Link auf dem Smartphone öffnen und neu laden. Anhand der Architekturkarte erklären, welche Daten zwischen Browser, Next.js und UploadThing übertragen werden und welche Aufgaben die Anbieter übernehmen.

## 11. Lernreflexion

Ich habe gelernt, eine Next.js-App mit einem weiteren Cloud-Dienst zu verbinden und über GitHub auf Vercel bereitzustellen. Besonders deutlich wurde der Unterschied zwischen einem lokalen Entwicklungsserver und einem Cloud-Deployment: Die gleiche Anwendung kann lokal funktionieren, während eine fehlende Environment Variable in der Cloud den Upload verhindert. Mit den Fehlermeldungen, npm audit und dem Vergleich beider Umgebungen konnte ich die Probleme schrittweise eingrenzen.

## 12. Abgabe

- App-URL: https://sketchbox-opal.vercel.app
- Entscheidung in drei Sätzen: Abschnitt 1.
- Foto der Architekturkarte: separat erstellen und hochladen.
- Testnotiz: TESTPROTOKOLL.md, erfolgreicher Smartphone-Abruf und erfolgreiches Neuladen eingetragen.

Quellen: Schulauftrag 16.2 (Kapitel 3–5), [UploadThing-Dokumentation](https://docs.uploadthing.com/), [Vercel-Dokumentation](https://vercel.com/docs), eigene Terminal- und Website-Screenshots sowie bestätigte Ergebnisse aus dem Arbeitsablauf.
