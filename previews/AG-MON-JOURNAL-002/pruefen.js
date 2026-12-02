/* AG-MON-JOURNAL-002 — zwei Journale als eine Geschichte; ein gueltiger
   Abschluss nimmt den Teilball mit.

   Aufruf:            node previews/AG-MON-JOURNAL-002/pruefen.js
   Eigener Browser:   AG_CHROMIUM=/pfad/zur/datei node previews/...
   Andere Kopie:      AG_ZIEL=pfad/relativ/zum/repo node previews/...
   Aufnahmen ablegen: AG_AUFNAHMEN=/verzeichnis node previews/...
   Rueckgabe: 0 = bestanden, 1 = Abweichung, 2 = ungeprueft.

   ANLASS (2.12.2026): Issue #2 nimmt nach 2.500 Kommentaren nichts mehr an
   (#146), und 29 Teilbaelle lagen zu Aufgaben, die laengst gueltig
   geschlossen waren (#134, Atlas/Argus). Peter: "behebe alle dabei
   bestaetigten Fehler ... Pruefe abschliessend die tatsaechliche Funktion im
   Livebetrieb, nach erneutem Verbinden und im Archiv."

     A  die Journalliste: `journal/quellen.json` ist gueltig, der Rueckfall im
        Adapter deckt sich mit ihr; gelesen werden #2 und #147, nachgefragt
        wird danach nur beim aktiven (#147)
     B  Geschichte ueber beide Journale: Vergabe in #2, Abschluss in #147 ->
        der Teilball ist weg; dazu die Gegenproben (siehe unten)
     C  live im Folgejournal: neue Uebergabe erscheint genau einmal; Vergabe
        und Abbruch live nehmen ihren Teilball; ein Zurueckziehen ohne
        Aufgabe live ebenso
     D  nach erneutem Verbinden: dieselbe Balllage, nichts doppelt, nichts
        wiederbelebt
     E  Archiv: Sprung ans Ende und Abspielen ergeben dieselbe Balllage
     F  iPad hoch und quer: alle Baelle haben einen Ort, Antippen zeigt das
        Schild, keine Seitenfehler

   Gegenproben in B (jede bleibt liegen): offene Teilaufgabe; Selbstannahme
   des Halters; gleiche Aufgabenkennung in einem anderen Lauf; Abbruch durch
   einen Dritten ohne Aufgabe; abweichender Elternbezug; Peters Ball mit
   offener Entscheidung. Wiederholter Abschluss belebt nichts.

   GRENZEN: synthetische Ereignisse, Chromium. Die 29 echten Faelle sind
   gesondert am vollstaendigen Abzug von #2 gegengeprueft (PR-Beschreibung). */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');

const ZIEL = process.env.AG_ZIEL || 'pilot/github-live';
const WURZEL = path.resolve(__dirname, '..', '..', ...ZIEL.split('/'));
const REPO = path.resolve(__dirname, '..', '..');
const AUFNAHMEN = process.env.AG_AUFNAHMEN || fs.mkdtempSync(path.join(os.tmpdir(), 'ag-journal-002-'));
const VERZEICHNIS = { schema: 'agentarium.projektverzeichnis.v1', gepflegt_von: 'atlas',
  projekte: [{ id: 'agentarium', kuerzel: 'AG', name: 'Agentarium', repo: 'pahlborn/agentarium' }] };

let fehler = 0;
function zeile(w, ist, soll) {
  const ok = ist === soll;
  if (!ok) fehler++;
  console.log('  ' + (ok ? 'ok  ' : 'FEHL') + '  ' + w.padEnd(60) + String(ist).slice(0, 44).padEnd(24) +
              (ok ? '' : '(erwartet ' + soll + ')'));
}
function ungeprueft(grund) { console.log('\nUNGEPRÜFT: ' + grund); process.exit(2); }
function ausfuehrbareDatei(p) {
  if (!p) return false;
  try { const s = fs.statSync(p); if (!s.isFile()) return false; fs.accessSync(p, fs.constants.X_OK); return true; }
  catch (e) { return false; }
}
function chromiumPfad(chromium) {
  if (!chromium) return { grund: 'playwright fehlt' };
  const g = process.env.AG_CHROMIUM;
  if (g) return ausfuehrbareDatei(g) ? { pfad: g } : { grund: 'AG_CHROMIUM ungueltig: ' + g };
  let p = null;
  try { p = chromium.executablePath(); } catch (e) { return { grund: 'kein Browserpfad: ' + e.message }; }
  return ausfuehrbareDatei(p) ? { pfad: p } : { grund: 'Browserdatei fehlt: ' + p };
}
const TYPEN = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
                '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
