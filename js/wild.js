'use strict';
/* 台灣道 — 保育區與台灣特有種動物圖鑑、動物保育員、火山大總統 */

/* =================== 動物資料 =================== */
// pts：越稀有分數越高、自行探索越難看到
const ANI_GROUP = {mam:{name:'哺乳類', color:'#8a6a4a'}, bird:{name:'鳥類', color:'#3d7aa8'}, fish:{name:'魚類', color:'#2f8fa8'}, amph:{name:'兩棲類', color:'#5f9a4a'}, bug:{name:'昆蟲', color:'#8d5bb5'}};
const ANIMALS = {
  leopardcat:{name:'石虎',       g:'mam',  pts:5, tag:'瀕危保育類', note:'額頭有兩條白線，耳後有白斑'},
  bear:      {name:'台灣黑熊',   g:'mam',  pts:5, tag:'特有亞種',   note:'胸前有白色 V 字形的月牙'},
  salmon:    {name:'櫻花鉤吻鮭', g:'fish', pts:5, tag:'特有亞種',   note:'國寶魚，只住在七家灣溪'},
  dolphin:   {name:'台灣白海豚', g:'mam',  pts:5, tag:'特有亞種',   note:'粉紅色的海豚，極度瀕危'},
  pangolin:  {name:'穿山甲',     g:'mam',  pts:4, tag:'特有亞種',   note:'全身鱗片，遇到危險會捲成球'},
  mikado:    {name:'帝雉',       g:'bird', pts:3, tag:'特有種',     note:'住在高山的「迷霧中的王者」'},
  swinhoe:   {name:'藍腹鷴',     g:'bird', pts:3, tag:'特有種',     note:'藍色身體配白色背羽'},
  sambar:    {name:'台灣水鹿',   g:'mam',  pts:3, tag:'特有亞種',   note:'台灣最大的草食動物'},
  marten:    {name:'黃喉貂',     g:'mam',  pts:3, tag:'特有亞種',   note:'喉嚨一片金黃，動作超快'},
  swallowtail:{name:'寬尾鳳蝶',  g:'bug',  pts:3, tag:'特有種',     note:'國寶蝶，後翅有寬寬的尾突'},
  sika:      {name:'台灣梅花鹿', g:'mam',  pts:3, tag:'特有亞種',   note:'曾在野外絕跡，在墾丁復育成功'},
  salamander:{name:'觀霧山椒魚', g:'amph', pts:3, tag:'特有種',     note:'冰河時期留下來的活化石'},
  serow:     {name:'長鬃山羊',   g:'mam',  pts:2, tag:'特有種',     note:'在峭壁上跳躍的攀岩高手'},
  muntjac:   {name:'山羌',       g:'mam',  pts:2, tag:'特有亞種',   note:'叫聲像狗吠的小型鹿'},
  moltrecht: {name:'莫氏樹蛙',   g:'amph', pts:2, tag:'特有種',     note:'綠色身體，眼睛是橘紅色'},
  chulo:     {name:'諸羅樹蛙',   g:'amph', pts:2, tag:'特有種',     note:'身體兩側有一條白線'},
  magpie:    {name:'台灣藍鵲',   g:'bird', pts:1, tag:'特有種',     note:'紅嘴藍身，尾巴長長的'},
  macaque:   {name:'台灣獼猴',   g:'mam',  pts:1, tag:'特有種',     note:'台灣唯一的野生猴子'},
};
const ANI_KEYS = Object.keys(ANIMALS);
// 每個保育區住著哪些動物
const ECO_POOL = {
  '拉拉山':   ['swallowtail','moltrecht','swinhoe','magpie','macaque'],
  '苗栗淺山': ['leopardcat','pangolin','magpie','macaque'],
  '雪霸':     ['salmon','salamander','bear','mikado','marten','serow'],
  '通霄海岸': ['dolphin','leopardcat','magpie'],
  '塔塔加':   ['bear','mikado','sambar','marten','serow'],
  '鰲鼓濕地': ['chulo','dolphin','magpie'],
  '茂林':     ['pangolin','swinhoe','muntjac','macaque','magpie'],
  '福山植物園':['swinhoe','moltrecht','muntjac','macaque','magpie'],
  '布洛灣':   ['bear','mikado','marten','serow','macaque'],
  '瓦拉米':   ['bear','sambar','muntjac','serow','macaque'],
  '海岸山脈': ['pangolin','swinhoe','muntjac','macaque'],
  '知本森林': ['pangolin','swinhoe','macaque','magpie'],
  '社頂':     ['sika','macaque','muntjac'],
};
const SPOT = {1:.9, 2:.75, 3:.55, 4:.4, 5:.28};   // 自行探索看到的機率
const GUIDE_COST = 2;

