# De stem van Hopla

Elke zin in de app hoort bij een opname `stem/<code>.m4a`. De code is de FNV-1a-hash van de tekst (functie `code` in `bron.html`).
Verandert een zin, dan verandert de code en is er een nieuwe opname nodig. Tot die tijd leest de telefoon die zin zelf voor.
Alle zinnen opvragen: open de app en voer in de console `__test.alleZinnen()` uit.

De stem is gemaakt met Supertonic 3 (Supertone Inc.) via sherpa-onnx, stem 1, taal `nl`. De geluiden in `geluid/` zijn zelf gemaakt met code.
