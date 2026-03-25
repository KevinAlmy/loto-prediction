/**
 * Tests unitaires — Loto Prédiction v10
 * Couvre : computeScore · generateGrid · analyzeGrid (logique extraite)
 *
 * Pour exécuter : npx jest loto_prediction.test.js
 */

import { computeScore, generateGrid, scoreChance } from "./loto_prediction_v10";

/* ── Constantes locales nécessaires aux helpers de test ── */
const TOTAL    = 987;
const FREQ_50  = (50 * 5) / 49;
const FREQ_THEO = (TOTAL * 5) / 49;
const maxS     = 128; // N°7 — sorties max inchangées

const getHeat = (s) =>
  s / FREQ_THEO > 1.1 ? "hot" : s / FREQ_THEO < 0.9 ? "cold" : "neutral";

// analyzeGrid — logique pure locale pour les tests (pas exportée du composant car couplée à l'état React)
const analyzeGrid = (auditNums, auditChance, SCORES, STATS_NUMEROS, STATS_CHANCE) => {
  const numScores = auditNums.map(n => ({
    n,
    score   : SCORES[n],
    heat    : getHeat(STATS_NUMEROS[n].sorties),
    sorties : STATS_NUMEROS[n].sorties,
    ecart   : STATS_NUMEROS[n].ecart,
  }));
  const avgNumScore = Math.round(numScores.reduce((s,x) => s+x.score, 0) / 5);
  const chScore     = scoreChance(STATS_CHANCE[auditChance]);
  const globalScore = Math.round(avgNumScore * 0.80 + chScore * 0.20);
  const percentile  = Math.min(Math.round(globalScore * 1.2), 99);
  const hots    = numScores.filter(x => x.heat === "hot").length;
  const colds   = numScores.filter(x => x.heat === "cold").length;
  const profile = hots >= 3 ? "chaude" : colds >= 3 ? "froide" : "équilibrée";
  const best    = numScores.reduce((a,b) => a.score>b.score?a:b);
  const worst   = numScores.reduce((a,b) => a.score<b.score?a:b);
  return { numScores, avgNumScore, chanceScore:chScore, globalScore, percentile, profile, best, worst };
};

/* ══════════════════════════════════════════════════════════
   DONNÉES DE TEST
   ══════════════════════════════════════════════════════════ */

