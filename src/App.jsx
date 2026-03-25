import { useState, useEffect } from "react";

/* ══════════════════════════════════════════════════════════
   DONNÉES — Source : FDJ officiel + LotoIA.fr
   Période : 4 nov. 2019 → 23 mars 2026 · 987 tirages
   sorties    : total depuis nov. 2019
   sorties50  : sorties sur les 50 derniers tirages
   ecart      : nb de tirages depuis la dernière sortie
   ecartMoyen : écart moyen théorique propre au numéro
   ══════════════════════════════════════════════════════════ */
const STATS_NUMEROS = {
   1:{sorties:101,sorties50:3, ecart:20,ecartMoyen:9.8},
   2:{sorties: 89,sorties50:5, ecart:19,ecartMoyen:11.1},
   3:{sorties:124,sorties50:3, ecart: 0,ecartMoyen:8.0},
   4:{sorties: 97,sorties50:4, ecart:12,ecartMoyen:10.2},
   5:{sorties:103,sorties50:7, ecart: 1,ecartMoyen:9.6},
   6:{sorties: 96,sorties50:1, ecart:35,ecartMoyen:10.3},
   7:{sorties:128,sorties50:4, ecart:21,ecartMoyen:7.7},
   8:{sorties: 95,sorties50:4, ecart:10,ecartMoyen:10.4},
   9:{sorties:101,sorties50:8, ecart: 0,ecartMoyen:9.9},
  10:{sorties: 98,sorties50:8, ecart: 2,ecartMoyen:10.1},
  11:{sorties: 99,sorties50:6, ecart: 6,ecartMoyen:10.0},
  12:{sorties:115,sorties50:6, ecart: 4,ecartMoyen:8.6},
  13:{sorties:110,sorties50:6, ecart:27,ecartMoyen:9.0},
  14:{sorties: 87,sorties50:9, ecart: 1,ecartMoyen:11.3},
  15:{sorties: 91,sorties50:3, ecart:11,ecartMoyen:10.8},
  16:{sorties:104,sorties50:10,ecart: 3,ecartMoyen:9.5},
  17:{sorties: 98,sorties50:7, ecart: 3,ecartMoyen:10.1},
  18:{sorties: 83,sorties50:5, ecart: 4,ecartMoyen:11.9},
  19:{sorties:118,sorties50:2, ecart: 8,ecartMoyen:8.4},
  20:{sorties:101,sorties50:6, ecart: 8,ecartMoyen:9.8},
  21:{sorties: 97,sorties50:4, ecart: 6,ecartMoyen:10.2},
  22:{sorties:106,sorties50:6, ecart: 2,ecartMoyen:9.3},
  23:{sorties:121,sorties50:4, ecart: 2,ecartMoyen:8.1},
  24:{sorties:102,sorties50:7, ecart: 5,ecartMoyen:9.7},
  25:{sorties: 96,sorties50:7, ecart: 1,ecartMoyen:10.3},
  26:{sorties:117,sorties50:4, ecart:10,ecartMoyen:8.4},
  27:{sorties:101,sorties50:2, ecart:15,ecartMoyen:9.8},
  28:{sorties: 86,sorties50:4, ecart:24,ecartMoyen:11.5},
  29:{sorties:103,sorties50:5, ecart:11,ecartMoyen:9.6},
  30:{sorties: 91,sorties50:8, ecart: 0,ecartMoyen:11.0},
  31:{sorties:105,sorties50:5, ecart: 1,ecartMoyen:9.4},
  32:{sorties: 98,sorties50:5, ecart:12,ecartMoyen:10.1},
  33:{sorties: 97,sorties50:6, ecart:15,ecartMoyen:10.2},
  34:{sorties:125,sorties50:6, ecart: 8,ecartMoyen:7.9},
  35:{sorties:101,sorties50:6, ecart: 5,ecartMoyen:9.8},
  36:{sorties:103,sorties50:6, ecart:13,ecartMoyen:9.6},
  37:{sorties: 85,sorties50:3, ecart: 8,ecartMoyen:11.6},
  38:{sorties:100,sorties50:4, ecart: 0,ecartMoyen:10.0},
  39:{sorties: 92,sorties50:5, ecart:16,ecartMoyen:10.7},
  40:{sorties:101,sorties50:7, ecart: 3,ecartMoyen:9.8},
  41:{sorties:114,sorties50:6, ecart:11,ecartMoyen:8.6},
  42:{sorties: 89,sorties50:8, ecart: 0,ecartMoyen:11.2},
  43:{sorties: 96,sorties50:3, ecart:35,ecartMoyen:10.3},
  44:{sorties:119,sorties50:4, ecart:12,ecartMoyen:8.3},
  45:{sorties: 99,sorties50:3, ecart:26,ecartMoyen:10.0},
  46:{sorties: 82,sorties50:3, ecart: 2,ecartMoyen:12.0},
  47:{sorties: 96,sorties50:5, ecart: 7,ecartMoyen:10.3},
  48:{sorties: 94,sorties50:2, ecart: 3,ecartMoyen:10.5},
  49:{sorties:116,sorties50:7, ecart: 3,ecartMoyen:8.5},
};

const STATS_CHANCE = {
   1:{sorties:101,sorties50:5,ecart: 3},
   2:{sorties:112,sorties50:4,ecart: 9},
   3:{sorties: 96,sorties50:9,ecart: 2},
   4:{sorties: 99,sorties50:8,ecart: 0},
   5:{sorties:105,sorties50:3,ecart: 6},
   6:{sorties: 88,sorties50:6,ecart:12},
   7:{sorties:103,sorties50:2,ecart:15},
   8:{sorties: 93,sorties50:4,ecart: 5},
   9:{sorties:108,sorties50:5,ecart: 7},
  10:{sorties: 98,sorties50:4,ecart:10},
};

/* ══════════════════════════════════════════════════════════
   CONSTANTES & PRÉCALCULS
   ══════════════════════════════════════════════════════════ */
const TOTAL     = 987;
const FREQ_THEO = (TOTAL * 5) / 49;  // ~100.6 sorties théoriques par numéro
const FREQ_50   = (50 * 5) / 49;     // ~5.1 sorties théoriques sur 50 tirages

const sortiesValues = Object.values(STATS_NUMEROS).map(v => v.sorties);
const maxS = Math.max(...sortiesValues);
const minS = Math.min(...sortiesValues);

const ALL_NUMS = Array.from({ length: 49 }, (_, i) => i + 1);

/* ══════════════════════════════════════════════════════════
   ALGORITHME — SCORE COMPOSITE (0–100)
   Fréquence globale  40% · Tendance récente 35% · Écart actuel 25%
   ══════════════════════════════════════════════════════════ */
function computeScore({ sorties, sorties50, ecart, ecartMoyen }) {
  const freqScore     = sorties / maxS;
  const tendanceScore = Math.min(sorties50 / (FREQ_50 * 2), 1);
  const ecartScore    = Math.min((ecart / ecartMoyen) / 3, 1);
  return Math.round((freqScore * 0.40 + tendanceScore * 0.35 + ecartScore * 0.25) * 100);
}

/** Score composite pour les numéros 1–49 (précalculé au chargement) */
const SCORES = Object.fromEntries(
  Object.entries(STATS_NUMEROS).map(([n, d]) => [+n, computeScore(d)])
);

/** Score d'un numéro Chance */
const computeChanceScore = (n) => {
  const d = STATS_CHANCE[n];
  return Math.round(((d.sorties / 112) * 0.6 + (d.sorties50 / 9) * 0.4) * 100);
};

/* ══════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════ */
function getHeat(sorties) {
  const ratio = sorties / FREQ_THEO;
  return ratio > 1.1 ? "hot" : ratio < 0.9 ? "cold" : "neutral";
}

function getEcartLabel(e) {
  if (e <= 5)  return { label:"Récent",    color:"#16a34a", bg:"#f0fdf4", bd:"#bbf7d0" };
  if (e <= 15) return { label:"Normal",    color:"#92400e", bg:"#fffbeb", bd:"#fde68a" };
  return         { label:"En retard", color:"#c0392b", bg:"#fff0f0", bd:"#f5c6c6" };
}

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("fr-FR", { day:"2-digit", month:"short" })
    + " à " + d.toLocaleTimeString("fr-FR", { hour:"2-digit", minute:"2-digit" });
}

/** Calcule la couleur d'une cellule heatmap selon un ratio normalisé t ∈ [0,1] */
function heatmapRGB(t, dark) {
  const r = dark ? Math.round(30 + t * 200) : Math.round(219 + t * 36);
  const g = dark ? Math.round(30 + t * 20)  : Math.round(234 - t * 122);
  const b = dark ? Math.round(200 - t * 170): Math.round(254 - t * 172);
  const textC = dark
    ? (t > .6 ? "#fca5a5" : t < .3 ? "#93c5fd" : "#e5e5e5")
    : (t > .6 ? "#7f1d1d" : t < .3 ? "#1e3a5f" : "#374151");
  return { bg: `rgb(${r},${g},${b})`, textC };
}

/* ══════════════════════════════════════════════════════════
   GÉNÉRATEUR DE GRILLE
   hot      → top 15 par score composite
   cold     → bottom 15 par score
   balanced → mix 8 hauts + 7 bas
   lucky    → 100% aléatoire
   ══════════════════════════════════════════════════════════ */
function generateGrid(strategy, fixed = [], fixedChance = null) {
  const sorted = Object.entries(SCORES).sort((a, b) => b[1] - a[1]);

  let nums;
  if (strategy === "lucky") {
    const pool   = ALL_NUMS.filter(n => !fixed.includes(n));
    const picked = [...pool].sort(() => Math.random() - .5).slice(0, 5 - fixed.length);
    nums = [...fixed, ...picked].sort((a, b) => a - b);
  } else {
    let pool;
    if      (strategy === "hot")  pool = sorted.slice(0, 15).map(([n]) => +n);
    else if (strategy === "cold") pool = sorted.slice(-15).map(([n]) => +n);
    else                          pool = [...sorted.slice(0, 8).map(([n]) => +n), ...sorted.slice(-7).map(([n]) => +n)];
    pool = pool.filter(n => !fixed.includes(n));
    const picked = [...pool].sort(() => Math.random() - .5).slice(0, 5 - fixed.length);
    nums = [...fixed, ...picked].sort((a, b) => a - b);
  }

  let chance;
  if (fixedChance) {
    chance = fixedChance;
  } else {
    const cs = Object.entries(STATS_CHANCE).sort((a, b) => b[1].sorties - a[1].sorties);
    const cp = strategy === "cold" ? cs.slice(-3) : cs.slice(0, 3);
    chance = +cp[Math.floor(Math.random() * cp.length)][0];
  }
  return { nums, chance };
}

/* ══════════════════════════════════════════════════════════
   CSS
   ══════════════════════════════════════════════════════════ */
