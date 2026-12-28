'use strict';
/* 台灣道 — 卡片插畫 v2：風景全景、溫泉、伴手禮與小吃的舞台
   全景每一格都有自己的主角（地標或人物），格與格之間的山稜、海浪、田埂連續不斷，
   拼起來是一整幅；遠景淡、近景濃，天空留白，跟人物同一套淡彩扁平畫法。 */

/* ---------- 小零件 ---------- */
const cloudP = (x,y,s=1,o=.92) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><ellipse rx="11" ry="3.2" fill="#fff"/><ellipse cx="-4" cy="-2.2" rx="5.4" ry="3.4" fill="#fff"/><ellipse cx="3.6" cy="-2.8" rx="4.6" ry="3.6" fill="#fff"/></g>`;
const birdP = (x,y,s=1,c='#6f6a64') => `<path d="M${x-2.2*s} ${y}q${1.1*s} ${-1.2*s} ${2.2*s} 0q${1.1*s} ${-1.2*s} ${2.2*s} 0" stroke="${c}" stroke-width="${.55*s}" fill="none" stroke-linecap="round"/>`;
const pineP = (x,y,s=1,c='#3f6a4e') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -15L4.6 -8.6H2.2L6.4 -2.6H3L7.6 3H-7.6L-3 -2.6H-6.4L-2.2 -8.6H-4.6Z" fill="${c}"/><path d="M0 -15L4.6 -8.6H2.2L6.4 -2.6H3L7.6 3H0Z" fill="#000" opacity=".12"/><rect x="-.9" y="3" width="1.8" height="3.4" fill="#5a4030"/></g>`;
const tinyPerson = (x,y,s=1,c='#c8453a',hat=0,pack=0) => `<g transform="translate(${x},${y}) scale(${s})">${pack?`<rect x="-2.4" y="-6.6" width="2.6" height="3.6" rx=".8" fill="${pack}"/>`:''}<path d="M-1.4 -4.4h2.8l.5 4.4h-3.8z" fill="${c}"/><path d="M-1 0l-.5 3M1 0l.5 3" stroke="#3b3b40" stroke-width=".9" stroke-linecap="round"/><circle cy="-5.6" r="1.25" fill="#f0c9a0"/>${hat?`<path d="M-2.6 -6.2L0 -8L2.6 -6.2Z" fill="#e3cf9e"/>`:''}</g>`;
const egretP = (x,y,s=1,fly=0) => fly
  ? `<g transform="translate(${x},${y}) scale(${s})"><path d="M-5 -1.4Q-2 -4 0 -.6Q2 -4 5 -1.4Q2 -1 0 .6Q-2 -1 -5 -1.4Z" fill="#fbfaf6"/><path d="M0 .2q1.6 .6 2.6 -.2" stroke="#f2c14e" stroke-width=".5" fill="none"/></g>`
  : `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-2" rx="2.4" ry="1.3" fill="#fbfaf6"/><path d="M1.6 -2.6q1.2 -2.4 .4 -4" stroke="#fbfaf6" stroke-width=".8" fill="none"/><path d="M2 -6.6l1.8 .5" stroke="#f2c14e" stroke-width=".45"/><path d="M-.4 -.8v2.2M.6 -.8v2.2" stroke="#3b3b40" stroke-width=".35"/></g>`;
const wavesP = (y,x0,x1,amp=1.6,step=8) => { let d=`M${x0} ${y}`; for(let x=x0;x<x1;x+=step) d+=` q${step/2} ${-amp} ${step} 0`; return d; };
const tuftsP = (list,c='#3f6a4e') => list.map(([x,y,s=1])=>`<path d="M${x-1.6*s} ${y}l.8 ${-2.4*s}M${x} ${y}V${y-3*s}M${x+1.6*s} ${y}l-.8 ${-2.4*s}" stroke="${c}" stroke-width=".55" stroke-linecap="round"/>`).join('');

