# Area 7 — Informatica di laboratorio

### Il filo

Il bando chiede apparecchiature e applicazioni comuni. All’orale, come in altri codici, compare spesso «quali software…». Si risponde con strumenti reali di laboratorio e di ufficio, senza listini commerciali inutili.

### Come si risponde

Nome della classe di strumento, a che serve, un esempio, un rischio (perdita dati, versione, backup).

### Da dove partire

Fogli di calcolo, grafici, gestione file grezzi, ImageJ, basi di database/repository, sicurezza delle password di strumentazione.

## Fogli di calcolo per dati sperimentali

**Prove:** orale, scritta
**Tag:** Excel, fogli di calcolo, dati
**Semaforo:** verde

### Inquadramento

Domanda tipica: software per elaborare dati. Per un tecnologo DSBMC il foglio di calcolo è la risposta più solida, se usata bene.

### Definizione

Un foglio di calcolo organizza tabelle, calcola riassunti e produce grafici. Non sostituisce il file grezzo dello strumento.

### Nel dettaglio

Si separano foglio grezzo (sola lettura o copia) e foglio di analisi. Si usano formule, non valori ricopiati a mano. Si documentano unità e legende. Si evitano file «finale_v12_vero». Backup e nome standard (data_esperimento_operatore). Per statistiche più spinte si può citare un ambiente statistico, ma il foglio resta il minimo comune.

```disegno
titolo: Due fogli, un nome
riga: Export strumento | Foglio grezzo | Foglio analisi (formule)
freccia: figura
riga: Assi e unità | Backup | Non «finale_v12»
```

### Esempio

Vitalità: colonne dose, replica, valore. Media e SD per formula. Grafico con assi etichettati. File grezzo del lettore archiviato a parte.

### In sede di prova

Grezzo vs analisi, formule, grafici, naming e backup.

### Errori da evitare

- Sovrascrivere i grezzi.\n- Copiare numeri a mano da una schermata.\n- Grafici senza unità.

### Approfondire