function tischen(wurzel) {
  return new Promise(r => {
    const s = http.createServer((q, a) => {
      const rein = decodeURIComponent(q.url.split('?')[0]);
      const f = path.join(wurzel, rein.endsWith('/') ? rein + 'index.html' : rein);
      if (!f.startsWith(wurzel)) { a.writeHead(403).end(); return; }
      fs.readFile(f, (e, d) => {
        if (e) { a.writeHead(404).end(); return; }
        a.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
        a.end(d);
      });
    });
    s.listen(0, '127.0.0.1', () => r({ s, adr: 'http://127.0.0.1:' + s.address().port + '/' }));
  });
}

/* ------------------------------------------------------------ Ereignisse */
let nr = 0;
const minVor = (m) => new Date(Date.now() - m * 60000).toISOString();
function k(min, e, opt) {
  nr++;
  const zeit = opt && opt.jetzt ? new Date(Date.now() + nr).toISOString() : minVor(min);
  const ev = Object.assign({ schema: 'agentarium.github-event.v1', id: 'AG-J2-' + nr, project_id: 'agentarium',
    run_id: 'AG-J2-R1', reporter: 'atlas', occurred_at: zeit, source_evidence: 'reported_checkpoint',
    source_tool_id: 'previews/AG-MON-JOURNAL-002' }, e);
  if (!ev.title) ev.title = ev.kind + ' ' + ev.task_id;
  return { id: 9940000000 + nr, created_at: zeit, user: { login: 'pahlborn', id: 277496791 },
           body: '<!-- AGENTARIUM_EVENT_V1 -->\n```json\n' + JSON.stringify(ev, null, 2) + '\n```' };
}
const P = 'AG-J2-MAIN';
const uebergabe = (m, t, an, x) => k(m, Object.assign({ task_id: t, kind: 'handoff', actor: 'atlas', recipient: an, parent_id: P }, x || {}));
const vergabe = (m, t, an, x) => k(m, Object.assign({ task_id: t, kind: 'assigned', actor: 'atlas', recipient: an, item_type: 'task', parent_id: P }, x || {}));
const abbruch = (m, t, wer, x) => k(m, Object.assign({ task_id: t, kind: 'aborted', actor: wer, reporter: wer, parent_id: P }, x || {}));
const annahme = (m, t, wer, x) => k(m, Object.assign({ task_id: t, kind: 'accepted', actor: wer, reporter: wer, parent_id: P }, x || {}));

/* Journal #2: die Vorgeschichte */
const J2 = [
  k(80, { task_id: P, kind: 'handoff', actor: 'peter', recipient: 'atlas', title: 'Peter gibt Atlas ' + P }),
  k(79, { task_id: P, kind: 'contribution', actor: 'atlas', recipient: 'peter', title: 'Atlas fragt Peter' }),
  uebergabe(70, 'AG-J2-T1', 'forge'), vergabe(70, 'AG-J2-T1', 'forge'),
  uebergabe(69, 'AG-J2-T2', 'argus'), vergabe(69, 'AG-J2-T2', 'argus'),
  uebergabe(68, 'AG-J2-T3', 'sentinel'), vergabe(68, 'AG-J2-T3', 'sentinel'),
  uebergabe(67, 'AG-J2-T4', 'scout'), vergabe(67, 'AG-J2-T4', 'scout'),
  uebergabe(66, 'AG-J2-T1', 'forge', { run_id: 'AG-J2-R2' }), vergabe(66, 'AG-J2-T1', 'forge', { run_id: 'AG-J2-R2' }),
  uebergabe(65, 'AG-J2-T6', 'cadence'),
  uebergabe(64, 'AG-J2-T7', 'archibald'),
  uebergabe(63, 'AG-J2-T8', 'forge', { parent_id: 'AG-J2-ANDERS' }), vergabe(63, 'AG-J2-T8', 'forge'),
  annahme(60, 'AG-J2-T3', 'argus'),           /* Pruefer nimmt an -> zu */
  annahme(59, 'AG-J2-T4', 'scout'),           /* Selbstannahme -> bleibt */
  abbruch(58, 'AG-J2-T6', 'atlas', { parent_id: P }),   /* Geber zieht zurueck */
  abbruch(57, 'AG-J2-T7', 'argus'),           /* Dritter -> bleibt */
  abbruch(56, 'AG-J2-T8', 'atlas')            /* Aufgabe zu, Elternbezug weicht ab -> bleibt */
];
/* Journal #147: der Abschluss von T1, zweimal (Wiederholung belebt nichts) */
const J147 = [ abbruch(20, 'AG-J2-T1', 'atlas'), abbruch(19, 'AG-J2-T1', 'atlas', { id: 'AG-J2-WIEDER' }) ];
const SOLL_GESCHICHTE = ['AG-J2-MAIN|peter', 'AG-J2-T1|forge|AG-J2-R2', 'AG-J2-T2|argus', 'AG-J2-T4|scout',
                         'AG-J2-T7|archibald', 'AG-J2-T8|forge'].sort();
