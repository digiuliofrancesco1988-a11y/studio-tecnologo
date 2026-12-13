# Area 3 — Biologia cellulare e molecolare

### Il filo

Tecniche che un tecnologo DSBMC deve saper spiegare e applicare: acidi nucleici, proteine, saggi funzionali, microscopia. Ordine, controlli e interpretazione.

### Come si risponde

Nome della tecnica, a che serve, passi essenziali, controllo positivo/negativo, un limite. Dalle sbobine: clonaggio, p53, RT vs qPCR, anticorpi, lessico di microbiologia.

### Da dove partire

Estrazione acidi nucleici, PCR, western/ELISA di base, microscopia, citometria se chiesta a livello concettuale.

## Estrazione e qualità degli acidi nucleici

**Prove:** scritta, orale
**Tag:** DNA, RNA, estrazione
**Semaforo:** verde

### Inquadramento

Domanda di laboratorio quotidiano: come si ottiene DNA o RNA utilizzabile e come si sa se è buono.

### Definizione

L’estrazione isola acidi nucleici da cellule o tessuti, allontanando proteine e inibitori. La qualità si valuta per purezza, integrità e assenza di contaminanti che bloccano le reazioni a valle.

### Nel dettaglio

Si sceglie il metodo in base a matrice e scopo (colonne, precipitazione, kit). Per l’RNA si lavora evitando RNasi. Si misura concentrazione e rapporti di assorbanza; per l’integrità si usano gel o sistemi dedicati. Un campione «abbondante» ma contaminato fallisce la PCR. Si registrano lotto del kit, data e operatore.

```disegno
titolo: Qualità prima della reazione
riga: Lisi | Separazione | Eluizione
freccia: controlli
riga: Concentrazione | 260/280 260/230 | Integrità (gel / RIN)
nota: RNA: puntali e superfici trattati; DNA tollera di più, non il contrario.
```

### Esempio

RNA da coltura: estrazione, controllo al NanoDrop, verifica integrità, poi RT-PCR. Se il rapporto 260/280 è fuori range, non si forza la reazione: si ripulisce o si riestrae.

### In sede di prova

Scopo, cautela RNA, controlli di qualità, documentazione.

### Errori da evitare

- Saltare i controlli di purezza.\n- Trattare DNA e RNA allo stesso modo rispetto alle RNasi.\n- Non tracciare il lotto.

### Approfondire

