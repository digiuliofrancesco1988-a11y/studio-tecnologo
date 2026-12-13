const AREE = [
  { file: "area 1 - colture cellulari.md", n: "1", gruppo: "tec", breve: "Colture cellulari", prova: "Scritto e orale · profilo tecnico" },
  { file: "area 2 - modelli animali.md", n: "2", gruppo: "tec", breve: "Modelli animali in vivo", prova: "Scritto e orale · profilo tecnico" },
  { file: "area 3 - biologia cellulare e molecolare.md", n: "3", gruppo: "tec", breve: "Biologia cellulare e molecolare", prova: "Scritto e orale · profilo tecnico" },
  { file: "area 4 - gestione ricerca e documentazione.md", n: "4", gruppo: "tec", breve: "Gestione ricerca e documentazione", prova: "Scritto e orale · profilo tecnico" },
  { file: "area 5 - legislazione e statuto sapienza.md", n: "5", gruppo: "ist", breve: "Legislazione e Statuto Sapienza", prova: "Scritto e orale · istituzionale" },
  { file: "area 6 - inglese tecnico.md", n: "6", gruppo: "en", breve: "Inglese tecnico", prova: "Orale · colloquio in inglese" },
  { file: "area 7 - informatica di laboratorio.md", n: "7", gruppo: "inf", breve: "Informatica di laboratorio", prova: "Scritto e orale · applicazioni" },
  { file: "area 8 - metodo e competenze trasversali.md", n: "8", gruppo: "met", breve: "Metodo e competenze trasversali", prova: "Orale · situazioni e metodo" }
];

const CHIAVE = "tecnologo-dsbmc-011-v1";
const stato = { aree: [], voci: [], vista: "home", voceId: null, areaN: null, quiz: null, simula: null };
const memoria = carica();

const principale = document.getElementById("principale");
const lato = document.getElementById("lato");
const listaAree = document.getElementById("lista-aree");
const indice = document.getElementById("indice");
const tenda = document.getElementById("tenda");

document.getElementById("form-cerca").addEventListener("submit", (e) => {
  e.preventDefault();
  cerca(document.getElementById("q").value);
});
document.getElementById("q").addEventListener("input", (e) => {
  if (e.target.value.trim().length === 0 && stato.vista === "cerca") vaiHome();
});
document.getElementById("btn-stampa").addEventListener("click", () => window.print());
document.getElementById("azzera").addEventListener("click", () => {
  if (confirm("Togliere tutti i segni «studiata» e «da ripassare» su questo browser?")) {
    memoria.fatte = {};
    memoria.ripasso = {};
    salva();
    disegnaIndice();
    ridisegna();
  }
});
document.getElementById("apri-menu").addEventListener("click", () => {
  const aperto = indice.classList.toggle("aperto");
  tenda.hidden = !aperto;
});
tenda.addEventListener("click", chiudiMenu);
document.querySelectorAll("[data-vai]").forEach((b) => {
  b.addEventListener("click", () => {
    if (b.dataset.vai === "home") vaiHome();
    if (b.dataset.vai === "quiz") avviaQuiz({ ambito: "tutte", n: 5 });
    if (b.dataset.vai === "simula") schermataSimula();
  });
});

avvia();

async function avvia() {
  principale.innerHTML = "<p class='lead'>Sto aprendo la raccolta…</p>";
  try {
    const testi = await Promise.all(AREE.map(async (a) => {
      const r = await fetch("../raccolta%20domande/" + encodeURIComponent(a.file));
      if (!r.ok) throw new Error(a.file + " " + r.status);
      return r.text();
    }));
    testi.forEach((t, i) => parseArea(t, AREE[i]));
    disegnaIndice();
    vaiHome();
  } catch (err) {
    principale.innerHTML = `
      <p class="kicker">Avvio</p>
      <h1>Apri lo studio dal file di avvio</h1>
      <p class="lead">Le domande stanno nei file della cartella <em>raccolta domande</em>. Il browser, se apri <em>index.html</em> con un doppio clic, non può leggerli.</p>
      <p>Nella cartella <em>tecnolologo</em> fai doppio clic su <strong>avvia-studio.bat</strong>. Si apre il browser all’indirizzo <code>http://127.0.0.1:8766/studio/</code>.</p>
      <p class="muto">Dettaglio tecnico: ${escapeHtml(String(err.message || err))}</p>`;
    lato.innerHTML = "";
  }
}