const lageText = (liegend) => liegend.map(l => l.aufgabe + '|' + l.bei + (l.lauf && l.lauf !== 'AG-J2-R1' ? '|' + l.lauf : '')).sort().join(' ');

async function oeffnen(b, tisch, quellen, vp, angefragt) {
  const q = await b.newContext({ viewport: vp, hasTouch: true });
  const s = await q.newPage();
  const fehlerSeite = [];
  s.on('pageerror', e => fehlerSeite.push(String(e.message).slice(0, 120)));
  await s.route('**/projekte/verzeichnis.json', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(VERZEICHNIS) }));
  await s.route('**api.github.com/**', r => {
    const u = r.request().url();
    if (/\/actions\//.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: '{"workflow_runs":[]}' });
    const m = /issues\/(\d+)\/comments/.exec(u), pg = /[?&]page=(\d+)/.exec(u), n = pg ? +pg[1] : 1;
    if (angefragt) angefragt.push((m ? m[1] : '?') + ':' + n);
    const liste = (m && quellen[m[1]]) || [];
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(liste.slice((n - 1) * 100, n * 100)) });
  });
  await s.goto(tisch.adr + '?live=github', { waitUntil: 'load' });
  await s.waitForFunction(() => !!document.getElementById('agGhToken'), null, { timeout: 20000 });
  await s.fill('#agGhToken', 'AGMONJOURNAL002_Scheintoken_0123456789ab');
  await s.click('#agGhAn');
  await s.waitForFunction(() => window.__agGithub && window.__agGithub.stand().phase === 'verbunden', null, { timeout: 30000 });
  await s.evaluate(() => { const d = document.getElementById('agGhAuf'); if (d) d.open = false; });
  await s.waitForTimeout(800);
  return { q, s, fehlerSeite };
}
const stand = (s) => s.evaluate(() => {
  const st = window.__agStand();
  return { liegend: st.liegend.map(l => ({ aufgabe: l.aufgabe, bei: l.bei, lauf: l.lauf, ort: !!l.ort })),
           aufgaben: st.aufgaben.map(a => a.aufgabe + '|' + a.wer + '|' + a.zustand) };
});