/* ---------- 玉山群峰（4 格）：杜鵑與圓柏 → 稜線上的登山客 → 雪頂主峰與排雲山莊 → 日出與主峰石碑 ---------- */
PANO_ART.mt = (()=>{
  let s=`<rect width="240" height="90" fill="url(#pSkyMt)"/>`;
  s+=`<circle cx="208" cy="31" r="22" fill="url(#pSun)"/><circle cx="208" cy="31" r="7" fill="#f8c27a"/>`;
  s+=cloudP(30,14,1,.85)+cloudP(96,9,.8,.8)+cloudP(176,12,.9,.75)+birdP(48,22,1)+birdP(54,19,.8)+birdP(122,24,.9)+birdP(232,18,.8);
  // 遠山（淡藍灰）＋雪頂＋背光面
  const far='M0 46L10 37L18 41L30 30L42 37L56 27L70 35L84 25L98 33L112 23L124 29L138 17L150 9L162 17L174 27L188 21L200 29L214 24L228 32L240 28V62H0Z';
  s+=`<path d="${far}" fill="#bccad5"/>`;
  s+=`<path d="M150 9L162 17L174 27L163 34L152 22ZM84 25L98 33L90 37ZM56 27L70 35L62 38ZM188 21L200 29L193 32ZM30 30L42 37L35 39Z" fill="#a8b9c6"/>`;
  s+=`<path d="M144.4 13.4L150 9L156 13.4L153.4 12.8L151.6 14.6L150 13.4L148 14.8Z" fill="#fbfdff"/><path d="M81 27.2L84 25L87.4 27.4L85.4 27L84 28.2Z M53 29.4L56 27L59.4 29.4L57.4 29L56 30Z M185 23.2L188 21L191.4 23.4L189.4 23L188 24.2Z" fill="#fbfdff"/>`;
  // 雲海
  s+=`<path d="M0 50Q8 45 16 48Q24 43 34 47Q44 43 52 47Q62 42 72 47Q82 44 92 48Q102 43 112 47Q124 42 134 47Q146 43 156 48Q168 43 178 47Q190 42 200 47Q212 44 222 48Q232 44 240 47V63H0Z" fill="#fbfcfb" opacity=".95"/>`;
  s+=`<path d="M0 54Q20 50 40 53T80 53T120 54T160 52T200 54T240 52" stroke="#e1e8ea" stroke-width="1" fill="none"/>`;
  // 中景稜線
  s+=`<path d="M0 60Q16 52 34 57T70 55T108 59T146 53T184 57T218 53T240 55V90H0Z" fill="#9db8a6"/>`;
  s+=`<path d="M0 68Q24 60 50 65T100 63T150 67T200 61T240 64V90H0Z" fill="url(#pMtNear)"/>`;
  // 格 1：圓柏、杜鵑、岩塊
  s+=`<path d="M0 72Q22 68 44 76Q54 80 60 90H0Z" fill="#4c7658"/>`;
  s+=pineP(9,78,1.35)+pineP(21,82,1.05,'#466e52')+pineP(52,86,.8,'#466e52');
  s+=[[32,80],[37,78],[41,81],[35,83],[44,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.1" fill="#7aa36e"/><circle cx="${x+.4}" cy="${y-1}" r="1" fill="#f29ab2"/>`).join('');
  s+=`<path d="M2 90L8 84L16 85L22 90Z" fill="#8f9a94"/>`;
  // 格 2：稜線步道與兩位登山客
  s+=`<path d="M60 90Q70 82 80 79Q90 76 98 72Q108 68 120 66" stroke="#efe6cf" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  s+=tinyPerson(84,77.4,1.15,'#d65a4e',0,'#e8913a')+tinyPerson(95,73,1.05,'#3d86b8',0,'#f2c14e');
  s+=`<path d="M87 77.6l1.6 -6M97.6 73.2l1.4 -5.4" stroke="#6b5a44" stroke-width=".45"/>`+tuftsP([[66,86],[74,88],[104,80],[112,84]],'#3f6a4e');
  // 格 3：排雲山莊
  s+=`<g transform="translate(150,63)"><path d="M-8 0h16v-5.6h-16z" fill="#f4efe4"/><path d="M-9.6 -5.2L0 -10L9.6 -5.2Z" fill="#b8453a"/><path d="M-9.6 -5.2H9.6" stroke="#8a2e26" stroke-width=".6"/><rect x="-5.4" y="-3.6" width="2.2" height="2" fill="#7fa6c4"/><rect x="-1.1" y="-3.6" width="2.2" height="2" fill="#7fa6c4"/><rect x="3.2" y="-3.6" width="2.2" height="2" fill="#7fa6c4"/><path d="M11 0V-11" stroke="#6b5a44" stroke-width=".5"/><path d="M11 -11l4 1.2l-4 1.4z" fill="#c8453a"/></g>`;
  s+=pineP(132,70,.9,'#4c7658')+pineP(170,72,1,'#4c7658')+pineP(178,74,.75,'#466e52');
  s+=`<path d="M120 90Q140 80 160 82T180 86V90Z" fill="#4c7658"/>`;
  // 格 4：主峰石碑、攝影的人、碎石
  s+=`<path d="M180 90Q196 74 212 72Q228 74 240 80V90Z" fill="#8d958f"/><path d="M196 90Q204 80 214 78Q226 79 234 86L236 90Z" fill="#7a827d"/>`;
  s+=`<g transform="translate(214,74)"><path d="M-2.4 0L-1.8 -10H1.8L2.4 0Z" fill="#c9c4b4"/><path d="M-1 -8.4h2M-1 -6.6h2M-1 -4.8h2" stroke="#7a6a52" stroke-width=".45"/></g>`;
  s+=tinyPerson(224,77,1.1,'#5a9e68',0,'#d65a4e')+`<rect x="225.4" y="70.2" width="2.2" height="1.5" rx=".3" fill="#2b2b33"/>`;
  s+=`<path d="M184 86l4 -2l3 3zM230 88l3 -2.4l3 2.6z" fill="#a3aaa5"/>`;
  return s;
})();

/* ---------- 藍色海岸（5 格）：燈塔岬角 → 龜山島與漁船 → 跨海拱橋 → 太平洋日出 → 消波塊與林投沙灘 ---------- */
PANO_ART.sea = (()=>{
  let s=`<rect width="300" height="90" fill="url(#pSkySea)"/>`;
  s+=`<circle cx="210" cy="44" r="26" fill="url(#pSun)"/>`;
  s+=cloudP(44,10,.9,.85)+cloudP(118,16,1,.8)+cloudP(176,9,.8,.75)+cloudP(272,14,1,.85);
  s+=birdP(86,22,1)+birdP(92,19,.8)+birdP(150,26,.9)+birdP(248,24,.9)+birdP(256,21,.7);
  // 太陽半出海面
  s+=`<path d="M200.6 46A9.4 9.4 0 0 1 219.4 46Z" fill="#f6a65a"/>`;
  // 海
  s+=`<rect y="46" width="300" height="44" fill="url(#pSea)"/>`;
  s+=`<path d="M0 46.2H300" stroke="#cfe3ec" stroke-width=".7"/>`;
  s+=`<path d="M203 49h14M205 52.6h10M207 56.2h6M208.4 59.8h3.2" stroke="#fbd39a" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>`;
  s+=`<path d="${wavesP(54,0,300,1.2,9)} ${wavesP(61,4,300,1.5,11)} ${wavesP(69,0,300,1.8,13)} ${wavesP(78,6,300,2.1,15)} ${wavesP(87,0,300,2.4,17)}" stroke="#fff" stroke-width=".75" fill="none" opacity=".45"/>`;
  // 格 1：岬角燈塔
  s+=`<path d="M0 24Q14 22 24 30Q34 40 42 50Q50 62 52 90H0Z" fill="#9b8e78"/><path d="M0 24Q14 22 24 30Q29 35 31 38Q16 33 0 33Z" fill="#7fa06e"/><path d="M24 30Q34 40 42 50Q50 62 52 90H44Q42 64 32 46Z" fill="#7e735f"/>`;
  s+=`<path d="M8 44q8 6 14 16M4 56q8 6 12 18M30 52q6 8 8 18" stroke="#82765f" stroke-width=".7" fill="none"/>`;
  s+=`<g transform="translate(14,25)"><path d="M-2.8 0L-2 -15H2L2.8 0Z" fill="#fbfaf6"/><path d="M-2.5 -5h5M-2.2 -10h4.4" stroke="#c8453a" stroke-width="1.4"/><rect x="-2.4" y="-18" width="4.8" height="3" fill="#f2d47a"/><path d="M-2.8 -18L0 -20.8L2.8 -18Z" fill="#c8453a"/><path d="M2.4 -16.6l9 -3M2.4 -16.4l9 2" stroke="#fbe8a8" stroke-width=".5" opacity=".8"/></g>`;
  s+=`<path d="M44 70q6 -4 12 0M46 80q6 -4 12 0" stroke="#fff" stroke-width="1.1" fill="none" opacity=".8"/>`;
  // 格 2：龜山島＋漁船
  s+=`<path d="M70 46Q72 41 76 41.6Q78 38 81 39Q84 33 90 31Q97 30 102 37Q106 41 112 46Z" fill="#7f9bb0"/><path d="M76 41.6Q75 38.6 72.6 38.4Q71 40 70 46" fill="#7f9bb0"/><path d="M90 31Q97 30 102 37Q106 41 112 46H96Q98 38 90 31Z" fill="#6f8ba2"/>`;
  s+=`<g transform="translate(94,66)"><path d="M-11 0H11L8 5H-8Z" fill="#fbfaf6"/><path d="M-10.4 1.4H10.4" stroke="#3d72a0" stroke-width="1.2"/><path d="M-8 3.6H8" stroke="#c8453a" stroke-width=".9"/><rect x="-4" y="-5.4" width="7" height="5.4" fill="#f4efe4"/><rect x="-3" y="-4.2" width="2" height="1.8" fill="#7fa6c4"/><path d="M5 0V-12M-7 0V-9" stroke="#6b5a44" stroke-width=".6"/><path d="M5 -12l5 1.6l-5 1.6zM-7 -9l4 1.2l-4 1.4z" fill="#c8453a"/><path d="M5 -8.6l4.4 1.4l-4.4 1.4z" fill="#f2c14e"/></g>`;
  s+=`<path d="M80 72q5 -2 10 0M100 73q5 -2 10 0" stroke="#fff" stroke-width=".9" fill="none" opacity=".75"/>`;
  // 格 3：跨海拱橋
  s+=`<path d="M120 63Q125 57.4 133 58L135 63Z" fill="#a39a82"/><path d="M157 63Q158 50 164 46.4Q170 43.6 174.6 50Q177 55 177.4 63Z" fill="#7f9a6e"/><path d="M164 46.4Q170 43.6 174.6 50Q177 55 177.4 63H170Q171 52 164 46.4Z" fill="#6b865c"/><path d="M157 63L159 58.6L163 63Z" fill="#9b8e78"/><path d="M172 63l2 -3l2.6 3z" fill="#9b8e78"/>`;
  // 跨海步橋：橋面一線，上方一串起伏的拱
  let br=''; for(let k=0;k<6;k++){ const x=133.6+k*4, h=3.2+Math.sin((k+.5)/6*Math.PI)*2.4; br+=`M${x.toFixed(1)} 60.4Q${(x+2).toFixed(1)} ${(60.4-h*2).toFixed(1)} ${(x+4).toFixed(1)} 60.4`; }
  s+=`<path d="M133 61.2H158.4" stroke="#e9e3d4" stroke-width="1.6"/><path d="M133 62.2H158.4" stroke="#9aa6ad" stroke-width=".5"/>`;
  s+=`<path d="${br}" stroke="#f7f3ea" stroke-width="1.15" fill="none"/><path d="${br}" stroke="#c9c2b2" stroke-width=".35" fill="none" transform="translate(.5,.3)"/>`;
  s+=`<path d="M130 65q4 -2 8 0M154 65q4 -2 8 0" stroke="#fff" stroke-width=".9" fill="none" opacity=".8"/>`;
  // 格 4：日出下的帆船與飛魚
  s+=`<g transform="translate(226,64)"><path d="M-5 0H5L3.4 2.4H-3.4Z" fill="#5a4a3a"/><path d="M0 0V-12L6 -1Z" fill="#fbf3e2"/><path d="M-.6 -1V-10L-5 -1.4Z" fill="#f6d9b8"/></g>`;
  s+=`<g transform="translate(190,74) rotate(-14)"><path d="M-3 0Q0 -1.4 3 0Q0 1.4 -3 0Z" fill="#9fbfd8"/><path d="M-1 -.4l2 -2.6l1 2.4M-1 .4l2 2.4l1 -2" fill="#c9dcea"/></g>`;
  // 格 5：林投、沙灘、消波塊
  s+=`<path d="M240 90Q252 74 270 70Q288 66 300 66V90Z" fill="#ead9b4"/><path d="M262 90Q276 78 300 76V90Z" fill="#dfcba2"/>`;
  s+=`<path d="M244 80q8 -3 16 -1" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>`;
  // 礁岩與潮池
  s+=`<path d="M243 82Q244 74 250 73Q256 72 258 77Q262 75 266 78Q269 82 266 86H244Z" fill="#a9a49a"/><path d="M250 73Q256 72 258 77Q262 75 266 78Q269 82 266 86H258Q260 78 250 73Z" fill="#938e84"/><path d="M247 77q3 -2 6 -.6" stroke="#c9c5bc" stroke-width=".7" fill="none"/>`;
  s+=`<ellipse cx="272" cy="86.4" rx="6" ry="1.6" fill="#9cc6dc" opacity=".8"/><ellipse cx="258.6" cy="87.4" rx="3.2" ry="1.6" fill="#b7b2a8"/><circle cx="268" cy="85.6" r=".8" fill="#e8913a"/>`;
  s+=`<path d="M288 72Q290 52 286 36" stroke="#8a6a44" stroke-width="1.8" fill="none"/>`;
  s+=[[-40,10],[-14,12],[12,10],[40,9],[70,9]].map(([a,l])=>{ const r=a*Math.PI/180; return `<path d="M286 36q${(Math.sin(r)*l*.5).toFixed(1)} ${(-Math.cos(r)*l*.6).toFixed(1)} ${(Math.sin(r)*l).toFixed(1)} ${(-Math.cos(r)*l*.3+3).toFixed(1)}" stroke="#5f8a5c" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; }).join('');
  s+=`<circle cx="285" cy="38" r="1.6" fill="#e8913a"/><circle cx="288" cy="38.6" r="1.4" fill="#d9774b"/>`;
  s+=`<g transform="translate(276,82)"><ellipse rx="2.2" ry="1" fill="#f6efe2"/><path d="M-1.4 -.4l1.4 -1.2l1.4 1.2" stroke="#e2c4a8" stroke-width=".5" fill="none"/></g>`;
  return s;
})();