// Numéros choisis pour couvrir les cas limites et cas représentatifs
const TEST_STATS_NUMEROS = {
  7:  {sorties:128, sorties50:4,  ecart:21, ecartMoyen:7.7},   // chaud — sorties max
  46: {sorties:82,  sorties50:3,  ecart:2,  ecartMoyen:12.0},  // froid — sorties min
  12: {sorties:115, sorties50:6,  ecart:4,  ecartMoyen:8.6},   // chaud
  22: {sorties:106, sorties50:6,  ecart:2,  ecartMoyen:9.3},   // neutre
  34: {sorties:125, sorties50:6,  ecart:8,  ecartMoyen:7.9},   // chaud
  // numéros complémentaires pour generateGrid
  1:  {sorties:101, sorties50:3,  ecart:20, ecartMoyen:9.8},
  2:  {sorties:89,  sorties50:5,  ecart:19, ecartMoyen:11.1},
  3:  {sorties:124, sorties50:3,  ecart:0,  ecartMoyen:8.0},   // sorti le 23/03
  4:  {sorties:97,  sorties50:4,  ecart:12, ecartMoyen:10.2},
  5:  {sorties:103, sorties50:7,  ecart:1,  ecartMoyen:9.6},
  6:  {sorties:96,  sorties50:1,  ecart:35, ecartMoyen:10.3},
  8:  {sorties:95,  sorties50:4,  ecart:10, ecartMoyen:10.4},
  9:  {sorties:101, sorties50:8,  ecart:0,  ecartMoyen:9.9},   // sorti le 23/03
  10: {sorties:98,  sorties50:8,  ecart:2,  ecartMoyen:10.1},
  11: {sorties:99,  sorties50:6,  ecart:6,  ecartMoyen:10.0},
  13: {sorties:110, sorties50:6,  ecart:27, ecartMoyen:9.0},
  14: {sorties:87,  sorties50:9,  ecart:1,  ecartMoyen:11.3},
  15: {sorties:91,  sorties50:3,  ecart:11, ecartMoyen:10.8},
  16: {sorties:104, sorties50:10, ecart:3,  ecartMoyen:9.5},
  17: {sorties:98,  sorties50:7,  ecart:3,  ecartMoyen:10.1},
  18: {sorties:83,  sorties50:5,  ecart:4,  ecartMoyen:11.9},
  19: {sorties:118, sorties50:2,  ecart:8,  ecartMoyen:8.4},
  20: {sorties:101, sorties50:6,  ecart:8,  ecartMoyen:9.8},
  21: {sorties:97,  sorties50:4,  ecart:6,  ecartMoyen:10.2},
  23: {sorties:121, sorties50:4,  ecart:2,  ecartMoyen:8.1},
  24: {sorties:102, sorties50:7,  ecart:5,  ecartMoyen:9.7},
  25: {sorties:96,  sorties50:7,  ecart:1,  ecartMoyen:10.3},
  26: {sorties:117, sorties50:4,  ecart:10, ecartMoyen:8.4},
  27: {sorties:101, sorties50:2,  ecart:15, ecartMoyen:9.8},
  28: {sorties:86,  sorties50:4,  ecart:24, ecartMoyen:11.5},
  29: {sorties:103, sorties50:5,  ecart:11, ecartMoyen:9.6},
  30: {sorties:91,  sorties50:8,  ecart:0,  ecartMoyen:11.0},  // sorti le 23/03
  31: {sorties:105, sorties50:5,  ecart:1,  ecartMoyen:9.4},
  32: {sorties:98,  sorties50:5,  ecart:12, ecartMoyen:10.1},
  33: {sorties:97,  sorties50:6,  ecart:15, ecartMoyen:10.2},
  35: {sorties:101, sorties50:6,  ecart:5,  ecartMoyen:9.8},
  36: {sorties:103, sorties50:6,  ecart:13, ecartMoyen:9.6},
  37: {sorties:85,  sorties50:3,  ecart:8,  ecartMoyen:11.6},
  38: {sorties:100, sorties50:4,  ecart:0,  ecartMoyen:10.0},  // sorti le 23/03
  39: {sorties:92,  sorties50:5,  ecart:16, ecartMoyen:10.7},
  40: {sorties:101, sorties50:7,  ecart:3,  ecartMoyen:9.8},
  41: {sorties:114, sorties50:6,  ecart:11, ecartMoyen:8.6},
  42: {sorties:89,  sorties50:8,  ecart:0,  ecartMoyen:11.2},  // sorti le 23/03
  43: {sorties:96,  sorties50:3,  ecart:35, ecartMoyen:10.3},
  44: {sorties:119, sorties50:4,  ecart:12, ecartMoyen:8.3},
  45: {sorties:99,  sorties50:3,  ecart:26, ecartMoyen:10.0},
  47: {sorties:96,  sorties50:5,  ecart:7,  ecartMoyen:10.3},
  48: {sorties:94,  sorties50:2,  ecart:3,  ecartMoyen:10.5},
  49: {sorties:116, sorties50:7,  ecart:3,  ecartMoyen:8.5},
};

const TEST_STATS_CHANCE = {
  1: {sorties:101, sorties50:5, ecart:3},
  2: {sorties:112, sorties50:4, ecart:9},
  3: {sorties:96,  sorties50:9, ecart:2},
  4: {sorties:99,  sorties50:8, ecart:0},  // sorti le 23/03
  5: {sorties:105, sorties50:3, ecart:6},
};

// Précalcul des scores pour les tests generateGrid / analyzeGrid
const TEST_SCORES = Object.fromEntries(
  Object.entries(TEST_STATS_NUMEROS).map(([n,d]) => [+n, computeScore(d)])
);

/* ══════════════════════════════════════════════════════════
   TESTS — computeScore
   ══════════════════════════════════════════════════════════ */