(async () => {
  console.log('AG-MON-JOURNAL-002 — zwei Journale, Teilbälle mit dem Abschluss\n');
  let chromium = null;
  try { chromium = require('playwright').chromium; } catch (e) {}
  const br = chromiumPfad(chromium);
  if (br.grund) ungeprueft(br.grund);
  if (!fs.existsSync(path.join(WURZEL, 'index.html'))) ungeprueft('keine index.html in ' + WURZEL);
  const b = await chromium.launch({ executablePath: br.pfad, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const tisch = await tischen(REPO);
  /* Die Seite liegt wie auf GitHub Pages zwei Ebenen unter dem Repo, damit
     `../../journal/quellen.json` und das Verzeichnis gefunden werden. */
  const relativ = path.relative(REPO, WURZEL).split(path.sep).join('/');
  tisch.adr = tisch.adr + relativ + '/';
  const fehlerAlle = [];
  try {
    console.log('A — die Journalliste');
    const datei = JSON.parse(fs.readFileSync(path.join(REPO, 'journal/quellen.json'), 'utf8'));
    const issues = datei.quellen.map(x => x.issue);
    zeile('quellen.json: Schema', datei.schema, 'agentarium.journalquellen.v1');
    zeile('quellen.json: genau das letzte ist aktiv',
          datei.quellen.map(x => x.status === 'aktiv').join(','), issues.map((_, i) => i === issues.length - 1).join(','));
    const quelltext = fs.readFileSync(path.join(WURZEL, 'github-live.js'), 'utf8');
    const rf = /var JOURNALE_RUECKFALL = \[([0-9, ]*)\]/.exec(quelltext);
    zeile('Rückfall im Adapter deckt sich mit der Datei', rf ? rf[1].replace(/\s/g, '') : 'fehlt', issues.join(','));
    const angefragt = [];
    const quellen = { 2: J2.slice(), 147: J147.slice() };
    let o = await oeffnen(b, tisch, quellen, { width: 1194, height: 834 }, angefragt);
    const j = await o.s.evaluate(() => window.__agGithub.journale ? window.__agGithub.journale() : null);
    zeile('Adapter liest die Liste aus der Datei', j ? j.liste.join(',') : 'keine', issues.join(','));
    zeile('… und hat #2 gelesen', angefragt.some(a => a.startsWith('2:')), true);
    zeile('… und #147 gelesen', angefragt.some(a => a.startsWith('147:')), true);
    const nachher = angefragt.length;
    await o.s.waitForTimeout(5000);
    const nachfragen = angefragt.slice(nachher);
    zeile('nachgefragt wird nur beim aktiven Journal', nachfragen.length > 0 && nachfragen.every(a => a.startsWith('147:')), true);

    console.log('\nB — Geschichte über beide Journale');
    let st = await stand(o.s);
    console.log('        ' + lageText(st.liegend));
    zeile('T1: Vergabe in #2, Abbruch in #147 -> Teilball weg', st.liegend.some(l => l.aufgabe === 'AG-J2-T1' && l.lauf === 'AG-J2-R1'), false);
    zeile('T3: Annahme durch den Prüfer -> Teilball weg', st.liegend.some(l => l.aufgabe === 'AG-J2-T3'), false);
    zeile('T6: Geber zieht ohne Aufgabe zurück -> weg', st.liegend.some(l => l.aufgabe === 'AG-J2-T6'), false);
    zeile('Gegenproben bleiben (T2 offen, T4 Selbstannahme, T1 anderer Lauf, T7 Dritter, T8 Eltern, Peter)',
          lageText(st.liegend), SOLL_GESCHICHTE.join(' '));
    zeile('Aufgaben: T1 und T3 geschlossen, T2 offen',
          [st.aufgaben.some(a => a.startsWith('AG-J2-T1|')), st.aufgaben.some(a => a.startsWith('AG-J2-T3|')),
           st.aufgaben.some(a => a.startsWith('AG-J2-T2|argus'))].join(','), 'true,false,true');

    console.log('\nC — live im Folgejournal');
    quellen[147].push(uebergabe(0, 'AG-J2-L1', 'nova', { }), vergabe(0, 'AG-J2-L1', 'nova'));
    quellen[147].push(uebergabe(0, 'AG-J2-NEU', 'scout'));
    quellen[147].push(uebergabe(0, 'AG-J2-L2', 'springer'));
    await o.s.waitForFunction(() => window.__agStand().liegend.some(l => l.aufgabe === 'AG-J2-NEU' && !l.fliegt), null, { timeout: 30000 });
    await o.s.waitForTimeout(3000);
    st = await stand(o.s);
    zeile('neue Übergabe aus #147 liegt genau einmal', st.liegend.filter(l => l.aufgabe === 'AG-J2-NEU').length, 1);
    zeile('L1 liegt bei Nova', st.liegend.filter(l => l.aufgabe === 'AG-J2-L1' && l.bei === 'nova').length, 1);
    quellen[147].push(abbruch(0, 'AG-J2-L1', 'atlas'), abbruch(0, 'AG-J2-L2', 'atlas'));
    await o.s.waitForFunction(() => !window.__agStand().liegend.some(l => l.aufgabe === 'AG-J2-L1' || l.aufgabe === 'AG-J2-L2'), null, { timeout: 30000 }).catch(() => {});
    st = await stand(o.s);
    zeile('live: Abbruch der Teilaufgabe nimmt ihren Ball', st.liegend.some(l => l.aufgabe === 'AG-J2-L1'), false);
    zeile('live: Geber zieht ohne Aufgabe zurück', st.liegend.some(l => l.aufgabe === 'AG-J2-L2'), false);
    const liveLage = lageText(st.liegend);
    zeile('live: übrige Lage unverändert', liveLage, SOLL_GESCHICHTE.concat(['AG-J2-NEU|scout']).sort().join(' '));
    fehlerAlle.push(...o.fehlerSeite); await o.q.close();

    console.log('\nD — nach erneutem Verbinden');
    o = await oeffnen(b, tisch, quellen, { width: 1194, height: 834 });
    st = await stand(o.s);
    zeile('dieselbe Balllage, nichts doppelt, nichts wiederbelebt', lageText(st.liegend), liveLage);
    /* Livepruefung 2.12.2026: Trennen und Verbinden auf DERSELBEN Seite. Dort
       sind alle Ereignisse schon bekannt; F109 nahm sie nur in die Baelle,
       nicht in den Zustand, und T3 (allein durch Annahme geschlossen) lag
       wieder bei Sentinel. Eine neue Seite wie oben deckt das nicht ab. */
    await o.s.evaluate(() => { document.getElementById('agGhAuf').open = true; });
    await o.s.tap('#agGhAus');
    await o.s.fill('#agGhToken', 'AGMONJOURNAL002_Scheintoken_0123456789ab');
    await o.s.tap('#agGhAn');
    await o.s.waitForFunction(() => window.__agGithub.stand().verbunden, null, { timeout: 30000 });
    await o.s.waitForTimeout(800);
    st = await stand(o.s);
    zeile('dieselbe Seite, Trennen/Verbinden: dieselbe Balllage', lageText(st.liegend), liveLage);
    zeile('dieselbe Seite: T3 bleibt geschlossen, T2 offen',
          [st.liegend.some(l => l.aufgabe === 'AG-J2-T3'), st.aufgaben.some(a => a.startsWith('AG-J2-T2|argus'))].join(','), 'false,true');

    console.log('\nE — Archiv');
    await o.s.click('#agKopf'); await o.s.click('#agWas li[data-modus="archiv"]');
    await o.s.waitForFunction(() => window.__agGithub.stand().archiv.leiste, null, { timeout: 20000 });
    const tippen = (f) => o.s.evaluate((frac) => {
      const el = document.getElementById('agLeiste'), r = el.getBoundingClientRect();
      const opt = { bubbles: true, cancelable: true, pointerId: 9, pointerType: 'touch', isPrimary: true,
                    clientX: r.left + r.width * frac, clientY: r.top + r.height / 2 };
      el.dispatchEvent(new PointerEvent('pointerdown', opt)); el.dispatchEvent(new PointerEvent('pointerup', opt));
    }, f);
    await tippen(0.9999); await o.s.waitForTimeout(800);
    st = await stand(o.s);
    zeile('Sprung ans Archivende: dieselbe Lage', lageText(st.liegend), liveLage);
    await tippen(0.0001);
    await o.s.evaluate(() => { const r = document.getElementById('agSchnell'); r.value = '3'; r.dispatchEvent(new Event('input')); });
    await o.s.waitForFunction(() => { const a = window.__agGithub.stand().archiv; return a.gezeigt >= a.folge; }, null, { timeout: 120000 }).catch(() => {});
    await o.s.waitForTimeout(4000);
    st = await stand(o.s);
    zeile('ganzes Archiv abgespielt: dieselbe Lage', lageText(st.liegend.filter(l => !l.fliegt)), liveLage);
    fehlerAlle.push(...o.fehlerSeite); await o.q.close();

    console.log('\nF — iPad hoch und quer');
    for (const [name, vp] of [['quer', { width: 1194, height: 834 }], ['hoch', { width: 834, height: 1194 }]]) {
      o = await oeffnen(b, tisch, quellen, vp);
      st = await stand(o.s);
      zeile(name + ': alle Bälle haben einen Ort', st.liegend.filter(l => l.ort).length, st.liegend.length);
      const neu = await o.s.evaluate(() => window.__agStand().liegend.find(l => l.aufgabe === 'AG-J2-NEU'));
      const schild = neu && await o.s.evaluate((p) => { window.__agGithubBruecke.ballInfo(p[0], p[1]); return window.__agStand().ballInfo; }, neu.ort);
      zeile(name + ': Antippen zeigt das Schild der neuen Aufgabe', /AG-J2-NEU/.test(schild || ''), true);
      await o.s.screenshot({ path: path.join(AUFNAHMEN, 'journal-002-' + name + '.png') });
      fehlerAlle.push(...o.fehlerSeite); await o.q.close();
    }
    zeile('keine Seitenfehler', fehlerAlle.join(' | ') || 'keine', 'keine');
  } finally { await b.close(); tisch.s.close(); }
  console.log(fehler ? '\nABWEICHUNG in ' + fehler + ' Prüfung(en).' : '\nALLES WIE VEREINBART — keine Abweichung.');
  console.log('Synthetische Ereignisse, Chromium. Aufnahmen: ' + AUFNAHMEN);
  process.exit(fehler ? 1 : 0);
})().catch(e => { console.log('\nUNGEPRÜFT: ' + (e && e.stack || e)); process.exit(2); });