- [Acido nucleico](https://it.wikipedia.org/wiki/Acido_nucleico)\n- [Estrazione di DNA](https://it.wikipedia.org/wiki/Estrazione_di_DNA)

## PCR e amplificazione: logica e controlli

**Prove:** scritta, orale
**Tag:** PCR, primer, controlli
**Semaforo:** verde

### Inquadramento

Tecnica centrale. La commissione vuole il meccanismo e i controlli, non la ricetta di un kit.

### Definizione

La PCR amplifica un tratto di DNA con cicli di denaturazione, annealing ed estensione, usando primer specifici e una polimerasi termostabile.

### Nel dettaglio

I primer definiscono la specificità. I controlli: bianco senza stampo, controllo positivo, eventualmente controllo di estrazione. La qPCR quantifica in tempo reale con curve e riferimenti. Contaminazioni da ampliconi precedenti sono un rischio: spazi e pipette separati. Il tecnologo non interpreta una banda unica come verità assoluta senza controlli.

```disegno
titolo: Un ciclo, tre temperature
passo: Denaturazione — i filamenti si separano
passo: Annealing — i primer si legano
passo: Estensione — la polimerasi copia
nota: Bianco + positivo ogni run. qPCR: Ct e gene di riferimento, non «una banda».
```

![Tre riquadri: denaturazione, annealing, estensione](figure/pcr.svg "Un ciclo di PCR")

### Esempio

Saggio di espressione: RT, poi qPCR con geni di riferimento e curve di melting. Un pozzo senza stampo positivo indica contaminazione: si ferma la serie.

### In sede di prova

Tre fasi, ruolo dei primer, controlli obbligatori, rischio contaminazione.

### Errori da evitare

- Descrivere solo «si mette nel termociclatore».\n- Dimenticare il bianco.\n- Confondere PCR e sequenziamento.

### Approfondire

- [Reazione a catena della polimerasi](https://it.wikipedia.org/wiki/Reazione_a_catena_della_polimerasi)

## Laboratorio PCR: zona pulita e zona sporca

**Prove:** scritta, orale
**Tag:** pre-PCR, contaminazione, ampliconi
**Semaforo:** verde

### Inquadramento

Linee guida di organizzazione di un laboratorio di medicina molecolare (Ursì et al., *Riv Med Lab* 2001): il tecnologo le racconta come flusso, non come storia della tecnica.

### Definizione

Si separa una zona pre-PCR (estrazione e mix senza stampo) da una zona di amplificazione e da una post-PCR (gel, rivelazione). Gli ampliconi non tornano mai indietro.

### Nel dettaglio

Premix completo prima di aggiungere il DNA. Tubo chiuso prima del campione successivo. Puntali con filtro, pipette dedicate per area, guanti nuovi in zona pulita. Reagenti in aliquote (niente freeze-thaw infiniti). Superfici: ipoclorito e etanolo 70% secondo SOP. Frigoriferi: kit, estratti e ampliconi fisicamente separati. Specificità (falsi +), sensibilità (inibitori, falsi −), riproducibilità (protocollo scritto). Il termociclatore si valuta per rampa, omogeneità del blocco e verifica periodica, non per la marca.

```disegno
titolo: Un senso solo
passo: Pulita — estrazione e premix
passo: Ciclatore — tubi chiusi
passo: Sporca — gel e dati
nota: Niente pipette, puntali o rack che tornano.
```

![Flusso pre-PCR, ciclatore, post-PCR](figure/pcr-zone.svg "Zona pulita a sinistra, ampliconi a destra")

### Esempio

Un operatore porta il gel in cappa di estrazione «un attimo»: si ferma la serie, si decontamina, si rifanno i bianchi.

### In sede di prova

Due zone, tre gesti anti-amplicone, perché il bianco positivo invalida.

### Errori da evitare

- Un’unica cappa per tutto.
- Aprire tutti i tubi insieme.

### Approfondire

- Ursì, Bomba, De Marinis, *Riv Med Lab* 2001 (organizzazione PCR)

## Sanger e NGS: cosa dice il tecnologo

**Prove:** orale
**Tag:** Sanger, NGS, sequenziamento
**Semaforo:** giallo

### Inquadramento

Dalle lezioni di genomica: il 011 non chiede di allestire un NovaSeq. Chiede di non confondere PCR, Sanger e NGS.

### Definizione

Il sequenziamento Sanger legge un amplicone con dideossinucleotidi (ddNTP) che bloccano l’estensione; i frammenti si separano e si ricostruisce la sequenza. NGS (next generation) legge milioni di frammenti in parallelo.

### Nel dettaglio

Sanger: un locus, un clone, una conferma di mutazione o di inserto. NGS: pannelli, esomi, RNA-seq — ma restano estrazione, libreria, controlli e interpretazione a valle, spesso fuori dal banco del tecnologo di colture. Il campione cattivo (RNA degradato, DNA inibito) rovina qualsiasi piattaforma. Non si «fa NGS» su una colonia senza aver verificato l’inserto.

```disegno
titolo: Due scale
zona: Sanger | Un amplicone | ddNTP | Elettroforesi
zona: NGS | Libreria | Molti fragmenti | File e bioinformatica
nota: Stessa esigenza a monte: acido nucleico di qualità.
```

### Esempio

Conferma di un knock-out: PCR + Sanger sul locus. Uno screening di espressione su 20k geni: RNA-seq, non un gel.

### In sede di prova

Principio Sanger in tre frasi, quando basta, quando si cita NGS, qualità del campione.

### Errori da evitare

- PCR = sequenziamento.
- Promettere diagnosi clinica.

### Approfondire

- Lezione genomica/sequenziamenti (principio Sanger; NGS solo come scala)

## Proteine: western blot ed ELISA in sintesi

**Prove:** scritta, orale
**Tag:** western, ELISA, proteine
**Semaforo:** verde

### Inquadramento

Due modi di vedere proteine. Si distingue saggio qualitativo/semi-quantitativo su gel da saggio su piastra.

### Definizione

Il western blot separa proteine per massa, le trasferisce e le rivela con anticorpi. L’ELISA misura un analita su supporto (spesso piastra) con rivelazione enzimatica o fluorescente.

### Nel dettaglio

In entrambi servono anticorpi specifici, controlli e standard. Il western mostra dimensione e presenza relativa; l’ELISA è più adatto a quantificare molti campioni. Si documentano diluizioni, lotti di anticorpi e tempi. Un segnale senza controllo di carico (western) o senza curva standard (ELISA) è debole in discussione.

```disegno
titolo: Due vie per una proteina
zona: Western | SDS-PAGE | Transfer | Anticorpo + loading control
zona: ELISA | Piastra | Standard | Molti campioni
nota: Stessa famiglia (anticorpo), domande diverse: «che massa?» vs «quanta?»
```

![Confronto western (gel e membrana) ed ELISA (piastra e curva)](figure/western-elisa.svg "Western vs ELISA")

### Esempio

Confermare l’induzione di una proteina: western con loading control. Quantificare una citochina nel surnatante: ELISA con standard.

### In sede di prova

A che serve ciascuno, cosa misura, quale controllo non può mancare.

### Errori da evitare

- Scambiare i due saggi.\n- Dimenticare i controlli.\n- Overinterpretare bande non specifiche.

### Approfondire

- [Western blot](https://it.wikipedia.org/wiki/Western_blot)\n- [ELISA](https://it.wikipedia.org/wiki/ELISA)

## Microscopia e imaging di base

**Prove:** scritta, orale
**Tag:** microscopia, fluorescenza
**Semaforo:** giallo

### Inquadramento

Dal contrasto di fase alla fluorescenza. Si dice cosa si vede e cosa non si inventa sull’immagine.

### Definizione

La microscopia ottica osserva cellule vive o fissate. La fluorescenza usa fluorocromi legati a strutture o sonde specifiche.

### Nel dettaglio

Contrasto di fase per morfologia in vivo; fluorescenza per localizzazione. Si conoscono artefatti: photobleaching, segnale di fondo, sovrapposizione di canali. Si calibrano obiettivi e si annotano ingrandimento e scala. Il tecnologo acquisisce immagini riproducibili, non «la più bella» senza parametri.

```disegno
titolo: Cosa si sta davvero vedendo
riga: Luce | Campione | Obiettivo
freccia: digitale
riga: Parametri salvati | Scala | File originale
nota: Ingrandimento ≠ risoluzione. Senza primario = controllo di fondo.
```

### Esempio

Confluenza stimata al contrasto di fase; localizzazione di un marker in fluorescenza con controllo senza anticorpo primario.

### In sede di prova

Tipo di microscopia, cosa misura, artefatti, parametri da registrare.

### Errori da evitare

- Confondere risoluzione e ingrandimento.\n- Ignorare i controlli di fluorescenza.

### Approfondire

- [Microscopio](https://it.wikipedia.org/wiki/Microscopio)\n- [Fluorescenza](https://it.wikipedia.org/wiki/Fluorescenza)

## Saggi di vitalità e citotossicità

**Prove:** scritta, orale
**Tag:** vitalità, MTT, citotossicità
**Semaforo:** giallo

### Inquadramento

Domanda pratica su colture trattate con farmaci o stress.

### Definizione

I saggi di vitalità stimano quante cellule sono metabolicamente attive o integre dopo un trattamento. La citotossicità misura il danno indotto.

### Nel dettaglio

Metodi colorimetrici, fluorimetrici o di conteggio con coloranti di esclusione. Servono controlli veicolo, bianco e, se possibile, un tossico noto. La densità di semina e il tempo di esposizione cambiano il risultato. Si ripete in indipendenti, non solo in triplicato tecnico sulla stessa piastra.

```disegno
titolo: Una piastra che si può discutere
riga: Bianco | Veicolo | Dosi | Controllo tossico
freccia: n
riga: Replica tecnica | Replica biologica | Tempo 24/48 h
nota: Metabolismo (MTT) ≠ membrana (trypan) ≠ proliferazione.
```

### Esempio

Curva dose-risposta su linea autenticata, 24 e 48 ore, con veicolo e controllo positivo. Si riporta IC50 con intervallo, non un numero singolo senza contesto.

### In sede di prova

Cosa misura il saggio, controlli, differenza fra replica tecnica e biologica.

### Errori da evitare

- Una sola piastra come prova definitiva.\n- Confondere morte e arresto di proliferazione senza altri saggi.

### Approfondire

- [Citotossicità](https://it.wikipedia.org/wiki/Citotossicit%C3%A0)

## Controlli positivi, negativi e riproducibilità

**Prove:** scritta, orale
**Tag:** controlli, riproducibilità
**Semaforo:** verde

### Inquadramento

Trasversale a tutte le tecniche. Spesso è ciò che distingue una risposta da tecnologo.

### Definizione

Un controllo negativo non deve dare segnale; un controllo positivo deve darlo. La riproducibilità è ottenere lo stesso risultato in condizioni definite, in esperimenti indipendenti.

### Nel dettaglio

Senza controlli non si interpreta un risultato. Si registrano lotti, passaggi cellulari, strumenti e operatori. Una differenza «significativa» su una sola run non è ancora una conclusione. Il tecnologo propone il piano di controlli prima di partire, non dopo un risultato strano.

```disegno
titolo: Prima i controlli, poi il «wow»
passo: Negativo — non deve segnalare
passo: Positivo — deve segnalare
passo: Se uno dei due fallisce, la run non si interpreta
nota: Replica tecnica = stessa piastra. Biologica = esperimento rifatto.
```

### Esempio

PCR con bianco positivo: si invalida la run. Western senza loading control: non si confrontano intensità fra corsie.

### In sede di prova

Definire i due controlli, dire quando una run si scarta, collegare alla documentazione.

### Errori da evitare

- Inventare spiegazioni senza controlli.\n- Confondere replica tecnica e biologica.

### Approfondire

- [Metodo scientifico](https://it.wikipedia.org/wiki/Metodo_scientifico)

## Clonaggio, vettori e selezione (da Biologia molecolare)

**Prove:** scritta, orale
**Tag:** clonaggio, plasmidi, antibiotico
**Semaforo:** giallo

### Inquadramento

Dalle lezioni di magistrale (ripasso BM e clonaggio): come si mette un inserto in un vettore e perché «cresce sulla piastra» non basta.

### Definizione

Il clonaggio molecolare inserisce un frammento di DNA in un vettore (spesso un plasmide) che si replica in un ospite. La selezione (antibiotico, marker) arricchisce chi ha preso il vettore.

### Nel dettaglio

Passi: taglio o assemblaggio, ligasi o metodo equivalente, trasformazione, piastra selettiva, verifica (colonia-PCR, digest, sequenza). Un tecnologo distingue colonia resistente e inserto corretto. I controlli: vettore senza inserto, no-DNA, digest del miniprep. Non si manda in espressione un clone «perché la colonia c’era».

```disegno
titolo: Dal frammento al clone verificato
riga: Inserto | Vettore | Assemblaggio
freccia: trasformazione
riga: Piastra + antibiotico | Colonia | Verifica (PCR/digest/Sanger)
nota: Resistenza ≠ inserto giusto. Verifica prima dell’esperimento a valle.
```

### Esempio

Miniprep di 8 colonie: 2 con inserto nel verso giusto. Si sequenziano quelle, non tutte le resistenze.

### In sede di prova

Vettore, selezione, un controllo, perché la colonia da sola non certifica.

### Errori da evitare

- Confondere trasformazione e trasfezione.
- Saltare la verifica.

### Approfondire

- Sbobine Biologia molecolare, lez. 1–2 clonaggio
- [Clonazione (biologia molecolare)](https://it.wikipedia.org/wiki/Clonazione_(biologia_molecolare))

## p53, danno al DNA e checkpoint (da Biologia molecolare)

**Prove:** orale, scritta
**Tag:** p53, checkpoint, apoptosi
**Semaforo:** giallo

### Inquadramento

Lezione classica Candi/Bernassola. Utile se chiedono un esempio di via cellulare, non un trattato di oncologia.

### Definizione

p53 è un fattore di transcrizione che, in risposta a danno o stress, può arrestare il ciclo, tentare la riparazione o spingere verso apoptosi. È frequentemente alterato nei tumori.

### Nel dettaglio

In laboratorio si vede come western, qPCR di target, saggi di ciclo o di morte dopo un danno (farmaco, UV). Il tecnologo non racconta «il gene del cancro»: racconta input (danno), nodo (p53/MDM2), output (arresto o morte) e un controllo (linea p53-null vs wild-type, se ce l’ha).

```disegno
titolo: Tre uscite da uno stress
riga: Danno al DNA | Attivazione p53 | Trascrizione di target
freccia: decisione
riga: Arresto / riparo | Senescenza | Apoptosi
nota: Senza p53 funzionante il checkpoint è cieco: utile come modello, non come slogan.
```

### Esempio

Dopo un agente genotossico: aumento di p53 e di p21, arresto in G1. In una linea mutata lo stesso danno passa il checkpoint.

### In sede di prova

Ruolo, tre esiti, un saggio con cui lo misureresti, un limite (contesto tumore ≠ coltura).

### Errori da evitare

- «p53 causa il cancro» senza meccanismo.
- Elenco infinito di target.

### Approfondire

- Sbobine BM: p53 (lez. 17) e danno al DNA

## PCR vs RT-PCR vs qPCR, in una frase ciascuna

**Prove:** scritta, orale
**Tag:** RT-PCR, qPCR
**Semaforo:** verde

### Inquadramento

Confusione frequentissima allo scritto. Tre strumenti, tre domande.

### Definizione

PCR: amplifica DNA. RT-PCR: parte da RNA, lo copia in cDNA, poi amplifica. qPCR (real-time): misura l’accumulo del prodotto durante i cicli.

### Nel dettaglio

Per l’espressione genica: RNA → cDNA → qPCR con riferimento. Una PCR su gel dice presenza/assenza (o taglia), non una quantità fine. La RT senza controllo minus-RT può amplificare DNA genomico residuo. Il tecnologo scrive sul quaderno quale delle tre ha fatto.

```disegno
titolo: Quale reazione stai facendo
zona: PCR | Stampo DNA | Gel o presenza
zona: RT-PCR | Stampo RNA | cDNA di mezzo
zona: qPCR | Fluorescenza ogni ciclo | Quantità relativa
nota: «Fare una PCR sull’RNA» senza RT è una frase da evitare.
```

### Esempio

Marker di differenziamento: RNA, minus-RT, qPCR vs housekeeper. Non un gel «più bello».

### In sede di prova

Le tre definizioni, un controllo specifico della RT, cosa non misura il gel.

### Errori da evitare

- Usare PCR, RT e real-time come sinonimi.
- Quantificare da una foto di gel senza standard.

### Approfondire

- [RT-PCR](https://it.wikipedia.org/wiki/RT-PCR)

## Antigeni, anticorpi e specificità di un saggio (da Immunologia)

**Prove:** scritta, orale
**Tag:** anticorpo, epitopo, specificità
**Semaforo:** verde

### Inquadramento

Dalle sbobine di Immunologia: western ed ELISA stanno in piedi se si sa che cosa riconosce l’anticorpo.

### Definizione

Un antigene è ciò che il sistema immunitario può riconoscere. Un anticorpo lega un epitopo. In laboratorio l’anticorpo è un reagente: primario riconosce il bersaglio, secondario riconosce il primario e porta il segnale.

### Nel dettaglio

Monoclonale: un epitopo, più pulito, a volte troppo stretto (isoforme). Policlonale: più epitopi, più robusto, più fondo. Si valida su lisato noto, peptide di blocco o knockout quando possibile. Il tecnologo registra clone, lotto, diluizione. Un western « sporco » si discute come specificità, non si ritaglia.

```disegno
titolo: Chi lega chi
riga: Antigene / epitopo | Primario | Secondario + rivelazione
freccia: lettura
riga: Specificità | Lotto | Controllo senza primario
nota: L’anticorpo è un lotto, non una magia: cambia il lotto, si rivalida.
```

### Esempio

ELISA di citochina: curva standard della stessa specie, bianco, spike di recupero su un campione.

### In sede di prova

Antigene vs anticorpo, primario/secondario, un modo per dubitare della banda.

### Errori da evitare

- Dire «l’anticorpo è specifico» senza criterio.
- Confondere immunità innata e saggio ELISA.

### Approfondire

- Sbobine Immunologia / Immunotecnologia

## Sterilità microbica vs asepsi di coltura (da Microbiologia)

**Prove:** orale, scritta
**Tag:** microbiologia, sterilizzazione, disinfezione
**Semaforo:** giallo

### Inquadramento

Lezioni D’Agostini/Cartesio: parole che in cappa si usano male.

### Definizione

Sterilizzare è eliminare (o rendere non vitali) i microrganismi da un oggetto o un terreno, con un processo validato. Disinfettare riduce la carica su superfici. Asepsi è il comportamento che non reintroduce microrganismi dopo.

### Nel dettaglio

Autoclave per vetreria e rifiuti appropriati; filtri per terreni termolabili; UV e alcol sulla cappa non sostituiscono l’autoclave. Un terreno «sembra limpido» non è una prova di sterilità. Il tecnologo distingue contaminazione di coltura (batteri/funghi/micoplasma) e infezione sperimentale deliberata (BSL).

```disegno
titolo: Tre parole, tre gesti
passo: Sterilizzazione — processo (autoclave, filtro) prima dell’uso
passo: Disinfezione — superficie, carica ridotta
passo: Asepsi — non reintrodurre sotto flusso
nota: L’alcol sulla cappa non sterilizza il terreno nel flacone chiuso ieri.
```

### Esempio

Terreno filtrato 0,22 µm, aliquote, prova di sterilità a 37 °C su una aliquota prima del lotto in uso.

### In sede di prova

Definizioni, un esempio di processo, perché l’alcol non basta.

### Errori da evitare

- Sinonimi sterilizzazione / disinfezione / asepsi.
- UV come sterilizzazione del laboratorio intero.

### Approfondire

- Sbobine Microbiologia clinica
- [Sterilizzazione](https://it.wikipedia.org/wiki/Sterilizzazione_(microbiologia))

## Mutazione, polimorfismo e modello genetico (da Genetica medica)

**Prove:** orale
**Tag:** mutazione, SNP, genotipo
**Semaforo:** rosso

### Inquadramento

Utile in un orale ampio o in inglese tecnico. Restare sul laboratorio.

### Definizione

Una mutazione è una variazione della sequenza. In clinica si distingue spesso da un polimorfismo frequente; in laboratorio si descrive la variante e l’effetto sul saggio, senza diagnosticare.

### Nel dettaglio

Un modello cellulare o animale «knock-out» è una perdita di funzione costruita. Un SNP può essere silente o cambiare un saggio di genotipizzazione. Il tecnologo estrae, amplifica, documenta primer e controlli; l’interpretazione clinica non è nel profilo 011.

```disegno
titolo: Dalla variante al saggio
riga: Sequenza di riferimento | Variante | Saggio (PCR, sequenza)
freccia: interpretazione
riga: Laboratorio (genotipo del campione) | Non diagnosi | Referto solo se previsto
```

### Esempio

Confermare un knock-out: PCR + sequenza sul locus, non solo il fenotipo della piastra.

### In sede di prova

Variante vs saggio, limite del ruolo, un controllo.

### Errori da evitare

- Fare il genetista clinico.
- Confondere knock-out e knockdown (siRNA).

### Approfondire

- Sbobine Genetica medica, solo lessico di laboratorio
