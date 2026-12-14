# Testprotokoll – SketchBox / Auftrag 16.2

**Datum:** 14.12.2026  
**App:** https://sketchbox-opal.vercel.app  
**Testumgebung:** Windows / PowerShell, Browser, Vercel, UploadThing; Smartphone-Abruf und Neuladen bestätigt.  
**Testdaten:** öffentliches PNG-Testbild "SketchBox_Testbild.png" ohne persönliche Daten, 1000 × 650 Pixel, unter 4 MB.

## 1. Funktionstests

| Nr. | Test | Erwartung | Tatsächliches Ergebnis | Status |
| --- | --- | --- | --- | --- |
| T01 | Version 1 lokal öffnen | Next.js-Seite wird angezeigt | HTTP 200 und Startseite sichtbar (Screenshot) | Bestanden |
| T02 | Erstes Vercel-Deployment | Version 1 läuft in der Cloud | Deployed to Production (Screenshot) | Bestanden |
| T03 | Upload-API lokal öffnen | Schnittstelle antwortet | GET /api/uploadthing 200 (Screenshot) | Bestanden |
| T04 | Testbild lokal hochladen | Vorschau, öffentliche URL und Erfolgsmeldung | Alle drei sichtbar auf localhost (Screenshot) | Bestanden |
| T05 | Version 2 auf Vercel bereitstellen | Deployment erfolgreich, Upload-Oberfläche sichtbar | Status Ready, Commit 3f6f9b2 (Screenshot) | Bestanden |
| T06 | Testbild über Vercel hochladen | Cloud-Upload funktioniert | Nach CLI-Token-Konfiguration vom Nutzer als funktionierend bestätigt; finaler Screenshot nicht vorliegend | Bestanden (Nutzerbestätigung) |
| T07 | Bildlink kopieren | Öffentliche URL wird kopiert | Schaltfläche vorhanden, Kopiervorgang nicht separat nachgewiesen | Offen |
| T08 | Bildlink auf Smartphone öffnen | Dasselbe Bild wird auf zweitem Gerät angezeigt | Bildlink funktioniert auf dem Smartphone (Nutzerbestätigung vom 14.12.2026) | Bestanden (Nutzerbestätigung) |
| T09 | Smartphone-Seite neu laden | Gespeichertes Bild bleibt abrufbar | Bild bleibt nach dem Neuladen abrufbar (Nutzerbestätigung vom 14.12.2026) | Bestanden (Nutzerbestätigung) |
| T10 | Bild über 4 MB hochladen (optional) | Datei wird abgelehnt | Limit im Code vorhanden; negativer Test nicht dokumentiert | Offen |

## 2. Fehler und erneute Tests

| Fehler | Vermutung / KI-Hinweis | Massnahme | Ergebnis |
| --- | --- | --- | --- |
| Projektordner nicht gefunden | ZIP noch nicht entpackt bzw. falscher Pfad | ZIP entpackt und in tatsächlichen Projektordner gewechselt | Behoben |
| npm E401 | Authentifizierung der konfigurierten Registry | Öffentliche npm-Registry für die erlaubte Unterrichtsarbeit verwendet | Installation erfolgreich |
| npm audit: 4 High, 1 Moderate | Verwundbare UploadThing-Abhängigkeiten | Overrides für effect und @effect/platform statt erzwungenem Downgrade | Nach erstem Override 0 High / 3 Moderate; zweiter Override vorhanden; letzte Audit-Ausgabe nicht belegt |
| Invalid token auf Vercel | Token-Format oder Konfiguration falsch | Token-Konfiguration überprüft, lokale Funktion verglichen | Fehler wechselte später zu Missing token; noch nicht behoben |
| Missing token auf Vercel | Cloud-Umgebung erhält keinen verwendbaren Token | Vercel CLI mit bestehendem Projekt verbunden, lokalen Token als Production Secret übertragen, neu deployt | Cloud-Upload anschliessend als funktionierend bestätigt |
| npm E401 bei Vercel CLI | npx nutzte wieder die konfigurierte Registry | Registry für aktuelle PowerShell-Sitzung gesetzt | CLI-Lösungsweg anschliessend erfolgreich laut Nutzer |

## 3. Abschliessender Smartphone-Test (bestanden)

1. https://sketchbox-opal.vercel.app am Computer öffnen.
2. Testbild hochladen und öffentliche Bild-URL kopieren.
3. URL auf dem Smartphone öffnen.
4. Seite auf dem Smartphone neu laden.
5. Prüfen, ob dasselbe Bild weiterhin sichtbar ist.

**Erwartung:** Das bei UploadThing gespeicherte Bild lässt sich unabhängig vom Computer und vom lokalen Next.js-Server auf dem Smartphone öffnen und erneut laden.

**Tatsächliches Ergebnis:** Der Bildlink funktioniert auf dem Smartphone (bestätigt am 14.12.2026). Auch nach dem erneuten Laden wurde das Bild weiterhin angezeigt (Nutzerbestätigung vom 14.12.2026).

**Status:** Abruf auf zweitem Gerät und Neuladen bestanden.

## 4. Fazit

Die App wurde auf Vercel bereitgestellt. Der lokale Upload ist durch einen Screenshot nachgewiesen; der erfolgreiche Cloud-Upload wurde nach der Token-Fehlerbehebung bestätigt. Der erfolgreiche Abruf des Bildlinks auf dem zweiten Gerät wurde bestätigt. Auch das Neuladen auf dem Smartphone wurde erfolgreich bestätigt. Damit ist der geforderte Test auf dem zweiten Gerät bestanden. Der separate Kopiervorgang und der optionale Test mit einer Datei über 4 MB sind weiterhin nicht einzeln nachgewiesen.