function buildCSS(dark) { return `
@import url('https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}

:root{
  --bg:      ${dark?"#141414":"#f8f7f4"};
  --white:   ${dark?"#1e1e1e":"#ffffff"};
  --black:   ${dark?"#f0f0f0":"#111111"};
  --border:  ${dark?"#2a2a2a":"#e5e1da"};
  --muted:   ${dark?"#9a9a9a":"#5c5650"};
  --surface: ${dark?"#252525":"#fafaf8"};
  --hot-bg:${dark?"#2d1515":"#fff0f0"}; --hot-fg:${dark?"#f87171":"#c0392b"}; --hot-bd:${dark?"#5a2020":"#f5c6c6"};
  --cold-bg:${dark?"#0f1e35":"#eef3fb"}; --cold-fg:${dark?"#60a5fa":"#1d4ed8"}; --cold-bd:${dark?"#1e3a5f":"#bdd0f5"};
  --neu-bg:${dark?"#222222":"#f4f3f1"}; --neu-fg:${dark?"#aaaaaa":"#555555"}; --neu-bd:${dark?"#333333":"#ddd9d3"};
  --ch-bg:${dark?"#2a1f00":"#fffbeb"}; --ch-fg:${dark?"#fbbf24":"#d97706"}; --ch-bd:${dark?"#5a3e00":"#fcd34d"};
  --fix-bg:${dark?"#1a2a1a":"#f0fdf4"}; --fix-fg:${dark?"#4ade80":"#16a34a"}; --fix-bd:${dark?"#2a5a2a":"#bbf7d0"};
  --fav-color:#f59e0b;
}

body{background:var(--bg);}
.app{min-height:100vh;background:var(--bg);font-family:'Roboto Flex',sans-serif;color:var(--black);}

/* ─ HEADER ─ */
.header{background:var(--white);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:100;}
.header-top{display:flex;align-items:center;padding:0 32px;height:56px;justify-content:space-between;}
.logo{display:flex;flex-direction:row;align-items:center;gap:10px;flex-shrink:0;background:none;border:none;cursor:pointer;padding:0;outline:none;}
.logo:focus-visible{outline:2px solid var(--black);outline-offset:3px;border-radius:6px;}
.logo-icon{width:34px;height:34px;flex-shrink:0;}
.logo-text{display:flex;flex-direction:column;line-height:1;align-items:flex-start;}
.logo-top{font-size:15px;font-weight:600;color:var(--black);letter-spacing:.01em;}
.logo-bot{font-size:8px;font-weight:300;color:var(--muted);letter-spacing:.18em;text-transform:uppercase;margin-top:2px;}
.settings-btn{background:none;border:none;cursor:pointer;width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--muted);transition:background .15s,color .15s;}
.settings-btn:hover,.settings-btn.active{background:var(--neu-bg);color:var(--black);}

/* ─ NAV ─ */
.nav-scroll{display:flex;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none;border-top:1px solid var(--border);padding:0 32px;gap:2px;}
.nav-scroll::-webkit-scrollbar{display:none;}
.nav-btn{background:none;border:none;border-bottom:2px solid transparent;font-family:'Roboto Flex',sans-serif;font-size:13px;font-weight:400;color:var(--muted);padding:10px 14px;cursor:pointer;white-space:nowrap;transition:color .15s,border-color .15s;flex-shrink:0;}
.nav-btn:hover{color:var(--black);}
.nav-btn.active{color:var(--black);font-weight:500;border-bottom-color:var(--black);}
.nav-badge{display:inline-flex;align-items:center;justify-content:center;background:var(--black);color:var(--white);font-size:9px;font-weight:500;border-radius:20px;padding:1px 6px;margin-left:5px;vertical-align:middle;}
.nav-badge-fav{display:inline-flex;align-items:center;justify-content:center;background:var(--fav-color);color:#fff;font-size:9px;font-weight:500;border-radius:20px;padding:1px 6px;margin-left:5px;vertical-align:middle;}

/* ─ MAIN ─ */
main{width:100%;max-width:860px;margin:0 auto;padding:48px 32px 136px;}
.page-head{margin-bottom:36px;}
.page-title{font-size:30px;font-weight:600;color:var(--black);letter-spacing:-.3px;margin-bottom:6px;}
.page-sub{font-size:14px;color:var(--muted);font-weight:300;line-height:1.6;}
.section-label{font-size:13px;font-weight:500;color:var(--black);margin-bottom:10px;}

/* ─ STRATÉGIE ─ */
.strategy-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:28px;}
.s-card{background:var(--white);border:1.5px solid var(--border);border-radius:14px;padding:16px 12px;cursor:pointer;text-align:left;font-family:'Roboto Flex',sans-serif;transition:border-color .15s,background .15s;display:flex;flex-direction:column;align-items:flex-start;}
.s-card:hover{border-color:var(--muted);}
.s-card.sel{border-color:var(--black);background:var(--surface);}
.s-icon{font-size:18px;margin-bottom:8px;flex-shrink:0;}
.s-name{font-size:12px;font-weight:500;color:var(--black);margin-bottom:3px;}
.s-desc{font-size:10px;color:var(--muted);font-weight:300;line-height:1.5;}

/* ─ SÉLECTEURS ─ */
.picker-section{margin-bottom:28px;}
.picker-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}
.picker-clear{font-size:11px;color:var(--muted);background:none;border:none;cursor:pointer;text-decoration:underline;}
.num-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;}
.num-cell{aspect-ratio:1;border-radius:50%;border:1.5px solid var(--border);background:var(--white);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;color:var(--muted);cursor:pointer;transition:all .12s;user-select:none;}
.num-cell:hover{border-color:var(--muted);color:var(--black);}
.num-cell.picked{background:var(--fix-bg);border-color:var(--fix-bd);color:var(--fix-fg);font-weight:600;}
.num-cell.audit-picked{background:var(--black);border-color:var(--black);color:var(--white);font-weight:600;}
.num-cell.disabled{opacity:.3;cursor:not-allowed;pointer-events:none;}
.chance-row{display:flex;gap:8px;flex-wrap:wrap;}
.chance-cell{width:48px;height:48px;border-radius:50%;border:1.5px solid #e5e1da;background:#fffbeb;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500;color:#78716c;cursor:pointer;transition:all .12s;user-select:none;}
.chance-cell:hover{background:#fef3c7;border-color:#d97706;color:#b45309;}
.chance-cell.picked{background:#d97706;border-color:#d97706;color:#ffffff;font-weight:700;box-shadow:0 2px 8px rgba(217,119,6,.3);}

/* ─ STICKY BAR ─ */
.sticky-bar{position:fixed;bottom:0;left:0;right:0;z-index:200;background:var(--white);border-top:1px solid var(--border);padding:0 32px;height:88px;display:flex;align-items:center;justify-content:space-between;gap:16px;}
.sticky-bar-info{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden;}
.sticky-bar-line{font-size:12px;color:var(--muted);font-weight:300;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.5;}
.sticky-bar-line strong{color:var(--black);font-weight:500;}
.sticky-bar-loading{display:flex;align-items:center;gap:5px;margin-top:2px;}

/* ─ BOUTONS ─ */
.btn-primary{background:var(--black);color:var(--white);border:none;border-radius:12px;padding:13px 28px;font-size:14px;font-weight:500;font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:opacity .15s,transform .12s,box-shadow .12s;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;flex-shrink:0;}
.btn-primary:hover{opacity:.85;transform:translateY(-1px);box-shadow:0 4px 14px rgba(0,0,0,.13);}
.btn-primary:active{transform:translateY(0);box-shadow:none;}
.btn-primary:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}
.btn-ghost{background:none;border:1px solid var(--border);border-radius:10px;padding:9px 18px;font-size:13px;color:var(--muted);font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:color .15s,border-color .15s;}
.btn-ghost:hover{color:var(--black);border-color:var(--muted);}
.btn-fav{display:inline-flex;align-items:center;gap:6px;background:none;border:1px solid var(--border);border-radius:10px;padding:9px 16px;font-size:13px;color:var(--muted);font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:all .15s;}
.btn-fav:hover{border-color:var(--fav-color);color:var(--fav-color);}
.btn-fav.faved{border-color:var(--fav-color);color:var(--fav-color);background:#fffbeb;}
.btn-danger{background:none;border:1px solid var(--hot-bd);color:var(--hot-fg);border-radius:8px;padding:7px 14px;font-size:11px;font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:background .15s;}
.btn-danger:hover{background:var(--hot-bg);}
.btn-confirm-cancel{background:none;border:1px solid var(--border);border-radius:10px;padding:10px 20px;font-size:13px;color:var(--muted);font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:all .15s;}
.btn-confirm-cancel:hover{color:var(--black);border-color:var(--muted);}
.btn-confirm-ok{background:var(--hot-fg);color:#fff;border:none;border-radius:10px;padding:10px 20px;font-size:13px;font-weight:500;font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:opacity .15s;}
.btn-confirm-ok:hover{opacity:.85;}

/* ─ ANIMATIONS ─ */
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,80%,100%{transform:scale(.5);opacity:.3}40%{transform:scale(1);opacity:1}}

/* ─ LOADING DOTS ─ */
.dot{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:pulse 1.2s ease-in-out infinite;}
.dot:nth-child(2){animation-delay:.2s;}.dot:nth-child(3){animation-delay:.4s;}

/* ─ MODALE ─ */
.modal-overlay{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:24px;animation:fadeIn .2s ease;}
.modal{background:var(--white);border-radius:24px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;padding:32px;position:relative;animation:slideUp .25s ease;box-shadow:0 24px 60px rgba(0,0,0,.18);}
.modal-close{position:absolute;top:16px;right:16px;background:var(--neu-bg);border:none;border-radius:8px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--muted);font-size:18px;line-height:1;transition:background .15s,color .15s;}
.modal-close:hover{background:var(--border);color:var(--black);}
.modal-title{font-size:11px;color:var(--muted);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:20px;}
.modal-actions{display:flex;align-items:center;gap:10px;margin-top:14px;flex-wrap:wrap;}
.r-note{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:13px 16px;font-size:12px;color:var(--muted);line-height:1.7;font-weight:300;}
.disclaimer{margin-top:14px;font-size:11px;color:var(--muted);opacity:.5;line-height:1.6;font-weight:300;}

/* ─ BOULES ─ */
.balls-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:24px;}
.ball{width:56px;height:56px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;font-weight:600;border:1.5px solid;}
.ball-hot{background:var(--hot-bg);color:var(--hot-fg);border-color:var(--hot-bd);}
.ball-cold{background:var(--cold-bg);color:var(--cold-fg);border-color:var(--cold-bd);}
.ball-neu{background:var(--neu-bg);color:var(--neu-fg);border-color:var(--neu-bd);}
.ball-ch{background:var(--ch-bg);color:var(--ch-fg);border-color:var(--ch-bd);}
.ball-fix{background:var(--fix-bg);color:var(--fix-fg);border-color:var(--fix-bd);}
.ball-sub{font-size:8px;font-weight:300;opacity:.5;margin-top:1px;}
.vsep{width:1px;height:40px;background:var(--border);margin:0 4px;}
.ch-wrap{display:flex;flex-direction:column;align-items:center;gap:4px;}
.ch-tag{font-size:9px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;}

/* ─ LÉGENDE ─ */
.legend-row{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:20px;}
.leg-item{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted);}
.leg-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;}

/* ─ HEATMAP ─ */
.heatmap{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;width:100%;}
.hcell{aspect-ratio:1;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;font-weight:600;cursor:default;border:1px solid transparent;}
.hcell-sub{font-size:8px;font-weight:300;opacity:.6;margin-top:1px;}
.hleg{display:flex;align-items:center;gap:12px;margin-top:16px;font-size:12px;color:var(--muted);}
.hleg-bar{height:6px;flex:1;max-width:160px;border-radius:3px;background:linear-gradient(to right,#dbeafe,#f3f4f6,#fee2e2);}

/* ─ RANKING TOP/FLOP ─ */
.ranking-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;}
.ranking-card{border-radius:12px;padding:14px 16px;}
.ranking-card.hot{background:var(--hot-bg);border:1px solid var(--hot-bd);}
.ranking-card.cold{background:var(--cold-bg);border:1px solid var(--cold-bd);}
.ranking-card.green{background:#f0fdf4;border:1px solid #bbf7d0;}
.ranking-title{font-size:11px;font-weight:600;letter-spacing:.5px;margin-bottom:10px;}
.ranking-title.hot{color:var(--hot-fg);}
.ranking-title.cold{color:var(--cold-fg);}
.ranking-title.green{color:#16a34a;}
.ranking-row{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
.ranking-row:last-child{margin-bottom:0;}
.ranking-rank{font-size:10px;font-weight:600;width:14px;}
.ranking-ball{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;color:#fff;}

/* ─ ÉCARTS ─ */
.ecart-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px;}
.ecart-cell{background:var(--white);border:1px solid var(--border);border-radius:10px;padding:10px 8px;text-align:center;}
.ecart-num{font-size:16px;font-weight:600;margin-bottom:3px;}
.ecart-val{font-size:11px;font-weight:500;}
.ecart-lbl{font-size:9px;color:var(--muted);font-weight:300;margin-top:1px;}

/* ─ CHIPS CHANCE ─ */
.chips{display:flex;gap:8px;flex-wrap:wrap;}
.chip{background:var(--white);border:1px solid var(--border);border-radius:10px;padding:11px 14px;text-align:center;min-width:64px;transition:border-color .15s;}
.chip:hover{border-color:var(--muted);}
.chip.top{border-color:var(--ch-bd);background:var(--ch-bg);}
.chip-n{font-size:18px;font-weight:600;color:var(--black);}
.chip-c{font-size:10px;color:var(--muted);font-weight:300;margin-top:2px;}
.chip-score{font-size:9px;font-weight:600;margin-top:3px;padding:1px 4px;border-radius:3px;background:var(--black);color:var(--white);display:inline-block;}

/* ─ FILTRES ─ */
.filter-tabs{display:flex;gap:4px;background:var(--neu-bg);border-radius:10px;padding:3px;}
.filter-tab{background:none;border:none;border-radius:8px;padding:6px 14px;font-size:12px;font-weight:400;color:var(--muted);font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:all .15s;white-space:nowrap;}
.filter-tab.active{background:var(--white);color:var(--black);font-weight:500;box-shadow:0 1px 3px rgba(0,0,0,.08);}

/* ─ HISTORIQUE ─ */
.hist-empty{text-align:center;padding:72px 24px;color:var(--muted);font-weight:300;}
.hist-empty-icon{font-size:32px;margin-bottom:12px;opacity:.35;}
.hist-empty-title{font-size:15px;margin-bottom:6px;}
.hist-empty-sub{font-size:12px;opacity:.6;}
.hist-header-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;flex-wrap:wrap;gap:10px;}
.hist-list{display:flex;flex-direction:column;gap:10px;list-style:none;}
.hcard{background:var(--white);border:1px solid var(--border);border-radius:16px;padding:18px 22px;animation:slideUp .25s ease;transition:border-color .15s;}
.hcard:hover{border-color:var(--muted);}
.hcard.is-fav{border-color:var(--fav-color);}
.hcard-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;}
.hcard-left{display:flex;align-items:center;gap:8px;}
.hcard-num{font-size:11px;color:var(--muted);font-weight:300;}
.strat-pill{font-size:10px;padding:3px 8px;border-radius:20px;font-weight:400;}
.sp-hot{background:var(--hot-bg);color:var(--hot-fg);}
.sp-cold{background:var(--cold-bg);color:var(--cold-fg);}
.sp-bal{background:var(--neu-bg);color:var(--neu-fg);}
.sp-lucky{background:var(--ch-bg);color:var(--ch-fg);}
.hcard-right{display:flex;align-items:center;gap:8px;}
.hcard-date{font-size:11px;color:var(--muted);opacity:.6;font-weight:300;}
.fav-toggle{background:none;border:none;cursor:pointer;padding:2px;font-size:16px;line-height:1;transition:transform .15s;display:flex;align-items:center;}
.fav-toggle:hover{transform:scale(1.2);}
.hballs{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.hball{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;border:1.5px solid;}
.hb-hot{background:var(--hot-bg);color:var(--hot-fg);border-color:var(--hot-bd);}
.hb-cold{background:var(--cold-bg);color:var(--cold-fg);border-color:var(--cold-bd);}
.hb-neu{background:var(--neu-bg);color:var(--neu-fg);border-color:var(--neu-bd);}
.hb-ch{background:var(--ch-bg);color:var(--ch-fg);border-color:var(--ch-bd);}
.hb-fix{background:var(--fix-bg);color:var(--fix-fg);border-color:var(--fix-bd);}
.hvsep{width:1px;height:28px;background:var(--border);margin:0 2px;}
.hch-wrap{display:flex;flex-direction:column;align-items:center;gap:3px;}
.hch-tag{font-size:8px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;}

/* ─ RÉGLAGES ─ */
.settings-page{max-width:500px;}
.setting-group{background:var(--white);border:1px solid var(--border);border-radius:16px;overflow:hidden;margin-bottom:20px;}
.setting-row{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid var(--border);}
.setting-row:last-child{border-bottom:none;}
.setting-label{font-size:14px;font-weight:400;color:var(--black);margin-bottom:2px;}
.setting-desc{font-size:11px;color:var(--muted);font-weight:300;}
.toggle-wrap{position:relative;width:44px;height:24px;flex-shrink:0;}
.toggle-input{opacity:0;width:0;height:0;position:absolute;}
.toggle-slider{position:absolute;inset:0;background:var(--border);border-radius:24px;cursor:pointer;transition:background .2s;}
.toggle-slider::before{content:'';position:absolute;width:18px;height:18px;border-radius:50%;background:white;top:3px;left:3px;transition:transform .2s;box-shadow:0 1px 3px rgba(0,0,0,.2);}
.toggle-input:checked + .toggle-slider{background:var(--black);}
.toggle-input:checked + .toggle-slider::before{transform:translateX(20px);}
.settings-footer{font-size:11px;color:var(--muted);opacity:.5;font-weight:300;line-height:1.6;}

/* ─ AUDIT ─ */
.audit-score-circle{width:96px;height:96px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;}
.audit-score-val{font-size:28px;font-weight:700;line-height:1;}
.audit-score-label{font-size:10px;font-weight:300;opacity:.7;margin-top:3px;letter-spacing:.5px;}
.audit-breakdown{display:flex;flex-direction:column;gap:10px;margin-bottom:20px;}
.audit-row{display:flex;align-items:center;gap:12px;}
.audit-ball{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;border:1.5px solid;flex-shrink:0;}
.audit-bar-wrap{flex:1;display:flex;flex-direction:column;gap:3px;}
.audit-bar-label{font-size:11px;color:var(--muted);font-weight:300;display:flex;justify-content:space-between;}
.audit-bar-track{height:6px;background:var(--neu-bg);border-radius:3px;overflow:hidden;}
.audit-bar-fill{height:100%;border-radius:3px;background:var(--black);transition:width .5s;}

/* ─ CONFIRMATION ─ */
.confirm-overlay{position:fixed;inset:0;z-index:400;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:24px;animation:fadeIn .15s ease;}
.confirm-box{background:var(--white);border-radius:16px;padding:28px;max-width:360px;width:100%;box-shadow:0 16px 48px rgba(0,0,0,.16);animation:slideUp .2s ease;}
.confirm-title{font-size:16px;font-weight:600;color:var(--black);margin-bottom:8px;}
.confirm-sub{font-size:13px;color:var(--muted);font-weight:300;line-height:1.6;margin-bottom:24px;}
.confirm-actions{display:flex;gap:10px;justify-content:flex-end;}

/* ─ ONBOARDING ─ */
.ob-overlay{position:fixed;inset:0;z-index:500;background:rgba(0,0,0,.55);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:24px;animation:fadeIn .2s ease;}
.ob-box{background:var(--white);border-radius:24px;max-width:480px;width:100%;box-shadow:0 24px 64px rgba(0,0,0,.18);animation:slideUp .3s ease;overflow:hidden;}
.ob-header{background:var(--black);padding:32px 32px 24px;text-align:center;}
.ob-logo{font-size:36px;margin-bottom:12px;}
.ob-title{font-size:22px;font-weight:600;color:#fff;margin-bottom:6px;}
.ob-subtitle{font-size:13px;color:rgba(255,255,255,.55);font-weight:300;line-height:1.5;}
.ob-steps{padding:28px 32px;list-style:none;}
.ob-step{display:flex;gap:16px;margin-bottom:22px;align-items:flex-start;}
.ob-step:last-child{margin-bottom:0;}
.ob-step-icon{width:40px;height:40px;border-radius:12px;background:var(--neu-bg);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;}
.ob-step-title{font-size:14px;font-weight:500;color:var(--black);margin-bottom:3px;}
.ob-step-desc{font-size:12px;color:var(--muted);font-weight:300;line-height:1.6;}
.ob-footer{padding:0 32px 32px;display:flex;flex-direction:column;gap:10px;}
.ob-progress{display:flex;gap:5px;justify-content:center;margin-bottom:4px;}
.ob-dot{width:6px;height:6px;border-radius:50%;background:var(--border);transition:background .2s;cursor:pointer;}
.ob-dot.active{background:var(--black);}
.ob-btn-primary{background:var(--black);color:var(--white);border:none;border-radius:12px;padding:14px;font-size:14px;font-weight:500;font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:opacity .15s;width:100%;}
.ob-btn-primary:hover{opacity:.85;}
.ob-btn-skip{background:none;border:none;font-size:12px;color:var(--muted);font-family:'Roboto Flex',sans-serif;cursor:pointer;text-align:center;padding:4px;}
.ob-btn-skip:hover{color:var(--black);}

/* ─ NOTE SCORE COMPOSITE ─ */
.score-note{font-size:11px;color:var(--muted);font-weight:300;line-height:1.6;padding:10px 14px;background:var(--neu-bg);border-radius:8px;border-left:3px solid var(--border);}

/* ─ MODALE CGU ACCEPTATION ─ */
.cgu-overlay{position:fixed;inset:0;z-index:600;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:24px;animation:fadeIn .2s ease;}
.cgu-box{background:var(--white);border-radius:24px;max-width:460px;width:100%;box-shadow:0 24px 64px rgba(0,0,0,.2);animation:slideUp .3s ease;overflow:hidden;}
.cgu-header{padding:28px 28px 20px;}
.cgu-badge{display:inline-flex;align-items:center;gap:6px;background:var(--neu-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:10px;font-weight:500;color:var(--muted);letter-spacing:.3px;margin-bottom:14px;}
.cgu-title{font-size:20px;font-weight:600;color:var(--black);margin-bottom:6px;letter-spacing:-.2px;}
.cgu-sub{font-size:13px;color:var(--muted);font-weight:300;line-height:1.6;}
.cgu-points{padding:0 28px 20px;display:flex;flex-direction:column;gap:10px;}
.cgu-point{display:flex;align-items:flex-start;gap:12px;padding:12px 14px;background:var(--neu-bg);border-radius:10px;}
.cgu-point-icon{font-size:16px;flex-shrink:0;margin-top:1px;}
.cgu-point-text{font-size:12px;color:var(--muted);font-weight:300;line-height:1.6;}
.cgu-point-text strong{font-weight:500;color:var(--black);}
.cgu-footer{padding:16px 28px 28px;display:flex;flex-direction:column;gap:10px;}
.cgu-link{font-size:11px;color:var(--muted);text-align:center;font-weight:300;}
.cgu-link button{background:none;border:none;cursor:pointer;font-family:'Roboto Flex',sans-serif;font-size:11px;color:var(--muted);text-decoration:underline;padding:0;}
.btn-cgu-accept{background:var(--black);color:var(--white);border:none;border-radius:12px;padding:14px;font-size:14px;font-weight:500;font-family:'Roboto Flex',sans-serif;cursor:pointer;transition:opacity .15s;width:100%;}
.btn-cgu-accept:hover{opacity:.85;}
.page-footer{margin-top:48px;padding-top:20px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}
.page-footer-left{font-size:10px;font-weight:300;color:var(--muted);}
.page-footer-links{display:flex;align-items:center;gap:10px;}
.page-footer-link{font-size:10px;font-weight:400;color:var(--muted);background:none;border:none;cursor:pointer;font-family:'Roboto Flex',sans-serif;text-decoration:underline;padding:0;transition:color .15s;}
.page-footer-link:hover{color:var(--black);}
.page-footer-sep{font-size:10px;color:var(--border);}

/* ─ PAGES LÉGALES ─ */
.legal-page{max-width:600px;}
.legal-section{margin-bottom:24px;}
.legal-section-title{font-size:11px;font-weight:600;color:var(--black);letter-spacing:.5px;text-transform:uppercase;margin-bottom:8px;}
.legal-section-body{font-size:13px;color:var(--muted);font-weight:300;line-height:1.9;}
.legal-section-body a{color:var(--muted);text-decoration:underline;}
.legal-section-body strong{font-weight:500;color:var(--muted);}
.legal-divider{height:1px;background:var(--border);margin-bottom:24px;}

/* ─ PREVIEW LÉGAL (avant acceptation CGU) ─ */
.preview-overlay{position:fixed;inset:0;z-index:650;background:var(--bg);overflow-y:auto;animation:fadeIn .2s ease;}
.preview-content{max-width:600px;margin:0 auto;padding:32px 24px 120px;}
.preview-scroll-hint{text-align:center;font-size:11px;color:var(--muted);font-weight:300;padding:12px 0 0;opacity:.6;}
.countdown-strip{display:flex;align-items:stretch;background:var(--white);border:1px solid var(--border);border-radius:10px;overflow:hidden;margin-bottom:28px;width:100%;}
.cd-left{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:10px 16px 10px 14px;gap:2px;flex-shrink:0;}
.cd-top{display:flex;align-items:center;gap:7px;}
.cd-dot{width:6px;height:6px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.15);flex-shrink:0;animation:pulse-dot 2s ease-in-out infinite;}
@keyframes pulse-dot{0%,100%{box-shadow:0 0 0 3px rgba(34,197,94,.15);}50%{box-shadow:0 0 0 5px rgba(34,197,94,.07);}}
.cd-label-top{font-size:11px;font-weight:500;color:var(--muted);letter-spacing:.3px;text-transform:uppercase;}
.cd-label-bot{font-size:11px;font-weight:500;color:var(--muted);letter-spacing:.3px;text-transform:uppercase;padding-left:13px;}
.cd-sep{width:1px;background:var(--border);align-self:stretch;}
.cd-right{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 16px;gap:6px;}
.cd-date{font-size:11px;font-weight:500;color:var(--muted);white-space:nowrap;letter-spacing:.1px;}
.cd-digits{display:flex;align-items:center;gap:4px;}
.cd-unit-wrap{display:flex;flex-direction:column;align-items:center;gap:3px;}
.cd-num{font-size:15px;font-weight:600;color:var(--black);font-variant-numeric:tabular-nums;background:var(--neu-bg);border:1px solid var(--border);border-radius:5px;padding:3px 7px;min-width:30px;text-align:center;line-height:1;}
.cd-unit-label{font-size:9px;font-weight:300;color:var(--muted);letter-spacing:.4px;text-transform:uppercase;}
.cd-colon{font-size:13px;font-weight:300;color:var(--border);margin-bottom:13px;}
`; }

