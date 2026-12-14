/* AG-MON-RUHE-002/-003 — Ruhe mit den Vorfuehrungen des Mischpults.

   Aufruf:            node previews/AG-MON-RUHE-002/pruefen.js
   Eigener Browser:   AG_CHROMIUM=/pfad/zur/datei node previews/...
   Andere Kopie:      AG_ZIEL=pfad/relativ/zum/repo node previews/...
   Rueckgabe: 0 = bestanden, 1 = Abweichung, 2 = ungeprueft.

   PETER, 16.11.2026: "randomisierte effekte aus pult ... sofern wenig oder
   nichts los ist. die effekte sollen aber verblassen und nichts davon übrig
   bleiben." 17.11.2026: "es sind nicht die, die wir in pult haben, du hast
   neue erfunden die ich gar nicht mag ... bitte nehme welche aus pult".

     A  die Arten: die vier vom 31.10. und die Vorfuehrungen des Mischpults
        (`pult-…`), keine der in Fassung 107 nachgebauten; Sog und Umlauf
        nicht, weil das Feld hier ihre Wirkung nicht hat
     B  jede Vorfuehrung spielt die Geisterhand (Zeigerereignisse mit ihrer
        Kennung auf dem Feld), GENAU DIE vorgefuehrte Wirkung feuert im Feld
        (ihr Lebenszeichen in `PULS`, wie das Pult es anzeigt; bis 8 s nach
        dem Ende -- Funken springen, wenn ein Lichtpunkt vergeht), das Feld
        leuchtet sichtbar (mindestens 300 Punkte ueber dem Grund; Wurf und
        Umlauf sind vor allem Bewegung -- im Prueflauf kam der Wurf bei
        seltenen Bildern auf 436)
        und 20 s nach dem Ende ist nichts mehr da (hoechstens 1 % des
        Hoechststands, mindestens 300 Punkte Spielraum). Gemessen 17.11.:
        die Schleife, die kraeftigste, steht nach 10 s noch bei rund 8 %,
        nach 20 s bei 0.
     C  wenig los: arbeitet EINE Rolle, kommen Erscheinungen; arbeiten
        ZWEI, kommt keine
     D  die Geisterhand ist keine Hand: Sie holt die Knoepfe nicht hervor,
        und ein echter Finger beendet sie sofort
     E  keine Seitenfehler
     F  der wandernde Knoten (Peter 17.11.2026: "knoten, der von einer seite
        des bildschirms zur gegenüberliegenden läuft. randomisiert ... an
        unterschiedlichen"): viermal gezeigt beginnt er jeweils an einem
        Rand und endet am gegenueberliegenden, die Startpunkte sind
        verschieden, und 20 s danach ist nichts mehr da

   Gemessen werden leuchtende Feldpunkte (Namen und Schilder ausgeblendet)
   im ganzen Bild. GRENZEN: Chromium; ob es schoen und ruhig genug ist,
   entscheidet Peter am iPad.                                             */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');

const ZIEL = process.env.AG_ZIEL || 'pilot/github-live';
const WURZEL = path.resolve(__dirname, '..', '..', ...ZIEL.split('/'));

let fehler = 0;
function zeile(w, ist, soll) {
  const ok = ist === soll;
  if (!ok) fehler++;
  console.log('  ' + (ok ? 'ok  ' : 'FEHL') + '  ' + w.padEnd(58) +
              String(ist).slice(0, 40).padEnd(24) + (ok ? '' : '(erwartet ' + soll + ')'));
}
function ungeprueft(grund) { console.log('\nUNGEPRÜFT: ' + grund); process.exit(2); }
function ausfuehrbareDatei(p) {
  if (!p) return false;
  try { const s = fs.statSync(p); if (!s.isFile()) return false;
        fs.accessSync(p, fs.constants.X_OK); return true; } catch (e) { return false; }
}
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ungeprueft('playwright fehlt'); }
function browserPfad() {
  const g = process.env.AG_CHROMIUM;
  if (g) return ausfuehrbareDatei(g) ? { pfad: g }
    : { grund: 'AG_CHROMIUM zeigt nicht auf eine ausfuehrbare Datei: ' + g };
  let p = null;
  try { p = chromium.executablePath(); } catch (e) {
    return { grund: 'playwright meldet keinen Browserpfad: ' + e.message };
  }
  return ausfuehrbareDatei(p) ? { pfad: p }
    : { grund: 'von playwright gemeldete Datei fehlt oder ist nicht ausfuehrbar: ' + p };
}
const TYPEN = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
                '.json': 'application/json', '.png': 'image/png',
                '.webmanifest': 'application/manifest+json' };
