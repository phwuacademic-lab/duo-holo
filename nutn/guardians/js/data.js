// 數值與文字：想調整平衡，改這個檔案就好
export const DIFF = {
  fresh: { n: '新生', flat: 2, regenDelay: 2, regen: 16 },
  soph: { n: '大二', regenDelay: 5.5, regen: 16 },
  senior: { n: '大四', drone: { hp: 46, dmg: 12, tele: .56, cd: [1.1, 2], sp: [.017, .048] }, dog: { hp: 150, dmg: 11, burst: 4, cd: [1.6, 2.7], sp: [.034, .085], lunge: 25, run: 5.8 }, tok: 3, gap: .8, see: .17, regenDelay: 7, regen: 12, boss: 1680, pow: 1, patrol: [2, 3], waves: [[3, 3], [5, 3], [5, 5]], max: 10, every: 6.5, extra: 9 },
  grad: { n: '研究生', drone: { hp: 52, dmg: 15, tele: .46, cd: [.9, 1.6], sp: [.015, .04] }, dog: { hp: 180, dmg: 14, burst: 5, cd: [1.2, 2.1], sp: [.03, .072], lunge: 34, run: 6.2 }, tok: 4, gap: .55, see: .22, regenDelay: 9, regen: 8, boss: 2200, pow: 1.19, patrol: [3, 3], waves: [[4, 4], [6, 4], [6, 6]], max: 12, every: 5, extra: 13 }
};
export const BASE = {
  drone: { hp: 38, dmg: 9, tele: .68, cd: [1.4, 2.5], sp: [.02, .058], burst: 2, gap: .2 },
  dog: { hp: 120, dmg: 8, tele: .62, burst: 3, gap: .17, cd: [2.1, 3.4], sp: [.04, .1], lunge: 18, run: 5.3 },
  tok: 2, gap: 1.05, see: .13, boss: 1280, pow: .78, patrol: [1, 2], waves: [[2, 2], [4, 2], [3, 4]], max: 8, every: 8.5, extra: 6
};
export const GUN = {
  rifle: { n: '脈衝步槍', mag: 30, res: 150, rpm: 750, dmg: 28, auto: 1, ads: .18, hip: .0125, aim: .0012, mv: .013, kick: [.0105, .0042], reload: [2.05, 2.5] },
  sniper: { n: '長程狙擊槍', mag: 5, res: 25, rpm: 46, dmg: 260, ads: .27, hip: .05, aim: .0001, mv: .03, kick: [.05, .012], reload: [2.6, 3.1] },
  pistol: { n: '校衛手槍', mag: 15, res: Infinity, rpm: 400, dmg: 36, ads: .14, hip: .0105, aim: .0017, mv: .0065, kick: [.017, .005], reload: [1.4, 1.75] }
};
export const ZOOM = { rifle: [['1.4 倍', 52], ['2 倍', 38], ['3 倍', 26]], sniper: [['4 倍', 20], ['6 倍', 13], ['8 倍', 9.5]], pistol: [['1.2 倍', 60], ['1.4 倍', 52], ['1.6 倍', 46]] };
export const MODES = {
  mission: ['守護校園', '關掉三座失控的配電箱，擊倒機房主機，再到北側校門搭接駁車。'],
  rescue: ['救援行動', '找齊保險絲和電纜，修好配電箱，再護送受困的研究生搭車。'],
  night: ['生存', '擋下一輪又一輪的巡邏機器。每輪結束都有補給，挑戰最高分。'],
  defend: ['守點', '在紅樓正門前的圈內守滿 90 秒。離開圈子，防線就會下降。'],
  timed: ['限時挑戰', '兩分鐘內關掉三座配電箱並趕上接駁車。這趟沒有主機戰。'],
  explore: ['自由探索', '收起裝備，在校園散步，或爬上鐘樓看看。可以隨時切換天氣。']
};
export const EXTRA = { duel: ['主機決戰', '直接對上機房主機，擊倒後搭車撤離。', 'three'], relay: ['限時接駁', '從格致樓出發，35 秒內把研究生送到校門。', 'fix'], train: ['新手教學', '一步一步熟悉操作。'] };
export const MEDAL = {
  fix: ['來電了', '修好或關掉第一座配電箱'], three: ['全校斷電', '守護校園中關掉三座配電箱'], mission: ['準時下班', '完成守護校園'], rescue: ['論文救星', '完成救援行動'], night: ['夜間值班', '生存模式守過三輪'],
  defend: ['紅樓在我在', '完成守點'], timed: ['分秒必爭', '完成限時挑戰'], explore: ['登高望遠', '在自由探索爬上鐘樓'], relay: ['使命必達', '完成限時接駁'], duel: ['關機重開', '完成主機決戰']
};
// 生存模式：每輪數量、機械犬比例、間隔、體力與傷害倍率
export const WAVE = { first: 3.5, rest: 9, count: e => Math.min(4 + 2 * e + (e % 3 ? 0 : 2), 28), dog: e => Math.min(.6, .34 + .025 * e), gap: e => Math.max(.4, 1.05 - .05 * e), hp: e => Math.min(2.2, 1 + .06 * (e - 1)), dmg: e => Math.min(1.8, 1 + .045 * (e - 1)), more: e => Math.min(5, e >> 1) };
export const WX = { auto: '自動', sun: '晴天', cloud: '陰天', rain: '下雨', dusk: '黃昏', night: '夜晚' };