/* ══════════════════════════════════════════════════════════
   COMPOSANTS RÉUTILISABLES
   ══════════════════════════════════════════════════════════ */

/** Grille de sélection numéros 1–49 */
function NumPicker({ picked, onToggle, max, auditMode = false }) {
  return (
    <div className="num-grid" role="group" aria-label="Sélection des numéros">
      {ALL_NUMS.map(n => {
        const isPicked   = picked.includes(n);
        const isDisabled = !isPicked && picked.length >= max;
        let cls = "num-cell";
        if (isPicked)   cls += auditMode ? " audit-picked" : " picked";
        if (isDisabled) cls += " disabled";
        return (
          <div key={n} className={cls} onClick={() => onToggle(n)}
            role="checkbox" aria-checked={isPicked} aria-label={`Numéro ${n}`}>
            {n}
          </div>
        );
      })}
    </div>
  );
}

/** Sélecteur numéro Chance 1–10 */
function ChancePicker({ picked, onToggle }) {
  return (
    <div className="chance-row" role="group" aria-label="Sélection du numéro Chance">
      {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
        <div key={n} className={`chance-cell${picked === n ? " picked" : ""}`}
          onClick={() => onToggle(n)}
          role="radio" aria-checked={picked === n} aria-label={`Numéro Chance ${n}`}>
          {n}
        </div>
      ))}
    </div>
  );
}