/* ---------- 金色稻浪（3 格）：三合院與白鷺鷥 → 筆直田間小路與一棵樹 → 收割的農夫與稻草人 ---------- */
PANO_ART.field = (()=>{
  let s=`<rect width="180" height="90" fill="url(#pSkyField)"/>`;
  s+=`<circle cx="160" cy="15" r="13" fill="url(#pSun)"/><circle cx="160" cy="15" r="4.6" fill="#f8d07a"/>`;
  s+=cloudP(30,14,1,.9)+cloudP(98,10,.85,.85)+egretP(126,26,1.3,1)+egretP(136,22,1,1)+birdP(64,22,.9);
  // 海岸山脈
  s+=`<path d="M0 44Q14 30 30 34Q44 26 60 32Q76 24 92 31Q108 25 124 32Q140 26 156 33Q168 29 180 34V56H0Z" fill="#a6bccb"/>`;
  s+=`<path d="M0 48Q20 38 42 43T86 41T130 44T180 40V58H0Z" fill="#8eab9c"/>`;
  s+=cloudP(70,40,1.3,.75)+cloudP(150,41,1.1,.7);
  // 稻田：由遠而近的田畦，金綠交錯
  const bands=[[49,'#bfc96e'],[51.6,'#e5cd70'],[54.6,'#d9bb52'],[58.4,'#e9d07a'],[63,'#dcbd56'],[68.6,'#ecd37e'],[75.4,'#ddbd55'],[83.4,'#e8cd74']];
  bands.forEach(([y,c],k)=>{ s+=`<path d="M0 ${y}Q45 ${y-1.2} 90 ${y}T180 ${y}V90H0Z" fill="${c}"/>`; });
  let lines=''; for(let x=-150;x<=330;x+=22) lines+=`M90 48.6L${x} 90`; s+=`<path d="${lines}" stroke="#b9963e" stroke-width=".45" opacity=".55"/>`;
  bands.slice(2).forEach(([y],k)=>{ for(let x=4+k*3;x<180;x+=7+k) s+=`<path d="M${x} ${y+2+k*.6}q.6 -${1+k*.25} 1.4 -${1.6+k*.3}" stroke="#a8862e" stroke-width="${.35+k*.06}" fill="none" opacity=".55"/>`; });
  // 格 1：三合院、竹叢、白鷺鷥
  s+=`<g transform="translate(25,50)"><path d="M-14 0V-5.4H14V0Z" fill="#c9644a"/><path d="M-15.6 -5H15.6L13.4 -8.2H-13.4Z" fill="#8a3a2e"/><path d="M-6 -5.4V-8L0 -11L6 -8V-5.4Z" fill="#a8483a"/><path d="M-7.4 -8.4L0 -12L7.4 -8.4" stroke="#6a2a22" stroke-width=".8" fill="none"/><rect x="-1.6" y="-4.2" width="3.2" height="4.2" fill="#5a3a2a"/><rect x="-10" y="-3.8" width="2.4" height="2" fill="#f2e2c0"/><rect x="7.6" y="-3.8" width="2.4" height="2" fill="#f2e2c0"/><path d="M-14 0H14" stroke="#e8d6b4" stroke-width=".6"/></g>`;
  s+=`<path d="M6 50q-2 -10 1 -18M9 50q0 -12 4 -19M4 50q-3 -8 -2 -14" stroke="#6a9a5a" stroke-width="1.1" fill="none"/><ellipse cx="7" cy="33" rx="4" ry="6" fill="#7aa86a" opacity=".85"/><ellipse cx="45" cy="43" rx="4.4" ry="5.4" fill="#6a9a5a"/><path d="M45 48v3" stroke="#5a4030" stroke-width="1"/>`;
  s+=egretP(18,72,1.3)+egretP(40,78,1.5)+egretP(30,66,1);
  // 格 2：田間小路與一棵樹、騎單車的人
  s+=`<path d="M86.6 48.8H93.4L104 90H76Z" fill="#efe2c2"/><path d="M90 48.8V90" stroke="#e2d0a6" stroke-width=".5" stroke-dasharray="2 2"/>`;
  s+=`<path d="M103 47V33" stroke="#6b4a32" stroke-width="1.6"/><ellipse cx="103" cy="28" rx="9" ry="7" fill="#6f9a5a"/><ellipse cx="100" cy="26" rx="5" ry="4" fill="#86b06c"/><ellipse cx="107" cy="30" rx="4.6" ry="3.4" fill="#5f8a4c"/>`;
  s+=`<g transform="translate(91,70)"><circle cx="-3.2" cy="3" r="2.6" fill="none" stroke="#3b3b40" stroke-width=".7"/><circle cx="3.2" cy="3" r="2.6" fill="none" stroke="#3b3b40" stroke-width=".7"/><path d="M-3.2 3L-.6 -.6H2.4L3.2 3M-.6 -.6L.4 3" stroke="#d65a4e" stroke-width=".8" fill="none"/><path d="M-.6 -1.4L.6 -5.2" stroke="#3d86b8" stroke-width="1.6" stroke-linecap="round"/><circle cx=".9" cy="-6.6" r="1.2" fill="#f0c9a0"/><path d="M-.6 -7.6Q.9 -9.2 2.4 -7.6" fill="#f2c14e"/></g>`;
  // 格 3：農夫、稻束、稻草人
  s+=`<g transform="translate(144,74)"><path d="M-2 0l-1 5M1.6 0l1.4 5" stroke="#3b3b40" stroke-width="1.2" stroke-linecap="round"/><path d="M-2.6 0Q-3 -5 1.4 -7.4L3.4 -5.6Q0 -3 1.8 0Z" fill="#4f6f9a"/><path d="M1.4 -7.4L6 -4" stroke="#4f6f9a" stroke-width="1.3" stroke-linecap="round"/><circle cx="2.8" cy="-9.4" r="1.6" fill="#d6a173"/><path d="M-1.4 -9.4L2.8 -13.4L7 -9.4Z" fill="#e3cf9e"/><path d="M6 -4q3 1 3.6 3" stroke="#c9ced2" stroke-width=".9" fill="none"/></g>`;
  s+=[[128,80],[160,84],[170,76]].map(([x,y])=>`<g transform="translate(${x},${y})"><path d="M-2.6 0L0 -7L2.6 0Z" fill="#e0b84a"/><path d="M-1.6 -3h3.2" stroke="#a8862e" stroke-width=".7"/></g>`).join('');
  s+=`<g transform="translate(166,60)"><path d="M0 0V-12M-5 -8H5" stroke="#8a6a3a" stroke-width=".9"/><path d="M-3 -8.6h6l-1 6h-4z" fill="#c8453a"/><circle cy="-13.4" r="2.2" fill="#e8d6a6"/><path d="M-3.6 -14L0 -17L3.6 -14Z" fill="#c9a876"/><path d="M-5 -8l-1.4 1.6M5 -8l1.4 1.6" stroke="#e0b84a" stroke-width=".8"/></g>`;
  s+=egretP(152,66,1.1);
  return s;
})();