- [Foglio di calcolo](https://it.wikipedia.org/wiki/Foglio_di_calcolo)

## ImageJ e analisi di immagini

**Prove:** orale
**Tag:** ImageJ, imaging
**Semaforo:** giallo

### Inquadramento

Software tipico in biologia cellulare, spesso nominato nei profili affini.

### Definizione

ImageJ (e Fiji) è un software aperto per visualizzare e misurare immagini scientifiche.

### Nel dettaglio

Si usano scale bar, soglie, conteggi, profili di intensità. Si salvano le impostazioni e i risultati tabellari. Non si «abbellisce» un’immagine oltre i limiti etici della pubblicazione. Il tecnologo tiene il file originale e annota le operazioni.

```disegno
titolo: Immagine da laboratorio
passo: File originale intoccato
passo: Scala e parametri annotati
passo: Misura (ImageJ) su copia
passo: Tabella esportata, non solo screenshot
```

### Esempio

Conteggio nuclei da campo fluorescente: calibrazione scala, soglia documentata, esportazione conteggi in CSV.

### In sede di prova

A che serve, perché tenere l’originale, un esempio di misura.

### Errori da evitare

- Modificare l’originale senza copia.\n- Confrontare intensità fra immagini acquisite con parametri diversi senza dirlo.

### Approfondire

- [ImageJ](https://it.wikipedia.org/wiki/ImageJ)

## Gestione file grezzi e backup

**Prove:** orale, scritta
**Tag:** backup, raw data
**Semaforo:** verde

### Inquadramento

Collega informatica e qualità della ricerca.

### Definizione

I file grezzi sono l’output primario dello strumento. Il backup è una copia indipendente che permette il ripristino.

### Nel dettaglio

Si definisce dove vivono i grezzi (disco di laboratorio, server di Ateneo), chi può cancellarli, quanto a lungo si tengono. Una sola chiavetta non è un sistema. Si collaudano i ripristini. I PC di strumento non sono archivi a lungo termine: dischi pieni e guasti sono normali.

```disegno
titolo: Tre copie, un test
riga: PC strumento | Copia laboratorio | Copia Ateneo
freccia: una volta l’anno
riga: Prova di ripristino | Non solo «è in chiavetta»
```

### Esempio

Al termine della giornata i file del lettore si copiano sul repository del gruppo con nome standard; la cancellazione sul PC strumento avviene solo dopo verifica della copia.

### In sede di prova

Cosa è grezzo, dove si copia, perché la chiavetta sola non basta.

### Errori da evitare

- Tenere l’unica copia sul PC dello strumento.\n- Rinominare cancellando la storia.

### Approfondire

- [Backup](https://it.wikipedia.org/wiki/Backup)

## Strumentazione di laboratorio e software dedicato

**Prove:** orale
**Tag:** strumenti, software
**Semaforo:** giallo

### Inquadramento

«Conoscenza delle apparecchiature»: si nominano classi, non un catalogo.

### Definizione

Molti strumenti (PCR real-time, lettori di piastre, microscopi, citometri) hanno software di acquisizione proprietario. Il tecnologo sa acquisire, esportare e archiviare.

### Nel dettaglio

Si distingue acquisizione e analisi. Si aggiornano software solo dopo verifica di compatibilità. Si proteggono account e metodi. Si esporta in formati aperti quando possibile (CSV, TIFF). La formazione degli utenti e un registro di manutenzione fanno parte del lavoro.

```disegno
titolo: Strumento, due software
riga: Acquisizione (proprietario) | Export aperto | Analisi
nota: Metodo salvato con versione. Manutenzione sul registro.
```

### Esempio

Lettore ELISA: metodo salvato con versione, export CSV, manutenzione periodica annotata.

### In sede di prova

Acquisizione vs analisi, export, manutenzione, formazione utenti.

### Errori da evitare

- Elencare marche a caso.\n- Analizzare solo dentro lo strumento senza export.

### Approfondire

- Manuali degli strumenti del laboratorio di afferenza

## Sicurezza informatica minima in laboratorio

**Prove:** orale
**Tag:** password, accessi, privacy
**Semaforo:** giallo

### Inquadramento

Account condivisi e PC sempre loggati sono tipici e rischiosi.

### Definizione

Anche in laboratorio valgono password personali, sessioni chiuse, aggiornamenti e attenzione ai dati personali o sanitari eventualmente trattati.

### Nel dettaglio

Niente password sulla post-it. Account distinti se il sistema lo consente. USB sconosciute fuori dai PC strumento. Dati di pazienti o volontari solo nei perimetri autorizzati. Il tecnologo segnala un PC compromesso, non lo «sistema» scaricando utility a caso.

```disegno
titolo: Minimo in lab
passo: Account e logout
passo: Dati sul perimetro Ateneo
passo: USB sconosciute fuori
passo: Segnalare, non «riparare» da internet
```

### Esempio

PC del microscopio: utente di strumento dedicato, logout a fine giornata, dati immagine sul repository, non su mail personale.

### In sede di prova

Account, logout, dove stanno i dati, cosa non si manda per mail.

### Errori da evitare

- Account unico «laboratorio» senza responsabilità.\n- Dati sensibili su cloud personali.

### Approfondire

- [Sicurezza informatica](https://it.wikipedia.org/wiki/Sicurezza_informatica)\n- Regole ICT di Ateneo

## Strumenti collaborativi e gestione documentale

**Prove:** orale
**Tag:** cloud ateneo, documenti
**Semaforo:** rosso

### Inquadramento

Utile se chiedono come si condividono SOP e report.

### Definizione

Repository e cartelle condivise di Ateneo, con versioni e permessi, sono il posto delle SOP e dei report. La mail non è un archivio.

### Nel dettaglio

Si usano spazi istituzionali quando disponibili. Permessi a chi serve. Nome file con versione. Si evita di avere cinque «SOP_finali» diverse in giro. Il tecnologo è curatore dei documenti operativi del laboratorio.

```disegno
titolo: Una SOP vigente
riga: Bozza | Revisione | Cartella read-only
nota: La mail non è l’archivio.
```

### Esempio

SOP vigente in cartella read-only per il gruppo; bozze in cartella di lavoro; annuncio di nuova versione con data.

### In sede di prova

Perché non la mail, versioni, permessi.

### Errori da evitare

- Diffondere SOP obsolete.\n- Cartelle senza responsabile.

### Approfondire

- Servizi digitali Sapienza (da verificare sul portale)