/** Section sélecteur avec header (titre + bouton effacer) */
function PickerSection({ id, title, subLabel, showClear, onClear, children }) {
  return (
    <section aria-labelledby={id} className="picker-section">
      <div className="picker-header">
        <h2 id={id} className="section-label" style={{ marginBottom: 0 }}>
          {title}
          {subLabel && <span style={{ fontSize: 11, fontWeight: 300, color:"var(--muted)", marginLeft: 6 }}>{subLabel}</span>}
        </h2>
        {showClear && <button className="picker-clear" onClick={onClear}>Effacer</button>}
      </div>
      {children}
    </section>
  );
}

/** Barre de score avec label et valeur */
function AuditBar({ label, value, color }) {
  return (
    <div className="audit-bar-wrap">
      <div className="audit-bar-label">
        <span>{label}</span>
        <span style={{ fontWeight: 600, color: color || "var(--black)" }}>{value}/100</span>
      </div>
      <div className="audit-bar-track">
        <div className="audit-bar-fill" style={{ width: `${value}%`, background: color || "var(--black)" }} />
      </div>
    </div>
  );
}

/** Grille Top/Flop générique — mutualisée entre les 3 sous-onglets de stats */
function RankingGrid({ topItems, flopItems, topTitle, flopTitle, flopVariant = "cold", getLabel, ballColor }) {
  const colors = {
    cold:  { card:"cold",  title:"cold",  text:"var(--cold-fg)", ball:"var(--cold-fg)" },
    green: { card:"green", title:"green", text:"#16a34a",        ball: ballColor || "#16a34a" },
  };
  const flopC = colors[flopVariant];

  const renderItems = (items, isTop) => items.map(([n, v], i) => (
    <div key={n} className="ranking-row">
      <span className="ranking-rank" style={{ color: isTop ? "var(--hot-fg)" : flopC.text }}>#{i + 1}</span>
      <div className="ranking-ball" style={{ background: isTop ? "var(--hot-fg)" : flopC.ball }}>{n}</div>
      <span style={{ fontSize: 12, fontWeight: 500, color: isTop ? "var(--hot-fg)" : flopC.text }}>{getLabel(n, v)}</span>
    </div>
  ));

  return (
    <div className="ranking-grid">
      <div className="ranking-card hot">
        <div className="ranking-title hot">{topTitle}</div>
        {renderItems(topItems, true)}
      </div>
      <div className={`ranking-card ${flopC.card}`}>
        <div className={`ranking-title ${flopC.title}`}>{flopTitle}</div>
        {renderItems(flopItems, false)}
      </div>
    </div>
  );
}

