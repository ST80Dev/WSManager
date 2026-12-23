# Valori di mercato

Disegno deciso con l'utente il 22 dicembre 2026. I valori sono nel gioco (`src/mercato.js`, 23 dicembre 2026); acquisti e cessioni no. Vale per la curva dei valori nuova (`studi/rose_reali/LEGGIMI.md`, ramo `claude/rose-giocatori`).

## Decisioni dell'utente
- Yamal circa 150 milioni; un campione di 30 anni (87-90) circa 80-100; in basso curva molto piatta: i migliori di San Marino qualche decina di migliaia di euro, minimo 2.500.
- Kane ha 33 anni: 60-75 milioni.
- In cima la curva resta piatta: anche i migliori del mondo devono restare raggiungibili.
- La fama è già assegnata all'inizio ai giocatori reali famosi.
- Prezzo chiesto tra 0,8 e 1,6 volte il valore.
- Mercato: settimane 1-4 e, a metà anno, 25-28 (la rivalutazione della settimana 24 arriva appena prima).
- Rivalutazione ogni 4 settimane, anche per il mercato di metà anno. Chi fa una stagione sorprendente deve avere un aumento riconoscibile, basato sull'andamento medio recente.

## Formula
`valore = max(2500, tabella(v + a x (gioventù + fama + forma)) x età x ruolo)`

I tre numeri qui sotto sono punti aggiunti a `v`: dove la tabella è piatta (in cima) spostano poco, nelle fasce medie molto. Come moltiplicatori portavano i campioni a 189 milioni.

- **Tabella** (interpolata sul logaritmo): 9 = 2.500; 18 = 4 mila; 30 = 25 mila; 42 = 150 mila; 58 = 1,2 mln; 66 = 4; 74 = 13; 82 = 42; 88 = 85; 92 = 106; 96 = 124; 100 = 140; 104 = 155 (oltre resta 155).
- **a** = ampiezza della fascia / 6 (`AMPV` di `scala.js`): 1 da 72 in su, 0,67 a quota 40, circa 0,4 a San Marino.
- **Gioventù**: 17 anni +6; 19 +4,5; 21 +3; 23 +1,5; 25 +0,5; da 26 zero.
- **Età** (moltiplica): fino a 28 anni 1; 29 0,97; 30 0,93; 31 0,85; 32 0,75; 33 0,65; 34 0,5; 35 0,35; 37 0,18; 39 0,1. Portieri: tre anni più tardi.
- **Ruolo** (moltiplica): portiere 0,65; difensore 0,88; centrocampista e attaccante 1.
- **Fama**, da -1,5 a +4: stagioni passate (`g.h`). Cambia solo a fine stagione.
- **Forma**, da -2,5 a +5: ultimi mesi della stagione in corso. Cambia ogni 4 settimane.
- Fama e forma insieme: da -3 a +6.

### Fama
`1,5 x resa` (stessa formula della forma, punto 2) sulle stagioni passate `g.h`. Una formula sola per le due voci, e un MoM isolato di un difensore non basta a spostare il prezzo. All'inizio chi ha almeno 20 anni riceve stagioni passate finte, tipiche per quanto si stacca dai compagni più un po' di caso (`Mercato.passato`): si consumano da sole. Per i reali famosi si scriveranno a mano in `g.h` quando le rose reali entrano nel gioco (Yamal +3, Kane +4).

### Forma (ogni 4 settimane)
1. Presenze, voti e MoM recenti: `recente = 0,75 x recente + ultime 4 settimane`. Pesano soprattutto gli ultimi 3-4 mesi.
2. `resa = (MoM - n x m) / radice(n x m + 1) + (media voto - media del ruolo) / deviazione x n / (n + 8)`, con n = presenze recenti e m = MoM per presenza del ruolo.
3. `sorpresa = resa - 0,13 - 0,50 x stacco`, stacco = quanto vale più dei compagni, in ampiezze, tra -2 e 3. Così il campione che gioca da campione non sale: sale chi fa meglio del previsto.
4. `forma = 2 x sorpresa x min(1, presenze in stagione / 8)`, con al massimo 1,5 punti di cambiamento per volta.

Medie misurate (MoM per presenza; voto; deviazione): P 0,031; 6,26; 0,35. D 0,018; 6,31; 0,31. C 0,039; 6,41; 0,36. A 0,070; 6,18; 0,48.

A fine stagione la forma si azzera: quello che ha fatto passa nella fama.

## Valore e prezzo chiesto
Il giocatore mostra il valore; il club chiede da 0,8 (riserva, club che deve vendere) a 1,6 volte (titolare chiave, club che non ha bisogno). I pesi si fissano con i bilanci.

### Collegamenti con le finanze
Regole complete in `docs/FINANZE.md` (ramo `claude/finanze`); formula e prezzo chiesto non cambiano.
- Il giocatore può rifiutare un club di livello troppo più basso, la società può rifiutare qualunque offerta.
- I giovani non migliorano per forza: contano caso, minuti e rendimento. Il +24% l'anno a 17-19 anni resta la media, molto più dispersa. Il premio gioventù resta uguale per tutti: la riuscita è nascosta e non deve leggersi dal prezzo.
- Cassa ancora sotto zero alla finestra successiva: vendita forzata a 0,8 volte il valore.
- Offerte del computer per i giocatori dell'utente: 0,7-1,1 volte il valore (cifre proposte, da tarare).

## Numeri misurati
- Rose inventate, totale di lega: Premier 10,7 mld; Serie A 6,7; Serie B 625 mln; Serie C 118; League Two 69; San Marino 1,6. Serie A con le rose reali: 5,7 mld (Inter 609 mln, Lecce 63).
- Esempi: Yamal 142-153 mln (96), Kane 62-75 (90), Lautaro 73, Barella 41; titolare medio di A 13, B 1,2, C 170 mila, San Marino circa 4 mila.
- Forma, due stagioni di tutte le leghe, giocatori con almeno 12 presenze a metà anno: metà sta tra -12% e +11%; uno su 20 sale almeno del 40%, uno su 100 almeno del 73%, uno su 20 scende almeno del 23%. In 4 settimane di solito tra -5% e +4%, uno su 20 almeno +19%. Over 88: massimo 155 mln.
- Variazione tipica in un anno per età: +24% a 17-19, circa 0 a 26-28, -20% a 29-31, -40% a 32-34.
- 30 anni: Premier, Serie A e San Marino senza deriva. Serie B raddoppia e League Two sale da 2 a 6 volte, in una prova senza promozioni e retrocessioni: da ricontrollare nel gioco.

Nel gioco (due mondi, `src/mercato.js`): settimana 24, metà dei giocatori tra -12% e +10%, uno su 20 almeno +39%, massimo 150 mln; totale di Serie A 5,9-6,4 mld all'inizio e 6,6-6,8 dopo un anno. La Serie B dopo un anno è salita da 0,6 a 0,8-1,2 mld: da seguire.

## Nel gioco
- `g.e` = [presenze, somma voti, MoM] recenti, `g.o` = forma in punti; il prezzo non si salva, si ricava. `Mercato.rivaluta(W)` a ogni settimana multipla di 4, da `Campo.settimana`.
- `Carriera.rosa(W)` dà `euro` e `spinta` (percentuale dovuta alla forma) per ogni giocatore.
- In pagina: colonna Prezzo nella Rosa, con una freccia se la forma sposta almeno il 10%, valore della rosa intera e riga nella scheda del giocatore.

## Aperto
- Mercato tra le squadre del computer: i club ricchi devono comprare i fuori categoria delle serie basse (nella prova uno da 92 milioni in League Two).
