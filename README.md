# AnatoLayer

3D Körperatlas zum Lernen, Prototyp von Flavio Ritsch

## Am eigenen Computer ansehen
Windows: `start.bat` doppelt anklicken (braucht Python oder Node). Mac: im Ordner `python3 -m http.server 8123` starten und `http://localhost:8123` öffnen.
Ein Doppelklick auf `index.html` reicht nicht, weil Browser das 3D Modell dann nicht laden dürfen.

## Auf Vercel stellen
**Wichtig: `index.html` muss auf GitHub direkt auf der ersten Seite des Repositorys zu sehen sein, nicht in einem Unterordner.** Sonst zeigt Vercel `404: NOT_FOUND`.

1. ZIP entpacken und den entpackten Ordner öffnen.
2. Auf GitHub ein neues Repository `AnatoLayer` anlegen, dann „uploading an existing file“ wählen.
3. **Alle Dateien** markieren und hochladen, nicht den Ordner und nicht die ZIP. Unten auf „Commit changes“.
4. Auf vercel.com/new das Repository importieren und auf „Deploy“ klicken. Es gibt nichts einzustellen, `vercel.json` regelt das.

**Kommt doch ein 404?** Dann liegt alles in einem Unterordner. In Vercel unter Settings, Build and Deployment, Root Directory den Namen dieses Ordners eintragen und neu deployen.

## Wo ändere ich was?
| Was | Datei |
|---|---|
| Lerntexte, Ursprung, Ansatz, Innervation | `teile.js` |
| Zusammenhänge, neue Themen | `themen.js` |
| Farben, Abstände, Handy Ansicht | `stil.css` |
| Farben der Muskeln, Licht, Material | `buehne.js` |
| Was wann sichtbar ist | `sichtbar.js` |
| Zoom, Tippen, Steuerknöpfe | `antippen.js` |
| Suche und Infokarte | `entdecken.js` |
| Feedbackschleife, Rundenlänge, Abstände | `ueben.js`, Tage in `lernstand.js` (`INT`) |
| 3D Modell | `koerper.dat`, gehört fest zu `NETZE` in `teile.js`, nie einzeln tauschen |

## Gut zu wissen
- Der Lernstand liegt im Browser, also pro Gerät. Umziehen geht mit „Lernstand sichern“ und „Lernstand laden“.
- `offline.js` macht den Atlas nach dem ersten Besuch auch ohne Internet nutzbar. Das wirkt nur auf der Website (https).
- Der Quellenhinweis zu BodyParts3D und Z Anatomy muss sichtbar bleiben, das verlangen die Lizenzen.
