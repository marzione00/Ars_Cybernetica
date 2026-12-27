/* SistemiLab · sfondo «alveare», © 2026 Marzio De Corato e Danilo Bruschi, CC BY-NC-SA 4.0.
   Copiato da https://github.com/marzione00/Archittetura_PUB_ (sl/js/sfondo.js), come in Ars Programmandi, con i colori di questo sito.
   Reticolo esagonale percorso da onde di attivazione, disegnato su una tela fissa dietro i contenuti.
   Sul reticolo cresce un micelio, aggiunto qui: pochi fili nella prima parte del libro, molti nella terza. Il numero
   della parte è scritto dalla pagina nell'attributo data-parte di questo script.
   È attivo soltanto alle larghezze da scrivania. Non conserva dati e non effettua richieste di rete.
   Con la preferenza di sistema per il movimento ridotto, e durante le verifiche automatiche, mostra un fotogramma fermo. */
(() => {
  'use strict';
  const LARGHEZZA_MINIMA = 900; // pixel: al di sotto lo sfondo è assente (la stessa soglia compare in home.css)
  const FORZA = 1; // intensità del disegno: 0.6 tenue, 1 media, 1.6 marcata
  const PERIODO = 3.4; // secondi fra due onde successive
  const PASSO_MS = 40; // intervallo minimo fra due fotogrammi
  const MENTA = '108,245,166';
  const AMBRA = '242,182,72';
  const parte = Number((document.currentScript && document.currentScript.dataset.parte) || 2);
  const SPORE = [3, 5, 8][parte - 1] || 5; // da quanti nodi parte il micelio
  const LUNGHEZZA = [9, 15, 24][parte - 1] || 15; // celle che un filo attraversa
  const CRESCITA = 1.6; // celle al secondo

  if (!window.matchMedia || !window.requestAnimationFrame) return;
  const tela = document.createElement('canvas');
  const c = tela.getContext && tela.getContext('2d');
  if (!c) return;
  tela.id = 'sfondo';
  tela.setAttribute('aria-hidden', 'true');
  const velo = document.createElement('div');
  velo.id = 'sfondo-velo';
  velo.setAttribute('aria-hidden', 'true');

  const largo = window.matchMedia('(min-width: ' + LARGHEZZA_MINIMA + 'px)');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fermo = () => navigator.webdriver === true || quieto.matches;
  const ascolta = (m, f) => {
    if (m.addEventListener) m.addEventListener('change', f);
    else if (m.addListener) m.addListener(f);
  };

  let W = 0;
  let H = 0;
  const raggio = 30;
  let celle = [];
  let montato = false;
  let giro = 0;
  let ultimo = 0;
  let attesa = 0;
  let tempo = 7.3;

  const col = (rgb, a) => 'rgba(' + rgb + ',' + Math.max(0, Math.min(1, a * FORZA)).toFixed(3) + ')';
  const caso = seme => {
    let s = (seme * 2654435761) >>> 0;
    return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  };
  const h2 = (a, b) => {
    let x = (a * 73856093) ^ (b * 19349663);
    x = (x ^ (x >>> 13)) * 1274126177;
    return (x ^ (x >>> 16)) >>> 0;
  };
  const esagono = (x, y, k) => {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * k, y + Math.sin(a) * k);
    }
    c.closePath();
  };

  // Il micelio: da ogni spora partono alcuni fili, che passano da un esagono a uno vicino mantenendo all'incirca la
  // direzione, e ogni tanto si dividono. Un filo è un elenco di punti con il momento nel quale li raggiunge.
  let fili = [];
  const semina = () => {
    const R = caso(97 + parte);
    const hh = raggio * Math.sqrt(3);
    fili = [];
    const tende = (x, y, verso, da, celle, rami) => {
      const punti = [[x, y]];
      let direzione = verso;
      for (let i = 1; i <= celle; i++) {
        direzione += (R() - 0.5) * 1.1;
        const passo = Math.round((direzione - Math.PI / 6) / (Math.PI / 3)) * (Math.PI / 3) + Math.PI / 6;
        x += Math.cos(passo) * hh + (R() - 0.5) * 7;
        y += Math.sin(passo) * hh + (R() - 0.5) * 7;
        punti.push([x, y]);
        if (rami > 0 && i > 2 && R() < 0.22) {
          tende(x, y, direzione + (R() < 0.5 ? 1 : -1), da + i, Math.ceil((celle - i) * 0.8), rami - 1);
          rami--;
        }
      }
      fili.push({ punti, da });
    };
    for (let i = 0; i < SPORE; i++) {
      // Le spore stanno ai lati, dove il testo non le copre.
      const lato = i % 2 ? 0.86 + 0.14 * R() : 0.14 * R();
      const alto = (i + R()) / SPORE;
      for (let k = 0; k < 3; k++) tende(lato * W, alto * H, R() * 6.3, 2 * i, LUNGHEZZA, 2);
    }
  };
  /** Un filo fino al punto raggiunto, come curva che passa per i punti di mezzo. */
  const traccia = (punti, fino) => {
    const n = Math.min(punti.length - 1, Math.floor(fino));
    if (n < 1) return;
    c.moveTo(punti[0][0], punti[0][1]);
    for (let i = 1; i < n; i++)
      c.quadraticCurveTo(
        punti[i][0],
        punti[i][1],
        (punti[i][0] + punti[i + 1][0]) / 2,
        (punti[i][1] + punti[i + 1][1]) / 2,
      );
    c.lineTo(punti[n][0], punti[n][1]);
  };
  const micelio = () => {
    const cresciuto = fermo() ? 1e3 : (tempo - 7.3) * CRESCITA;
    c.lineCap = 'round';
    c.lineWidth = 1.1;
    c.beginPath();
    fili.forEach(f => traccia(f.punti, cresciuto - f.da));
    c.strokeStyle = col(MENTA, 0.13 + 0.03 * parte);
    c.stroke();
    // Gli scambi: un punto chiaro percorre ogni filo già cresciuto.
    c.fillStyle = col(AMBRA, 0.55);
    fili.forEach((f, i) => {
      const lungo = f.punti.length - 1;
      if (cresciuto - f.da < lungo || i % (4 - parte)) return;
      const dove = (tempo * 1.4 + i * 5.3) % (lungo + 6);
      if (dove >= lungo) return;
      const k = Math.floor(dove);
      const u = dove - k;
      const x = f.punti[k][0] * (1 - u) + f.punti[k + 1][0] * u;
      const y = f.punti[k][1] * (1 - u) + f.punti[k + 1][1] * u;
      c.beginPath();
      c.arc(x, y, 1.9, 0, 6.3);
      c.fill();
    });
  };

  // Le celle sono fissate dalla misura della finestra; una su tredici, scelta in modo deterministico, è un nodo.
  const prepara = () => {
    celle = [];
    const hh = raggio * Math.sqrt(3);
    for (let q = -1; q * raggio * 1.5 < W + raggio; q++)
      for (let s = -1; s * hh < H + hh; s++)
        celle.push({
          x: q * raggio * 1.5,
          y: s * hh + (q & 1 ? hh / 2 : 0),
          nodo: h2(q + 50, s + 50) % 13 === 0,
          b: 0,
          rgb: MENTA,
        });
    semina();
  };

  const disegna = () => {
    // Tre onde al più: ciascuna nasce in un punto, si allarga a 150 px al secondo e si attenua.
    const onde = [];
    const n0 = Math.floor(tempo / PERIODO);
    for (let m = n0 - 2; m <= n0; m++) {
      const R = caso(m + 500);
      onde.push({
        x: R() * W,
        y: R() * H,
        eta: tempo - m * PERIODO,
        rgb: ((m % 3) + 3) % 3 === 0 ? AMBRA : MENTA,
      });
    }
    const vive = [];
    celle.forEach(e => {
      let b = 0;
      let rgb = MENTA;
      onde.forEach(o => {
        if (o.eta < 0) return;
        const d = Math.hypot(e.x - o.x, e.y - o.y);
        const v = Math.exp(-Math.pow((d - o.eta * 150) / 34, 2)) * Math.exp(-o.eta / 3.2);
        if (v > b) {
          b = v;
          rgb = o.rgb;
        }
      });
      e.b = b;
      e.rgb = rgb;
      if (b > 0.004) vive.push(e);
    });
    c.lineWidth = 1;
    // Celle a riposo: un solo tracciato per i contorni e uno per i nodi.
    c.beginPath();
    celle.forEach(e => {
      if (e.b <= 0.004) esagono(e.x, e.y, raggio - 2);
    });
    c.strokeStyle = col(MENTA, 0.06);
    c.stroke();
    c.beginPath();
    celle.forEach(e => {
      if (e.nodo && e.b <= 0.004) esagono(e.x, e.y, raggio * 0.42);
    });
    c.strokeStyle = col(MENTA, 0.2);
    c.stroke();
    c.fillStyle = col(MENTA, 0.1);
    celle.forEach(e => {
      if (e.nodo && e.b <= 0.004) c.fillRect(e.x - 2, e.y - 2, 4, 4);
    });
    // Celle raggiunte da un'onda.
    vive.forEach(e => {
      const acceso = e.b > 0.03;
      const tinta = acceso ? e.rgb : MENTA;
      c.beginPath();
      esagono(e.x, e.y, raggio - 2);
      if (acceso) {
        c.fillStyle = col(e.rgb, e.b * 0.2);
        c.fill();
      }
      c.strokeStyle = col(tinta, 0.06 + e.b * 0.55);
      c.stroke();
      if (e.nodo) {
        c.beginPath();
        esagono(e.x, e.y, raggio * 0.42);
        c.strokeStyle = col(tinta, 0.2 + e.b * 0.7);
        c.stroke();
        c.fillStyle = col(tinta, 0.1 + e.b * 0.5);
        c.fillRect(e.x - 2, e.y - 2, 4, 4);
      }
    });
    micelio();
  };

  const quadro = () => {
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, tela.width, tela.height);
    c.setTransform(d, 0, 0, d, 0, 0);
    disegna();
  };
  const misura = () => {
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    tela.width = Math.round(W * d);
    tela.height = Math.round(H * d);
    prepara();
    quadro();
  };
  const passo = ora => {
    giro = requestAnimationFrame(passo);
    if (ora - ultimo < PASSO_MS) return;
    tempo += Math.min(0.1, (ora - ultimo) / 1000);
    ultimo = ora;
    quadro();
  };
  const arresta = () => {
    if (giro) cancelAnimationFrame(giro);
    giro = 0;
  };
  const avvia = () => {
    if (giro || !montato || !largo.matches || document.hidden || fermo()) return;
    ultimo = performance.now();
    giro = requestAnimationFrame(passo);
  };
  const aggiorna = () => {
    if (!largo.matches) {
      arresta();
      return;
    }
    if (!montato) {
      document.body.insertBefore(velo, document.body.firstChild);
      document.body.insertBefore(tela, velo);
      montato = true;
    }
    misura();
    avvia();
  };

  ascolta(largo, aggiorna);
  ascolta(quieto, () => {
    arresta();
    if (montato && largo.matches) quadro();
    avvia();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) arresta();
    else avvia();
  });
  window.addEventListener('resize', () => {
    clearTimeout(attesa);
    attesa = setTimeout(() => {
      if (montato && largo.matches) misura();
    }, 120);
  });
  if (document.body) aggiorna();
  else document.addEventListener('DOMContentLoaded', aggiorna);
})();