/* =================== 動物插畫（viewBox 0 0 80 60） =================== */
const grass = (y=52,c='#7aa35a') => `<path d="M6 ${y}q2 -6 3 0M12 ${y}q1 -5 3 0M64 ${y}q2 -6 3 0M70 ${y}q1 -5 3 0" stroke="${c}" stroke-width="1.2" fill="none"/>`;
const eye = (x,y,r=1.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2420"/><circle cx="${x+r*.35}" cy="${y-r*.35}" r="${r*.35}" fill="#fff"/>`;
const ANI_ART = {
  leopardcat: SH(40,53,22)+`<path d="M54 46q14 2 12 -10q-1 -3 -3 -1q1 8 -9 7z" fill="#c99a52"/>${[[60,42],[63,38],[64,34]].map(([x,y])=>`<path d="M${x-1.6} ${y}h3" stroke="#3b2a1a" stroke-width="1.6"/>`).join('')}<path d="M26 52q-2 -14 6 -20q8 -4 16 0q8 6 6 20z" fill="#d9ab62"/>${dots([[32,40],[38,38],[44,40],[30,46],[36,45],[42,46],[48,45],[34,50],[46,50]],'#4a3420',1.2)}<path d="M26 22l3 -9l6 6zM54 22l-3 -9l-6 6z" fill="#c99a52"/><path d="M27.6 19l1.6 -4.4l3 3zM52.4 19l-1.6 -4.4l-3 3z" fill="#3b2a1a"/><ellipse cx="40" cy="27" rx="14" ry="11" fill="#d9ab62"/><path d="M37 17v7M43 17v7" stroke="#fbf6ea" stroke-width="1.6" stroke-linecap="round"/><path d="M35 17v5M45 17v5" stroke="#3b2a1a" stroke-width="1"/>${eye(34.6,27,1.8)}${eye(45.4,27,1.8)}<ellipse cx="40" cy="33" rx="5" ry="3.6" fill="#fbf6ea"/><path d="M38.6 31.4h2.8l-1.4 1.6z" fill="#c8606a"/><path d="M40 33v1.4M40 34.4q-2 1.4 -3 0M40 34.4q2 1.4 3 0" stroke="#3b2a1a" stroke-width=".6" fill="none"/><path d="M28 31h5M28 33.4l5 -.6M52 31h-5M52 33.4l-5 -.6" stroke="#fff" stroke-width=".5"/>`,
  bear: SH(40,53,26)+`<path d="M14 50q-2 -18 14 -24q12 -4 26 0q14 6 12 24z" fill="#2b2626"/><path d="M18 50v4h8v-4M54 50v4h8v-4" fill="#2b2626" stroke="#2b2626" stroke-width="2"/><path d="M30 34q10 8 20 0q-4 6 -10 7q-6 -1 -10 -7z" fill="#f2ead6"/><circle cx="26" cy="13" r="5" fill="#2b2626"/><circle cx="54" cy="13" r="5" fill="#2b2626"/><circle cx="26" cy="13" r="2.4" fill="#5a4a4a"/><circle cx="54" cy="13" r="2.4" fill="#5a4a4a"/><ellipse cx="40" cy="22" rx="14" ry="12" fill="#2b2626"/><ellipse cx="40" cy="27" rx="6.4" ry="4.6" fill="#8a6a52"/><ellipse cx="40" cy="24.6" rx="2.6" ry="1.8" fill="#14100f"/>${eye(34,20,1.5)}${eye(46,20,1.5)}<path d="M38 28.4q2 1.4 4 0" stroke="#14100f" stroke-width=".7" fill="none"/>`,
  salmon: `<rect x="0" y="40" width="80" height="20" fill="#9fd3dc" opacity=".35"/><path d="M4 46q6 -2 12 0t12 0M50 50q6 -2 12 0t12 0" stroke="#7fb8d6" stroke-width="1" fill="none"/><path d="M12 30q14 -12 38 -8q10 2 16 8q-6 6 -16 8q-24 4 -38 -8z" fill="#9aa6a0"/><path d="M14 31q14 -6 36 -6q10 1 15 5q-5 4 -15 6q-22 3 -36 -5z" fill="#d9c9c4"/><path d="M12 30l-8 -8l2 8l-2 8z" fill="#7d8a86"/>${[22,30,38,46].map(x=>`<ellipse cx="${x}" cy="29" rx="2.6" ry="4" fill="#6a5a7a" opacity=".75"/>`).join('')}${dots([[26,25],[34,24],[42,24],[50,26],[28,33],[44,33]],'#3b3a4a',.6)}<path d="M18 30q16 3 40 -1" stroke="#e8a4b4" stroke-width="1.6" fill="none" opacity=".8"/>${eye(59,28,1.3)}<path d="M64 31q-3 1 -5 0" stroke="#5a5a5a" stroke-width=".7" fill="none"/><path d="M40 21l4 -5l3 6z M34 37l3 4l3 -3z" fill="#7d8a86"/>`,
  dolphin: `<rect x="0" y="42" width="80" height="18" fill="#7fb8d6" opacity=".4"/><path d="M0 44q8 -3 16 0t16 0t16 0t16 0t16 0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/><path d="M14 40q6 -20 30 -22q14 0 22 8l6 -1q-2 4 -6 5q-6 12 -26 14q-16 2 -26 -4z" fill="#f2c4c8"/><path d="M44 18q2 -6 8 -8q-2 6 0 9z" fill="#eab0b8"/><path d="M14 40l-8 2l4 -5l-4 -5l8 3z" fill="#eab0b8"/><path d="M22 40q14 4 30 -2" stroke="#fbe4e6" stroke-width="2" fill="none"/>${dots([[30,28],[36,26],[42,30],[48,28],[26,34]],'#c99aa0',.8)}${eye(62,27,1.1)}<path d="M72 31q-4 2 -8 0" stroke="#c9909a" stroke-width=".7" fill="none"/><path d="M6 20q2 -3 4 0M74 14q2 -3 4 0" stroke="#fff" stroke-width="1" fill="none"/>`,
  pangolin: SH(40,53,30)+`<path d="M8 44q4 -2 10 -4q10 -12 26 -12q14 0 20 8q8 10 12 2q2 -6 -2 -10q4 2 5 8q1 12 -12 14q-10 2 -18 -2q-10 4 -22 2q-12 0 -19 -6z" fill="#9a7a56"/>${[[22,36],[29,32],[36,30],[43,30],[50,32],[56,36],[26,40],[33,37],[40,36],[47,37],[54,41],[61,42],[67,40],[70,35]].map(([x,y],k)=>`<path d="M${x-3.4} ${y+1.6}q3.4 -5 6.8 0q-3.4 2.6 -6.8 0z" fill="${k%2?'#b8936a':'#c4a078'}" stroke="#7a5a3a" stroke-width=".5"/>`).join('')}<path d="M18 40q-6 0 -12 3q4 3 10 2z" fill="#c9a07a"/>${eye(14,41,.9)}<path d="M20 46l-2 6M28 46l-1 6M44 46l1 6M52 45l2 6" stroke="#6a4a2e" stroke-width="2.4" stroke-linecap="round"/><path d="M17 52l-2 1M26 52l-2 1M44 52l2 1M53 51l2 1" stroke="#3b2a1a" stroke-width=".9"/>`,
  mikado: SH(40,53,24)+`<path d="M40 40L76 54L72 56L36 44z" fill="#2b2f3a"/>${[46,52,58,64,70].map(x=>`<path d="M${x} ${42+(x-40)*.39}l-1 2.4" stroke="#fbfaf6" stroke-width="1.6"/>`).join('')}<path d="M18 40q0 -16 16 -18q12 0 14 12q0 10 -12 12q-16 2 -18 -6z" fill="#2f3a52"/><path d="M22 36q6 -6 14 -4q6 2 8 6" stroke="#4a5a7a" stroke-width="1" fill="none"/>${[[26,34],[32,32],[38,34],[30,38],[36,38]].map(([x,y])=>`<path d="M${x-2} ${y}q2 2 4 0" stroke="#5a6a8a" stroke-width=".7" fill="none"/>`).join('')}<path d="M20 26q-2 -10 6 -12q6 0 6 8z" fill="#2b3348"/><ellipse cx="24" cy="18" rx="4" ry="3" fill="#c8302a"/>${eye(23,18,1)}<path d="M18 19l-4 1.4l4 1z" fill="#c9b48a"/><path d="M30 46l-2 7M36 46l2 7" stroke="#8a8a8a" stroke-width="1.2"/>`,
  swinhoe: SH(40,53,24)+`<path d="M44 34q20 -8 30 -2q-6 2 -10 6q-8 4 -20 2z" fill="#fbfaf6"/><path d="M48 34q14 -4 22 -1" stroke="#d6d2c8" stroke-width=".7" fill="none"/><path d="M16 40q0 -16 16 -18q12 0 16 10q2 10 -10 14q-16 4 -22 -6z" fill="#2f4a8a"/><path d="M30 24q10 -2 16 6q-4 -1 -8 0q-6 -2 -8 -6z" fill="#fbfaf6"/><path d="M38 30q6 2 8 6q-4 0 -8 -2z" fill="#c8302a"/><path d="M20 28q-2 -12 6 -14q6 0 6 8q-4 6 -12 6z" fill="#243a70"/><path d="M24 12q2 -4 6 -2q-2 1 -2 4z" fill="#fbfaf6"/><ellipse cx="24" cy="20" rx="3.6" ry="3" fill="#c8302a"/>${eye(23.4,20,1)}<path d="M18 21l-4 1.4l4 1z" fill="#c9b48a"/><path d="M28 46l-2 7M34 46l2 7" stroke="#c8453a" stroke-width="1.2"/>`,
  sambar: SH(40,53,26)+`<path d="M20 50l2 -14M58 50l-2 -14M28 50l1 -12M50 50l-1 -12" stroke="#5a4030" stroke-width="3" stroke-linecap="round"/><path d="M18 38q0 -14 18 -14h12q16 0 16 12q0 6 -8 6h-30q-8 0 -8 -4z" fill="#7a5a3e"/><path d="M60 30l4 -2" stroke="#5a4030" stroke-width="3"/><path d="M58 30q2 -10 6 -14q6 2 6 8q-2 8 -8 8z" fill="#7a5a3e"/><path d="M62 16l-4 -10M62 16l2 -11M60 11l-5 -2M63 10l4 -3" stroke="#a8875a" stroke-width="1.6" stroke-linecap="round"/><path d="M68 18l5 -3l-1 4z" fill="#6a4a30"/>${eye(66,22,1.1)}<ellipse cx="70" cy="27" rx="2" ry="1.4" fill="#2b2420"/><path d="M22 30q10 -4 24 -4" stroke="#a8875a" stroke-width="1" fill="none" opacity=".6"/>`,
  marten: `<path d="M8 44q14 -4 22 2q10 6 22 2q12 -4 20 -12" stroke="#7a5a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`+SH(40,53,26)+`<path d="M14 44q0 -12 14 -14h20q14 0 16 8q0 6 -8 8h-34q-8 0 -8 -2z" fill="#6a4a30"/><path d="M60 40q10 4 14 12" stroke="#2b2420" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 32q8 -2 12 4q-4 6 -12 4z" fill="#f2c14e"/><path d="M50 28q4 -10 12 -10q8 2 8 8q-2 6 -8 8q-8 0 -12 -6z" fill="#2b2420"/><path d="M58 18l2 -4l3 4z" fill="#2b2420"/>${eye(64,24,1.1)}<ellipse cx="70" cy="26" rx="1.6" ry="1.2" fill="#14100f"/><path d="M20 46v6M28 46v6M48 46v6" stroke="#3b2a1a" stroke-width="2.4" stroke-linecap="round"/>`,
  swallowtail: `<g transform="translate(40,28)"><path d="M-2 -2L-30 -18Q-36 -6 -26 2Q-14 4 -2 2Z" fill="#1f1f24"/><path d="M2 -2L30 -18Q36 -6 26 2Q14 4 2 2Z" fill="#1f1f24"/><path d="M-2 2Q-20 2 -24 12Q-22 20 -14 20L-12 30Q-6 30 -6 22Q-2 14 -2 6Z" fill="#1f1f24"/><path d="M2 2Q20 2 24 12Q22 20 14 20L12 30Q6 30 6 22Q2 14 2 6Z" fill="#1f1f24"/><path d="M-6 6Q-16 6 -18 12Q-14 16 -8 14Z" fill="#fbfaf6"/><path d="M6 6Q16 6 18 12Q14 16 8 14Z" fill="#fbfaf6"/>${[[-20,16],[20,16],[-14,18],[14,18]].map(([x,y])=>`<path d="M${x-1.6} ${y}q1.6 -1.6 3.2 0" stroke="#d6402a" stroke-width="1.2" fill="none"/>`).join('')}<path d="M-28 -14L-6 -1M-24 -6L-6 0M28 -14L6 -1M24 -6L6 0" stroke="#3a3a46" stroke-width=".5"/><ellipse cx="0" cy="4" rx="1.8" ry="10" fill="#2b2420"/><path d="M-1 -6q-3 -6 -7 -8M1 -6q3 -6 7 -8" stroke="#2b2420" stroke-width=".8" fill="none"/><circle cx="-8" cy="-14" r=".9" fill="#2b2420"/><circle cx="8" cy="-14" r=".9" fill="#2b2420"/></g>`,
  sika: SH(40,53,26)+`<path d="M22 50l2 -12M56 50l-2 -12M30 50l1 -10M48 50l-1 -10" stroke="#8a5a2e" stroke-width="2.6" stroke-linecap="round"/><path d="M18 38q0 -12 18 -12h12q14 0 14 10q0 6 -8 6h-28q-8 0 -8 -4z" fill="#b9733a"/>${dots([[26,30],[32,29],[38,30],[44,29],[50,30],[28,35],[35,34],[42,35],[49,34],[24,38],[54,36]],'#fbf6ea',1.2)}<path d="M56 30q2 -8 6 -10q6 2 6 7q-2 6 -8 6z" fill="#b9733a"/><path d="M62 20l-3 -8M62 20l3 -8M60 15l-3 -2M64 15l3 -2" stroke="#8a6a4a" stroke-width="1.4" stroke-linecap="round"/><path d="M66 21l5 -2l-1 4z" fill="#a8622e"/>${eye(64,25,1)}<ellipse cx="68" cy="30" rx="1.6" ry="1.2" fill="#2b2420"/><path d="M16 36q-3 0 -3 3q2 0 3 -1z" fill="#fbf6ea"/>`,
  salamander: `<path d="M6 48h68" stroke="#8a7a62" stroke-width="1" opacity=".5"/><ellipse cx="40" cy="48" rx="30" ry="3" fill="#6a5a4a" opacity=".15"/><path d="M14 40q10 -10 26 -8q12 2 18 4q8 -2 16 4q-8 0 -14 2q-10 4 -22 4q-16 0 -24 -6z" fill="#6a5a3e"/><path d="M58 36q8 -4 14 -2" stroke="#6a5a3e" stroke-width="5" stroke-linecap="round" fill="none"/>${dots([[22,38],[30,36],[38,35],[46,36],[52,38],[26,41],[42,40]],'#c9a45a',.9)}<ellipse cx="16" cy="38" rx="6" ry="4.4" fill="#6a5a3e"/>${eye(14,36.4,1.2)}<path d="M10 39q3 1.4 6 1" stroke="#3b2a1a" stroke-width=".6" fill="none"/><path d="M22 42l-4 6M30 42l2 6M44 41l-3 7M52 40l3 7" stroke="#6a5a3e" stroke-width="2.2" stroke-linecap="round"/>`,
  serow: `<path d="M48 54L60 30L80 54z" fill="#8a8a7a" opacity=".5"/>`+SH(40,53,24)+`<path d="M20 50l2 -12M52 50l-2 -12M28 50l1 -10M46 50l-1 -10" stroke="#2b2420" stroke-width="2.6" stroke-linecap="round"/><path d="M16 38q0 -12 16 -12h12q14 0 14 10q0 6 -8 6h-26q-8 0 -8 -4z" fill="#4a3a30"/><path d="M40 26q8 -6 14 -2q-6 2 -8 6z" fill="#2b2420"/><path d="M52 30q2 -10 8 -12q6 2 6 8q-2 8 -8 8z" fill="#4a3a30"/><path d="M58 18l-2 -6M62 18l0 -6" stroke="#bfb39a" stroke-width="1.6" stroke-linecap="round"/><path d="M54 18l-3 -3l1 4z" fill="#4a3a30"/>${eye(62,24,1)}<ellipse cx="65" cy="30" rx="2" ry="1.4" fill="#e9e2cf"/>`,
  muntjac: SH(40,53,22)+`<path d="M26 50l2 -10M52 50l-2 -10M32 50l1 -8M46 50l-1 -8" stroke="#8a4a24" stroke-width="2.2" stroke-linecap="round"/><path d="M22 40q0 -10 14 -10h10q12 0 12 8q0 5 -6 5h-24q-6 0 -6 -3z" fill="#b9622e"/><path d="M54 34q2 -8 6 -9q6 2 6 6q-2 6 -8 6z" fill="#b9622e"/><path d="M59 25l-1 -6M62 25l1 -6" stroke="#6a4a2a" stroke-width="1.2" stroke-linecap="round"/><path d="M58 19l-2 -1M63 19l2 -1" stroke="#6a4a2a" stroke-width="1"/><path d="M57 27l-4 -2l1 4z" fill="#a8562a"/>${eye(62,30,1)}<path d="M60 29l2 3" stroke="#3b2a1a" stroke-width=".6"/><ellipse cx="66" cy="34" rx="1.6" ry="1.2" fill="#2b2420"/><path d="M22 37q-3 0 -2 3z" fill="#fbf6ea"/><path d="M8 18q3 -4 6 0M12 14q3 -4 6 0" stroke="#8a7a62" stroke-width="1" fill="none"/>`,
  moltrecht: `<path d="M8 48q32 -10 64 0" stroke="#5a8a3a" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="46" rx="26" ry="2.6" fill="#3b2a1a" opacity=".08"/><path d="M18 42q-4 -16 22 -18q24 2 22 18q-8 4 -22 4q-14 0 -22 -4z" fill="#6aba4a"/><path d="M22 40q18 4 36 0" stroke="#e9f2d6" stroke-width="2" fill="none" opacity=".8"/><circle cx="30" cy="25" r="5.4" fill="#6aba4a"/><circle cx="50" cy="25" r="5.4" fill="#6aba4a"/><circle cx="30" cy="25" r="3.4" fill="#e8601a"/><circle cx="50" cy="25" r="3.4" fill="#e8601a"/><ellipse cx="30" cy="25" rx="2.2" ry=".9" fill="#14100f"/><ellipse cx="50" cy="25" rx="2.2" ry=".9" fill="#14100f"/><path d="M34 33q6 3 12 0" stroke="#3a6a2a" stroke-width=".8" fill="none"/><path d="M18 42l-6 4M62 42l6 4M24 44l-2 5M56 44l2 5" stroke="#6aba4a" stroke-width="2.4" stroke-linecap="round"/>${[[11,46],[69,46],[21,49],[59,49]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#8ad06a"/>`).join('')}`,
  chulo: `<path d="M20 8v52M30 4v56" stroke="#9ab85a" stroke-width="5" opacity=".7"/><path d="M20 20h1M30 30h1" stroke="#7a9a3a" stroke-width="5"/><path d="M34 46q-4 -16 18 -18q20 2 18 16q-6 4 -18 4q-12 0 -18 -2z" fill="#7ac04a"/><path d="M36 40q8 -6 30 -2" stroke="#fbfaf6" stroke-width="2" fill="none"/><circle cx="44" cy="30" r="4.6" fill="#7ac04a"/><circle cx="60" cy="30" r="4.6" fill="#7ac04a"/><circle cx="44" cy="30" r="2.8" fill="#d9a83a"/><circle cx="60" cy="30" r="2.8" fill="#d9a83a"/><ellipse cx="44" cy="30" rx="1.8" ry=".8" fill="#14100f"/><ellipse cx="60" cy="30" rx="1.8" ry=".8" fill="#14100f"/><path d="M48 36q4 2 8 0" stroke="#3a6a2a" stroke-width=".7" fill="none"/><path d="M34 44l-6 -2M68 44l4 2" stroke="#7ac04a" stroke-width="2.4" stroke-linecap="round"/><circle cx="27" cy="41.6" r="1.6" fill="#9ad87a"/>`,
  magpie: `<path d="M6 46q30 -6 46 2" stroke="#7a5a3a" stroke-width="2.4" fill="none"/>`+`<path d="M34 40L8 54L4 50L30 36z" fill="#3d6ab8"/><path d="M8 54l-4 -4l4 0zM12 51l3 -2l-1 3z" fill="#fbfaf6"/><path d="M14 47l-2 3" stroke="#fbfaf6" stroke-width="1.4"/><path d="M30 38q0 -12 14 -12q12 0 12 10q-2 8 -12 8q-10 0 -14 -6z" fill="#3d6ab8"/><path d="M36 34q8 4 16 0" stroke="#7aa6e0" stroke-width="1" fill="none"/><path d="M44 28q2 -12 12 -12q8 2 8 8q-2 6 -10 6z" fill="#1f1f24"/>${eye(56,21,1.2)}<path d="M63 22l7 1.4l-7 2z" fill="#d6302a"/><path d="M42 44l-1 4M48 44l1 4" stroke="#d6302a" stroke-width="1.2"/>`,
  macaque: SH(40,53,24)+`<path d="M56 46q14 -2 16 -14" stroke="#8a7a62" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22 52q-4 -16 8 -22q10 -4 20 0q12 6 8 22z" fill="#9a8a6e"/><path d="M28 48q-6 -6 -2 -12M52 48q6 -6 2 -12" stroke="#8a7a62" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40" cy="22" r="13" fill="#9a8a6e"/><circle cx="27" cy="22" r="3.4" fill="#d9a89a"/><circle cx="53" cy="22" r="3.4" fill="#d9a89a"/><path d="M31 22q0 -7 9 -7q9 0 9 7q0 9 -9 9q-9 0 -9 -9z" fill="#e8b8a8"/><path d="M33 19q3 -2 6 0M41 19q3 -2 6 0" stroke="#7a5a4a" stroke-width=".8" fill="none"/>${eye(36,21,1.2)}${eye(44,21,1.2)}<path d="M38.6 25h2.8" stroke="#a87a6a" stroke-width=".8"/><path d="M37 28q3 1.6 6 0" stroke="#7a4a3a" stroke-width=".8" fill="none"/>`,
};
function aniHabitat(g){
  switch(g){
    case 'bird': return `<g fill="#fff" opacity=".65"><ellipse cx="16" cy="11" rx="8" ry="2.4"/><ellipse cx="64" cy="9" rx="9" ry="2.6"/><ellipse cx="70" cy="15" rx="6" ry="2"/></g><path d="M2 52q22 -5 40 -1M78 54q-18 -4 -34 -1" stroke="#7a5a3a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/><path d="M12 50q-1 -4 -4 -6M66 52q1 -4 4 -6" stroke="#7aa35a" stroke-width="1.1" fill="none"/><ellipse cx="8" cy="43" rx="2.6" ry="1.3" fill="#8fbf6a" transform="rotate(-30 8 43)"/><ellipse cx="71" cy="45" rx="2.6" ry="1.3" fill="#8fbf6a" transform="rotate(30 71 45)"/>`;
    case 'fish': return `<path d="M0 44q10 -3 20 0t20 0t20 0t20 0V60H0Z" fill="#7fb8d6" opacity=".22"/><g fill="#fff" opacity=".7"><circle cx="12" cy="34" r="1.2"/><circle cx="15" cy="27" r=".9"/><circle cx="68" cy="30" r="1.1"/><circle cx="65" cy="22" r=".8"/><circle cx="72" cy="38" r=".9"/></g><path d="M6 58q-2 -10 1 -18M11 58q1 -8 -1 -14M74 58q2 -10 -1 -18M69 58q-1 -8 1 -14" stroke="#5f9a6a" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".7"/>`;
    case 'amph': return `<ellipse cx="40" cy="52" rx="36" ry="6" fill="#9fd3dc" opacity=".3"/><ellipse cx="14" cy="52" rx="7" ry="2.2" fill="#7ab85a" opacity=".8"/><path d="M14 52l6 -1.6" stroke="#9fd3dc" stroke-width="1.4"/><circle cx="13" cy="49.6" r="1.7" fill="#f2a6c0"/><ellipse cx="67" cy="54" rx="6" ry="2" fill="#7ab85a" opacity=".75"/><path d="M4 56q2 -8 4 -11M76 56q-2 -8 -4 -11" stroke="#7aa35a" stroke-width="1.3" fill="none"/>`;
    case 'bug': return `<g><circle cx="11" cy="48" r="2.6" fill="#f2a6c0"/><circle cx="11" cy="48" r="1.1" fill="#f2c14e"/><circle cx="69" cy="50" r="2.3" fill="#c9a6e8"/><circle cx="69" cy="50" r="1" fill="#f2c14e"/><circle cx="18" cy="54" r="1.8" fill="#fbfaf6"/><circle cx="62" cy="55" r="1.7" fill="#f2a6c0"/></g><path d="M4 58q1 -6 3 -9M9 58q0 -5 2 -8M71 58q0 -5 -2 -8M76 58q-1 -6 -3 -9" stroke="#7aa35a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    default: return `<path d="M4 54V26M9 54V32M76 54V24M71 54V33" stroke="#6a5a44" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><g fill="#5f8a5c" opacity=".5"><ellipse cx="6" cy="20" rx="8" ry="6"/><ellipse cx="74" cy="18" rx="8.6" ry="6.4"/><ellipse cx="13" cy="27" rx="6" ry="4.6"/><ellipse cx="67" cy="28" rx="6" ry="4.6"/></g><path d="M2 57q38 -4 76 0" stroke="#7aa35a" stroke-width="1.6" fill="none" opacity=".6"/>`;
  }
}
function aniArtSVG(id){
  const A=ANIMALS[id], G=ANI_GROUP[A.g];
  return memo('ani:'+id, ()=>`<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">${stageBG(G.color,[...id].reduce((a,c)=>a+c.charCodeAt(0),0))}${aniHabitat(A.g)}${ANI_ART[id]||''}<rect width="80" height="60" fill="url(#gArtLight)"/></svg>`);
}
function aniCardHTML(id, o={}){
  const A=ANIMALS[id]; if(!A) return '';
  const G=ANI_GROUP[A.g];
  return `<div class="tcard ani ${A.pts>=5?'rare':A.pts>=4?'uncommon':''} ${o.cls||''}" ${o.i!=null?`data-i="${o.i}"`:''} style="--c:${G.color}">
    <div class="tc-band"><span>${A.tag}</span><span class="coin pts">${A.pts}</span></div>
    <div class="tc-art">${aniArtSVG(id)}<span class="tc-from">${G.name}</span></div>
    <div class="tc-name${A.name.length>=5?' small':''}">${A.name}</div><div class="tc-text">${A.note}</div>${o.extra||''}</div>`;
}

/* =================== 保育區 =================== */
const ecoLeft = (p, sp) => (ECO_POOL[sp.name]||[]).filter(k=>!(p.animals||[]).includes(k));
function pickWeighted(list, p){ const w=list.map(k=>(6-ANIMALS[k].pts)*(p&&affOf(p,k)?3:1)), sum=w.reduce((a,b)=>a+b,0); let r=Math.random()*sum; for(let i=0;i<list.length;i++){ r-=w[i]; if(r<=0) return list[i]; } return list[list.length-1]; }
function addAnimal(p, id){
  p.animals=p.animals||[]; if(p.animals.includes(id)) return 0;
  p.animals.push(id); const pts=ANIMALS[id].pts; addPts(p,'eco',pts);
  if(EVCTX) EVCTX.animal=true;
  return pts;
}
function aiEco(p, sp){
  const left=ecoLeft(p,sp); if(!left.length) return 'self';
  if(p.char==='ranger') return 'guide';
  if(left.some(k=>affOf(p,k)) && p.coins>=GUIDE_COST) return 'guide';
  const avg = left.reduce((a,k)=>a+ANIMALS[k].pts,0)/left.length;
  return p.coins>=GUIDE_COST+2 && avg>=2.5 ? 'guide' : 'self';
}
function aiEcoPick(p, ids){ const v=k=>ANIMALS[k].pts+affPts(p,k); let b=0; ids.forEach((k,i)=>{ if(v(k)>v(ids[b])) b=i; }); return b; }
function askEco(p, sp){
  return new Promise(res=>{
    const left=ecoLeft(p,sp), pool=ECO_POOL[sp.name]||[], cost=p.char==='ranger'?0:GUIDE_COST, can=p.coins>=cost && left.length>0;
    const sh=openModal(`<h2>${esc(sp.full)}<small class="h2sub">保育區</small></h2>
      <p class="sub">這裡住著：${pool.map(k=>`<b class="${(p.animals||[]).includes(k)?'got':''}">${affOf(p,k)?'💚':''}${ANIMALS[k].name}</b>`).join('、')}${left.length?'':'（你都收集到了）'}</p>
      <div class="encopts">
        <button class="encopt" id="ecoSelf"><b>自己探索</b><small>${p.char==='ranger'?'<span class="spc">✦ 保育員一定看得到</span>':'免費；越稀有的動物越難遇到，可能撲空'}</small></button>
        <button class="encopt" id="ecoGuide" ${can?'':'disabled'}><b>請導遊帶路</b><small>${cost?L`花 ${cost} 元：`:'<span class="spc">✦ 保育員不用錢：</span>'}帶你看兩種動物，選一種收進圖鑑${left.length?'':'（沒有新的動物了）'}</small></button>
      </div>`);
    sh.querySelector('#ecoSelf').onclick=()=>{ closeModal(); res('self'); };
    sh.querySelector('#ecoGuide').onclick=()=>{ if(!can) return; closeModal(); res('guide'); };
  });
}
function askEcoPick(p, ids){
  return new Promise(res=>{
    const sh=openModal(`<h2>導遊帶你看到了…</h2><p class="sub">選一種收進你的動物圖鑑。</p>
      <div class="cardrow">${ids.map((k,i)=>aniCardHTML(k,{i, cls:'pick', extra:affOf(p,k)?`<div class="aff-badge">💚 親和 +${affPts(p,k)}</div>`:''})).join('')}</div>`);
    sh.querySelectorAll('.tcard.pick').forEach(c=>c.onclick=()=>{ closeModal(); res(+c.dataset.i); });
  });
}
async function doEco(p, sp){
  const left=ecoLeft(p,sp);
  let how = await decide(p, 'eco', {sp:sp.i}, ()=>aiEco(p,sp));
  const cost = p.char==='ranger' ? 0 : GUIDE_COST;
  if(how==='guide' && (p.coins<cost || !left.length)) how='self';
  if(how!=='guide') how='self';
  if(!left.length){
    addPts(p,'eco',1); floatText(p,'+1','#2f8a6a');
    addLog(p, L`${pn(p)} 在${esc(sp.full)}散步，動物都看過了，森林浴 <b>+1 分</b>`);
    await checkClash(p, sp, []);
    return;
  }
  ttMark({how});
  if(how==='guide'){
    if(cost) p.coins-=cost;
    const ids=[]; const pool=left.slice();
    const fav=pool.find(k=>affOf(p,k));   // 導遊知道你最想看什麼
    if(fav){ ids.push(fav); pool.splice(pool.indexOf(fav),1); }
    while(ids.length<2 && pool.length){ const k=pickWeighted(pool); ids.push(k); pool.splice(pool.indexOf(k),1); }
    let idx = ids.length>1 ? await decide(p, 'ecopick', {ids}, ()=>aiEcoPick(p,ids)) : 0;
    if(!(idx>=0 && idx<ids.length)) idx=aiEcoPick(p,ids);
    const id=ids[idx], pts=addAnimal(p,id), af=affGain(p,id);
    const ab = p.char==='ranger' ? [abilMark(p,'ranger_guide')] : [];
    addLog(p, L`${pn(p)} 在${esc(sp.full)}請導遊帶路${cost?L`（${cost} 元）`:''}，看到了<b>${ANIMALS[id].name}</b>，<b>+${pts} 分</b>${af.log}`);
    await reveal(p, [{t:'ani', id}, ...af.specs, ...ab], L`${pn(p)} 在${esc(sp.full)}看到${ANIMALS[id].name}`, L`${ANIMALS[id].tag}・+${pts} 分${af.sub}`);
    await checkClash(p, sp, ids);
    return;
  }
  const id=pickWeighted(left, p), seen = p.char==='ranger' || Math.random()<(affOf(p,id) ? Math.max(.8, SPOT[ANIMALS[id].pts]) : SPOT[ANIMALS[id].pts]);
  if(!seen){
    addPts(p,'eco',1); floatText(p,'+1','#2f8a6a');
    addLog(p, L`${pn(p)} 在${esc(sp.full)}找了半天，只看到${ANIMALS[id].name}的腳印……森林浴 <b>+1 分</b>`);
    gtoast(L`${pn(p)} 只看到${ANIMALS[id].name}的腳印，森林浴 +1`, p.color);
    await checkClash(p, sp, []);
    return;
  }
  const pts=addAnimal(p,id), af=affGain(p,id);
  const ab = p.char==='ranger' && SPOT[ANIMALS[id].pts]<1 ? [abilMark(p,'ranger_spot')] : [];
  addLog(p, L`${pn(p)} 在${esc(sp.full)}自己探索，遇到了<b>${ANIMALS[id].name}</b>！<b>+${pts} 分</b>${af.log}`);
  await reveal(p, [{t:'ani', id}, ...af.specs, ...ab], L`${pn(p)} 在${esc(sp.full)}遇到${ANIMALS[id].name}`, L`${ANIMALS[id].tag}・+${pts} 分${af.sub}`);
  await checkClash(p, sp, [id]);
}
function ecoSpaceValue(p, i){
  const sp=BOARD[i], left=ecoLeft(p,sp); if(!left.length) return .9;
  const avg=left.reduce((a,k)=>a+ANIMALS[k].pts*(p.char==='ranger'?1:SPOT[ANIMALS[k].pts]),0)/left.length;
  const fav=left.find(k=>affOf(p,k)), favV = fav ? .7*(ANIMALS[fav].pts+affPts(p,fav)) : 0;   // 有親和的動物，值得專程去
  return 1.2 + avg + (p.char==='ranger'?1:0) + favV;
}

/* =================== 新角色肖像 =================== */
Object.assign(PEOPLE, {
  ranger:{color:'#4f7a4a', art:person({skin:SK.m, shirt:'#9a8a5a', hc:'#2b2420', style:'short', mouth:'smile', browc:'#2b2420',
    collar:`<path d="M33 40.6L40 46L47 40.6L45 39.6L40 43L35 39.6Z" fill="#8a7a4a"/><circle cx="51" cy="50" r="3.4" fill="#4f7a4a"/><path d="M51 47.6q-2 2.4 0 4.8q2 -2.4 0 -4.8z" fill="#cfe3b4"/><path d="M28 43q4 6 12 7q8 -1 12 -7" stroke="#3b2a1a" stroke-width="1" fill="none"/><g transform="translate(40,52)"><rect x="-7" y="-3" width="6" height="7" rx="2" fill="#2f2f33"/><rect x="1" y="-3" width="6" height="7" rx="2" fill="#2f2f33"/><rect x="-1.4" y="-1" width="2.8" height="3" fill="#2f2f33"/><circle cx="-4" cy="4" r="1.6" fill="#7fb8d6"/><circle cx="4" cy="4" r="1.6" fill="#7fb8d6"/></g>`,
    front:`<path d="M18 17.4Q40 12 62 17.4Q58 20.4 40 19Q22 20.4 18 17.4Z" fill="#b8a46a"/><path d="M28 17Q28 6 40 6Q52 6 52 17Q40 14.6 28 17Z" fill="#c9b47a"/><path d="M28 14.6Q40 12.4 52 14.6" stroke="#7a6a3a" stroke-width="1.6" fill="none"/><path d="M38 9l2 -2l2 2" stroke="#7a6a3a" stroke-width="1" fill="none"/>`})},
  volcano:{color:'#c8502a', art:person({skin:SK.l, shirt:'#2b2b3a', hc:'#2b2420', style:'curly', mouth:'open', browc:'#2b2420',
    bg:`<path d="M2 46L14 28h6L32 46z" fill="#8a6a5a" opacity=".4"/><path d="M14 28q2 -6 6 0" fill="#e8601a" opacity=".6"/><path d="M15 24q-3 -6 1 -10q-2 4 2 6M19 22q2 -6 -1 -10" stroke="#a8a8a8" stroke-width="1.4" fill="none" opacity=".7"/>`,
    collar:`<path d="M31 42L40 50L49 42L46 41L40 46L34 41Z" fill="#fbfaf6"/><path d="M24 46L52 61H44L22 50Z" fill="#c8302a"/><path d="M26 48.4l2.4 1.2M31 51l2.4 1.2M36 53.4l2.4 1.2" stroke="#f2c14e" stroke-width="1.6"/><text x="36" y="56" font-size="4" font-weight="900" fill="#f2c14e" transform="rotate(26 36 56)" font-family="serif">總統</text>`,
    front:`<path d="M25.6 17.6Q26 6 40 5.6Q54 6 54.4 17.6Z" fill="#f2c14e"/><path d="M23 17.6h34q1 2.4 -1 2.6h-32q-2 -.2 -1 -2.6z" fill="#e0a82a"/><path d="M35 14l5 -6l5 6z" fill="#c8502a"/><path d="M38.4 9.4q1.6 -2 3.2 0" stroke="#e8601a" stroke-width="1" fill="none"/>
      <g transform="translate(58,42) rotate(8)"><rect x="-7" y="-9" width="14" height="18" rx="1.6" fill="#2f2f33"/><rect x="-5.6" y="-7.4" width="11.2" height="13.4" fill="#fbfaf6"/><path d="M-5 0h2l1 -5l1.6 9l1.4 -7l1 3h3" stroke="#c8302a" stroke-width=".9" fill="none"/></g>${hand(55,47,SK.l)}<rect x="52.6" y="49.6" width="5" height="2.4" rx=".8" fill="#f2c14e"/>${drop(29,22)}`})},
});

/* =================== 特性卡、事件、喜歡／討厭 =================== */
Object.assign(ABIL, {
  ranger_spot:   {ch:'ranger',  title:'專業巡守', text:'認得每一種腳印和叫聲，一定找得到。', prop:`<g transform="translate(62,28)"><circle r="12" fill="#fbfaf6" stroke="#4f7a4a" stroke-width="1.4"/><ellipse cx="0" cy="3" rx="4" ry="3.4" fill="#4f7a4a"/>${[[-4.6,-3],[-1.6,-5.4],[1.6,-5.4],[4.6,-3]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.1" fill="#4f7a4a"/>`).join('')}</g>${sparkle(74,12,1)}`},
  ranger_guide:  {ch:'ranger',  title:'自己人帶路', text:'保育員同事帶路，不用付導遊費。', prop:`<path d="M48 50l14 -30l14 30z" fill="#5f9472"/><path d="M58 30l4 -10l4 10" fill="#cfe3b4"/><path d="M50 44h24" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>${coinFig(70,16,4.4)}<path d="M66 12l8 8" stroke="#c8453a" stroke-width="1.6"/>`},
  volcano_genius:{ch:'volcano', title:'智商很高',   text:'算過每一種可能，選到最好的結果。', prop:`<g transform="translate(62,26)"><rect x="-13" y="-12" width="26" height="22" rx="2" fill="#2f3a4a"/><path d="M-9 -6h6M-9 -1h10M-9 4h4M2 -7q4 0 4 4t-4 4M6 -3h4" stroke="#fbfaf6" stroke-width="1" fill="none"/><text x="4" y="8" font-size="6" fill="#f2c14e" font-weight="900">∑</text></g>${sparkle(74,8,1)}`},
  volcano_rogue: {ch:'volcano', title:'不受控制',   text:'想到什麼就做什麼，自己跑走了。', prop:`<path d="M48 48q8 -18 18 -12q8 6 0 14" stroke="#c8502a" stroke-width="2" fill="none" stroke-dasharray="3 2"/><path d="M64 50l4 4l-6 0z" fill="#c8502a"/><text x="60" y="26" font-size="14" font-weight="900" fill="#c8502a" font-family="serif">?!</text>`},
  volcano_panic: {ch:'volcano', title:'大屯火山要爆發了', text:'「快跑！大屯火山隨時會爆發！」', prop:`<path d="M44 52L56 30h10L78 52z" fill="#7a5a4a"/><path d="M56 30q5 -6 10 0" fill="#e8601a"/><path d="M58 28q-4 -8 2 -14q-2 6 4 8M64 26q4 -8 -2 -14" stroke="#a8a8a8" stroke-width="2" fill="none" stroke-linecap="round"/>${[[54,20],[70,18],[62,10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#e8601a"/>`).join('')}<path d="M48 40q-3 -1 -5 1M50 44q-4 0 -6 2" stroke="#c8453a" stroke-width="1.2" fill="none"/>`},
});
CHAR_EVENTS.push(
  {id:'ranger_g',  ch:'ranger',  pts:4,  icon:'🔭', title:'發現新族群', text:'在保育區記錄到一個從沒被發現的族群。', when:'收集到第 3 種動物', cond:p=>(p.animals||[]).length>=3},
  {id:'ranger_b',  ch:'ranger',  pts:-2, icon:'🐝', title:'被虎頭蜂追', text:'巡山時誤觸虎頭蜂窩，一路狂奔。', when:'停在保育區時（25%）', cond:(p,c)=>c.sp.type==='eco', chance:.25},
  {id:'volcano_g', ch:'volcano', pts:3,  icon:'📄', title:'論文登上期刊', text:'大屯火山觀測論文登上國際期刊。', when:'第一次停在山景', cond:(p,c)=>c.sp.type==='mt'},
  {id:'volcano_b', ch:'volcano', pts:-2, icon:'📢', title:'疏散演練',   text:'在大屯山腳下堅持要大家疏散，被當成怪人。', when:'停在陽明山或北投', cond:(p,c)=>['陽明山','北投'].includes(c.sp.name)},
);
EV_BY_ID.ranger_g = CHAR_EVENTS.find(e=>e.id==='ranger_g'); EV_BY_ID.ranger_b = CHAR_EVENTS.find(e=>e.id==='ranger_b');
EV_BY_ID.volcano_g = CHAR_EVENTS.find(e=>e.id==='volcano_g'); EV_BY_ID.volcano_b = CHAR_EVENTS.find(e=>e.id==='volcano_b');
RELS.push(
  {id:'ranger_atayal', a:'ranger',  to:['atayal'],  like:true,  label:'泰雅族嚮導', title:'一起巡山',   say:'阿樹和{b}一起巡山，交換了好多山林知識', eff:{aPts:1, bPts:1}},
  {id:'ranger_cat',    a:'ranger',  to:['cat'],     like:false, label:'旅行貓',   title:'貓會抓野鳥', say:'阿樹提醒{b}的主人：貓不要放養，會抓野鳥', eff:{bPts:-1}},
  {id:'volcano_grandpa',a:'volcano',to:['grandpa'], like:true,  label:'退休老師', title:'聊地質',     say:'屯哥和{b}聊了一下午的地質和火山', eff:{aPts:1, bPts:1}},
  {id:'volcano_chief', a:'volcano', to:['chief'],   like:false, label:'里長',     title:'不肯辦演練', say:'{b}不肯辦火山疏散演練，屯哥氣到跳腳', eff:{aPts:-1}},
);
RELS.slice(-4).forEach(r=>REL_BY_ID[r.id]=r);

/* =================== 火山大總統的行為 =================== */
// 離開夜市前：1/3 機會覺得大屯火山要爆發，這一步至少走 3 格
async function volcanoPanic(p){
  if(p.char!=='volcano' || BOARD[p.pos].type!=='inn' || p.panicAt===p.pos || p.pos===LAST) return;
  p.panicAt=p.pos;
  if(Math.random()>=1/3) return;
  p.panic=true;
  addLog(p, L`${pn(p)}：「大屯火山要爆發了！快往南跑！」（這一步至少走 3 格）`);
  await showAbil(p,'volcano_panic','這一步至少要走 3 格');
}
// 輪到他時：1/6 機會不受控制，自己往附近亂走
async function volcanoRogue(p){
  if(p.char!=='volcano' || Math.random()>=1/6) return null;
  const near=legalMoves(p).slice().sort((a,b)=>progOf(a)-progOf(b)).slice(0,3); if(!near.length) return null;
  const dest=near[Math.floor(Math.random()*near.length)];
  addLog(p, L`${pn(p)} 不受控制，自己跑去<b>${esc(BOARD[dest].full)}</b>了`);
  await showAbil(p,'volcano_rogue',L`自己跑去${esc(BOARD[dest].full)}`);
  return dest;
}