/* ---------- 溫泉：每一處都有自己的景（溫泉博物館、溪谷吊橋、燭台雙嶼、泥漿與水火同源、冷泉氣泡…） ---------- */
const SPRING_SCENES = {
  '北投':   {sky:'#e8efe9', water:'#b9dccb', steam:3, back:'town'},
  '烏來':   {sky:'#e6eff1', water:'#a9d6de', steam:2, back:'river'},
  '礁溪':   {sky:'#f1ece2', water:'#b4dbe0', steam:2, back:'footbath'},
  '金山':   {sky:'#f6e7d6', water:'#d8bf92', steam:2, back:'sea'},
  '泰安':   {sky:'#f3e8ea', water:'#acd6dc', steam:2, back:'sakura'},
  '谷關':   {sky:'#e7efe8', water:'#a9d4d8', steam:2, back:'bridge'},
  '廬山':   {sky:'#e9eef2', water:'#b2d7dd', steam:3, back:'valley'},
  '關子嶺': {sky:'#efe9e0', water:'#aea89c', steam:2, back:'fire'},
  '四重溪': {sky:'#f6ecd9', water:'#a6d6d6', steam:1, back:'tropic'},
  '知本':   {sky:'#e5eee6', water:'#acd8d6', steam:2, back:'forest'},
  '瑞穗':   {sky:'#f4eedd', water:'#dcc27e', steam:2, back:'fields'},
  '蘇澳冷泉':{sky:'#e4eff5', water:'#9fd0e8', steam:0, back:'cold'},
};
function springArtSVG(name){
  const place=name.replace(/溫泉$/, '');
  if(Object.hasOwn(SPRING_SCENES,place) || ['清水地熱','大坑','旭海'].includes(place)) return printSVG('spring',place);
  return memo('sp:'+name, ()=>{
  const S=SPRING_SCENES[name]||SPRING_SCENES['北投'], w=S.water, wd=shade(w,.16), wl=tint(w,.5);
  let s=`<rect width="80" height="60" fill="#fffdf8"/><rect width="80" height="44" fill="${S.sky}" opacity=".8"/>`;
  const hills=(c1,c2)=>`<path d="M0 30Q12 18 24 24Q36 14 50 22Q62 15 80 24V44H0Z" fill="${c1}"/><path d="M0 36Q18 28 34 33T66 31T80 32V44H0Z" fill="${c2}"/>`;
  switch(S.back){
    case 'town': s+=hills('#c4d3c9','#a9c2b2')
      +`<g transform="translate(58,34)"><rect x="-12" y="-7" width="24" height="7" fill="#b8644a"/><rect x="-12" y="-11" width="24" height="4.4" fill="#f1e6d0"/><path d="M-13.6 -10.6H13.6L11 -14.6H-11Z" fill="#5a6470"/><path d="M-4 -14.6L0 -17.6L4 -14.6Z" fill="#5a6470"/>${[-9,-5,-1,3,7].map(x=>`<rect x="${x}" y="-10.2" width="2.4" height="2.4" fill="#8a7a5a"/>`).join('')}<rect x="-1.6" y="-5" width="3.2" height="5" fill="#5a3a2a"/></g>`
      +`<path d="M6 40q3 -6 0 -12q-3 -6 1 -11M12 40q3 -5 0 -10" stroke="#e9f1ec" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>`; break;
    case 'river': s+=hills('#b9cfbf','#9dbaa7')
      +`<path d="M46 44Q50 36 56 33Q62 30 66 24" stroke="#cfe6ea" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M66 24L68 12" stroke="#e8f4f6" stroke-width="2.2" stroke-linecap="round"/><path d="M64 10q4 -4 8 0" stroke="#9dbaa7" stroke-width="2" fill="none"/>`
      +`<path d="M14 30V22M30 30V22M14 22Q22 27 30 22" stroke="#8a5a3a" stroke-width=".7" fill="none"/><path d="M14 25Q22 30 30 25" stroke="#c8453a" stroke-width=".9" fill="none"/>`; break;
    case 'footbath': s+=`<path d="M0 34H80V44H0Z" fill="#e6dcc8"/>`
      +`<g>${[[14,'#d6403a'],[30,'#f2c14e'],[66,'#d6403a']].map(([x,c])=>`<path d="M${x} 10v6" stroke="#6b5a44" stroke-width=".5"/><ellipse cx="${x}" cy="19" rx="3" ry="3.6" fill="${c}"/><path d="M${x-3} 19h6" stroke="#8a2e26" stroke-width=".4"/>`).join('')}</g>`
      +`<path d="M40 34V20H58V34" fill="#efe3c8" stroke="#a8875a" stroke-width=".8"/><path d="M38 20H60L56 16H42Z" fill="#7a5a3a"/>`; break;
    case 'sea': s+=`<rect y="30" width="80" height="14" fill="#9cc6dc"/><path d="M0 30H80" stroke="#cfe3ec" stroke-width=".6"/>`
      +`<path d="M56 30L57.4 18Q58.4 15 60 17L60.6 30ZM63 30L63.8 22Q64.6 20 66 22L66.4 30Z" fill="#9b8e78"/><path d="M58.4 15.4Q59 13.6 60 15.6" fill="#7fa06e"/>`
      +`<path d="M4 36q4 -2 8 0M20 38q4 -2 8 0" stroke="#fff" stroke-width=".7" fill="none" opacity=".7"/>`; break;
    case 'sakura': s+=hills('#c8d6cc','#aec4b4')
      +[[14,22,6],[26,18,5],[64,20,6.4]].map(([x,y,r])=>`<path d="M${x} ${y+r}V${y+r+8}" stroke="#7a5a3a" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f4c3cf"/><circle cx="${x-r*.4}" cy="${y-r*.3}" r="${r*.55}" fill="#f8d6de"/>`).join('')
      +`<g fill="#f4b8c6">${[[40,12],[46,18],[52,10],[36,26]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx=".9" ry=".5" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>`; break;
    case 'bridge': s+=`<path d="M0 44V18Q8 14 16 20Q22 26 24 44Z" fill="#9dbaa7"/><path d="M80 44V16Q70 12 62 20Q56 28 54 44Z" fill="#9dbaa7"/><path d="M24 44Q40 36 54 44" fill="#cfe6ea"/>`
      +`<path d="M16 20Q39 31 62 20" stroke="#6b5a44" stroke-width=".8" fill="none"/><path d="M16 22Q39 33 62 22" stroke="#c8453a" stroke-width=".7" fill="none"/>${[22,28,34,40,46,52,58].map(x=>{const y=20+Math.sin((x-16)/46*Math.PI)*10.4; return `<path d="M${x} ${(y-.4).toFixed(1)}V${(y+2.2).toFixed(1)}" stroke="#6b5a44" stroke-width=".35"/>`;}).join('')}`; break;
    case 'valley': s+=`<path d="M0 44V8Q10 4 18 14Q26 26 30 44Z" fill="#a3bdad"/><path d="M80 44V6Q68 2 60 14Q52 28 50 44Z" fill="#a3bdad"/><path d="M0 44V20Q8 16 14 24Q20 34 22 44Z" fill="#8aa898"/><path d="M80 44V22Q72 18 66 26Q60 36 58 44Z" fill="#8aa898"/>`
      +cloudP(40,22,1,.9)+cloudP(28,30,.7,.8); break;
    case 'fire': s+=hills('#cbd2c4','#b3bfae')
      +`<g transform="translate(62,40)"><path d="M-7 4Q-8 -3 -3 -4Q2 -6 6 -2Q9 2 7 4Z" fill="#8f8a80"/><path d="M-1 -4Q-4 -10 0 -14Q1 -10 3 -9Q5 -11 4 -15Q9 -10 5 -4Z" fill="#f2a43a"/><path d="M0 -4Q-1.6 -8 .6 -10Q1.4 -7.6 3 -6.4Q3.6 -5 3 -4Z" fill="#fbe08a"/></g>`; break;
    case 'tropic': s+=hills('#c7d6c4','#aac2a6')
      +`<path d="M14 44Q16 30 12 18" stroke="#8a6a44" stroke-width="1.4" fill="none"/>${[[-50,9],[-20,10],[10,9],[40,9],[70,8]].map(([a,l])=>{const r=a*Math.PI/180; return `<path d="M12 18q${(Math.sin(r)*l*.5).toFixed(1)} ${(-Math.cos(r)*l*.6).toFixed(1)} ${(Math.sin(r)*l).toFixed(1)} ${(-Math.cos(r)*l*.3+3).toFixed(1)}" stroke="#5f8a5c" stroke-width="2" fill="none" stroke-linecap="round"/>`;}).join('')}`
      +`<path d="M66 44V30" stroke="#7a9a5a" stroke-width="1.2"/><path d="M66 30q-8 -4 -10 2M66 30q8 -5 10 1M66 28q-2 -8 2 -10" stroke="#7aa86a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; break;
    case 'forest': s+=`<rect y="0" width="80" height="44" fill="#d8e6da" opacity=".7"/>`+[[8,40,1.7],[20,42,1.3],[60,41,1.6],[72,42,1.9],[48,42,1.1]].map(([x,y,k])=>pineP(x,y,k,'#5f8a6a')).join('')
      +`<g transform="translate(34,40)"><path d="M-2 0l-.4 -3.6M1.6 0l.4 -3.6" stroke="#9a7048" stroke-width=".6"/><ellipse cy="-4.4" rx="3" ry="1.6" fill="#b8865a"/><circle cx="2.8" cy="-6.2" r="1.1" fill="#b8865a"/><path d="M3.2 -7.4l.8 -1.6M2.6 -7.4l-.4 -1.6" stroke="#8a6a44" stroke-width=".4"/><g fill="#fbf3e2"><circle cx="-1" cy="-5" r=".35"/><circle cx=".6" cy="-4.4" r=".35"/></g></g>`; break;
    case 'fields': s+=`<path d="M0 26Q20 16 40 22T80 20V44H0Z" fill="#b5c6cf"/>`+[[32,'#d9c46a'],[36,'#cfd27a'],[40,'#e2cc76']].map(([y,c])=>`<path d="M0 ${y}Q40 ${y-2} 80 ${y}V44H0Z" fill="${c}"/>`).join(''); break;
    case 'cold': s+=`<path d="M0 30Q14 22 28 27T56 24T80 26V44H0Z" fill="#c4d8d0"/>`
      +`<g transform="translate(64,30)"><rect x="-6" y="-12" width="12" height="7" rx="1" fill="#fbfaf6" stroke="#6b8a9a" stroke-width=".6"/><path d="M-4 -9.6h8M-4 -7.4h5" stroke="#6b8a9a" stroke-width=".6"/><path d="M0 -5V2" stroke="#6b5a44" stroke-width=".8"/></g>`; break;
  }
  // 地面接到池邊，不留一條白邊
  const ground={sea:'#efe2c4',town:'#e3ddd0',footbath:'#e6dcc8',fields:'#e6dcae',cold:'#dfe9e2'}[S.back]||'#dfe6d6';
  s+=`<path d="M0 42Q20 39.6 40 40.4T80 41.6V60H0Z" fill="${ground}"/><path d="M0 52Q40 49 80 52V60H0Z" fill="${shade(ground,.04)}"/>`;
  // 池子：後緣岩石、水面、高光、前緣岩石
  s+=`<ellipse cx="40" cy="47" rx="29" ry="9.2" fill="#d8d0c0"/>`;
  s+=[[14,43,4,2.6],[22,40.6,4.4,2.6],[31,39.6,4,2.2],[49,39.6,4,2.2],[58,40.6,4.4,2.6],[66,43,4,2.6]].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#b8b0a2"/><ellipse cx="${x-.8}" cy="${y-.7}" rx="${rx*.55}" ry="${ry*.45}" fill="#cfc8bb"/>`).join('');
  s+=`<ellipse cx="40" cy="46.6" rx="25" ry="7" fill="${w}"/><path d="M15.4 46.6A25 7 0 0 0 64.6 46.6A25 5.6 0 0 1 15.4 46.6Z" fill="${wd}" opacity=".5"/>`;
  s+=`<path d="M22 45.4q6 -1.4 12 0M44 44.4q6 -1.4 11 0M30 49q6 -1 10 0" stroke="${wl}" stroke-width=".7" fill="none" opacity=".9"/>`;
  if(S.back==='footbath'){
    // 坐在木板凳上泡腳的三個人
    s+=`<path d="M22 38.6H58" stroke="#a8875a" stroke-width="1.8"/><path d="M24 39.4V41M56 39.4V41" stroke="#8a6a44" stroke-width="1"/>`;
    s+=[[30,'#f0c9a0','#3d86b8'],[40,'#e8b98e','#d6403a'],[50,'#d6a173','#5a9e68']].map(([x,c,cl])=>`<path d="M${x-1} 38.4l-.6 6.4M${x+1} 38.4l.6 6.4" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/><path d="M${x-2.2} 38.6h4.4l-.4 -6h-3.6z" fill="${cl}"/><circle cx="${x}" cy="30.4" r="1.9" fill="${c}"/><path d="M${x-1.9} 30Q${x} 27.6 ${x+1.9} 30" fill="#2b2420"/>`).join('');
  } else {
    // 泡湯的人：露出頭與頭上的毛巾
    s+=[[33,45.6,'#f0c9a0'],[47,46.2,'#d6a173']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="2.4" ry="1.2" fill="${shade(w,.08)}"/><circle cx="${x}" cy="${y-1.4}" r="2" fill="${c}"/><path d="M${x-1.4} ${y-1.6}q.5 -.4 1 0M${x+.4} ${y-1.6}q.5 -.4 1 0" stroke="#3a2c22" stroke-width=".35" fill="none"/><path d="M${x-1.8} ${y-3}h3.6l-.3 -1.1h-3z" fill="#fbfaf6"/>`).join('');
  }
  if(S.back==='cold') s+=[[24,45],[28,47],[52,45],[56,48],[40,49],[44,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="none" stroke="#fff" stroke-width=".45"/>`).join('');
  s+=[[12,52,4.6,2.6],[22,54.4,5,2.8],[34,55.6,4.6,2.4],[47,55.6,5,2.6],[59,54.2,4.8,2.6],[68,51.6,4.2,2.4]].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#a39b8d"/><ellipse cx="${x-.8}" cy="${y-.8}" rx="${rx*.55}" ry="${ry*.42}" fill="#bdb5a7"/>`).join('');
  s+=`<g transform="translate(66,49)"><path d="M-2.4 -3h4.8l-.5 4h-3.8z" fill="#c99a5a"/><path d="M-2.4 -2h4.8" stroke="#8a6a3a" stroke-width=".5"/></g>`;
  // 熱氣
  for(let k=0;k<S.steam;k++){ const x=30+k*9; s+=`<path d="M${x} 40q-2.4 -3.4 0 -6.8q2.4 -3.4 0 -6.8" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${x} 40q-2.4 -3.4 0 -6.8q2.4 -3.4 0 -6.8" stroke="#c9d6d8" stroke-width=".5" fill="none" stroke-linecap="round" opacity=".7"/>`; }
  return `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  });
}
springCardHTML = function(c, v){
  return `<div class="tcard spring" style="--c:${TYPES.spring.color}"><div class="tc-band"><span>溫泉</span><span class="coin pts">+${v}</span></div>
    <div class="tc-art">${springArtSVG(c.name)}</div><div class="tc-name${c.name.length>4?" small":""}">${esc(c.name)}</div></div>`;
};

/* ---------- 伴手禮與小吃的舞台：跟人物卡同一款淡彩圓底，主體放大置中；
   小吃擺在木頭桌面上，伴手禮放在一塊素色布巾上 ---------- */
function itemStage(color, kind){
  let s=portraitBG(color);
  if(kind==='meal') s+=`<path d="M6 50.4Q40 48.8 74 50.4L76 60H4Z" fill="#ead2ad"/><path d="M6 50.4Q40 48.8 74 50.4" stroke="#d2b083" stroke-width=".6" fill="none"/>`
    +`<path d="M10 54q14 -.8 26 0M44 55.8q14 -.8 26 0M16 58.4q14 -.6 26 0" stroke="#d8bb92" stroke-width=".45" fill="none"/>`;
  else s+=`<path d="M10 49.6Q40 46.4 70 49.6L73 58Q40 55.4 7 58Z" fill="${tint(color,.9)}"/><path d="M10 49.6Q40 46.4 70 49.6" stroke="${tint(color,.62)}" stroke-width=".5" fill="none"/><path d="M14 53.4Q40 51 66 53.4" stroke="${tint(color,.7)}" stroke-width=".4" fill="none" stroke-dasharray="1.4 1"/>`;
  return s;
}
souvArtSVG = function(c){
  if(Object.hasOwn(SOUV_BY_NAME,c.name)) return printSVG('gift',c.name);
  return memo('s2:'+c.name, ()=>{
    const S=SOUV_CATS[c.cat], r=SOUV_BY_NAME[c.name];
    return `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">${itemStage(S.color,'souv')}<g transform="translate(3.2,2.4) scale(.92)">${SOUV_ART[(r&&r.art)||c.name]||SOUV_ART[c.name]||''}</g></svg>`;
  });
};
mealArtSVG = function(c){
  if(Object.hasOwn(MEAL_BY_NAME,c.name)) return printSVG('meal',c.name);
  return memo('m2:'+c.name, ()=>{
    const r=MEAL_BY_NAME[c.name];
    return `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">${itemStage('#b9493f','meal')}<g transform="translate(3.2,2) scale(.92)">${MEAL_ART[(r&&r.art)||c.name]||MEAL_ART[c.name]||''}</g></svg>`;
  });
};

/* ---------- 重畫幾件太單薄的伴手禮 ---------- */
SOUV_ART['竹蜻蜓'] = SH(40,52,14)
  + `<path d="M40 52V27.4" stroke="#c9a160" stroke-width="2.3" stroke-linecap="round"/><path d="M39.5 51V28.4" stroke="#e8cc94" stroke-width=".7"/><path d="M38.8 41.4h2.4M38.8 34.6h2.4" stroke="#a8804a" stroke-width=".7"/>`
  + `<path d="M17 26.4Q28 21 40 24.4Q52 21 63 26.4Q52 28.2 40 26.8Q28 28.2 17 26.4Z" fill="#dcb87c"/><path d="M40 24.4Q52 21 63 26.4Q52 28.2 40 26.8Z" fill="#c69c5e"/><path d="M22 25.6q8 -2 15 -.6M43 24.8q8 -1.4 15 .6" stroke="#ecd3a2" stroke-width=".55" fill="none"/><circle cx="40" cy="25.6" r="1.7" fill="#a8804a"/>`
  + `<g transform="translate(62,11) rotate(-16) scale(.52)"><path d="M0 26V2" stroke="#c9a160" stroke-width="2.4" stroke-linecap="round"/><path d="M-22 0Q-12 -5 0 -1.6Q12 -5 22 0Q12 1.8 0 .6Q-12 1.8 -22 0Z" fill="#dcb87c"/><path d="M0 -1.6Q12 -5 22 0Q12 1.8 0 .6Z" fill="#c69c5e"/></g>`
  + `<path d="M48 8q-3 4 -1 9M76 12q2 4 -1 8M52 24q4 2 8 1" stroke="#c9b48e" stroke-width=".7" fill="none" stroke-linecap="round" stroke-dasharray="1.6 1.2"/>`;
SOUV_ART['檜木筷'] = SH(40,52,27)
  + `<path d="M17 37L24 21H69L62 37Z" fill="#ecd29e"/><path d="M28 25h34M26 29h34M24.6 33h32" stroke="#d8b878" stroke-width=".5" opacity=".9"/><rect x="57" y="23.4" width="5" height="5" rx=".6" fill="#c8453a"/><text x="59.5" y="27.4" text-anchor="middle" font-size="3.6" font-weight="900" font-family="serif" fill="#fbf6ea">檜</text>`
  + `<path d="M13 38H65V50.6H13Z" fill="#e2bd80"/><path d="M13 38H65L63 41H15Z" fill="#c99d5e"/><path d="M13 46q20 -1.6 52 0" stroke="#d4ad70" stroke-width=".5" fill="none"/><path d="M58 38V50.6" stroke="#cfa769" stroke-width=".5"/>`
  + `<path d="M16 41.4L61 38.8M16.4 43.4L61.6 40.8" stroke="#f6e2b8" stroke-width="1.4" stroke-linecap="round"/><path d="M16 41.4l6 -.4M16.4 43.4l6 -.4" stroke="#b8864a" stroke-width="1.4" stroke-linecap="round"/>`
  + `<path d="M18 47.6L63 45M18.4 49.4L63.6 46.8" stroke="#f6e2b8" stroke-width="1.3" stroke-linecap="round"/>`
  + `<g transform="translate(70,47) rotate(-20)"><path d="M0 0V-12" stroke="#7a5a36" stroke-width=".7"/>${[-10,-7,-4,-1].map((y,k)=>`<path d="M0 ${y}q-3 -1 -4 -3M0 ${y}q3 -1 4 -3" stroke="#5f8a5c" stroke-width="1.4" stroke-linecap="round" fill="none"/>`).join('')}</g>`;
SOUV_ART['金萱茶'] = SH(40,52,27)
  + `<rect x="13" y="19" width="19" height="32" rx="2.4" fill="#d9b44a"/><rect x="12.4" y="16" width="20.2" height="5" rx="1.6" fill="#b8902e"/><path d="M14.6 21.4V49" stroke="#f2d77e" stroke-width="1.2" opacity=".7"/><circle cx="22.5" cy="35" r="6.6" fill="#fbf6ea"/><text x="22.5" y="34.4" text-anchor="middle" font-size="4.4" font-weight="900" font-family="serif" fill="#6b4a12">金</text><text x="22.5" y="39" text-anchor="middle" font-size="4.4" font-weight="900" font-family="serif" fill="#6b4a12">萱</text>`
  + `<ellipse cx="55" cy="50" rx="13" ry="2.8" fill="#f6f3ec" stroke="#ddd5c4" stroke-width=".6"/><path d="M44.6 41.4h20.8Q64.6 49 55 49Q45.4 49 44.6 41.4Z" fill="#fbfaf6" stroke="#ddd5c4" stroke-width=".6"/><ellipse cx="55" cy="41.4" rx="10.4" ry="2.4" fill="#ecd27a"/><path d="M47 44q3 3 8 3.4" stroke="#8fb0c8" stroke-width=".7" fill="none"/>`
  + `<g transform="translate(66,37) rotate(24)"><ellipse rx="8" ry="2" fill="#fbfaf6" stroke="#ddd5c4" stroke-width=".5"/><circle cy="-2.2" r="1.3" fill="#fbfaf6" stroke="#ddd5c4" stroke-width=".5"/></g>`
  + `<path d="M52 37q-2 -3 0 -6M57 37q-2 -3 0 -6" stroke="#cdd2d6" stroke-width=".9" fill="none" stroke-linecap="round"/>`
  + [[36,50],[39.6,51.4],[37.4,48],[41,48.8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#4f7a3e"/><path d="M${x-.6} ${y-.4}q.6 -.4 1.2 0" stroke="#7aa35a" stroke-width=".4" fill="none"/>`).join('');
SOUV_ART['大理石杯墊'] = SH(40,52,26)
  + [0,1,2].map(k=>{ const y=49-k*3.4; return `<path d="M12 ${y}v2.4a19 4.8 0 0 0 38 0V${y}Z" fill="#d9dde0"/><ellipse cx="31" cy="${y}" rx="19" ry="4.8" fill="#f4f5f2"/><path d="M16 ${y-1}q6 2 10 .4t9 1.4M36 ${y+1.6}q5 -2 11 -1" stroke="#b9c0c4" stroke-width=".5" fill="none"/>`; }).join('')
  + `<path d="M20 41q4 1.6 8 0" stroke="#9aa4ab" stroke-width=".4" fill="none"/>`
  + `<path d="M50 50v1.6a12 3 0 0 0 24 0V50Z" fill="#d9dde0"/><ellipse cx="62" cy="50" rx="12" ry="3" fill="#f4f5f2"/><path d="M54 49.4q4 1 8 0t7 .6" stroke="#b9c0c4" stroke-width=".45" fill="none"/>`
  + `<path d="M55 38h14l-1.4 10.4q-5.6 2 -11.2 0Z" fill="#fbfaf6" stroke="#ddd5c4" stroke-width=".6"/><ellipse cx="62" cy="38" rx="7" ry="1.6" fill="#c9863a"/><path d="M69 40q4 0 3.4 3.4q-.6 2.6 -4.2 2.4" stroke="#ddd5c4" stroke-width="1.1" fill="none"/><path d="M60 35q-1.6 -2.4 0 -4.8M64 35q-1.6 -2.4 0 -4.8" stroke="#cdd2d6" stroke-width=".8" fill="none" stroke-linecap="round"/>`;

/* ---------- 事件卡：人物站在左邊，右邊一個大圓牌畫出發生的事（好事有光芒、壞事有烏雲） ---------- */
function evArtSVG(id, owner, good){
  return memo(`ev:${id}:${owner}`, ()=>{
    const E=EV_BY_ID[id], P=PEOPLE[owner]||PEOPLE.photo, c=good?'#e2b84a':'#8a8f96';
    let s=portraitBG(P.color)+sceneFigure(P,2,43,56,.86);
    if(good) s+=`<g stroke="${c}" stroke-width="1.1" stroke-linecap="round" opacity=".8">${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4+.2, x1=58+Math.cos(a)*15.6, y1=27+Math.sin(a)*15.6, x2=58+Math.cos(a)*19, y2=27+Math.sin(a)*19; return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;}).join('')}</g>`;
    else s+=`<g fill="#c9ced3"><ellipse cx="52" cy="11" rx="6" ry="3.4"/><ellipse cx="58" cy="9.4" rx="5" ry="3.8"/><ellipse cx="64" cy="11.4" rx="5.4" ry="3"/></g><path d="M55 15l-1.4 3M60 15.4l-1.4 3M65 15l-1.4 3" stroke="#9fb6c8" stroke-width=".8" stroke-linecap="round"/>`;
    s+=`<circle cx="58" cy="28" r="13.4" fill="#fffdf8" stroke="${good?tint(c,.3):'#c9ced3'}" stroke-width="1.2"/><circle cx="58" cy="28" r="11.4" fill="${good?tint(c,.82):'#eef0f2'}"/>`;
    s+=`<text x="58" y="33.4" text-anchor="middle" font-size="14" font-family="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif">${E.icon}</text>`;
    return `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  });
}
evCardHTML = function(id, o={}){
  const E=EV_BY_ID[id]; if(!E) return '';
  const owner = o.ch || E.ch || E.a, pts = evPts(id, owner), good = pts>0;
  const other = E.pair ? (E.a===owner ? E.b : E.a) : null;
  return `<div class="tcard ev ${good?'good':'bad'} ${o.cls||''}" style="--c:${good?'#4f8a5c':'#9a4a44'}">
    <div class="tc-band"><span>${good?'專屬分數卡':'扣分卡'}</span><span class="coin pts">${good?'+':''}${pts}</span></div>
    <div class="tc-art">${evArtSVG(id,owner,good)}${other?`<span class="ev-with">${avatarHTML(other,null,28)}</span>`:''}</div>
    <div class="tc-name${E.title.length>=5?' small':''}">${E.title}</div><div class="tc-text">${E.text}</div></div>`;
};