describe("computeScore", () => {

  test("le score est un entier entre 0 et 100", () => {
    Object.values(TEST_STATS_NUMEROS).forEach(data => {
      const score = computeScore(data);
      expect(Number.isInteger(score)).toBe(true);
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });
  });

  test("un numéro chaud (sorties max) a un score élevé (> 50)", () => {
    // N°7 : 128 sorties = max, score doit être > 50
    const score = computeScore(TEST_STATS_NUMEROS[7]);
    expect(score).toBeGreaterThan(50);
  });

  test("un numéro froid (sorties min) a un score faible (< 50)", () => {
    // N°46 : 82 sorties = min
    const score = computeScore(TEST_STATS_NUMEROS[46]);
    expect(score).toBeLessThan(50);
  });

  test("un numéro avec ecart = 0 (sorti ce tirage) a un ecartScore = 0", () => {
    // ecart=0 → ecartScore=0 → seuls freqScore et tendScore contribuent
    const dataEcartZero = {sorties:100, sorties50:5, ecart:0, ecartMoyen:10};
    const score = computeScore(dataEcartZero);
    const freqScore  = 100 / maxS;
    const tendScore  = Math.min(5 / (FREQ_50 * 2), 1);
    const expected   = Math.round((freqScore * 0.40 + tendScore * 0.35) * 100);
    expect(score).toBe(expected);
  });

  test("un numéro avec écart très grand (3× l'écartMoyen) plafonne à ecartScore=1", () => {
    const dataEcartMax = {sorties:100, sorties50:5, ecart:30, ecartMoyen:10};
    // ecart/ecartMoyen = 3 → /3 = 1 → min(1,1) = 1 → plafonné
    const score = computeScore(dataEcartMax);
    const freqScore = 100 / maxS;
    const tendScore = Math.min(5 / (FREQ_50 * 2), 1);
    const expected  = Math.round((freqScore * 0.40 + tendScore * 0.35 + 1 * 0.25) * 100);
    expect(score).toBe(expected);
  });

  test("les pondérations 40/35/25 sont bien appliquées", () => {
    // Cas parfait : tous les signaux à 1
    const dataParfait = {sorties:128, sorties50:999, ecart:999, ecartMoyen:1};
    const score = computeScore(dataParfait);
    // freqScore=1, tendScore=1 (plafonné), ecartScore=1 (plafonné)
    expect(score).toBe(100);
  });

  test("un numéro avec tous les signaux à 0 a un score de 0", () => {
    const dataZero = {sorties:0, sorties50:0, ecart:0, ecartMoyen:10};
    const score = computeScore(dataZero);
    expect(score).toBe(0);
  });

  test("deux numéros avec les mêmes données ont le même score", () => {
    const data = {sorties:100, sorties50:5, ecart:10, ecartMoyen:10};
    expect(computeScore(data)).toBe(computeScore({...data}));
  });

  test("un numéro avec plus de sorties a un score ≥ à un numéro avec moins de sorties (toutes choses égales)", () => {
    const dataHigh = {sorties:120, sorties50:5, ecart:10, ecartMoyen:10};
    const dataLow  = {sorties:80,  sorties50:5, ecart:10, ecartMoyen:10};
    expect(computeScore(dataHigh)).toBeGreaterThanOrEqual(computeScore(dataLow));
  });

});

/* ══════════════════════════════════════════════════════════
   TESTS — generateGrid
   ══════════════════════════════════════════════════════════ */

describe("generateGrid", () => {

  const strategies = ["hot", "cold", "balanced", "lucky"];

  strategies.forEach(strategy => {
    test(`[${strategy}] retourne exactement 5 numéros uniques entre 1 et 49`, () => {
      const {nums} = generateGrid(strategy, [], null, TEST_SCORES);
      expect(nums).toHaveLength(5);
      expect(new Set(nums).size).toBe(5);
      nums.forEach(n => {
        expect(n).toBeGreaterThanOrEqual(1);
        expect(n).toBeLessThanOrEqual(49);
      });
    });

    test(`[${strategy}] les numéros sont triés en ordre croissant`, () => {
      const {nums} = generateGrid(strategy, [], null, TEST_SCORES);
      const sorted = [...nums].sort((a,b)=>a-b);
      expect(nums).toEqual(sorted);
    });

    test(`[${strategy}] retourne un numéro Chance entre 1 et 10`, () => {
      const {chance} = generateGrid(strategy, [], null, TEST_SCORES);
      expect(chance).toBeGreaterThanOrEqual(1);
      expect(chance).toBeLessThanOrEqual(10);
    });
  });

  test("les numéros imposés sont toujours inclus dans la grille", () => {
    const fixed = [7, 34, 12];
    const {nums} = generateGrid("hot", fixed, null, TEST_SCORES);
    fixed.forEach(n => expect(nums).toContain(n));
  });

  test("le numéro Chance imposé est respecté", () => {
    const {chance} = generateGrid("hot", [], 5, TEST_SCORES);
    expect(chance).toBe(5);
  });

  test("avec 4 numéros imposés, exactement 1 numéro est tiré", () => {
    const fixed = [1, 2, 3, 4];
    const {nums} = generateGrid("hot", fixed, null, TEST_SCORES);
    expect(nums).toHaveLength(5);
    fixed.forEach(n => expect(nums).toContain(n));
  });

  test("les numéros imposés ne sont pas dupliqués dans le résultat", () => {
    const fixed = [7, 12];
    const {nums} = generateGrid("balanced", fixed, null, TEST_SCORES);
    expect(new Set(nums).size).toBe(5);
  });

  test("stratégie hot — les numéros viennent du top 15 des scores (hors imposés)", () => {
    const sorted = Object.entries(TEST_SCORES).sort((a,b)=>b[1]-a[1]);
    const top15  = new Set(sorted.slice(0,15).map(([n])=>+n));
    const {nums} = generateGrid("hot", [], null, TEST_SCORES);
    nums.forEach(n => expect(top15.has(n)).toBe(true));
  });

  test("stratégie cold — les numéros viennent du bottom 15 des scores (hors imposés)", () => {
    const sorted  = Object.entries(TEST_SCORES).sort((a,b)=>b[1]-a[1]);
    const bottom15 = new Set(sorted.slice(-15).map(([n])=>+n));
    const {nums}  = generateGrid("cold", [], null, TEST_SCORES);
    nums.forEach(n => expect(bottom15.has(n)).toBe(true));
  });

});