function tischen(wurzel) {
  return new Promise(r => {
    const s = http.createServer((q, a) => {
      const rein = decodeURIComponent(q.url.split('?')[0]);
      const f = path.join(wurzel, rein === '/' ? 'index.html' : rein);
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

const VERZEICHNIS = {
  schema: 'agentarium.projektverzeichnis.v1', gepflegt_von: 'atlas',
  projekte: [{ id: 'agentarium', kuerzel: 'AG', name: 'Agentarium', repo: 'pahlborn/agentarium' }]
};
let nr = 0;
function kommentar(min, ereignis) {
  nr++;
  const zeit = new Date(Date.now() - min * 60000 + nr).toISOString();
  const e = Object.assign({
    schema: 'agentarium.github-event.v1', id: 'AG-RUHE-EREIGNIS-' + nr,
    project_id: 'agentarium', run_id: 'AG-RUHE-L1', occurred_at: zeit, reporter: 'atlas',
    source_evidence: 'reported_checkpoint', source_tool_id: 'previews/AG-MON-RUHE-002'
  }, ereignis);
  return { id: 9998000000 + nr, created_at: zeit, user: { login: 'pahlborn', id: 277496791 },
           body: '<!-- AGENTARIUM_EVENT_V1 -->\n```json\n' + JSON.stringify(e, null, 2) +
                 '\n```\nProbe aus AG-MON-RUHE-002, kein echter Auftrag.' };
}

async function oeffnen(b, tisch, liste) {
  const q = await b.newContext({ viewport: { width: 1194, height: 834 } });
  const s = await q.newPage();
  const seitenFehler = [];
  s.on('pageerror', e => seitenFehler.push(String(e.message).slice(0, 110)));
  await s.route('**/projekte/verzeichnis.json', r => r.fulfill({
    status: 200, contentType: 'application/json', body: JSON.stringify(VERZEICHNIS) }));
  await s.route('**api.github.com/**', r => r.fulfill({
    status: 200, contentType: 'application/json',
    body: JSON.stringify(r.request().url().includes('/actions/') ? { workflow_runs: [] } : liste) }));
  await s.goto(tisch.adr + '?live=github', { waitUntil: 'load' });
  await s.waitForFunction(() => !!document.getElementById('agGhToken'), null, { timeout: 20000 });
  await s.fill('#agGhToken', 'AGMONRUHE002_Scheintoken_0123456789abcd');
  await s.click('#agGhAn');
  await s.waitForFunction(() => window.__agGithub && window.__agGithub.stand().phase === 'verbunden',
                          null, { timeout: 30000 });
  await s.evaluate(() => { const d = document.getElementById('agGhAuf'); if (d) d.open = false; });
  return { q, s, seitenFehler };
}
/* Leuchtende Feldpunkte im ganzen Bild, nur das Feld. */
async function leuchtend(s, rechner) {
  const st = await s.addStyleTag({ content: 'body *:not(#feld){visibility:hidden !important}' });
  const roh = await s.screenshot();
  await st.evaluate(e => e.remove());
  return rechner.evaluate(async (u) => {
    const i = new Image(); await new Promise(r => { i.onload = r; i.src = u; });
    const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
    const g = c.getContext('2d'); g.drawImage(i, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data; let m = 0;
    for (let k = 0; k < d.length; k += 4) if (Math.max(d[k], d[k + 1], d[k + 2]) > 40) m++;
    return m;
  }, 'data:image/png;base64,' + roh.toString('base64'));
}
const ALT = ['komet', 'wirbel', 'knoten', 'korn'];
const NACHGEBAUT = ['stroemung', 'schleife', 'sog', 'stoss', 'stimmen', 'strang'];

(async () => {
  console.log('AG-MON-RUHE-002/-003 — Ruhe mit den Vorführungen des Mischpults\n');
  if (!fs.existsSync(path.join(WURZEL, 'index.html'))) ungeprueft('keine index.html in ' + WURZEL);
  const bp = browserPfad();
  if (!bp.pfad) ungeprueft(bp.grund);
  const tisch = await tischen(WURZEL);
  const b = await chromium.launch({ executablePath: bp.pfad, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const fehlerAlle = [];
  try {
    const rechner = await (await b.newContext()).newPage();
    console.log('A — die Arten');
    let o = await oeffnen(b, tisch, []);
    await o.s.bringToFront();
    const arten = await o.s.evaluate(() => (window.__agRuhe && window.__agRuhe.arten) || []);
    const pult = arten.filter(a => a.indexOf('pult-') === 0);
    console.log('        ' + arten.join(', '));
    zeile('die vier vom 31.10. sind da', ALT.every(a => arten.indexOf(a) >= 0), true);
    zeile('Vorführungen des Mischpults (mind. 11)', pult.length >= 11, true);
    zeile('ohne Sog und Umlauf', pult.indexOf('pult-sog') < 0 && pult.indexOf('pult-umlauf') < 0, true);
    zeile('keine der nachgebauten aus Fassung 107', NACHGEBAUT.some(a => arten.indexOf(a) >= 0), false);

    console.log('\nB — jede Vorführung: Geisterhand, deutliche Antwort, nichts bleibt');
    /* Erscheinungen laufen erst nach 12 s Ruhe; die erste von selbst
       abwarten, bis sie vorbei und verklungen ist (sonst faellt sie in die
       Messung). Danach haelt `__agRuhe.still()` jede Erscheinung von selbst
       fern; `zeigen` spielt die gewuenschte sofort. Erster Lauf ohne das:
       Kurz vor einer Vorfuehrung begann eine von selbst und verfaelschte
       den Grund (bis 19 000 Punkte). */
    await o.s.evaluate(() => {
      window.__geistZeiger = 0;
      document.getElementById('feld').addEventListener('pointermove', e => {
        if (e.pointerId === window.__agGeistId) window.__geistZeiger++; }, true);
    });
    await o.s.waitForFunction(() => window.__agStand().leerlaufAnzahl > 0, null, { timeout: 40000 });
    await o.s.waitForFunction(() => !window.__agStand().leerlauf, null, { timeout: 40000 });
    await o.s.evaluate(() => window.__agRuhe.still());
    await o.s.waitForTimeout(10000);
    for (const art of pult) {
      /* 14.12., lokaler Volllauf: Vor pult-strang stand der Grund bei
         22 474, obwohl `still()` schon galt -- eine Erscheinung, die vor
         `still()` begonnen hatte, klang noch nach, und der Ausschlag ging
         darin unter. Darum vor jeder Vorfuehrung warten, bis das Feld
         wirklich ruhig ist (hoechstens 15 s); der Grund bleibt gemessen. */
      let grund = await leuchtend(o.s, rechner);
      for (const tR = Date.now(); grund > 300 && Date.now() - tR < 15000;) {
        await o.s.waitForTimeout(500); grund = await leuchtend(o.s, rechner);
      }
      await o.s.evaluate(() => { window.__geistZeiger = 0; window.__t0 = performance.now(); });
      const ok = await o.s.evaluate((a) => !!window.__agRuhe.zeigen(a), art);
      let hoch = 0; const t0 = Date.now();
      while (await o.s.evaluate(() => !!window.__agStand().leerlauf) && Date.now() - t0 < 25000) {
        hoch = Math.max(hoch, await leuchtend(o.s, rechner));
        await o.s.waitForTimeout(250);
      }
      const zeiger = await o.s.evaluate(() => window.__geistZeiger);
      await o.s.evaluate(() => window.__agRuhe.still());
      /* Funken springen erst, wenn ein Lichtpunkt vergeht -- unter Last bis
         ueber 3 s nach dem Ende (lokaler Volllauf 2.12.). Bis zu 8 s warten. */
      const wirkung = art.slice(5); let t1 = Date.now();
      const pulsDa = () => o.s.waitForFunction((k) => !!(window.PULS && window.PULS[k] > window.__t0),
        wirkung, { timeout: 8000 }).then(() => true, () => false);
      let feuert = await pulsDa(), versuche = 1;
      /* 2.12.2026, Rerun auf main rot: "funken" ist ZUFALL MIT ABSICHT. Nur
         etwa jedes zwoelfte Korn ist gross, und ein grosses zerspringt beim
         Verloeschen mit 34 % -- der Startwert wechselt bei jedem Laden. Ein
         einzelner Durchlauf ohne Funken ist also erlaubt; drei hintereinander
         ohne sind es nicht (geschaetzt unter 1 zu 1.000). Gleiches Mass fuer
         jede Wirkung, damit keine eine Sonderregel bekommt. */
      while (!feuert && versuche < 3) {
        versuche++;
        await o.s.evaluate((a) => window.__agRuhe.zeigen(a), art);
        const t2 = Date.now();
        while (await o.s.evaluate(() => !!window.__agStand().leerlauf) && Date.now() - t2 < 25000)
          await o.s.waitForTimeout(250);
        await o.s.evaluate(() => window.__agRuhe.still());
        t1 = Date.now();   /* die 20 s zaehlen ab dem Ende des letzten Durchlaufs */
        feuert = await pulsDa();
      }
      if (versuche > 1) console.log('        ' + art + ': Wirkung erst im ' + versuche + '. Durchlauf' + (feuert ? '' : ' — auch dann nicht'));
      await o.s.evaluate(() => window.__agRuhe.still());
      await o.s.waitForTimeout(Math.max(0, 20000 - (Date.now() - t1)));   /* zusammen 20 s nach dem Ende */
      const rest = await leuchtend(o.s, rechner);
      const auf = hoch - grund;
      console.log('        ' + art.padEnd(16) + ' Hand ' + zeiger + ' Züge · Grund ' + grund + ' · höchstens ' + hoch +
                  ' · 20 s nach dem Ende ' + rest);
      zeile(art + ': Geisterhand spielt', ok && zeiger > 5, true);
      zeile(art + ': Wirkung „' + wirkung + '" feuert im Feld', feuert, true);
      zeile(art + ': Feld leuchtet sichtbar (≥ 300)', auf >= 300, true);
      zeile(art + ': nach 20 s nichts mehr', rest <= Math.max(300, hoch * 0.01), true);
    }

    console.log('\nF — der wandernde Knoten');
    await o.s.evaluate(() => {
      const F = window.__feld, alt = F.knoten; window.__lk = null;
      F.knoten = function (x, y) { if (window.__lk) window.__lk.push([x, y]); return alt.apply(this, arguments); };
    });
    const wege = [];
    const groesse = await o.s.evaluate(() => [innerWidth, innerHeight]);
    for (let k = 0; k < 4; k++) {
      await o.s.evaluate(() => { window.__lk = []; window.__agRuhe.zeigen('knoten'); });
      await o.s.waitForFunction(() => !window.__agStand().leerlauf, null, { timeout: 15000 });
      const p = await o.s.evaluate(() => { const z = window.__lk; window.__lk = null; return z; });
      await o.s.evaluate(() => window.__agRuhe.still());
      if (p.length > 2) wege.push([p[0], p[p.length - 1], p.length]);
    }
    const [BW, BH] = groesse, nahe = 60;
    const amRand = ([x, y]) => x < nahe ? 'l' : x > BW - nahe ? 'r' : y < nahe ? 'o' : y > BH - nahe ? 'u' : '-';
    const gegen = { l: 'r', r: 'l', o: 'u', u: 'o' };
    wege.forEach(([a, e, n]) => console.log('        von ' + a.map(Math.round) + ' (' + amRand(a) + ') nach ' +
      e.map(Math.round) + ' (' + amRand(e) + '), ' + n + ' Schritte'));
    zeile('F  viermal gelaufen', wege.length, 4);
    zeile('F  jeweils von einem Rand zum gegenüberliegenden',
          wege.every(([a, e]) => amRand(a) !== '-' && gegen[amRand(a)] === amRand(e)), true);
    zeile('F  verschiedene Startpunkte',
          new Set(wege.map(([a]) => Math.round(a[0] / 40) + ',' + Math.round(a[1] / 40))).size >= 3, true);
    await o.s.waitForTimeout(20000);
    zeile('F  20 s danach ist nichts mehr da (≤ 300)', (await leuchtend(o.s, rechner)) <= 300, true);

    console.log('\nD — die Geisterhand ist keine Hand');
    await o.s.evaluate(() => window.__agRuhe.zeigen('pult-tempo'));
    await o.s.waitForTimeout(1200);
    zeile('Knöpfe bleiben leise, während sie spielt',
          await o.s.evaluate(() => document.getElementById('agTasten').classList.contains('leise')), true);
    await o.s.mouse.move(597, 300); await o.s.mouse.down(); await o.s.mouse.up();
    await o.s.waitForTimeout(150);
    const nach = await o.s.evaluate(() => { const z = window.__geistZeiger; return new Promise(r =>
      setTimeout(() => r({ leer: !window.__agStand().leerlauf, weiter: window.__geistZeiger - z }), 600)); });
    zeile('ein echter Finger beendet sie sofort', nach.leer && nach.weiter === 0, true);
    fehlerAlle.push(...o.seitenFehler); await o.q.close();

    console.log('\nC — wenig los');
    const arbeit = (wer) => [
      kommentar(5, { task_id: 'AG-RUHE-' + wer, kind: 'assigned', actor: 'atlas', recipient: wer,
                     item_type: 'task', title: 'Atlas vergibt an ' + wer + '.' }),
      kommentar(4.5, { task_id: 'AG-RUHE-' + wer, kind: 'started', actor: wer, reporter: wer,
                       title: wer + ' beginnt.' })];
    for (const [wer, soll] of [[['forge'], true], [['forge', 'argus'], false]]) {
      o = await oeffnen(b, tisch, [].concat(...wer.map(arbeit)));
      await o.s.bringToFront();
      const arbeitend = await o.s.evaluate(() => (window.__agStand().aufgaben || [])
        .filter(a => a.zustand === 'begonnen').length);
      await o.s.waitForTimeout(16000);
      const n = await o.s.evaluate(() => window.__agStand().leerlaufAnzahl);
      zeile(wer.length + ' arbeitend (' + wer.join('+') + ')', arbeitend, wer.length);
      zeile(wer.length + ' arbeitend: Erscheinungen kommen', n > 0, soll);
      fehlerAlle.push(...o.seitenFehler); await o.q.close();
    }
    zeile('E  keine Seitenfehler', fehlerAlle.join(' | ') || 'keine', 'keine');
  } finally { await b.close(); tisch.s.close(); }
  console.log(fehler ? '\nABWEICHUNG: ' + fehler : '\nALLES WIE VEREINBART — keine Abweichung.');
  console.log('Chromium. Ob es schön und ruhig genug ist, entscheidet Peter am iPad.');
  process.exit(fehler ? 1 : 0);
})().catch(e => { console.log('UNGEPRÜFT: ' + e.stack); process.exit(2); });