function parseArea(md, meta) {
  md = md.replace(/\r/g, "");
  const parti = md.split(/\n(?=## )/);
  const intro = parti[0];
  const titolo = (intro.match(/^#\s+(.+)$/m) || [null, meta.breve])[1].trim();
  const introBody = intro.replace(/^#\s+.+$/m, "").trim();
  const area = { ...meta, titolo, intro: blocchi(introBody), voci: [] };
  parti.slice(1).forEach((blocco, idx) => {
    const linee = blocco.replace(/\r/g, "").split("\n");
    const titoloVoce = linee[0].replace(/^##\s+/, "").trim();
    const corpo = linee.slice(1).join("\n");
    const prove = campo(corpo, "Prove");
    const tag = campo(corpo, "Tag");
    const semaforo = (campo(corpo, "Semaforo") || "giallo").toLowerCase();
    const senzaMeta = corpo.replace(/^\*\*(Prove|Tag|Semaforo):\*\*.*$/gm, "").trim();
    const sezioni = [];
    senzaMeta.split(/\n(?=### )/).forEach((s) => {
      const righe = s.trim().split("\n");
      if (!righe[0]) return;
      if (righe[0].startsWith("### ")) {
        sezioni.push({ titolo: righe[0].replace(/^###\s+/, ""), html: htmlBlocchi(righe.slice(1).join("\n")) });
      } else if (s.trim()) {
        sezioni.push({ titolo: "", html: htmlBlocchi(s) });
      }
    });
    const id = "a" + meta.n + "-" + String(idx + 1).padStart(2, "0");
    const voce = {
      id, areaN: meta.n, titolo: titoloVoce, prove, tag, semaforo,
      sezioni, testo: senzaMeta, gruppo: meta.gruppo
    };
    area.voci.push(voce);
    stato.voci.push(voce);
  });
  stato.aree.push(area);
}

function campo(corpo, nome) {
  const m = corpo.match(new RegExp("^\\*\\*" + nome + ":\\*\\*\\s*(.+)$", "m"));
  return m ? m[1].trim() : "";
}

function carica() {
  try {
    const d = JSON.parse(localStorage.getItem(CHIAVE) || "{}");
    return { fatte: d.fatte || {}, ripasso: d.ripasso || {}, bozze: d.bozze || {} };
  } catch (e) {
    return { fatte: {}, ripasso: {}, bozze: {} };
  }
}
function salva() { localStorage.setItem(CHIAVE, JSON.stringify(memoria)); }

function disegnaIndice() {
  const fatte = stato.voci.filter((v) => memoria.fatte[v.id]).length;
  document.getElementById("conto-progresso").textContent =
    fatte + " voci segnate come studiate su " + stato.voci.length + ".";
  const acceso = stato.vista === "area" || stato.vista === "voce";
  const voce = (n) => {
    const a = stato.aree.find((x) => x.n === n);
    if (!a) return "";
    const studiate = a.voci.filter((v) => memoria.fatte[v.id]).length;
    const on = acceso && stato.areaN === a.n ? " on" : "";
    return `<button type="button" class="area-btn${on}" data-area="${a.n}">
      <small>${a.n}</small><span>${escapeHtml(a.breve)}</span><small>${studiate}/${a.voci.length}</small>
    </button>`;
  };
  const gruppo = (titolo, numeri) =>
    `<p class="gruppo">${titolo}</p><div class="sotto">${numeri.map(voce).join("")}</div>`;
  listaAree.innerHTML = `
    <h2 class="ramo">Scritto</h2>
    <h3 class="prova">Profilo tecnico · DSBMC</h3>
    ${gruppo("Laboratorio e ricerca", ["1", "2", "3", "4"])}
    ${gruppo("Istituzionale", ["5"])}
    ${gruppo("Informatica", ["7"])}
    <h2 class="ramo">Orale</h2>
    ${gruppo("Laboratorio e ricerca", ["1", "2", "3", "4"])}
    ${gruppo("Legislazione e Statuto", ["5"])}
    ${gruppo("Inglese", ["6"])}
    ${gruppo("Informatica", ["7"])}
    ${gruppo("Metodo e trasversali", ["8"])}`;
  listaAree.querySelectorAll("[data-area]").forEach((b) => {
    b.addEventListener("click", () => { chiudiMenu(); apriArea(b.dataset.area); });
  });
}

function chiudiMenu() {
  indice.classList.remove("aperto");
  tenda.hidden = true;
}
function segnaNav(nome) {
  document.querySelectorAll("[data-vai]").forEach((b) => b.classList.toggle("attivo", b.dataset.vai === nome));
}

function vaiHome() {
  stato.vista = "home";
  stato.areaN = null;
  stato.voceId = null;
  segnaNav("home");
  disegnaIndice();
  const fatte = stato.voci.filter((v) => memoria.fatte[v.id]).length;
  principale.innerHTML = `
    <p class="kicker">Sapienza · tecnologo a tempo indeterminato · codice 011 · DSBMC</p>
    <h1>Studio per il profilo di tecnologo, voce per voce</h1>
    <p class="lead">App di studio per il tecnologo Sapienza, codice 011. Ogni voce è una domanda da prova scritta o orale. Il semaforo indica quanto è plausibile che esca. Le risposte integrano il programma del bando con i moduli della magistrale in Biotecnologie mediche (colture e istologia, molecolare, immunologia e microbiologia, genetica, statistica, bioetica e legislazione). Ogni concetto chiave ha uno schema da ridisegnare a mano.</p>
    <p class="legenda"><span class="semaforo verde">molto probabile</span><span class="semaforo giallo">possibile</span><span class="semaforo rosso">meno probabile</span></p>
    <div class="griglia">
      <article class="scheda"><strong>Prova scritta · 30 punti</strong><p>Teorico-pratica sul profilo dell’art. 2: colture, modelli animali, biologia cellulare e molecolare, gestione della ricerca. Soglia <em>21/30</em>.</p></article>
      <article class="scheda"><strong>Prova orale · 30 punti</strong><p>Stesse materie, più legislazione universitaria, Statuto di Sapienza, inglese e applicazioni informatiche. Soglia <em>21/30</em>.</p></article>
      <article class="scheda"><strong>Quando e dove</strong><p>16/12/2026: scritta ore 15:30, orale ore 17:30. Aula 304, 3° piano, Facoltà di Giurisprudenza, Edificio CU002, Piazzale Aldo Moro 5, Roma.</p></article>
      <article class="scheda"><strong>Titoli</strong><p>Fino a 40 punti sui titoli dichiarati in domanda. La valutazione dei titoli segue le prove, secondo il bando.</p></article>
    </div>
    <h2>Il programma del codice 011</h2>
    <div class="griglia">
      <article class="scheda"><strong>Laboratorio</strong><p>Colture primarie e linee, modelli animali in vivo, tecniche di biologia cellulare e molecolare. Aree 1–3.</p></article>
      <article class="scheda"><strong>Ricerca e dati</strong><p>Pianificazione, analisi dei dati sperimentali, documentazione tecnico-scientifica. Area 4.</p></article>
      <article class="scheda"><strong>Ateneo</strong><p>Legislazione universitaria e Statuto di Sapienza. Area 5.</p></article>
      <article class="scheda"><strong>Inglese, IT, metodo</strong><p>Colloquio tecnico, applicazioni comuni, competenze trasversali. Aree 6–8.</p></article>
    </div>
    <p>Materiale di studio, non ufficiale. Bando 15/TECNOLOGI/T-IND-2026. Controlla avvisi e atti su <a href="https://web.uniroma1.it/trasparenza/bandi_concorso_tab/80" target="_blank" rel="noopener">trasparenza Sapienza</a>.</p>
    <p class="muto">${fatte} voci già segnate come studiate, su ${stato.voci.length}. Il segno resta in questo browser.</p>
    <p class="no-stampa"><button type="button" class="primaria" id="inizia-1">Apri le colture cellulari</button>
    <button type="button" class="secondaria" id="inizia-5">Apri legislazione e Statuto</button></p>`;
  document.getElementById("inizia-1").onclick = () => apriArea("1");
  document.getElementById("inizia-5").onclick = () => apriArea("5");
  lato.innerHTML = `<p class="kicker">Come usarla</p>
    <p class="muto">Leggi la voce, chiudi, riscrivi. Segna «studiata» solo se tieni definizione, meccanismo ed esempio. In allenamento rispondi prima a mano.</p>
    <p class="muto">Le tracce del codice 011 non sono ancora pubblicate: lo stile delle domande è ricavato dalle buste già uscite per altri codici dello stesso bando. Le sbobine della magistrale sono rielaborate nelle voci, non copiate a lezione.</p>`;
  principale.focus();
}

function apriArea(n) {
  const area = stato.aree.find((a) => a.n === n);
  stato.vista = "area";
  stato.areaN = n;
  stato.voceId = null;
  segnaNav("");
  disegnaIndice();
  chiudiMenu();
  principale.innerHTML = `
    <p class="kicker">Area ${area.n} · ${escapeHtml(area.prova)}</p>
    <h1>${escapeHtml(area.titolo.replace(/^Area\s+\d+\s+[—-]\s+/, ""))}</h1>
    <div class="articolo">${area.intro}</div>
    <p class="no-stampa filtri" id="filtri-area">
      <button type="button" class="chip" data-filtro="tutte">Tutte</button>
      <button type="button" class="chip" data-filtro="verde">Verdi, molto probabili</button>
      <button type="button" class="chip" data-filtro="giallo">Gialle, possibili</button>
      <button type="button" class="chip" data-filtro="rosso">Rosse, meno probabili</button>
    </p>
    <p class="no-stampa"><button type="button" class="secondaria" id="stampa-area">Prepara la stampa di tutta l’area</button>
    <button type="button" class="primaria" id="quiz-area">Allenati su quest’area</button></p>
    <ol class="elenco-voci">${vociFiltrate(area).map((v) => `
      <li><button type="button" class="voce-card" data-id="${v.id}">
        ${semaforoHtml(v)}${badge(v)}<b>${escapeHtml(v.titolo)}</b>
        <span class="muto">${escapeHtml(v.tag)} · ${lunghezza(v)}</span>
      </button></li>`).join("")}</ol>`;
  document.querySelectorAll("#filtri-area [data-filtro]").forEach((b) => {
    b.classList.toggle("attivo", (stato.filtro || "tutte") === b.dataset.filtro);
    b.onclick = () => { stato.filtro = b.dataset.filtro; apriArea(n); };
  });
  principale.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => apriVoce(b.dataset.id));
  document.getElementById("stampa-area").onclick = () => stampaArea(area);
  document.getElementById("quiz-area").onclick = () => avviaQuiz({ ambito: n, n: Math.min(6, area.voci.length) });
  lato.innerHTML = `<p class="kicker">Voci</p>` + area.voci.map((v) =>
    `<button type="button" class="link" data-id="${v.id}">${escapeHtml(v.titolo)}</button>`).join("");
  lato.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => apriVoce(b.dataset.id));
  window.scrollTo(0, 0);
}

function apriVoce(id) {
  const voce = stato.voci.find((v) => v.id === id);
  const area = stato.aree.find((a) => a.n === voce.areaN);
  const i = area.voci.findIndex((v) => v.id === id);
  stato.vista = "voce";
  stato.voceId = id;
  stato.areaN = voce.areaN;
  segnaNav("");
  disegnaIndice();
  principale.innerHTML = `
    <p class="kicker"><button type="button" class="link" id="torna-area" style="display:inline;width:auto;padding:0;color:inherit">Area ${area.n}. ${escapeHtml(area.breve)}</button></p>
    <h1>${escapeHtml(voce.titolo)}</h1>
    <p class="lunghezza">${semaforoHtml(voce)} <span class="muto">${lunghezza(voce)}. Alla scritta, con tre quesiti in circa un’ora, ogni risposta sta in poche facciate: meglio densità e ordine che lunghezza.</span></p>
    <div class="barra-voce no-stampa">
      ${voce.prove ? `<span class="badge">${escapeHtml(voce.prove)}</span>` : ""}
      <button type="button" class="secondaria" id="segna">${memoria.fatte[id] ? "Togli «studiata»" : "Segna come studiata"}</button>
      <button type="button" class="secondaria" id="ripasso">${memoria.ripasso[id] ? "Togli «da ripassare»" : "Da ripassare"}</button>
      <button type="button" class="secondaria" id="nascondi">Nascondi la risposta</button>
    </div>
    <article class="voce" id="corpo-voce">${voce.sezioni.map((s) =>
      `<section class="sezione">${s.titolo ? `<h3 id="${slug(s.titolo)}">${escapeHtml(s.titolo)}</h3>` : ""}${s.html}</section>`).join("")}</article>
    <div class="nav-voce no-stampa">
      <div>${i > 0 ? `<button type="button" class="secondaria" id="prev">← ${escapeHtml(area.voci[i - 1].titolo)}</button>` : ""}</div>
      <div>${i < area.voci.length - 1 ? `<button type="button" class="secondaria" id="next">${escapeHtml(area.voci[i + 1].titolo)} →</button>` : ""}</div>
    </div>`;
  document.getElementById("torna-area").onclick = () => apriArea(area.n);
  document.getElementById("segna").onclick = () => {
    if (memoria.fatte[id]) delete memoria.fatte[id]; else memoria.fatte[id] = Date.now();
    salva(); apriVoce(id);
  };
  document.getElementById("ripasso").onclick = () => {
    if (memoria.ripasso[id]) delete memoria.ripasso[id]; else memoria.ripasso[id] = true;
    salva(); apriVoce(id);
  };
  document.getElementById("nascondi").onclick = () => {
    document.getElementById("corpo-voce").classList.toggle("nascosto");
  };
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  if (prev) prev.onclick = () => apriVoce(area.voci[i - 1].id);
  if (next) next.onclick = () => apriVoce(area.voci[i + 1].id);
  lato.innerHTML = `<p class="kicker">In questa voce</p>` + voce.sezioni.filter((s) => s.titolo).map((s) =>
    `<a href="#${slug(s.titolo)}">${escapeHtml(s.titolo)}</a>`).join("") +
    `<p class="kicker">Nella stessa area</p>` + area.voci.map((v) =>
      `<button type="button" class="link" data-id="${v.id}">${escapeHtml(v.titolo)}</button>`).join("");
  lato.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => apriVoce(b.dataset.id));
  window.scrollTo(0, 0);
}

function cerca(q) {
  const t = q.trim().toLowerCase();
  if (t.length < 2) return;
  stato.vista = "cerca";
  segnaNav("");
  const trovate = stato.voci.filter((v) => (v.titolo + " " + v.testo + " " + v.tag).toLowerCase().includes(t));
  principale.innerHTML = `
    <p class="kicker">Ricerca</p>
    <h1>${trovate.length} voc${trovate.length === 1 ? "e" : "i"} per «${escapeHtml(q.trim())}»</h1>
    <ol class="elenco-voci">${trovate.map((v) => {
      const area = stato.aree.find((a) => a.n === v.areaN);
      return `<li><button type="button" class="voce-card" data-id="${v.id}">${semaforoHtml(v)}${badge(v)}<b>${escapeHtml(v.titolo)}</b><span class="muto">Area ${area.n} · ${escapeHtml(area.breve)} · ${lunghezza(v)}</span></button></li>`;
    }).join("") || "<p>Nessuna voce contiene questo testo.</p>"}</ol>`;
  principale.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => apriVoce(b.dataset.id));
  lato.innerHTML = "";
}

function avviaQuiz(opzioni) {
  let pool = stato.voci.slice();
  if (opzioni.ambito && opzioni.ambito !== "tutte") pool = pool.filter((v) => v.areaN === opzioni.ambito);
  if (opzioni.gruppo) pool = pool.filter((v) => v.gruppo === opzioni.gruppo);
  if (opzioni.soloRipasso) pool = pool.filter((v) => memoria.ripasso[v.id] || !memoria.fatte[v.id]);
  pool = mescola(pool).slice(0, opzioni.n || 5);
  stato.quiz = { coda: pool, i: 0, aperti: false };
  stato.vista = "quiz";
  segnaNav("quiz");
  disegnaQuiz();
}

function disegnaQuiz() {
  const qz = stato.quiz;
  if (!qz || qz.i >= qz.coda.length) {
    principale.innerHTML = `<p class="kicker">Allenamento</p><h1>Serie conclusa</h1>
      <p class="lead">Rileggi le voci segnate «da ripassare». Una risposta è tua quando la riscrivi senza il testo davanti.</p>
      <p><button type="button" class="primaria" id="ancora">Altra serie sulle non studiate</button></p>`;
    document.getElementById("ancora").onclick = () => avviaQuiz({ ambito: "tutte", n: 5, soloRipasso: true });
    lato.innerHTML = "";
    return;
  }
  const v = qz.coda[qz.i];
  const area = stato.aree.find((a) => a.n === v.areaN);
  principale.innerHTML = `
    <p class="kicker">Allenamento ${qz.i + 1} di ${qz.coda.length} · Area ${area.n}</p>
    <h1>${escapeHtml(v.titolo)}</h1>
    <p class="muto">Scrivi prima la risposta, anche in scaletta. Poi confronta. Non è un quiz a crocette: in prova si scrive.</p>
    <div class="quiz-box"><textarea id="bozza" placeholder="Definizione, poi il meccanismo, poi un esempio, poi un limite.">${escapeHtml(memoria.bozze[v.id] || "")}</textarea></div>
    <div class="barra-voce">
      <button type="button" class="primaria" id="confronta">${qz.aperti ? "Nascondi il modello" : "Confronta con la risposta"}</button>
      <button type="button" class="secondaria" id="so">La so, avanti</button>
      <button type="button" class="secondaria" id="nonso">Da ripassare</button>
    </div>
    <article class="voce ${qz.aperti ? "" : "nascosto"}" id="modello">${v.sezioni.map((s) =>
      `<section class="sezione">${s.titolo ? `<h3>${escapeHtml(s.titolo)}</h3>` : ""}${s.html}</section>`).join("")}</article>`;
  document.getElementById("bozza").addEventListener("input", (e) => {
    memoria.bozze[v.id] = e.target.value;
    salva();
  });
  document.getElementById("confronta").onclick = () => { qz.aperti = !qz.aperti; disegnaQuiz(); };
  document.getElementById("so").onclick = () => {
    memoria.fatte[v.id] = Date.now();
    delete memoria.ripasso[v.id];
    salva(); qz.i += 1; qz.aperti = false; disegnaIndice(); disegnaQuiz();
  };
  document.getElementById("nonso").onclick = () => {
    memoria.ripasso[v.id] = true;
    delete memoria.fatte[v.id];
    salva(); qz.i += 1; qz.aperti = false; disegnaIndice(); disegnaQuiz();
  };
  lato.innerHTML = `<p class="kicker">Criterio</p><p class="muto">La risposta regge se ha una definizione corretta, il meccanismo, almeno un vantaggio e un limite, e un esempio. Se manca uno di questi pezzi, segnala «da ripassare».</p>`;
  window.scrollTo(0, 0);
}

function schermataSimula() {
  stato.vista = "simula";
  stato.simula = null;
  segnaNav("simula");
  principale.innerHTML = `
    <p class="kicker">Simulazione</p>
    <h1>Prova a tempo, sul modello delle commissioni di questo bando</h1>
    <p class="lead">Le buste sono esercizi costruiti sul profilo 011. Non sono le tracce ufficiali del codice 011, ancora non pubblicate. Il modello si apre solo quando correggi.</p>
    <div class="griglia">
      <article class="scheda"><strong>Scritta · 60 minuti</strong><p>Tre quesiti aperti sul profilo tecnico, come nel verbale di altre procedure dello stesso bando.</p><p><button type="button" class="primaria" id="sim-s">Componi la scritta</button></p></article>
      <article class="scheda"><strong>Orale · 20 minuti</strong><p>Un tema di laboratorio, un punto istituzionale, un punto informatico e un prompt in inglese.</p><p><button type="button" class="primaria" id="sim-o">Componi l’orale</button></p></article>
    </div>`;
  document.getElementById("sim-s").onclick = simulaScritta;
  document.getElementById("sim-o").onclick = simulaOrale;
  lato.innerHTML = `<p class="kicker">Soglie</p><p class="muto">Scritta e orale: almeno 21/30 ciascuna. Titoli fino a 40 punti, secondo il bando.</p>`;
}

function simulaScritta() {
  const tec = mescola(stato.voci.filter((v) => v.gruppo === "tec")).slice(0, 2);
  const altro = mescola(stato.voci.filter((v) => v.gruppo === "ist" || v.gruppo === "inf")).slice(0, 1);
  const voci = [...tec, ...altro];
  stato.simula = { fine: Date.now() + 60 * 60 * 1000, tipo: "scritta", voci, aperti: false };
  disegnaSimula();
}
function simulaOrale() {
  const prendi = (gruppo) => mescola(stato.voci.filter((v) => v.gruppo === gruppo))[0];
  const voci = [prendi("tec"), prendi("ist"), prendi("inf"), prendi("en")].filter(Boolean);
  stato.simula = { fine: Date.now() + 20 * 60 * 1000, tipo: "orale", voci, aperti: false };
  disegnaSimula();
}
function disegnaSimula() {
  const s = stato.simula;
  const gruppi = { tec: "Tecnico", ist: "Istituzionale", en: "Inglese", inf: "Informatica", met: "Metodo" };
  principale.innerHTML = `
    <p class="kicker">${s.tipo === "scritta" ? "Simulazione della prova scritta" : "Simulazione della prova orale"}</p>
    <h1><span class="timer" id="timer">—</span></h1>
    <p class="muto no-stampa">Scrivi su carta. Il timer è solo un allenamento: in questa pagina non viene inviato nulla.</p>
    <ol class="elenco-voci">${s.voci.map((v, i) => `
      <li class="scheda"><span class="badge">${gruppi[v.gruppo] || ""}</span><h2>${i + 1}. ${escapeHtml(v.titolo)}</h2>
      <div class="${s.aperti ? "" : "nascosto"} voce">${v.sezioni.map((sec) => `<section class="sezione">${sec.titolo ? `<h3>${escapeHtml(sec.titolo)}</h3>` : ""}${sec.html}</section>`).join("")}</div>
      </li>`).join("")}</ol>
    <div class="barra-voce no-stampa">
      <button type="button" class="primaria" id="rivela">${s.aperti ? "Nascondi gli svolgimenti" : "Apri gli svolgimenti"}</button>
      <button type="button" class="secondaria" id="chiudi-sim">Torna alla scelta</button>
    </div>`;
  document.getElementById("rivela").onclick = () => { s.aperti = !s.aperti; disegnaSimula(); };
  document.getElementById("chiudi-sim").onclick = schermataSimula;
  lato.innerHTML = "";
  tick();
}
function tick() {
  if (stato.vista !== "simula" || !stato.simula) return;
  const el = document.getElementById("timer");
  if (!el) return;
  const ms = stato.simula.fine - Date.now();
  if (ms <= 0) { el.textContent = "Tempo scaduto"; return; }
  const m = Math.floor(ms / 60000);
  const sec = Math.floor((ms % 60000) / 1000);
  el.textContent = String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
  setTimeout(tick, 500);
}

function stampaArea(area) {
  stato.vista = "stampa";
  principale.innerHTML = `<p class="kicker no-stampa">Stampa</p>
    <h1>${escapeHtml(area.titolo)}</h1>
    <p class="no-stampa muto">Si stampa tutta l’area. Nel dialogo di stampa puoi scegliere «Salva come PDF».</p>
    ${area.voci.map((v) => `<article class="voce"><h2>${escapeHtml(v.titolo)}</h2>${v.sezioni.map((s) =>
      `<section class="sezione">${s.titolo ? `<h3>${escapeHtml(s.titolo)}</h3>` : ""}${s.html}</section>`).join("")}</article>`).join("<hr>")}`;
  lato.innerHTML = "";
  setTimeout(() => window.print(), 200);
}

function ridisegna() {
  if (stato.vista === "home") vaiHome();
  else if (stato.vista === "voce" && stato.voceId) apriVoce(stato.voceId);
  else if (stato.vista === "area" && stato.areaN) apriArea(stato.areaN);
}

function vociFiltrate(area) {
  const f = stato.filtro || "tutte";
  if (f === "tutte") return area.voci;
  return area.voci.filter((v) => v.semaforo === f);
}
function semaforoHtml(v) {
  const s = v.semaforo || "giallo";
  const nome = { verde: "molto probabile", giallo: "possibile", rosso: "meno probabile" }[s] || s;
  return `<span class="semaforo ${s}">${nome}</span>`;
}
function lunghezza(v) {
  const parole = v.testo.split(/\s+/).filter(Boolean).length;
  const pagine = Math.max(1, Math.round(parole / 220));
  return "circa " + parole + " parole, " + pagine + (pagine === 1 ? " pagina" : " pagine") + " a mano";
}
function badge(v) {
  if (memoria.fatte[v.id]) return `<span class="badge fatto">studiata</span>`;
  if (memoria.ripasso[v.id]) return `<span class="badge ripasso">da ripassare</span>`;
  return "";
}
function mescola(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function slug(s) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function inline(s) {
  return escapeHtml(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function htmlBlocchi(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  let html = "";
  let i = 0;
  while (i < lines.length) {
    if (/^!\[/.test(lines[i].trim())) {
      const m = lines[i].trim().match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/);
      if (m) {
        const alt = escapeHtml(m[1] || "");
        let srcRaw = m[2];
        if (srcRaw.includes("studio/figure/")) srcRaw = "figure/" + srcRaw.split("figure/").pop();
        const srcImg = srcRaw.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        const cap = m[3] ? `<figcaption>${escapeHtml(m[3])}</figcaption>` : (m[1] ? `<figcaption>${alt}</figcaption>` : "");
        html += `<figure class="foto"><img src="${srcImg}" alt="${alt}" loading="lazy">${cap}</figure>`;
        i += 1;
        continue;
      }
    }
    if (lines[i].startsWith("```")) {
      const tipo = lines[i].slice(3).trim().toLowerCase();
      const buf = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) { buf.push(lines[i]); i += 1; }
      i += 1;
      html += (tipo === "disegno" || tipo === "schema") ? renderDisegno(buf.join("\n")) : `<pre><code>${escapeHtml(buf.join("\n"))}</code></pre>`;
      continue;
    }
    if (!lines[i].trim()) { i += 1; continue; }
    if (lines[i].startsWith("> ")) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith("> ")) { buf.push(lines[i].slice(2)); i += 1; }
      html += `<p class="callout">${buf.map(inline).join("<br>")}</p>`;
      continue;
    }
    if (/^[-*] /.test(lines[i])) {
      const buf = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) { buf.push(lines[i].replace(/^[-*] /, "")); i += 1; }
      html += `<ul>${buf.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
      continue;
    }
    if (lines[i].startsWith("### ")) {
      html += `<h3 id="${slug(lines[i].slice(4))}">${inline(lines[i].slice(4))}</h3>`;
      i += 1;
      continue;
    }
    if (/^\d+\. /.test(lines[i])) {
      const buf = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) { buf.push(lines[i].replace(/^\d+\. /, "")); i += 1; }
      html += `<ol>${buf.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`;
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith("```") && !lines[i].startsWith("> ") && !/^[-*] /.test(lines[i]) && !/^\d+\. /.test(lines[i]) && !lines[i].startsWith("### ")) {
      buf.push(lines[i]); i += 1;
    }
    html += `<p>${buf.map(inline).join(" ")}</p>`;
  }
  return html;
}
function blocchi(src) { return htmlBlocchi(src); }
function renderDisegno(src) {
  let titolo = "";
  const pezzi = [];
  const note = [];
  src.split("\n").forEach((riga) => {
    const linea = riga.trim();
    if (!linea) return;
    const stacca = (prefisso) => linea.slice(prefisso.length).trim();
    if (linea.startsWith("titolo:")) titolo = stacca("titolo:");
    else if (linea.startsWith("nota:")) note.push(stacca("nota:"));
    else if (linea.startsWith("riga:")) pezzi.push({ tipo: "riga", voci: stacca("riga:").split("|") });
    else if (linea.startsWith("freccia:")) pezzi.push({ tipo: "freccia", testo: stacca("freccia:") });
    else if (linea.startsWith("zona:")) {
      const voci = stacca("zona:").split("|");
      pezzi.push({ tipo: "zona", nome: voci.shift(), voci });
    } else if (linea.startsWith("passo:")) pezzi.push({ tipo: "passo", testo: stacca("passo:") });
  });
  const nodo = (t) => `<span class="nodo">${escapeHtml(t.trim())}</span>`;
  const corpo = pezzi.map((p) => {
    if (p.tipo === "riga") return `<div class="schema-riga">${p.voci.map(nodo).join('<span class="schema-trattino"></span>')}</div>`;
    if (p.tipo === "freccia") return `<div class="schema-freccia">${escapeHtml(p.testo)}</div>`;
    if (p.tipo === "zona") return `<div class="schema-zona"><span class="schema-zona-nome">${escapeHtml((p.nome || "").trim())}</span><div class="schema-riga">${p.voci.map(nodo).join("")}</div></div>`;
    return `<div class="schema-passo">${escapeHtml(p.testo)}</div>`;
  }).join("");
  const noteHtml = note.map((n) => `<p class="schema-nota">${escapeHtml(n)}</p>`).join("");
  return `<figure class="schema">${titolo ? `<figcaption>${escapeHtml(titolo)}</figcaption>` : ""}${corpo}${noteHtml}</figure>`;
}