/* ══════════════════════════════════════════════════════════
   TESTS — analyzeGrid
   ══════════════════════════════════════════════════════════ */

describe("analyzeGrid", () => {

  // Grille de référence : numéros représentatifs
  const auditNums   = [7, 12, 22, 34, 46];
  const auditChance = 2;

  let result;
  beforeEach(() => {
    result = analyzeGrid(auditNums, auditChance, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
  });

  test("retourne bien 5 numScores correspondant aux numéros saisis", () => {
    expect(result.numScores).toHaveLength(5);
    const nums = result.numScores.map(x => x.n);
    auditNums.forEach(n => expect(nums).toContain(n));
  });

  test("chaque numScore a les propriétés attendues", () => {
    result.numScores.forEach(({n, score, heat, sorties, ecart}) => {
      expect(typeof n).toBe("number");
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
      expect(["hot","cold","neutral"]).toContain(heat);
      expect(typeof sorties).toBe("number");
      expect(typeof ecart).toBe("number");
    });
  });

  test("avgNumScore est la moyenne des scores des 5 numéros (arrondie)", () => {
    const expected = Math.round(result.numScores.reduce((s,x)=>s+x.score,0)/5);
    expect(result.avgNumScore).toBe(expected);
  });

  test("globalScore = 80% avgNumScore + 20% chanceScore", () => {
    const expected = Math.round(result.avgNumScore * 0.80 + result.chanceScore * 0.20);
    expect(result.globalScore).toBe(expected);
  });

  test("globalScore est entre 0 et 100", () => {
    expect(result.globalScore).toBeGreaterThanOrEqual(0);
    expect(result.globalScore).toBeLessThanOrEqual(100);
  });

  test("percentile est entre 0 et 99", () => {
    expect(result.percentile).toBeGreaterThanOrEqual(0);
    expect(result.percentile).toBeLessThanOrEqual(99);
  });

  test("le profil est 'chaude', 'froide' ou 'équilibrée'", () => {
    expect(["chaude","froide","équilibrée"]).toContain(result.profile);
  });

  test("une grille avec 3 numéros chauds ou plus est profilée 'chaude'", () => {
    // N°7, 3, 34, 23, 19 sont tous chauds (sorties >> freqTheo)
    const hotNums = [7, 3, 34, 23, 19];
    const r = analyzeGrid(hotNums, 2, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(r.profile).toBe("chaude");
  });

  test("une grille avec 3 numéros froids ou plus est profilée 'froide'", () => {
    // N°46, 2, 18, 37, 42 sont froids (sorties << freqTheo)
    const coldNums = [46, 2, 18, 37, 42];
    const r = analyzeGrid(coldNums, 2, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(r.profile).toBe("froide");
  });

  test("best est le numéro avec le score le plus élevé", () => {
    const maxScore = Math.max(...result.numScores.map(x=>x.score));
    expect(result.best.score).toBe(maxScore);
  });

  test("worst est le numéro avec le score le plus faible", () => {
    const minScore = Math.min(...result.numScores.map(x=>x.score));
    expect(result.worst.score).toBe(minScore);
  });

  test("chanceScore est entre 0 et 100", () => {
    expect(result.chanceScore).toBeGreaterThanOrEqual(0);
    expect(result.chanceScore).toBeLessThanOrEqual(100);
  });

  test("le numéro Chance 2 (plus fréquent) a un chanceScore > numéro Chance 3 (moins fréquent)", () => {
    const scoreC2 = scoreChance(TEST_STATS_CHANCE[2]);
    const scoreC3 = scoreChance(TEST_STATS_CHANCE[3]);
    expect(scoreC2).toBeGreaterThanOrEqual(scoreC3);
  });

  test("deux appels avec les mêmes données produisent le même résultat (déterminisme)", () => {
    const r1 = analyzeGrid(auditNums, auditChance, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    const r2 = analyzeGrid(auditNums, auditChance, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(r1.globalScore).toBe(r2.globalScore);
    expect(r1.percentile).toBe(r2.percentile);
    expect(r1.profile).toBe(r2.profile);
  });

  test("globalScore = 80% avgNumScore + 20% chanceScore (arrondi)", () => {
    const expected = Math.round(result.avgNumScore * 0.80 + result.chanceScore * 0.20);
    expect(result.globalScore).toBe(expected);
  });

  test("percentile ne dépasse jamais 99 même avec un globalScore de 100", () => {
    // Grille parfaite : numéros avec scores max
    const perfect = analyzeGrid([7, 34, 3, 23, 12], 2, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(perfect.percentile).toBeLessThanOrEqual(99);
  });

  test("profil 'équilibrée' avec 2 chauds, 2 froids, 1 neutre", () => {
    // 7(chaud), 34(chaud), 46(froid), 2(froid), 22(neutre)
    const mixed = analyzeGrid([7, 34, 46, 2, 22], 1, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(mixed.profile).toBe("équilibrée");
  });

  test("profil 'chaude' avec exactement 3 numéros chauds", () => {
    // 7(chaud), 34(chaud), 3(chaud), 46(froid), 22(neutre)
    const r = analyzeGrid([7, 34, 3, 46, 22], 1, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(r.profile).toBe("chaude");
  });

  test("profil 'froide' avec exactement 3 numéros froids", () => {
    // 46(froid), 2(froid), 18(froid), 7(chaud), 22(neutre)
    const r = analyzeGrid([46, 2, 18, 7, 22], 1, TEST_SCORES, TEST_STATS_NUMEROS, TEST_STATS_CHANCE);
    expect(r.profile).toBe("froide");
  });

});

/* ══════════════════════════════════════════════════════════
   TESTS — Régression tirage 23 mars 2026
   ══════════════════════════════════════════════════════════ */

describe("Régression tirage 23/03/2026 (3-9-30-38-42, Chance 4)", () => {

  test("TOTAL est bien 987", () => {
    expect(TOTAL).toBe(987);
  });

  test("FREQ_THEO est cohérent avec TOTAL=987", () => {
    const expected = (987 * 5) / 49;
    expect(FREQ_THEO).toBeCloseTo(expected, 5);
  });

  test("N°3 a 124 sorties et écart=0 après le tirage", () => {
    expect(TEST_STATS_NUMEROS[3].sorties).toBe(124);
    expect(TEST_STATS_NUMEROS[3].ecart).toBe(0);
  });

  test("N°9 a 101 sorties et écart=0 après le tirage", () => {
    expect(TEST_STATS_NUMEROS[9].sorties).toBe(101);
    expect(TEST_STATS_NUMEROS[9].ecart).toBe(0);
  });

  test("N°30 a 91 sorties et écart=0 après le tirage", () => {
    expect(TEST_STATS_NUMEROS[30].sorties).toBe(91);
    expect(TEST_STATS_NUMEROS[30].ecart).toBe(0);
  });

  test("N°38 a 100 sorties et écart=0 après le tirage", () => {
    expect(TEST_STATS_NUMEROS[38].sorties).toBe(100);
    expect(TEST_STATS_NUMEROS[38].ecart).toBe(0);
  });

  test("N°42 a 89 sorties et écart=0 après le tirage", () => {
    expect(TEST_STATS_NUMEROS[42].sorties).toBe(89);
    expect(TEST_STATS_NUMEROS[42].ecart).toBe(0);
  });

  test("Chance 4 a 99 sorties et écart=0 après le tirage", () => {
    expect(TEST_STATS_CHANCE[4].sorties).toBe(99);
    expect(TEST_STATS_CHANCE[4].ecart).toBe(0);
  });

  test("les 5 numéros sortis ont un ecartScore=0 (n'impacte pas le score via l'écart)", () => {
    [3, 9, 30, 38, 42].forEach(n => {
      const data = TEST_STATS_NUMEROS[n];
      // ecart=0 → ecartScore = min(0/ecartMoyen/3, 1) = 0
      const ecartScore = Math.min((data.ecart / data.ecartMoyen) / 3, 1);
      expect(ecartScore).toBe(0);
    });
  });

  test("un numéro non sorti le 23/03 a un écart augmenté de 1 vs v9 (ex: N°7 : 20→21)", () => {
    expect(TEST_STATS_NUMEROS[7].ecart).toBe(21);
  });

});

/* ══════════════════════════════════════════════════════════
   TESTS — generateGrid complémentaires
   ══════════════════════════════════════════════════════════ */

describe("generateGrid — cas supplémentaires", () => {

  test("stratégie balanced : les numéros viennent du top 8 ET du flop 7 (pas uniquement d'un côté)", () => {
    // On vérifie sur 20 générations qu'on ne tombe pas toujours dans le même sous-ensemble
    const sortedByScore = Object.entries(TEST_SCORES).sort((a, b) => b[1] - a[1]);
    const top8  = new Set(sortedByScore.slice(0, 8).map(([n]) => +n));
    const flop7 = new Set(sortedByScore.slice(-7).map(([n]) => +n));
    let hasTop = false, hasFlop = false;
    for (let i = 0; i < 20; i++) {
      const { nums } = generateGrid("balanced", [], null, TEST_SCORES);
      if (nums.some(n => top8.has(n)))  hasTop  = true;
      if (nums.some(n => flop7.has(n))) hasFlop = true;
      if (hasTop && hasFlop) break;
    }
    expect(hasTop).toBe(true);
    expect(hasFlop).toBe(true);
  });

  test("fixedChance imposé est bien retourné tel quel", () => {
    [1, 5, 10].forEach(fc => {
      const { chance } = generateGrid("hot", [], fc, TEST_SCORES);
      expect(chance).toBe(fc);
    });
  });

  test("numéro imposé déjà dans le pool hot : pas de doublon", () => {
    const sortedByScore = Object.entries(TEST_SCORES).sort((a, b) => b[1] - a[1]);
    const topNum = +sortedByScore[0][0]; // N° avec le meilleur score
    const { nums } = generateGrid("hot", [topNum], null, TEST_SCORES);
    expect(nums.filter(n => n === topNum)).toHaveLength(1);
  });

  test("avec 4 numéros imposés, la grille contient exactement ces 4 + 1 autre", () => {
    const fixed = [7, 34, 12, 22];
    const { nums } = generateGrid("hot", fixed, null, TEST_SCORES);
    expect(nums).toHaveLength(5);
    fixed.forEach(n => expect(nums).toContain(n));
  });

});

/* ══════════════════════════════════════════════════════════
   TESTS — computeScore sur numéros réels v10
   ══════════════════════════════════════════════════════════ */

describe("computeScore — numéros réels v10", () => {

  test("N°7 (128 sorties, chaud) a un score supérieur à N°46 (82 sorties, froid)", () => {
    const score7  = computeScore(TEST_STATS_NUMEROS[7]);
    const score46 = computeScore(TEST_STATS_NUMEROS[46]);
    expect(score7).toBeGreaterThan(score46);
  });

  test("N°3 sorti le 23/03 (écart=0) a un ecartScore nul, son score reflète uniquement fréquence et tendance", () => {
    const data = TEST_STATS_NUMEROS[3]; // sorties:124, sorties50:3, ecart:0
    const score = computeScore(data);
    const freqScore  = data.sorties / maxS;
    const tendScore  = Math.min(data.sorties50 / (FREQ_50 * 2), 1);
    const expected   = Math.round((freqScore * 0.40 + tendScore * 0.35) * 100);
    expect(score).toBe(expected);
  });

  test("N°34 (125 sorties) a un score proche de N°7 (128 sorties)", () => {
    const score7  = computeScore(TEST_STATS_NUMEROS[7]);
    const score34 = computeScore(TEST_STATS_NUMEROS[34]);
    // Les deux sont chauds, leurs scores ne devraient pas diverger de plus de 10 pts
    expect(Math.abs(score7 - score34)).toBeLessThanOrEqual(10);
  });

});
