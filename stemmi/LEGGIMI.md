# Stemmi

Immagini `.webp` da 128 px, una per squadra, prese dalla voce di ogni club su Wikipedia in inglese (file d'origine in `studi/stemmi/elenco.json`).

**Diritti**: stemmi e marchi appartengono ai rispettivi club. Non sono coperti da nessuna licenza di questo progetto, che non è affiliato ad alcun club. Pubblicarli è una scelta del proprietario del repository.

**Per toglierli tutti**: cancellare i `.webp` di questa cartella e lanciare `node src/build.js`. Al loro posto compaiono scudetti disegnati con i colori delle squadre. Dalla cronologia di git vanno tolti a parte.

**Per cambiarne uno**: sostituire il file, stesso nome.

**Per rifarli**: `python3 studi/stemmi/cerca.py`, `python3 studi/stemmi/scarica.py`, `node src/build.js`. Le voci sbagliate si correggono in `studi/stemmi/voci.json`.