/** Heatmap 7×7 générique */
function Heatmap({ getValue, getSubLabel, getTitle, minVal, maxVal, dark }) {
  return (
    <div className="heatmap" role="grid" aria-label="Heatmap des numéros">
      {ALL_NUMS.map(num => {
        const val = getValue(num);
        const t   = maxVal === minVal ? 0.5 : (val - minVal) / (maxVal - minVal);
        const { bg, textC } = heatmapRGB(t, dark);
        return (
          <div key={num} className="hcell" style={{ background: bg, color: textC }}
            role="gridcell" title={getTitle(num, val)}>
            {num}
            <span className="hcell-sub">{getSubLabel(num, val)}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Footer inline — affiché en bas du contenu de chaque page */
function PageFooter({ onLegal, onCgu }) {
  return (
    <footer className="page-footer">
      <span className="page-footer-left">© 2026 ALMY · Loto Prédiction</span>
      <div className="page-footer-links">
        <button className="page-footer-link" onClick={onLegal}>Mentions légales</button>
        <span className="page-footer-sep">·</span>
        <button className="page-footer-link" onClick={onCgu}>CGU</button>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════════════════
   HOOK — Persistance localStorage
   ══════════════════════════════════════════════════════════ */
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });
  const setValue = (value) => {
    try {
      const next = value instanceof Function ? value(storedValue) : value;
      setStoredValue(next);
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // silencieux
    }
  };
  return [storedValue, setValue];
}

/* ══════════════════════════════════════════════════════════
   APP
   ══════════════════════════════════════════════════════════ */
export default function App() {

  /* ── État global ── */
  const [tab,           setTab]          = useState("generate");
  const [prevTab,       setPrevTab]      = useState("generate");
  const [dark,          setDark]         = useLocalStorage("lp_dark", false);

  const navigate = (nextTab) => {
    if (nextTab === "legal" || nextTab === "cgu") setPrevTab(tab);
    setTab(nextTab);
  };

  /* ── Onglet Générer ── */
  const [strategy,      setStrategy]     = useLocalStorage("lp_strategy", "hot");
  const [fixedNums,     setFixedNums]    = useState([]);
  const [fixedChance,   setFixedChance]  = useState(null);
  const [loading,       setLoading]      = useState(false);
  const [modal,         setModal]        = useState(null);
  const [modalFaved,    setModalFaved]   = useState(false);

  /* ── Historique ── */
  const [history,       setHistory]      = useLocalStorage("lp_history", []);
  const [histFilter,    setHistFilter]   = useState("all");

  /* ── Statistiques ── */
  const [analyseTab,    setAnalyseTab]   = useState("freq");

  /* ── Audit ── */
  const [auditNums,     setAuditNums]    = useState([]);
  const [auditChance,   setAuditChance]  = useState(null);
  const [auditResult,   setAuditResult]  = useState(null);

  /* ── UI ── */
  const [confirmDelete, setConfirmDelete] = useState(null); // null | "history" | "favs" | "reset"
  const [onboardStep,   setOnboardStep]   = useLocalStorage("lp_onboard", 0); // -1 = fermé
  const [showTimer,     setShowTimer]     = useLocalStorage("lp_timer", true);
  const [cguAccepted,   setCguAccepted]   = useLocalStorage("lp_cgu", false);
  const [previewLegal,  setPreviewLegal]  = useState(null); // null | "legal" | "cgu"
  const [countdown,     setCountdown]     = useState({ j:0, h:0, m:0, s:0, date:"" });
  const closeOnboarding = () => setOnboardStep(-1);

  /* ── Compte à rebours ── */
  useEffect(() => {
    const getNext = () => {
      const now  = new Date();
      const days = [6, 1, 3]; // sam=6, lun=1, mer=3
      let best   = null;
      for (const d of days) {
        const t = new Date(now);
        t.setHours(20, 35, 0, 0);
        const diff = (d - t.getDay() + 7) % 7;
        t.setDate(t.getDate() + (diff === 0 && now >= t ? 7 : diff));
        if (!best || t < best) best = t;
      }
      return best;
    };
    const tick = () => {
      const next  = getNext();
      const delta = next - Date.now();
      if (delta <= 0) { setCountdown({ j:0, h:0, m:0, s:0, date:"" }); return; }
      const j = Math.floor(delta / 86400000);
      const h = Math.floor((delta % 86400000) / 3600000);
      const m = Math.floor((delta % 3600000)  / 60000);
      const s = Math.floor((delta % 60000)    / 1000);
      const pad = n => String(n).padStart(2, "0");
      const jours = ["dim.","lun.","mar.","mer.","jeu.","ven.","sam."];
      const mois  = ["jan","fév","mar","avr","mai","juin","juil","août","sep","oct","nov","déc"];
      const date  = `${jours[next.getDay()]} ${next.getDate()} ${mois[next.getMonth()]} ${next.getFullYear()} · 20h35`;
      setCountdown({ j:pad(j), h:pad(h), m:pad(m), s:pad(s), date });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  /* ── Titre dynamique ── */
  useEffect(() => {
    const titles = {
      generate: "Générer une grille — Loto Prédiction",
      history:  "Historique — Loto Prédiction",
      audit:    "Analyser ma grille — Loto Prédiction",
      heatmap:  "Statistiques — Loto Prédiction",
      settings: "Réglages — Loto Prédiction",
      legal:    "Mentions légales — Loto Prédiction",
      cgu:      "CGU — Loto Prédiction",
    };
    document.title = titles[tab] || "Loto Prédiction";
  }, [tab]);

  /* ── Dérivés ── */
  const favCount        = history.filter(e => e.fav).length;
  const filteredHistory = histFilter === "fav" ? history.filter(e => e.fav) : history;
  const sortedEcart     = Object.entries(STATS_NUMEROS).sort((a, b) => b[1].ecart - a[1].ecart);

  /* ── Lookups constantes ── */
  const STRAT_LABELS = { hot:"🔥 Chauds", cold:"❄️ Froids", balanced:"⚖️ Équilibré", lucky:"🍀 Coup de chance" };
  const STRAT_PILL   = { hot:"sp-hot", cold:"sp-cold", balanced:"sp-bal", lucky:"sp-lucky" };
  const ballClass    = h => ({ hot:"ball-hot", cold:"ball-cold", neutral:"ball-neu" }[h]);
  const hbClass      = h => ({ hot:"hb-hot",   cold:"hb-cold",   neutral:"hb-neu"  }[h]);

  /* ── Handlers Générer ── */
  const toggleFixed = (n) => {
    if (fixedNums.includes(n)) { setFixedNums(p => p.filter(x => x !== n)); return; }
    if (fixedNums.length >= 4) return;
    setFixedNums(p => [...p, n]);
  };

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      const g     = generateGrid(strategy, fixedNums, fixedChance);
      const entry = { ...g, strategy, fixed: [...fixedNums], fixedChance, ts: Date.now(), id: Date.now(), fav: false };
      setHistory(p => [entry, ...p]);
      setModal(entry);
      setModalFaved(false);
      setLoading(false);
    }, 600);
  };

  const closeModal     = () => setModal(null);
  const toggleFavModal = () => {
    if (!modal) return;
    const next = !modalFaved;
    setModalFaved(next);
    setHistory(p => p.map(e => e.id === modal.id ? { ...e, fav: next } : e));
  };
  const toggleFavEntry = (id) => {
    setHistory(p => p.map(e => e.id === id ? { ...e, fav: !e.fav } : e));
    if (modal?.id === id) setModalFaved(f => !f);
  };

  /* ── Handlers Audit ── */
  const toggleAuditNum = (n) => {
    if (auditNums.includes(n)) { setAuditNums(p => p.filter(x => x !== n)); setAuditResult(null); return; }
    if (auditNums.length >= 5) return;
    setAuditNums(p => [...p, n]);
    setAuditResult(null);
  };

  const analyzeGrid = () => {
    if (auditNums.length !== 5 || !auditChance) return;
    const numScores   = auditNums.map(n => ({ n, score: SCORES[n], heat: getHeat(STATS_NUMEROS[n].sorties), sorties: STATS_NUMEROS[n].sorties, ecart: STATS_NUMEROS[n].ecart }));
    const avgNumScore = Math.round(numScores.reduce((s, x) => s + x.score, 0) / 5);
    const cs          = computeChanceScore(auditChance);
    const globalScore = Math.round(avgNumScore * 0.80 + cs * 0.20);
    const percentile  = Math.min(Math.round(globalScore * 1.2), 99);
    const hots        = numScores.filter(x => x.heat === "hot").length;
    const colds       = numScores.filter(x => x.heat === "cold").length;
    const profile     = hots >= 3 ? "chaude" : colds >= 3 ? "froide" : "équilibrée";
    const best        = numScores.reduce((a, b) => a.score > b.score ? a : b);
    const worst       = numScores.reduce((a, b) => a.score < b.score ? a : b); // eslint-disable-line no-unused-vars
    setAuditResult({ numScores, avgNumScore, chanceScore: cs, globalScore, percentile, profile, best });
  };

  /* ── Navigation ── */
  const NAV_TABS = [
    { id:"generate", label:"Générer" },
    { id:"history",  label:"Historique", badge: history.length || null, favBadge: favCount || null },
    { id:"audit",    label:"Analyser ma grille" },
    { id:"heatmap",  label:"Statistiques Loto" },
  ];

  return (
    <>
      <style>{buildCSS(dark)}</style>
      <div className="app">

        {/* ══ EN-TÊTE ══ */}
        <header className="header">
          <div className="header-top">
            <button className="logo" onClick={() => setTab("generate")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10, padding:0 }} aria-label="Retour à l'accueil">
              <svg className="logo-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="10" fill={dark ? "#f0f0f0" : "#111111"} />
                <circle cx="15" cy="18" r="9"   fill={dark ? "#141414" : "white"} />
                <circle cx="15" cy="18" r="4.5" fill={dark ? "#f0f0f0" : "#111111"} />
                <circle cx="15" cy="18" r="1.8" fill={dark ? "#141414" : "white"} />
                <circle cx="27" cy="11" r="4"   fill={dark ? "#141414" : "white"} opacity="0.2" />
                <circle cx="27" cy="11" r="2"   fill={dark ? "#141414" : "white"} opacity="0.7" />
              </svg>
              <div className="logo-text">
                <span className="logo-top">Loto</span>
                <span className="logo-bot">Prédiction</span>
              </div>
            </button>
            <button className={`settings-btn${tab === "settings" ? " active" : ""}`}
              onClick={() => setTab(tab === "settings" ? "generate" : "settings")}
              aria-label="Réglages" title="Réglages">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
            </button>
          </div>
          <nav className="nav-scroll" aria-label="Navigation principale">
            {NAV_TABS.map(t => (
              <button key={t.id} className={`nav-btn${tab === t.id ? " active" : ""}`}
                onClick={() => setTab(t.id)} aria-current={tab === t.id ? "page" : undefined}>
                {t.label}
                {t.badge    ? <span className="nav-badge" aria-label={`${t.badge} grilles`}>{t.badge}</span> : null}
                {t.favBadge ? <span className="nav-badge-fav" aria-label={`${t.favBadge} favoris`}>★ {t.favBadge}</span> : null}
              </button>
            ))}
          </nav>
        </header>

        <main>

          {/* ══ GÉNÉRER ══ */}
          {tab === "generate" && (
            <section aria-labelledby="title-generate">

              {/* ── Compte à rebours ── */}
              {showTimer && (
                <div className="countdown-strip">
                  <div className="cd-left">
                    <div className="cd-top">
                      <div className="cd-dot" />
                      <span className="cd-label-top">Prochain</span>
                    </div>
                    <span className="cd-label-bot">Tirage</span>
                  </div>
                  <div className="cd-sep" />
                  <div className="cd-right">
                    <div className="cd-date">{countdown.date}</div>
                    <div className="cd-digits">
                      <div className="cd-unit-wrap"><div className="cd-num">{countdown.j}</div><div className="cd-unit-label">jours</div></div>
                      <div className="cd-colon">:</div>
                      <div className="cd-unit-wrap"><div className="cd-num">{countdown.h}</div><div className="cd-unit-label">heures</div></div>
                      <div className="cd-colon">:</div>
                      <div className="cd-unit-wrap"><div className="cd-num">{countdown.m}</div><div className="cd-unit-label">min</div></div>
                      <div className="cd-colon">:</div>
                      <div className="cd-unit-wrap"><div className="cd-num">{countdown.s}</div><div className="cd-unit-label">sec</div></div>
                    </div>
                  </div>
                </div>
              )}

              <div className="page-head">
                <h1 id="title-generate" className="page-title">Générez votre grille du jour</h1>
                <p className="page-sub">Choisissez une stratégie de génération. Vous pouvez aussi sélectionner des numéros ou un numéro Chance à inclure dans votre grille.</p>
              </div>

              <section aria-labelledby="title-strategy">
                <h2 id="title-strategy" className="section-label">Stratégie de génération *</h2>
                <div className="strategy-grid">
                  {[
                    { id:"hot",      icon:"🔥", name:"Numéros chauds",  desc:"Top 15 les plus fréquents" },
                    { id:"cold",     icon:"❄️", name:"Numéros froids",  desc:"15 numéros en retard" },
                    { id:"balanced", icon:"⚖️", name:"Équilibré",        desc:"Mix chauds + froids" },
                    { id:"lucky",    icon:"🍀", name:"Coup de chance",   desc:"100% aléatoire" },
                  ].map(s => (
                    <button key={s.id} className={`s-card${strategy === s.id ? " sel" : ""}`}
                      onClick={() => setStrategy(s.id)} aria-pressed={strategy === s.id}>
                      <div className="s-icon" aria-hidden="true">{s.icon}</div>
                      <div className="s-name">{s.name}</div>
                      <div className="s-desc">{s.desc}</div>
                    </button>
                  ))}
                </div>
              </section>

              <PickerSection id="title-fixed-nums" title="Inclure un numéro — Optionnel"
                subLabel={`(${fixedNums.length}/4 sélectionné${fixedNums.length > 1 ? "s" : ""})`}
                showClear={fixedNums.length > 0} onClear={() => setFixedNums([])}>
                <NumPicker picked={fixedNums} onToggle={toggleFixed} max={4} />
              </PickerSection>

              <PickerSection id="title-fixed-chance" title="Inclure un numéro Chance — Optionnel"
                subLabel={`(${fixedChance ? "1/1 sélectionné" : "0/1 sélectionné"})`}
                showClear={!!fixedChance} onClear={() => setFixedChance(null)}>
                <ChancePicker picked={fixedChance} onToggle={n => setFixedChance(fixedChance === n ? null : n)} />
              </PickerSection>

              <p style={{ fontSize: 12, color:"var(--muted)", fontWeight: 300, lineHeight: 1.7, marginTop: 4 }}>
                Grilles générées à partir de l'analyse de {TOTAL} tirages officiels FDJ du 4 novembre 2019 au 23 mars 2026. L'algorithme utilise un <strong>score composite</strong> : fréquence globale (40%), tendance des 50 derniers tirages (35%), écart actuel vs écart moyen propre (25%). Le mode coup de chance génère une combinaison entièrement aléatoire.
              </p>
              <PageFooter onLegal={() => navigate("legal")} onCgu={() => navigate("cgu")} />
            </section>
          )}

          {/* ══ HISTORIQUE ══ */}
          {tab === "history" && (
            <section aria-labelledby="title-history">
              <div className="page-head">
                <h1 id="title-history" className="page-title">Historique</h1>
                <p className="page-sub">Toutes les grilles générées — marquez vos favoris avec ★</p>
              </div>
              {history.length === 0 ? (
                <div className="hist-empty" role="status">
                  <div className="hist-empty-icon" aria-hidden="true">🎱</div>
                  <p className="hist-empty-title">Aucune grille générée</p>
                  <p className="hist-empty-sub">Rendez-vous dans <strong>Générer</strong> pour créer votre première combinaison.</p>
                </div>
              ) : (
                <div>
                  <div className="hist-header-row">
                    <div className="filter-tabs" role="tablist" aria-label="Filtre des grilles">
                      <button className={`filter-tab${histFilter === "all" ? " active" : ""}`} onClick={() => setHistFilter("all")} role="tab" aria-selected={histFilter === "all"}>Toutes ({history.length})</button>
                      <button className={`filter-tab${histFilter === "fav" ? " active" : ""}`} onClick={() => setHistFilter("fav")} role="tab" aria-selected={histFilter === "fav"}>★ Favoris ({favCount})</button>
                    </div>
                    <button className="btn-danger" onClick={() => setConfirmDelete("history")}>Effacer</button>
                  </div>
                  {filteredHistory.length === 0 ? (
                    <div className="hist-empty" role="status">
                      <div className="hist-empty-icon" aria-hidden="true">☆</div>
                      <p className="hist-empty-title">Aucun favori</p>
                      <p className="hist-empty-sub">Appuyez sur ★ sur une grille pour la sauvegarder.</p>
                    </div>
                  ) : (
                    <ol className="hist-list" aria-label="Liste des grilles">
                      {filteredHistory.map((entry) => (
                        <li key={entry.id} className={`hcard${entry.fav ? " is-fav" : ""}`}>
                          <div className="hcard-top">
                            <div className="hcard-left">
                              <span className="hcard-num">#{history.length - history.indexOf(entry)}</span>
                              <span className={`strat-pill ${STRAT_PILL[entry.strategy]}`}>{STRAT_LABELS[entry.strategy]}</span>
                              {entry.fav && <span style={{ fontSize: 11, color:"var(--fav-color)", fontWeight: 500 }}>★ Favori</span>}
                            </div>
                            <div className="hcard-right">
                              <time className="hcard-date" dateTime={new Date(entry.ts).toISOString()}>{formatDate(entry.ts)}</time>
                              <button className="fav-toggle" onClick={() => toggleFavEntry(entry.id)}
                                style={{ color: entry.fav ? "var(--fav-color)" : "var(--muted)" }}
                                aria-label={entry.fav ? "Retirer des favoris" : "Ajouter aux favoris"}
                                aria-pressed={entry.fav}>
                                {entry.fav ? "★" : "☆"}
                              </button>
                            </div>
                          </div>
                          <div className="hballs">
                            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", gap: 3 }}>
                              <span className="hch-tag">Numéros</span>
                              <div style={{ display:"flex", gap: 8, flexWrap:"wrap" }}>
                                {entry.nums.map((n, j) => {
                                  const isFixed = entry.fixed?.includes(n);
                                  return <div key={j} className={`hball ${isFixed ? "hb-fix" : hbClass(getHeat(STATS_NUMEROS[n].sorties))}`}>{n}</div>;
                                })}
                              </div>
                            </div>
                            <div className="hvsep" aria-hidden="true" />
                            <div className="hch-wrap" style={{ alignItems:"flex-start" }}>
                              <span className="hch-tag">Chance</span>
                              <div className="hball hb-ch">{entry.chance}</div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              )}
              <PageFooter onLegal={() => navigate("legal")} onCgu={() => navigate("cgu")} />
            </section>
          )}

          {/* ══ RÉGLAGES ══ */}
          {tab === "settings" && (
            <section aria-labelledby="title-settings" className="settings-page">
              <div className="page-head">
                <h1 id="title-settings" className="page-title">Réglages</h1>
                <p className="page-sub">Personnalisez votre expérience.</p>
              </div>
              <div className="setting-group">
                <div className="setting-row">
                  <div>
                    <div className="setting-label">Mode sombre</div>
                    <div className="setting-desc">Basculer entre thème clair et sombre</div>
                  </div>
                  <label className="toggle-wrap" aria-label="Activer le mode sombre">
                    <input type="checkbox" className="toggle-input" checked={dark} onChange={() => setDark(d => !d)} />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-label">Compte à rebours</div>
                    <div className="setting-desc">Afficher le timer du prochain tirage</div>
                  </div>
                  <label className="toggle-wrap" aria-label="Afficher le compte à rebours">
                    <input type="checkbox" className="toggle-input" checked={showTimer} onChange={() => setShowTimer(t => !t)} />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>
              <div className="setting-group">
                <div className="setting-row">
                  <div>
                    <div className="setting-label">Effacer l'historique</div>
                    <div className="setting-desc">{history.length} grille{history.length > 1 ? "s" : ""} enregistrée{history.length > 1 ? "s" : ""}</div>
                  </div>
                  <button className="btn-danger" onClick={() => setConfirmDelete("history")}>Effacer</button>
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-label">Favoris</div>
                    <div className="setting-desc">{favCount} grille{favCount > 1 ? "s" : ""} en favori</div>
                  </div>
                  <button className="btn-danger" onClick={() => setConfirmDelete("favs")}>Effacer</button>
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-label">Réinitialiser l'application</div>
                    <div className="setting-desc">Supprime toutes les données et remet à zéro</div>
                  </div>
                  <button className="btn-danger" onClick={() => setConfirmDelete("reset")}>Réinitialiser</button>
                </div>
              </div>
              <p className="settings-footer">Loto Prédiction · Score composite · {TOTAL} tirages FDJ · 4 nov. 2019 → 23 mars 2026 · Données : FDJ officiel & LotoIA.fr</p>
              <PageFooter onLegal={() => navigate("legal")} onCgu={() => navigate("cgu")} />
            </section>
          )}

          {/* ══ MENTIONS LÉGALES ══ */}
          {tab === "legal" && (
            <section aria-labelledby="title-legal" className="legal-page">
              <div className="page-head">
                <h1 id="title-legal" className="page-title">Mentions légales</h1>
                <p className="page-sub">Dernière mise à jour : 23 mars 2026</p>
              </div>
              <div className="legal-section">
                <div className="legal-section-title">Hébergement</div>
                <div className="legal-section-body">
                  Vercel Inc. · 340 Pine Street, San Francisco, CA 94104, USA<br />
                  <a href="https://vercel.com" target="_blank" rel="noreferrer">vercel.com</a>
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Nature du service</div>
                <div className="legal-section-body">
                  Loto Prédiction est un <strong>outil d'analyse statistique gratuit</strong> basé sur les résultats historiques officiels FDJ ({TOTAL} tirages du 4 novembre 2019 au 23 mars 2026). Il ne constitue en aucun cas un service de jeux d'argent, ne collecte aucune mise et ne distribue aucun gain. <strong>Aucune garantie de résultat n'est fournie.</strong>
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Jeu responsable</div>
                <div className="legal-section-body">
                  Ce service est <strong>interdit aux mineurs de moins de 18 ans</strong>. Le jeu peut créer une dépendance. Pour toute aide : <strong>Joueurs Info Service · 09 74 75 13 13</strong> (appel non surtaxé, 7j/7).
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Données personnelles & cookies</div>
                <div className="legal-section-body">
                  Aucune donnée personnelle n'est collectée ni transmise à des tiers. L'historique des grilles et les réglages sont stockés <strong>uniquement sur votre appareil</strong> via le localStorage de votre navigateur. Ce site n'utilise <strong>aucun cookie de tracking</strong>, aucune régie publicitaire et aucun outil d'analyse d'audience. Aucun consentement cookie n'est requis.
                </div>
              </div>
            </section>
          )}

          {/* ══ CGU ══ */}
          {tab === "cgu" && (
            <section aria-labelledby="title-cgu" className="legal-page">
              <div className="page-head">
                <h1 id="title-cgu" className="page-title">Conditions générales d'utilisation</h1>
                <p className="page-sub">Dernière mise à jour : 23 mars 2026</p>
              </div>
              <div className="legal-section">
                <div className="legal-section-title">Article 1 — Objet</div>
                <div className="legal-section-body">
                  Loto Prédiction est un outil statistique gratuit permettant de générer et d'analyser des grilles du Loto français à partir de données historiques officielles. Les présentes CGU régissent l'utilisation de ce service.
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Article 2 — Accès au service</div>
                <div className="legal-section-body">
                  Le service est accessible gratuitement à toute personne physique <strong>majeure (18 ans ou plus)</strong>. L'accès est interdit aux mineurs. ALMY se réserve le droit de modifier, suspendre ou interrompre le service à tout moment et sans préavis.
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Article 3 — Limitation de responsabilité</div>
                <div className="legal-section-body">
                  Les grilles générées par Loto Prédiction sont fondées sur des <strong>analyses statistiques et ne constituent en aucun cas des conseils de jeu</strong>. ALMY ne saurait être tenu responsable des pertes financières liées à l'utilisation de cet outil. Les résultats du Loto sont aléatoires et imprévisibles. La probabilité de remporter le jackpot est de <strong>1 chance sur 19 068 840</strong>.
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Article 4 — Propriété intellectuelle</div>
                <div className="legal-section-body">
                  L'ensemble du contenu de Loto Prédiction (algorithme, design, textes, code) est la propriété exclusive d'ALMY. Toute reproduction, diffusion ou exploitation sans autorisation préalable écrite est interdite. Les données statistiques sont issues des tirages officiels FDJ.
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Article 5 — Données personnelles</div>
                <div className="legal-section-body">
                  Aucune donnée personnelle n'est collectée. L'historique des grilles et les préférences sont stockés localement sur l'appareil de l'utilisateur. L'utilisateur peut les supprimer à tout moment depuis les <strong>Réglages</strong> de l'application.
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Article 6 — Jeu responsable</div>
                <div className="legal-section-body">
                  ALMY encourage une pratique responsable du jeu. <strong>Ne misez jamais plus que ce que vous pouvez vous permettre de perdre.</strong> En cas de problème avec le jeu : <strong>Joueurs Info Service · 09 74 75 13 13</strong> (appel non surtaxé, 7j/7).
                </div>
              </div>
              <div className="legal-divider" />
              <div className="legal-section">
                <div className="legal-section-title">Article 7 — Droit applicable</div>
                <div className="legal-section-body">
                  Les présentes CGU sont soumises au <strong>droit français</strong>. Tout litige sera soumis aux tribunaux compétents de France.
                </div>
              </div>
            </section>
          )}

          {/* ══ AUDIT ══ */}
          {tab === "audit" && (
            <section aria-labelledby="title-audit">
              <div className="page-head">
                <h1 id="title-audit" className="page-title">Analyser ma grille</h1>
                <p className="page-sub">Entrez les 5 numéros et le numéro Chance de votre grille pour obtenir une analyse statistique basée sur notre algorithme.</p>
              </div>

              <PickerSection id="title-audit-nums" title="Vos 5 numéros"
                subLabel={`(${auditNums.length}/5 sélectionné${auditNums.length > 1 ? "s" : ""})`}
                showClear={auditNums.length > 0} onClear={() => { setAuditNums([]); setAuditResult(null); }}>
                <NumPicker picked={auditNums} onToggle={toggleAuditNum} max={5} auditMode />
              </PickerSection>

              <PickerSection id="title-audit-chance" title="Votre numéro Chance"
                subLabel={`(${auditChance ? "1/1 sélectionné" : "0/1 sélectionné"})`}
                showClear={!!auditChance} onClear={() => { setAuditChance(null); setAuditResult(null); }}>
                <ChancePicker picked={auditChance} onToggle={n => { setAuditChance(auditChance === n ? null : n); setAuditResult(null); }} />
              </PickerSection>
              <PageFooter onLegal={() => navigate("legal")} onCgu={() => navigate("cgu")} />
            </section>
          )}

          {/* ══ STATISTIQUES ══ */}
          {tab === "heatmap" && (
            <section aria-labelledby="title-stats">
              <div className="page-head">
                <h1 id="title-stats" className="page-title">Statistiques Loto</h1>
                <p className="page-sub">Données sur {TOTAL} tirages FDJ du 4 novembre 2019 au 23 mars 2026. Cette période correspond au changement de format du Loto français. Les données antérieures concernaient un jeu différent et auraient faussé l'analyse.</p>
              </div>

              <div className="filter-tabs" style={{ marginBottom: 28, display:"inline-flex" }} role="tablist" aria-label="Sous-onglets statistiques">
                {[
                  { id:"freq",  label:"Fréquence de sortie" },
                  { id:"ecart", label:"Dernière apparition" },
                  { id:"score", label:"Score composite" },
                ].map(t => (
                  <button key={t.id} className={`filter-tab${analyseTab === t.id ? " active" : ""}`}
                    onClick={() => setAnalyseTab(t.id)} role="tab" aria-selected={analyseTab === t.id}>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* ─ Fréquence ─ */}
              {analyseTab === "freq" && (
                <section aria-label="Fréquence de sortie">
                  <div className="legend-row" role="list">
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"var(--hot-bg)", border:"1.5px solid var(--hot-bd)" }} /><strong style={{ color:"var(--hot-fg)" }}>Chaud</strong> = plus de 10% au-dessus de la moyenne</div>
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"var(--cold-bg)", border:"1.5px solid var(--cold-bd)" }} /><strong style={{ color:"var(--cold-fg)" }}>Froid</strong> = plus de 10% en dessous de la moyenne</div>
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"var(--neu-bg)", border:"1.5px solid var(--neu-bd)" }} /><strong style={{ color:"var(--neu-fg)" }}>Neutre</strong> = dans la moyenne (~{Math.round(FREQ_THEO)} sorties)</div>
                  </div>

                  <h2 className="section-label">Numéros</h2>
                  {(() => {
                    const sorted = Object.entries(STATS_NUMEROS).sort((a, b) => b[1].sorties - a[1].sorties);
                    return <RankingGrid topItems={sorted.slice(0, 5)} flopItems={sorted.slice(-5).reverse()} topTitle="🔥 TOP 5 — PLUS SORTIS" flopTitle="❄️ FLOP 5 — MOINS SORTIS" getLabel={(n, d) => `${d.sorties} sorties`} />;
                  })()}

                  <Heatmap getValue={n => STATS_NUMEROS[n].sorties} getSubLabel={(n, v) => `${v}×`} getTitle={(n, v) => `N°${n} : ${v} sorties · Score ${SCORES[n]}/100`} minVal={minS} maxVal={maxS} dark={dark} />
                  <div className="hleg" style={{ marginBottom: 32 }}><span>❄️ Froid ({minS})</span><div className="hleg-bar" /><span>🔥 Chaud ({maxS})</span></div>

                  <section aria-label="Fréquence Numéros Chance">
                    <h2 className="section-label">Numéro Chance</h2>
                    {(() => {
                      const sortedC = Object.entries(STATS_CHANCE).sort((a, b) => b[1].sorties - a[1].sorties);
                      return (
                        <>
                          <RankingGrid topItems={sortedC.slice(0, 3)} flopItems={sortedC.slice(-3).reverse()} topTitle="🔥 TOP 3 — PLUS SORTIS" flopTitle="❄️ FLOP 3 — MOINS SORTIS" getLabel={(n, d) => `${d.sorties} sorties`} ballColor="#d97706" />
                          <div className="chips">
                            {sortedC.map(([num, data]) => (
                              <div key={num} className={`chip${data.sorties >= 105 ? " top" : ""}`}>
                                <div className="chip-n">{num}</div>
                                <div className="chip-c">{data.sorties}×</div>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </section>
                </section>
              )}

              {/* ─ Dernière apparition ─ */}
              {analyseTab === "ecart" && (
                <section aria-label="Dernière apparition">
                  <div className="legend-row" role="list">
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"#f0fdf4", border:"1.5px solid #bbf7d0" }} /><strong style={{ color:"#16a34a" }}>Récent</strong> = sorti il y a ≤ 5 tirages</div>
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"#fffbeb", border:"1.5px solid #fde68a" }} /><strong style={{ color:"#92400e" }}>Normal</strong> = entre 6 et 15 tirages</div>
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"var(--hot-bg)", border:"1.5px solid var(--hot-bd)" }} /><strong style={{ color:"var(--hot-fg)" }}>En retard</strong> = 16 tirages ou plus</div>
                  </div>

                  <h2 className="section-label">Numéros</h2>
                  {(() => {
                    const se = Object.entries(STATS_NUMEROS).sort((a, b) => b[1].ecart - a[1].ecart);
                    return <RankingGrid topItems={se.slice(0, 5)} flopItems={[...se].sort((a, b) => a[1].ecart - b[1].ecart).slice(0, 5)} topTitle="⏳ TOP 5 — PLUS EN RETARD" flopTitle="✅ TOP 5 — PLUS RÉCENTS" flopVariant="green" getLabel={(n, d) => d.ecart === 0 ? "sorti ce tirage" : `${d.ecart} tirages sans sortir`} />;
                  })()}

                  <div className="ecart-grid" style={{ marginBottom: 32 }}>
                    {sortedEcart.map(([num, data]) => {
                      const { label, color, bg, bd } = getEcartLabel(data.ecart);
                      return (
                        <div key={num} className="ecart-cell" style={{ borderColor: bd, background: bg }}>
                          <div className="ecart-num" style={{ color }}>{num}</div>
                          <div className="ecart-val" style={{ color }}>{data.ecart} tirages</div>
                          <div className="ecart-lbl">{label}</div>
                        </div>
                      );
                    })}
                  </div>

                  <section aria-label="Dernière apparition Numéros Chance">
                    <h2 className="section-label">Numéro Chance</h2>
                    {(() => {
                      const sc = Object.entries(STATS_CHANCE).sort((a, b) => b[1].ecart - a[1].ecart);
                      return (
                        <>
                          <RankingGrid topItems={sc.slice(0, 3)} flopItems={[...sc].sort((a, b) => a[1].ecart - b[1].ecart).slice(0, 3)} topTitle="⏳ TOP 3 — PLUS EN RETARD" flopTitle="✅ TOP 3 — PLUS RÉCENTS" flopVariant="green" getLabel={(n, d) => d.ecart === 0 ? "sorti ce tirage" : `${d.ecart} tirages sans sortir`} ballColor="#d97706" />
                          <div className="chips">
                            {sc.map(([num, data]) => {
                              const { label, color, bg, bd } = getEcartLabel(data.ecart);
                              return (
                                <div key={num} style={{ background: bg, border:`1px solid ${bd}`, borderRadius: 10, padding:"11px 14px", textAlign:"center", minWidth: 64 }}>
                                  <div className="chip-n" style={{ color }}>{num}</div>
                                  <div className="chip-c" style={{ color }}>{data.ecart} tirages</div>
                                  <div style={{ fontSize: 9, color, fontWeight: 400, marginTop: 2 }}>{label}</div>
                                </div>
                              );
                            })}
                          </div>
                        </>
                      );
                    })()}
                  </section>
                </section>
              )}

              {/* ─ Score composite ─ */}
              {analyseTab === "score" && (
                <section aria-label="Score composite">
                  <div className="legend-row" role="list">
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"var(--hot-bg)", border:"1.5px solid var(--hot-bd)" }} /> Score élevé = fréquence, tendance et écart favorables</div>
                    <div className="leg-item" role="listitem"><span className="leg-dot" style={{ background:"var(--cold-bg)", border:"1.5px solid var(--cold-bd)" }} /> Score faible = sous-représenté ou en retard</div>
                  </div>
                  <p style={{ fontSize: 11, color:"var(--muted)", fontWeight: 300, lineHeight: 1.6, marginBottom: 20 }}>
                    Le score composite combine : fréquence de sortie (40%) · tendance des 50 derniers tirages (35%) · écart actuel vs écart moyen propre (25%). Score de 0 à 100.
                  </p>
                  <p className="score-note" style={{ marginBottom: 20 }}>
                    ℹ️ Un score élevé reflète l'activité historique d'un numéro par rapport à notre algorithme.
                  </p>

                  <h2 className="section-label">Numéros</h2>
                  {(() => {
                    const sortedByScore = Object.entries(SCORES).sort((a, b) => b[1] - a[1]);
                    return <RankingGrid topItems={sortedByScore.slice(0, 5)} flopItems={sortedByScore.slice(-5).reverse()} topTitle="🔥 TOP 5 — MEILLEUR SCORE" flopTitle="❄️ FLOP 5 — SCORE LE PLUS BAS" getLabel={(n, s) => `Score ${s}/100`} />;
                  })()}

                  {(() => {
                    const minSc = Math.min(...Object.values(SCORES));
                    const maxSc = Math.max(...Object.values(SCORES));
                    return (
                      <>
                        <Heatmap getValue={n => SCORES[n]} getSubLabel={(n, v) => `S:${v}`} getTitle={(n, v) => `N°${n} · Score ${v}/100`} minVal={minSc} maxVal={maxSc} dark={dark} />
                        <div className="hleg" style={{ marginBottom: 32 }}><span>Score bas</span><div className="hleg-bar" /><span>Score élevé</span></div>
                      </>
                    );
                  })()}

                  <section aria-label="Score composite Numéros Chance">
                    <h2 className="section-label">Numéro Chance</h2>
                    {(() => {
                      const sortedCS = Object.keys(STATS_CHANCE).map(n => [n, computeChanceScore(+n)]).sort((a, b) => b[1] - a[1]);
                      return (
                        <>
                          <RankingGrid topItems={sortedCS.slice(0, 3)} flopItems={sortedCS.slice(-3).reverse()} topTitle="🔥 TOP 3 — MEILLEUR SCORE" flopTitle="❄️ FLOP 3 — SCORE LE PLUS BAS" getLabel={(n, s) => `Score ${s}/100`} ballColor="#d97706" />
                          <div className="chips">
                            {sortedCS.map(([num, sc]) => (
                              <div key={num} className={`chip${sc >= 60 ? " top" : ""}`}>
                                <div className="chip-n">{num}</div>
                                <div className="chip-c">{STATS_CHANCE[+num].sorties}×</div>
                                <div className="chip-score">{sc}/100</div>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </section>
                </section>
              )}
              <PageFooter onLegal={() => navigate("legal")} onCgu={() => navigate("cgu")} />
            </section>
          )}

        </main>

        {/* ══ STICKY — GÉNÉRER ══ */}
        {tab === "generate" && (
          <div className="sticky-bar" role="complementary" aria-label="Résumé et génération">
            <div className="sticky-bar-info">
              <div className="sticky-bar-line">Stratégie : <strong>{STRAT_LABELS[strategy]}</strong></div>
              <div className="sticky-bar-line">
                Numéros : {fixedNums.length > 0
                  ? <strong>{[...fixedNums].sort((a, b) => a - b).join(", ")}</strong>
                  : <span style={{ opacity: .5 }}>non imposés</span>}
              </div>
              <div className="sticky-bar-line">
                Chance : {fixedChance
                  ? <strong style={{ color:"#d97706" }}>{fixedChance}</strong>
                  : <span style={{ opacity: .5 }}>non imposé</span>}
              </div>
              {loading && (
                <div className="sticky-bar-loading" aria-live="polite">
                  <div className="dot" /><div className="dot" /><div className="dot" />
                  <span style={{ fontSize: 11, color:"var(--muted)" }}>Génération en cours…</span>
                </div>
              )}
            </div>
            <button className="btn-primary" onClick={generate} disabled={loading}>Générer ma grille →</button>
          </div>
        )}

        {/* ══ STICKY — AUDIT ══ */}
        {tab === "audit" && (
          <div className="sticky-bar" role="complementary" aria-label="Résumé et analyse">
            <div className="sticky-bar-info">
              <div className="sticky-bar-line">
                Numéros : {auditNums.length > 0
                  ? <strong>{[...auditNums].sort((a, b) => a - b).join(", ")}</strong>
                  : <span style={{ opacity: .5 }}>5 numéros à sélectionner</span>}
              </div>
              <div className="sticky-bar-line">
                Chance : {auditChance
                  ? <strong style={{ color:"#d97706" }}>{auditChance}</strong>
                  : <span style={{ opacity: .5 }}>numéro chance à sélectionner</span>}
              </div>
            </div>
            <button className="btn-primary" onClick={analyzeGrid} disabled={auditNums.length !== 5 || !auditChance}>Analyser ma grille →</button>
          </div>
        )}

        {/* ══ STICKY — PAGES LÉGALES ══ */}
        {(tab === "legal" || tab === "cgu") && (
          <div className="sticky-bar" role="complementary" aria-label="Navigation page légale">
            <button className="btn-ghost" onClick={() => setTab(prevTab)}>← Retour</button>
          </div>
        )}

        {/* ══ POP-IN — GRILLE GÉNÉRÉE ══ */}
        {modal && (
          <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-gen-title"
            onClick={e => { if (e.target === e.currentTarget) closeModal(); }}>
            <div className="modal">
              <button className="modal-close" onClick={closeModal} aria-label="Fermer">✕</button>
              <h2 id="modal-gen-title" className="modal-title">Votre grille générée</h2>

              <div className="legend-row">
                {modal.fixed?.length > 0 && <div className="leg-item"><span className="leg-dot" style={{ background:"var(--fix-bg)", border:"1.5px solid var(--fix-bd)" }} /> Imposé</div>}
                {modal.fixedChance && <div className="leg-item"><span className="leg-dot" style={{ background:"var(--ch-bg)", border:"1.5px solid var(--ch-bd)" }} /> Chance imposée</div>}
                <div className="leg-item"><span className="leg-dot" style={{ background:"var(--hot-bg)", border:"1.5px solid var(--hot-bd)" }} /> Chaud</div>
                <div className="leg-item"><span className="leg-dot" style={{ background:"var(--cold-bg)", border:"1.5px solid var(--cold-bd)" }} /> Froid</div>
                <div className="leg-item"><span className="leg-dot" style={{ background:"var(--neu-bg)", border:"1.5px solid var(--neu-bd)" }} /> Neutre</div>
              </div>

              <div className="balls-row" aria-label="Numéros de la grille">
                <div className="ch-wrap" style={{ flexDirection:"row", alignItems:"flex-end", gap: 10, flexWrap:"wrap" }}>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap: 4 }}>
                    <span className="ch-tag">Numéros</span>
                    <div style={{ display:"flex", gap: 10, flexWrap:"wrap" }}>
                      {modal.nums.map((n, i) => {
                        const isFixed = modal.fixed?.includes(n);
                        return (
                          <div key={i} className={`ball ${isFixed ? "ball-fix" : ballClass(getHeat(STATS_NUMEROS[n].sorties))}`}>
                            {n}<span className="ball-sub">{isFixed ? "⬤" : STATS_NUMEROS[n].sorties + "×"}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="vsep" aria-hidden="true" />
                  <div className="ch-wrap">
                    <span className="ch-tag">Chance</span>
                    <div className="ball ball-ch">{modal.chance}<span className="ball-sub">{STATS_CHANCE[modal.chance].sorties}×</span></div>
                  </div>
                </div>
              </div>

              <p className="r-note">
                {modal.strategy === "hot"      && "Numéros à score composite élevé, fréquence, tendance récente et écart favorables."}
                {modal.strategy === "cold"     && "Numéros à score composite faible, sous-représentés ou en retard statistique."}
                {modal.strategy === "balanced" && "Mix de scores élevés et faibles pour une diversification optimale."}
                {modal.strategy === "lucky"    && "Tirage 100% aléatoire, que la chance soit avec vous !"}
                {modal.fixed?.length > 0 && ` Numéros imposés : ${[...modal.fixed].sort((a, b) => a - b).join(", ")}.`}
                {modal.fixedChance && ` Numéro Chance imposé : ${modal.fixedChance}.`}
              </p>

              <div className="modal-actions">
                <button className="btn-ghost" onClick={() => { closeModal(); setTimeout(generate, 100); }}>↺ Regénérer</button>
                <button className={`btn-fav${modalFaved ? " faved" : ""}`} onClick={toggleFavModal} aria-pressed={modalFaved}>
                  {modalFaved ? "★ Favori" : "☆ Ajouter aux favoris"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ══ POP-IN — RÉSULTAT AUDIT ══ */}
        {auditResult && tab === "audit" && (
          <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-audit-title"
            onClick={e => { if (e.target === e.currentTarget) setAuditResult(null); }}>
            <div className="modal">
              <button className="modal-close" onClick={() => setAuditResult(null)} aria-label="Fermer">✕</button>
              <h2 id="modal-audit-title" className="modal-title">Analyse de votre grille</h2>

              {/* Score global */}
              <div style={{ display:"flex", alignItems:"center", gap: 20, marginBottom: 24, paddingBottom: 20, borderBottom:"1px solid var(--border)" }}>
                <div className="audit-score-circle" style={{
                  background: auditResult.globalScore >= 60 ? "var(--hot-bg)" : auditResult.globalScore >= 40 ? "var(--neu-bg)" : "var(--cold-bg)",
                  border: `3px solid ${auditResult.globalScore >= 60 ? "var(--hot-fg)" : auditResult.globalScore >= 40 ? "var(--neu-bd)" : "var(--cold-fg)"}`,
                }}>
                  <div className="audit-score-val" style={{ color: auditResult.globalScore >= 60 ? "var(--hot-fg)" : auditResult.globalScore >= 40 ? "var(--neu-fg)" : "var(--cold-fg)" }}>
                    {auditResult.globalScore}
                  </div>
                  <div className="audit-score-label">/100</div>
                </div>
                <div>
                  <p style={{ fontSize: 17, fontWeight: 600, color:"var(--black)", marginBottom: 4 }}>
                    Grille {auditResult.profile}{auditResult.globalScore >= 65 ? " 🔥" : auditResult.globalScore < 35 ? " ❄️" : ""}
                  </p>
                  <p style={{ fontSize: 12, color:"var(--muted)", fontWeight: 300, lineHeight: 1.6 }}>
                    Meilleure que <strong style={{ color:"var(--black)" }}>{auditResult.percentile}%</strong> des combinaisons selon notre algorithme
                  </p>
                </div>
              </div>

              {/* Récapitulatif 3 cartes */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap: 8, marginBottom: 20 }}>
                {[
                  { label:"Score numéros", value: auditResult.avgNumScore,  c:"var(--black)", bg:"var(--neu-bg)", bd:"var(--border)" },
                  { label:"Score Chance",  value: auditResult.chanceScore,  c:"#d97706",       bg:"var(--neu-bg)", bd:"var(--border)" },
                  {
                    label:"Meilleur N°",
                    display: `N°${auditResult.best.n}`,
                    sub: `${auditResult.best.score}/100`,
                    bg: auditResult.best.score >= 65 ? "var(--hot-bg)" : "var(--neu-bg)",
                    bd: auditResult.best.score >= 65 ? "var(--hot-bd)" : "var(--border)",
                    c:  auditResult.best.score >= 65 ? "var(--hot-fg)" : "var(--black)",
                  },
                ].map(({ label, value, display, sub, bg, bd, c }) => (
                  <div key={label} style={{ background: bg, border:`1px solid ${bd}`, borderRadius: 10, padding:"10px 12px", textAlign:"center" }}>
                    <div style={{ fontSize: 10, color:"var(--muted)", fontWeight: 300, marginBottom: 3 }}>{label}</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: c }}>
                      {display ?? value}
                      <span style={{ fontSize: 10, fontWeight: 300, color:"var(--muted)" }}>{sub ? ` ${sub}` : "/100"}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Détail numéros */}
              <h3 style={{ fontSize: 13, fontWeight: 500, color:"var(--black)", marginBottom: 10 }}>Numéros</h3>
              <div className="audit-breakdown">
                {[...auditResult.numScores].sort((a, b) => b.score - a.score).map(({ n, score, heat, sorties, ecart }) => (
                  <div key={n} className="audit-row">
                    <div className={`audit-ball ${{ hot:"ball-hot", cold:"ball-cold", neutral:"ball-neu" }[heat]}`}>{n}</div>
                    <AuditBar label={`${sorties} sorties · il y a ${ecart === 0 ? "ce tirage" : ecart + " tirages"}`} value={score} />
                  </div>
                ))}
              </div>

              {/* Détail Chance */}
              <h3 style={{ fontSize: 13, fontWeight: 500, color:"var(--black)", marginBottom: 10 }}>Numéro Chance</h3>
              <div style={{ display:"flex", alignItems:"center", gap: 12, marginBottom: 16 }}>
                <div className="ch-wrap">
                  <span className="ch-tag">Chance</span>
                  <div className="ball ball-ch" style={{ width: 54, height: 54, fontSize: 18 }}>
                    {auditChance}
                    <span className="ball-sub">{STATS_CHANCE[auditChance].sorties}×</span>
                  </div>
                </div>
                <AuditBar
                  label={`${STATS_CHANCE[auditChance].sorties} sorties · il y a ${STATS_CHANCE[auditChance].ecart} tirages`}
                  value={auditResult.chanceScore}
                  color="#d97706"
                />
              </div>

            </div>
          </div>
        )}

        {/* ══ CONFIRMATION EFFACEMENT ══ */}
        {confirmDelete && (
          <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="confirm-title"
            onClick={e => { if (e.target === e.currentTarget) setConfirmDelete(null); }}>
            <div className="confirm-box">
              <h2 id="confirm-title" className="confirm-title">
                {confirmDelete === "history" ? "Effacer l'historique ?"
                  : confirmDelete === "favs" ? "Effacer les favoris ?"
                  : "Réinitialiser l'application ?"}
              </h2>
              <p className="confirm-sub">
                {confirmDelete === "history"
                  ? "Toutes vos grilles générées seront supprimées, y compris vos favoris. Cette action est irréversible."
                  : confirmDelete === "favs"
                  ? "Tous vos favoris seront retirés de l'historique. Cette action est irréversible."
                  : "L'application sera entièrement remise à zéro. Vos grilles, vos favoris, vos réglages et votre historique seront définitivement supprimés. C'est reparti comme au premier jour ! 🎱"}
              </p>
              <div className="confirm-actions">
                <button className="btn-confirm-cancel" onClick={() => setConfirmDelete(null)}>Annuler</button>
                <button className="btn-confirm-ok" onClick={() => {
                  if (confirmDelete === "history") setHistory([]);
                  else if (confirmDelete === "favs") setHistory(p => p.map(e => ({ ...e, fav: false })));
                  else {
                    setHistory([]);
                    setDark(false);
                    setShowTimer(true);
                    setStrategy("hot");
                    setOnboardStep(0);
                    setTab("generate");
                  }
                  setConfirmDelete(null);
                }}>
                  {confirmDelete === "reset" ? "Oui, tout réinitialiser" : "Oui, effacer"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ══ PREVIEW LÉGAL — accessible depuis la modale CGU ══ */}
        {previewLegal && (
          <div className="preview-overlay">
            <div className="preview-content">
              <p className="preview-scroll-hint">↓ Faites défiler pour lire</p>
              {previewLegal === "legal" ? (
                <>
                  <div className="page-head">
                    <h1 className="page-title">Mentions légales</h1>
                    <p className="page-sub">Dernière mise à jour : 23 mars 2026</p>
                  </div>
                  <div className="legal-section">
                    <div className="legal-section-title">Hébergement</div>
                    <div className="legal-section-body">
                      Vercel Inc. · 340 Pine Street, San Francisco, CA 94104, USA<br />
                      <a href="https://vercel.com" target="_blank" rel="noreferrer">vercel.com</a>
                    </div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Nature du service</div>
                    <div className="legal-section-body">
                      Loto Prédiction est un <strong>outil d'analyse statistique gratuit</strong> basé sur les résultats historiques officiels FDJ ({TOTAL} tirages du 4 novembre 2019 au 23 mars 2026). Il ne constitue en aucun cas un service de jeux d'argent, ne collecte aucune mise et ne distribue aucun gain. <strong>Aucune garantie de résultat n'est fournie.</strong>
                    </div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Jeu responsable</div>
                    <div className="legal-section-body">
                      Ce service est <strong>interdit aux mineurs de moins de 18 ans</strong>. Le jeu peut créer une dépendance. Pour toute aide : <strong>Joueurs Info Service · 09 74 75 13 13</strong> (appel non surtaxé, 7j/7).
                    </div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Données personnelles & cookies</div>
                    <div className="legal-section-body">
                      Aucune donnée personnelle n'est collectée ni transmise à des tiers. L'historique des grilles et les réglages sont stockés <strong>uniquement sur votre appareil</strong> via le localStorage de votre navigateur. Ce site n'utilise <strong>aucun cookie de tracking</strong>, aucune régie publicitaire et aucun outil d'analyse d'audience.
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="page-head">
                    <h1 className="page-title">Conditions générales d'utilisation</h1>
                    <p className="page-sub">Dernière mise à jour : 23 mars 2026</p>
                  </div>
                  <div className="legal-section">
                    <div className="legal-section-title">Article 1 — Objet</div>
                    <div className="legal-section-body">Loto Prédiction est un outil statistique gratuit permettant de générer et d'analyser des grilles du Loto français à partir de données historiques officielles. Les présentes CGU régissent l'utilisation de ce service.</div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Article 2 — Accès au service</div>
                    <div className="legal-section-body">Le service est accessible gratuitement à toute personne physique <strong>majeure (18 ans ou plus)</strong>. L'accès est interdit aux mineurs. ALMY se réserve le droit de modifier, suspendre ou interrompre le service à tout moment et sans préavis.</div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Article 3 — Limitation de responsabilité</div>
                    <div className="legal-section-body">Les grilles générées par Loto Prédiction sont fondées sur des <strong>analyses statistiques et ne constituent en aucun cas des conseils de jeu</strong>. ALMY ne saurait être tenu responsable des pertes financières liées à l'utilisation de cet outil. La probabilité de remporter le jackpot est de <strong>1 chance sur 19 068 840</strong>.</div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Article 4 — Propriété intellectuelle</div>
                    <div className="legal-section-body">L'ensemble du contenu de Loto Prédiction (algorithme, design, textes, code) est la propriété exclusive d'ALMY. Toute reproduction, diffusion ou exploitation sans autorisation préalable écrite est interdite.</div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Article 5 — Données personnelles</div>
                    <div className="legal-section-body">Aucune donnée personnelle n'est collectée. L'historique des grilles et les préférences sont stockés localement sur l'appareil de l'utilisateur et peuvent être supprimés depuis les <strong>Réglages</strong>.</div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Article 6 — Jeu responsable</div>
                    <div className="legal-section-body">ALMY encourage une pratique responsable du jeu. <strong>Ne misez jamais plus que ce que vous pouvez vous permettre de perdre.</strong> En cas de problème : <strong>Joueurs Info Service · 09 74 75 13 13</strong> (appel non surtaxé, 7j/7).</div>
                  </div>
                  <div className="legal-divider" />
                  <div className="legal-section">
                    <div className="legal-section-title">Article 7 — Droit applicable</div>
                    <div className="legal-section-body">Les présentes CGU sont soumises au <strong>droit français</strong>. Tout litige sera soumis aux tribunaux compétents de France.</div>
                  </div>
                </>
              )}
            </div>
            {/* Sticky retour */}
            <div className="sticky-bar" role="complementary">
              <button className="btn-ghost" onClick={() => setPreviewLegal(null)}>← Retour</button>
              <span style={{ fontSize: 12, fontWeight: 500, color:"var(--black)" }}>
                {previewLegal === "legal" ? "Mentions légales" : "CGU"}
              </span>
            </div>
          </div>
        )}
        {!cguAccepted && (
          <div className="cgu-overlay" role="dialog" aria-modal="true" aria-labelledby="cgu-title">
            <div className="cgu-box">
              <div className="cgu-header">
                <div className="cgu-badge">⚖️ Avant de commencer</div>
                <h2 id="cgu-title" className="cgu-title">Conditions d'utilisation</h2>
                <p className="cgu-sub">Merci de lire et d'accepter les points suivants pour accéder à Loto Prédiction.</p>
              </div>
              <div className="cgu-points">
                <div className="cgu-point">
                  <div className="cgu-point-icon">🔞</div>
                  <div className="cgu-point-text"><strong>Réservé aux majeurs</strong><br />Je confirme avoir 18 ans ou plus. Ce service est strictement interdit aux mineurs.</div>
                </div>
                <div className="cgu-point">
                  <div className="cgu-point-icon">📊</div>
                  <div className="cgu-point-text"><strong>Outil statistique uniquement</strong><br />Les grilles générées sont basées sur des statistiques historiques. La probabilité de gagner le jackpot est de 1 sur 19 068 840.</div>
                </div>
                <div className="cgu-point">
                  <div className="cgu-point-icon">🎲</div>
                  <div className="cgu-point-text"><strong>Jeu responsable</strong><br />Ne misez jamais plus que ce que vous pouvez vous permettre de perdre. Aide : <strong>09 74 75 13 13</strong> (gratuit, 7j/7).</div>
                </div>
              </div>
              <div className="cgu-footer">
                <button className="btn-cgu-accept" onClick={() => setCguAccepted(true)}>
                  J'accepte et je confirme avoir 18 ans ou plus →
                </button>
                <div className="cgu-link">
                  En acceptant, vous confirmez avoir lu les{" "}
                  <button onClick={() => setPreviewLegal("cgu")}>CGU complètes</button>
                  {" "}et les{" "}
                  <button onClick={() => setPreviewLegal("legal")}>mentions légales</button>.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ ONBOARDING ══ */}
        {onboardStep >= 0 && (() => {
          const STEPS = [
            {
              icon:"🎱", title:"Bienvenue sur Loto Prédiction",
              desc:"Votre outil de prédiction et de génération de grilles du Loto français, basé sur un algorithme de statistiques.\n\nVous souhaitez avoir plus de chance de devenir millionnaire ? C'est ici que ça se passe !",
              points:[
                { icon:"🎯", label:"4 stratégies",         text:"Chauds, Froids, Équilibré ou Coup de chance, vous choisissez votre stratégie et c'est parti !" },
                { icon:"📊", label:"Statistiques réelles",  text:"Basé sur 987 tirages officiels FDJ du 4 nov. 2019 au 23 mars 2026." },
                { icon:"🧠", label:"Notre algorithme",      text:"Chaque numéro est analysé selon trois critères : fréquence, tendance récente et dernière apparition." },
              ],
            },
            {
              icon:"⚙️", title:"Comment ça marche ?",
              desc:"L'algorithme calcule un score statistique par numéro selon trois critères.",
              points:[
                { icon:"📈", label:"Fréquence de sortie (40%)", text:"Poids attribué selon le nombre total d'apparitions depuis novembre 2019." },
                { icon:"🔥", label:"Tendance récente (35%)",    text:"Performance sur les 50 derniers tirages — un numéro en forme pèse plus lourd." },
                { icon:"⏱️", label:"Dernière apparition (25%)", text:"Comparaison entre le délai actuel et le rythme habituel propre à chaque numéro." },
              ],
            },
          ];

          const step = STEPS[onboardStep];
          let touchStartX = 0;
          const onTouchStart = e => { touchStartX = e.touches[0].clientX; };
          const onTouchEnd   = e => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (dx < -50) { if (onboardStep < 1) setOnboardStep(s => s + 1); else closeOnboarding(); }
            if (dx >  50 && onboardStep > 0) setOnboardStep(s => s - 1);
          };

          return (
            <div className="ob-overlay" role="dialog" aria-modal="true" aria-labelledby="ob-title">
              <div className="ob-box" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                <header className="ob-header">
                  <div className="ob-logo" aria-hidden="true">{step.icon}</div>
                  <h2 id="ob-title" className="ob-title">{step.title}</h2>
                  {step.desc && <p className="ob-subtitle">{step.desc}</p>}
                </header>

                <ol className="ob-steps">
                  {step.points.map((p, i) => (
                    <li key={i} className="ob-step">
                      <div className="ob-step-icon" aria-hidden="true">{p.icon}</div>
                      <div>
                        <div className="ob-step-title">{p.label}</div>
                        {p.text && <div className="ob-step-desc">{p.text}</div>}
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="ob-footer">
                  <div className="ob-progress" role="tablist" aria-label="Étape de l'introduction">
                    {[0, 1].map(i => (
                      <div key={i} className={`ob-dot${onboardStep === i ? " active" : ""}`}
                        onClick={() => setOnboardStep(i)}
                        role="tab" aria-selected={onboardStep === i} aria-label={`Étape ${i + 1}`} />
                    ))}
                  </div>
                  <div style={{ display:"flex", gap: 8 }}>
                    {onboardStep > 0 && (
                      <button className="ob-btn-primary"
                        style={{ background:"var(--neu-bg)", color:"var(--black)", flex:"0 0 auto", width:"auto", padding:"14px 20px" }}
                        onClick={() => setOnboardStep(s => s - 1)}>
                        ← Précédent
                      </button>
                    )}
                    <button className="ob-btn-primary" style={{ flex: 1 }} onClick={() => {
                      if (onboardStep < 1) setOnboardStep(s => s + 1);
                      else closeOnboarding();
                    }}>
                      {onboardStep < 1 ? "Suivant →" : "Commencer →"}
                    </button>
                  </div>
                  {onboardStep < 1 && (
                    <button className="ob-btn-skip" onClick={closeOnboarding}>Passer l'introduction</button>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      </div>
    </>
  );
}
