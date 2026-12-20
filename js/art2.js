'use strict';
/* 台灣道 — people portraits and snack illustrations (original vector art)
   美術設計系統（借鑑東海道式留白美感，全部原創程序化繪製）：
   - 紙色 #fffdf8／墨色 #46505a（深灰藍，非純黑）／朱紅印章 #c0392b／淡金 #c9a24a。
   - 留白：插畫主體約佔畫面 55–65%，天空與紙面至少 30%；主體微偏置，遠景一抹淡彩即止。
   - 淡彩水彩：低飽和色塊平塗＋一層透明暈染陰影；不用厚重陰影、不用 SVG filter（效能）。
   - 墨線：輪廓 .45–.7、五官 .8–1.05、眉眼帶粗細變化，線尾圓頭如筆觸。
   - 印章：右下小方印（朱紅底白字「台」）或卡面類型小方點；稀有度以金線／金印點綴。
   - 字體層級：卡名 serif 墨色、類型小字加字距、說明 muted；不載入外部字體。 */
const INK='#46505a', SEAL='#c0392b', PAPER='#fffdf8';
const sealSVG=(x,y,txt='台',c=SEAL)=>`<g transform="translate(${x},${y})"><rect x="-3.1" y="-3.1" width="6.2" height="6.2" rx="1.1" fill="${c}" opacity=".88"/><text y="1.55" text-anchor="middle" font-size="4.1" font-family="serif" font-weight="700" fill="#fffdf8">${txt}</text></g>`;

function shade(hex, k=.12){
  const n=parseInt(hex.slice(1),16); let r=n>>16, g=n>>8&255, b=n&255;
  r=Math.round(r*(1-k)); g=Math.round(g*(1-k)); b=Math.round(b*(1-k));
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}
const SK = {l:'#f9dfc2', m:'#f0c49c', t:'#daa06e'};
function tint(hex, t=.85){ const n=parseInt(hex.slice(1),16); const f=v=>Math.round(v+(255-v)*t); return '#'+((1<<24)+(f(n>>16)<<16)+(f(n>>8&255)<<8)+f(n&255)).toString(16).slice(1); }

/* ---------- portrait system (viewBox 0 0 80 60) ---------- */
function hairBack(st,hx,hy,rx,ry,hc){
  const dk=shade(hc,.14);
  switch(st){
    case 'long': return `<path d="M${hx-rx-3.4} ${hy+24}Q${hx-rx-4.6} ${hy-6} ${hx} ${hy-ry-3.4}Q${hx+rx+4.6} ${hy-6} ${hx+rx+3.4} ${hy+24}Q${hx+rx*.4} ${hy+20.5} ${hx} ${hy+24}Q${hx-rx*.4} ${hy+20.5} ${hx-rx-3.4} ${hy+24}Z" fill="${hc}"/><path d="M${hx-rx-2.6} ${hy+2}Q${hx-rx-3.2} ${hy+14} ${hx-rx-2.2} ${hy+22}M${hx+rx+2.6} ${hy+2}Q${hx+rx+3.2} ${hy+14} ${hx+rx+2.2} ${hy+22}" stroke="${dk}" stroke-width=".8" fill="none" opacity=".55" stroke-linecap="round"/>`;
    case 'bob': return `<path d="M${hx-rx-3} ${hy+15}Q${hx-rx-4.2} ${hy-6} ${hx} ${hy-ry-3.2}Q${hx+rx+4.2} ${hy-6} ${hx+rx+3} ${hy+15}Q${hx+rx*.3} ${hy+12} ${hx} ${hy+15.4}Q${hx-rx*.3} ${hy+12} ${hx-rx-3} ${hy+15}Z" fill="${hc}"/>`;
    case 'ponytail': return `<path d="M${hx+rx-4} ${hy-9.5}Q${hx+rx+13} ${hy-9} ${hx+rx+10} ${hy+15}Q${hx+rx+8.4} ${hy+20.5} ${hx+rx+3.6} ${hy+17}Q${hx+rx+5.6} ${hy+2} ${hx+rx-1.6} ${hy-3}Z" fill="${hc}"/><path d="M${hx+rx+5.4} ${hy-4}Q${hx+rx+7.6} ${hy+5} ${hx+rx+6} ${hy+14}" stroke="${dk}" stroke-width=".8" fill="none" opacity=".5" stroke-linecap="round"/>`;
    case 'bun': return `<circle cx="${hx}" cy="${hy-ry-2.6}" r="5.4" fill="${hc}"/><path d="M${hx-4.4} ${hy-ry-3.6}q4.4 -2.6 8.8 0" stroke="${dk}" stroke-width=".8" fill="none" opacity=".6"/><circle cx="${hx+3.4}" cy="${hy-ry-6.4}" r="1.1" fill="#fff" opacity=".28"/>`;
    case 'curly': return `<ellipse cx="${hx}" cy="${hy-1.5}" rx="${rx+3}" ry="${ry+1.8}" fill="${hc}"/>`;
    default: return '';
  }
}
function hairFront(st,hx,hy,rx,ry,hc){
  const top=hy-ry-1.6, dk=shade(hc,.16);
  const cap=(fringe)=>`<path d="M${hx-rx-1} ${hy+3}Q${hx-rx-1.4} ${top+2} ${hx} ${top}Q${hx+rx+1.4} ${top+2} ${hx+rx+1} ${hy+3}${fringe}Z" fill="${hc}"/><path d="M${hx-rx*.62} ${hy-ry*.66}Q${hx-rx*.15} ${top-.4} ${hx+rx*.4} ${hy-ry*.8}" stroke="#fff" stroke-width="1.5" fill="none" opacity=".2" stroke-linecap="round"/>`;
  switch(st){
    case 'short': return cap(`Q${hx+rx-1.4} ${hy-5.4} ${hx+4.6} ${hy-6.2}Q${hx+1} ${hy-3.8} ${hx-3.4} ${hy-5.6}Q${hx-rx+2.4} ${hy-6.4} ${hx-rx+1} ${hy-2.6}Q${hx-rx+.2} ${hy+1} ${hx-rx-1} ${hy+3}`)+``;
    case 'messy': return `<path d="M${hx-rx-1} ${hy+3}L${hx-rx+.6} ${hy-7.4}L${hx-8.6} ${hy-11.4}L${hx-5} ${hy-9.4}L${hx-1.6} ${hy-14.6}L${hx+1.8} ${hy-10.4}L${hx+6} ${hy-13.8}L${hx+8.2} ${hy-9.8}L${hx+rx+.4} ${hy-6.4}L${hx+rx+1} ${hy+3}Q${hx+rx-2} ${hy-4.6} ${hx+4.8} ${hy-5.4}Q${hx+1.6} ${hy-3.2} ${hx-2.6} ${hy-5.2}Q${hx-rx+2.6} ${hy-5.8} ${hx-rx+1} ${hy-2.4}Q${hx-rx+.2} ${hy+1} ${hx-rx-1} ${hy+3}Z" fill="${hc}"/><path d="M${hx-5} ${hy-9.6}Q${hx} ${hy-11.6} ${hx+5} ${hy-9.8}" stroke="#fff" stroke-width="1.3" fill="none" opacity=".2" stroke-linecap="round"/>`;
    case 'long': return cap(`Q${hx+rx-1.6} ${hy-5.2} ${hx+6.4} ${hy-6.6}Q${hx+2.6} ${hy-4.2} ${hx} ${hy-6.8}Q${hx-2.6} ${hy-4.2} ${hx-6.4} ${hy-6.6}Q${hx-rx+1.6} ${hy-5.2} ${hx-rx+1} ${hy-2.2}Q${hx-rx+.2} ${hy+1} ${hx-rx-1} ${hy+3}`)
      +`<path d="M${hx-rx-1.2} ${hy-1}Q${hx-rx-2.4} ${hy+12} ${hx-rx-.6} ${hy+21}Q${hx-rx+2.4} ${hy+13} ${hx-rx+1.6} ${hy+1}Z" fill="${hc}"/><path d="M${hx+rx+1.2} ${hy-1}Q${hx+rx+2.4} ${hy+12} ${hx+rx+.6} ${hy+21}Q${hx+rx-2.4} ${hy+13} ${hx+rx-1.6} ${hy+1}Z" fill="${hc}"/>`;
    case 'bob': return cap(`Q${hx+rx-1.2} ${hy-4.8} ${hx+6} ${hy-5.2}Q${hx+3} ${hy-3.6} ${hx} ${hy-5.2}Q${hx-3} ${hy-3.6} ${hx-6} ${hy-5.2}Q${hx-rx+1.2} ${hy-4.8} ${hx-rx+1} ${hy-2}Q${hx-rx+.2} ${hy+1} ${hx-rx-1} ${hy+3}`)
      +`<path d="M${hx-rx-1} ${hy-1}Q${hx-rx-1.7} ${hy+9} ${hx-rx+.2} ${hy+13.8}Q${hx-rx+2.2} ${hy+8} ${hx-rx+1.6} ${hy}Z" fill="${hc}"/><path d="M${hx+rx+1} ${hy-1}Q${hx+rx+1.7} ${hy+9} ${hx+rx-.2} ${hy+13.8}Q${hx+rx-2.2} ${hy+8} ${hx+rx-1.6} ${hy}Z" fill="${hc}"/>`;
    case 'ponytail': return cap(`Q${hx+rx-1.8} ${hy-5.6} ${hx+4} ${hy-6.8}Q${hx-2} ${hy-5.6} ${hx-7} ${hy-4.6}Q${hx-rx+1.4} ${hy-4.2} ${hx-rx+1} ${hy-1.8}Q${hx-rx+.2} ${hy+1} ${hx-rx-1} ${hy+3}`)
      +`<circle cx="${hx+rx-2.2}" cy="${hy-8.2}" r="1.9" fill="#d65a4e"/><circle cx="${hx+rx-2.8}" cy="${hy-8.8}" r=".6" fill="#fff" opacity=".6"/>`;
    case 'bun': return cap(`Q${hx+rx-1.8} ${hy-5.8} ${hx+4.6} ${hy-6.6}Q${hx} ${hy-5} ${hx-4.6} ${hy-6.6}Q${hx-rx+1.8} ${hy-5.8} ${hx-rx+1} ${hy-2}Q${hx-rx+.2} ${hy+1} ${hx-rx-1} ${hy+3}`);
    case 'bald': return `<path d="M${hx-rx-.9} ${hy+4.2}Q${hx-rx-1.3} ${hy-2.6} ${hx-rx+1.7} ${hy-6.8}Q${hx-rx+.8} ${hy-1} ${hx-rx+1.1} ${hy+4.2}Z" fill="${hc}"/><path d="M${hx+rx+.9} ${hy+4.2}Q${hx+rx+1.3} ${hy-2.6} ${hx+rx-1.7} ${hy-6.8}Q${hx+rx-.8} ${hy-1} ${hx+rx-1.1} ${hy+4.2}Z" fill="${hc}"/><ellipse cx="${hx-4.4}" cy="${hy-ry+3.4}" rx="3.6" ry="1.5" fill="#fff" opacity=".38" transform="rotate(-14 ${hx-4.4} ${hy-ry+3.4})"/>`;
    case 'curly': { let s=''; for(let a=180;a<=360;a+=16){ const r=a*Math.PI/180; s+=`<circle cx="${(hx+Math.cos(r)*(rx-.4)).toFixed(1)}" cy="${(hy-1.6+Math.sin(r)*(ry-.8)).toFixed(1)}" r="4.3" fill="${hc}"/>`; }
      s+=`<circle cx="${hx-rx+.6}" cy="${hy+3.4}" r="3.8" fill="${hc}"/><circle cx="${hx+rx-.6}" cy="${hy+3.4}" r="3.8" fill="${hc}"/>`;
      s+=`<path d="M${hx-7} ${hy-9.4}q3.4 -2.4 7 -.6" stroke="#fff" stroke-width="1.2" fill="none" opacity=".2" stroke-linecap="round"/>`; return s; }
    case 'buzz': return `<path d="M${hx-rx+.4} ${hy-1.6}Q${hx-rx-.2} ${hy-ry-1} ${hx} ${hy-ry-1.2}Q${hx+rx+.2} ${hy-ry-1} ${hx+rx-.4} ${hy-1.6}Q${hx+6} ${hy-7.9} ${hx} ${hy-8.1}Q${hx-6} ${hy-7.9} ${hx-rx+.4} ${hy-1.6}Z" fill="${hc}" opacity=".94"/><path d="M${hx-rx*.55} ${hy-ry*.72}Q${hx} ${hy-ry-1.4} ${hx+rx*.4} ${hy-ry*.8}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".16" stroke-linecap="round"/>`;
    default: return '';
  }
}
function faceSVG(o,hx,hy,hc){
  // 討喜五官：大而圓的眼睛、正確眼距眼位、小鼻小口、圓腮紅；表情溫和
  const ex=5.3, ey=hy+1.6, sk=o.skin||SK.l; let s='';
  if(o.eyes==='happy') s+=`<path d="M${hx-ex-2.2} ${ey+.8}q2.2 -2.9 4.4 0M${hx+ex-2.2} ${ey+.8}q2.2 -2.9 4.4 0" stroke="#3a2c22" stroke-width="1.25" fill="none" stroke-linecap="round"/>`;
  else {
    const eye=cx=>`<g class="eye"><ellipse cx="${cx}" cy="${ey}" rx="1.65" ry="2.25" fill="${o.eyec||'#33261c'}"/><circle cx="${cx+.55}" cy="${ey-.8}" r=".55" fill="#fff"/><circle cx="${cx-.5}" cy="${ey+.85}" r=".3" fill="#fff" opacity=".75"/><path d="M${cx-1.85} ${ey-1.15}Q${cx} ${ey-2.75} ${cx+1.85} ${ey-1.15}" stroke="#3a2c22" stroke-width=".95" fill="none" stroke-linecap="round"/></g>`;
    s+=eye(hx-ex)+eye(hx+ex);
  }
  s+=`<path d="M${hx-ex-2.1} ${ey-4.1}q2.1 -1.25 4.3 -.35M${hx+ex-2.2} ${ey-4.45}q2.2 -.9 4.3 .35" stroke="${o.browc||hc}" stroke-width="1.15" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M${hx+.55} ${hy+3.4}q.5 1.5 -.45 2.15" stroke="${shade(sk,.3)}" stroke-width=".65" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="${hx-8.6}" cy="${hy+5.6}" rx="2.7" ry="1.65" fill="#f49a94" opacity=".38"/><ellipse cx="${hx+8.6}" cy="${hy+5.6}" rx="2.7" ry="1.65" fill="#f49a94" opacity=".38"/>`;
  const my=hy+7.6;
  if(o.mouth==='open') s+=`<path d="M${hx-2.3} ${my-.7}q2.3 3.9 4.6 0q-2.3 -1 -4.6 0z" fill="#8a3a2e"/><path d="M${hx-1.3} ${my+1.7}q1.3 -1 2.6 0q-1.3 1 -2.6 0z" fill="#e88a8a"/>`;
  else if(o.mouth==='grin') s+=`<path d="M${hx-3.1} ${my-.9}q3.1 4 6.2 0z" fill="#fffdf8" stroke="#8a3a2e" stroke-width=".8" stroke-linejoin="round"/><path d="M${hx-3.1} ${my-.9}q3.1 1.1 6.2 0" stroke="#8a3a2e" stroke-width=".7" fill="none"/>`;
  else s+=`<path d="M${hx-2.5} ${my-.6}q2.5 2.2 5 0" stroke="#8a3a2e" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  if(o.old) s+=`<path d="M${hx-4.4} ${hy+5.8}q-.8 1.7 -.4 3.1M${hx+4.4} ${hy+5.8}q.8 1.7 .4 3.1" stroke="${shade(sk,.24)}" stroke-width=".5" fill="none" opacity=".45" stroke-linecap="round"/>`;
  if(o.mustache) s+=`<path d="M${hx-4.3} ${hy+6}q2.15 -1.7 4.3 -.45q2.15 -1.25 4.3 .45q-2.15 1.25 -4.3 .2q-2.15 1.05 -4.3 -.2z" fill="${o.mustache}"/>`;
  if(o.beard) s+=`<path d="M${hx-2.2} ${hy+10.2}q2.2 3.4 4.4 0q-2.2 1.2 -4.4 0z" fill="${o.beard}"/>`;
  if(o.freckles) s+=`<g fill="#c98a5a" opacity=".6"><circle cx="${hx-7.4}" cy="${hy+4.4}" r=".45"/><circle cx="${hx-6} ${hy+5.1}" r=".45"/><circle cx="${hx+7.4}" cy="${hy+4.4}" r=".45"/><circle cx="${hx+6} ${hy+5.1}" r=".45"/><circle cx="${hx-1.6}" cy="${hy+5}" r=".4"/><circle cx="${hx+1.6}" cy="${hy+5}" r=".4"/></g>`;
  if(o.glasses) s+=`<g fill="#fff" fill-opacity=".13" stroke="${o.glasses}" stroke-width=".85"><circle cx="${hx-ex}" cy="${ey}" r="3.7"/><circle cx="${hx+ex}" cy="${ey}" r="3.7"/></g><path d="M${hx-ex+3.7} ${ey-.4}q${ex-3.7} -1.1 ${2*ex-7.4} 0M${hx-ex-3.7} ${ey-.6}l-3.4 -1.2M${hx+ex+3.7} ${ey-.6}l3.4 -1.2" stroke="${o.glasses}" stroke-width=".85" fill="none"/>`;
  return s;
}
function person(o){
  // 可愛比例：大頭圓臉、短頸、窄肩 A 字身體加手臂；道具（bg/back/collar/front）沿用各角色標誌物
  const sk=o.skin||SK.l, hx=40, hy=23, rx=o.rx||13.4, ry=o.ry||12.4, hc=o.hc||'#2b2420';
  const shirt=o.shirt, dk=shade(shirt,.14);
  let s = o.bg||'';
  s += hairBack(o.style,hx,hy,rx,ry,hc);
  s += o.back||'';
  // 手臂（袖子＋手）在身體兩側
  const dk2=shade(shirt,.2);
  s += `<path d="M28.5 43Q18.2 45.6 15.9 54.6Q15.2 58.4 18.6 59L23.6 59.4Q24 51.4 30.4 46.6Z" fill="${dk2}"/><path d="M51.5 43Q61.8 45.6 64.1 54.6Q64.8 58.4 61.4 59L56.4 59.4Q56 51.4 49.6 46.6Z" fill="${dk2}"/>`;
  s += `<circle cx="18.2" cy="57.6" r="3.3" fill="${sk}"/><circle cx="61.8" cy="57.6" r="3.3" fill="${sk}"/>`;
  // 脖子與身體
  s += `<path d="M36.2 31.5h7.6v10q-3.8 2.2 -7.6 0z" fill="${shade(sk,.1)}"/><ellipse cx="40" cy="35.6" rx="4.6" ry="1.7" fill="${shade(sk,.22)}" opacity=".55"/>`;
  s += `<path d="M19.5 61Q20.4 48.5 26.4 43.8Q31 40.6 40 40.6Q49 40.6 53.6 43.8Q59.6 48.5 60.5 61Z" fill="${shirt}"/>`;
  s += `<path d="M60.5 61Q59.8 49.6 52.4 44.6Q57.4 50.6 57.8 61Z" fill="${dk}" opacity=".35"/>`;
  s += `<path d="M24.6 49.5q1.6 5 1.4 11.5M55.4 49.5q-1.6 5 -1.4 11.5" stroke="${dk}" stroke-width=".7" fill="none" opacity=".4" stroke-linecap="round"/>`;
  s += o.collar||'';
  // 耳朵與頭（圓臉頰、小下巴）
  s += `<circle cx="${hx-rx+.6}" cy="${hy+1.8}" r="2.7" fill="${sk}"/><circle cx="${hx+rx-.6}" cy="${hy+1.8}" r="2.7" fill="${sk}"/><circle cx="${hx-rx+.4}" cy="${hy+1.8}" r="1.15" fill="${shade(sk,.16)}"/><circle cx="${hx+rx-.4}" cy="${hy+1.8}" r="1.15" fill="${shade(sk,.16)}"/>`;
  const head = `M${hx-rx} ${hy-3}Q${hx-rx} ${hy-ry} ${hx} ${hy-ry}Q${hx+rx} ${hy-ry} ${hx+rx} ${hy-3}Q${hx+rx} ${hy+6.4} ${hx+rx*.6} ${hy+10.2}Q${hx+rx*.28} ${hy+ry+.9} ${hx} ${hy+ry+.9}Q${hx-rx*.28} ${hy+ry+.9} ${hx-rx*.6} ${hy+10.2}Q${hx-rx} ${hy+6.4} ${hx-rx} ${hy-3}Z`;
  s += `<path d="${head}" fill="${sk}"/>`;
  s += faceSVG(o,hx,hy,hc);
  s += hairFront(o.style,hx,hy,rx,ry,hc);
  s += o.front||'';
  return s;
}
const hand = (x,y,sk=SK.l)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${sk}"/><path d="M${x-1.4} ${y-2.6}q.4 1.6 .2 3M${x+1.2} ${y-2.7}q.3 1.6 0 3" stroke="${shade(sk,.2)}" stroke-width=".5" fill="none" stroke-linecap="round"/>`;
const sunglassesUp = `<path d="M31.4 13.2h6.2a1.5 1.5 0 0 1 0 3.2h-3.4a2.8 2.8 0 0 1 -2.8 -3.2Z M42.4 13.2h6.2a2.8 2.8 0 0 1 -2.8 3.2h-3.4a1.5 1.5 0 0 1 0 -3.2Z" fill="#2b2b33"/><path d="M37.6 14h4.8" stroke="#2b2b33" stroke-width=".9"/>`;

const PEOPLE = {
  /* ---- travelers ---- */
  photo:{color:'#6f7d4a', art:person({skin:SK.l, shirt:'#6f7d4a', hc:'#2b2420', style:'messy',
    collar:`<path d="M34 40.4L40 46.5L46 40.4" fill="none" stroke="#56633a" stroke-width="1.6"/>`,
    front:`<path d="M22 44Q29 51 30.5 47.5M58 44Q51 51 49.5 47.5" stroke="#8a5a3a" stroke-width="1.6" fill="none"/><rect x="28" y="43" width="24" height="14" rx="2.5" fill="#2f2f33"/><rect x="31" y="40.8" width="7" height="3" rx="1" fill="#2f2f33"/><circle cx="40" cy="50" r="5.6" fill="#4a4a52" stroke="#1d1d20" stroke-width="1"/><circle cx="40" cy="50" r="3.1" fill="#7fa6c4"/><circle cx="38.8" cy="48.8" r="1" fill="#fff" opacity=".85"/><rect x="46.2" y="45" width="3.6" height="2" rx=".5" fill="#d9d9d9"/>${hand(26.5,51)}${hand(53.5,51)}`})},
  courier:{color:'#e8823a', art:person({skin:SK.l, shirt:'#e8823a', style:'none', rx:12.6, ry:12, mouth:'grin',
    back:`<rect x="47" y="23" width="25" height="25" rx="3" fill="#f2a65a"/><rect x="47" y="23" width="25" height="5.5" rx="2" fill="#d97a2f"/><path d="M53 23q6.5 -5 13 0" stroke="#7a4a26" stroke-width="1.6" fill="none"/><path d="M52 36h15" stroke="#fbe2c4" stroke-width="1.4"/>`,
    front:`<path d="M26.4 25Q26 9 40 9Q54 9 53.6 25Q47 19.4 40 19.4Q33 19.4 26.4 25Z" fill="#f08a3e"/><path d="M29 20.6Q40 13.4 51 20.6" stroke="#fff" stroke-width="1.3" fill="none" opacity=".55"/><path d="M27.4 25.6Q27.6 34 33.6 36.4M52.6 25.6Q52.4 34 46.4 36.4" stroke="#3b2a1a" stroke-width=".8" fill="none"/><path d="M40 41V61" stroke="#c96a26" stroke-width="1"/><path d="M20.4 54.5H59.6" stroke="#f6d58a" stroke-width="2.2"/>`})},
  foodie:{color:'#e58aa0', art:person({skin:SK.l, shirt:'#f3a6b5', hc:'#5a3826', style:'long', mouth:'open',
    collar:`<path d="M33 40.6Q40 46 47 40.6" stroke="#e58aa0" stroke-width="1.6" fill="none"/>`,
    front:`<circle cx="32" cy="15.6" r="1.6" fill="#f2c14e"/><g transform="rotate(-12 56 42)"><rect x="50" y="31" width="12.4" height="20.5" rx="2.2" fill="#2f2f33"/><rect x="51.2" y="33" width="10" height="15.5" rx="1" fill="#fbe9d0"/><path d="M52.8 41.4h6.8q-.4 3.6 -3.4 3.6q-3 0 -3.4 -3.6z" fill="#d9774b"/><path d="M54.4 39.8q-.6 -1 0 -2M57.2 39.8q-.6 -1 0 -2" stroke="#b9a08a" stroke-width=".5" fill="none"/></g>${hand(54.5,50.5)}<path d="M66.5 20.5l1.2 -1.2a1.05 1.05 0 0 1 1.5 1.5l-2.7 2.7l-2.7 -2.7a1.05 1.05 0 0 1 1.5 -1.5z" fill="#e58aa0"/><path d="M69 28l1 -1a.9 .9 0 0 1 1.3 1.3l-2.3 2.3l-2.3 -2.3a.9 .9 0 0 1 1.3 -1.3z" fill="#f3a6b5"/>`})},
  chief:{color:'#c8453a', art:person({skin:SK.m, shirt:'#f4f1ea', hc:'#9a948a', style:'bald', glasses:'#5a4a3a', mouth:'open',
    collar:`<path d="M34 40.2L40 45.6L46 40.2L44 39.2L40 42.4L36 39.2Z" fill="#e2ddd0"/>`,
    front:`<path d="M20 43L60 61L47 61L14.6 47.4Z" fill="#c8453a"/><path d="M19.4 44.6L56 61" stroke="#f2c14e" stroke-width=".6"/><text x="28.4" y="52.2" font-size="6.4" fill="#fff" font-weight="900" transform="rotate(24 28.4 52.2)" font-family="serif">里長</text><g transform="translate(53,30) rotate(-14)"><path d="M0 -3L14 -9L14 9L0 3Z" fill="#f6f4ee" stroke="#c8453a" stroke-width="1"/><rect x="-4" y="-3" width="5" height="6" rx="1" fill="#c8453a"/><rect x="-2" y="2" width="3" height="6.4" rx="1" fill="#3b3b3b"/><path d="M18 -6q3 6 0 12M21.4 -9q5 9 0 18" stroke="#c8453a" stroke-width=".9" fill="none" opacity=".7"/></g>${hand(51.6,40,SK.m)}`})},
  grandpa:{color:'#a88a5a', art:person({skin:SK.m, shirt:'#c9b48c', hc:'#efefe9', browc:'#d9d6cc', style:'bald', glasses:'#7a6a4a', eyes:'happy', mustache:'#efefe9',
    collar:`<path d="M33 40.4L40 50L47 40.4" fill="#f4efe4"/><path d="M40 50V61" stroke="#a8946c" stroke-width="1"/><circle cx="42.2" cy="53" r=".9" fill="#7a6a4a"/><circle cx="42.2" cy="57.6" r=".9" fill="#7a6a4a"/>`,
    front:`<path d="M28.6 15.4Q40 7.6 51.4 15.4L50.4 18.4Q40 11.8 29.6 18.4Z" fill="#fbfaf6" stroke="#d6cfbf" stroke-width=".5"/><path d="M30.6 16Q40 10.4 49.4 16" stroke="#7fa6c4" stroke-width="1" fill="none"/><path d="M58 13q-2 -3 0 -6M62 14q-2 -3 0 -6" stroke="#c9d3d8" stroke-width="1.1" fill="none" stroke-linecap="round"/><g transform="translate(57,48)"><path d="M-6 -6h12l-1.5 11h-9z" fill="#c99a5c"/><path d="M-6 -6h12" stroke="#8a6a3a" stroke-width="1.2"/><path d="M-5.6 -2h11.2M-5 2h10" stroke="#8a6a3a" stroke-width=".7"/></g>${hand(51.5,47,SK.m)}`})},
  hipster:{color:'#c9a43a', art:person({skin:SK.l, shirt:'#d9b54a', hc:'#3b2a1a', style:'bob', glasses:'#3b2a1a',
    collar:`<rect x="34.4" y="35.6" width="11.2" height="5.4" rx="2.4" fill="#c9a43a"/>`,
    front:`<path d="M26.6 16.6Q29.6 7.6 42 8.6Q54.4 9.6 53.4 16.6Q40 12.6 26.6 16.6Z" fill="#8d5a4a"/><circle cx="41" cy="8.4" r="1.3" fill="#8d5a4a"/><path d="M48.4 40.4L60.4 61" stroke="#e9dfc6" stroke-width="2.8"/><g transform="rotate(-8 30 50)"><rect x="19.5" y="42" width="19" height="14.5" rx="1" fill="#3f6e8c"/><rect x="21" y="43" width="16" height="12.5" fill="#f4efe4"/><path d="M29 43V55.5" stroke="#3f6e8c" stroke-width=".8"/><path d="M23 46h4.5M23 48.6h4.5M31 46h4.5M31 48.6h4.5M23 51.2h4.5" stroke="#c9bfa9" stroke-width=".6"/></g>${hand(36.5,52)}`})},
  devotee:{color:'#8d7bb8', art:person({skin:SK.m, shirt:'#b9a7cf', hc:'#2b2420', style:'curly', eyes:'happy',
    collar:`<path d="M34 40.4Q40 44.6 46 40.4" stroke="#9a88b8" stroke-width="1.4" fill="none"/>`,
    front:`<path d="M42.4 46L59 25M43.6 46.6L62.4 27.6M41.4 45.6L56 23.6" stroke="#b9493f" stroke-width=".8"/><circle cx="59" cy="25" r=".95" fill="#f2a43a"/><circle cx="62.4" cy="27.6" r=".95" fill="#f2a43a"/><circle cx="56" cy="23.6" r=".95" fill="#f2a43a"/><path d="M59.6 22.4q-2 -3 0 -6q2 -3 0 -6M63 24.6q-2 -3 0 -6M56.4 21q-2 -3 0 -6" stroke="#c9c3d6" stroke-width=".9" fill="none"/><path d="M36.4 61L37.2 47Q40 42.4 42.8 47L43.6 61Z" fill="${SK.m}"/><path d="M40 44.4V61" stroke="${shade(SK.m,.2)}" stroke-width=".6"/><g fill="#7a4a26">${[36.6,38.2,39.8,41.4,43].map(x=>`<circle cx="${x}" cy="57" r=".95"/>`).join('')}</g>`})},
  busker:{color:'#4f6f9a', art:person({skin:SK.m, shirt:'#4f6f9a', hc:'#3b2a1a', style:'long', mouth:'grin',
    collar:`<path d="M34 40.4L40 46L46 40.4" fill="none" stroke="#3f5a80" stroke-width="1.4"/>`,
    front:`<path d="M28.4 18.4Q40 13.4 51.6 18.4L51.6 21Q40 16 28.4 21Z" fill="#d65a4e"/><ellipse cx="25" cy="54" rx="13.5" ry="9.4" fill="#c98a4a"/><ellipse cx="25" cy="54" rx="13.5" ry="9.4" fill="none" stroke="#8a5a2a" stroke-width="1"/><circle cx="28.4" cy="51.6" r="3.1" fill="#5a3a1a"/><path d="M30.6 49.6L64 33.6" stroke="#7a4a26" stroke-width="3.3" stroke-linecap="round"/><path d="M40 45.2l1.2 2.4M46 42.4l1.2 2.4M52 39.4l1.2 2.4M58 36.6l1.2 2.4" stroke="#e8d6b8" stroke-width=".6"/><rect x="62" y="30.4" width="6" height="4.6" rx="1" fill="#5a3a1a" transform="rotate(-25 65 32.7)"/>${hand(51.6,41.2,SK.m)}<text x="62" y="20" font-size="8" fill="#4f6f9a">♪</text><text x="68" y="13" font-size="6" fill="#8fa6c4">♫</text>`})},
  tycoon:{color:'#2f3a55', art:person({skin:SK.m, shirt:'#2f3a55', hc:'#1f1a17', style:'short',
    collar:`<path d="M34 40.2L40 52L46 40.2Z" fill="#fbfaf6"/><path d="M39 42.2L41 42.2L42 51L40 54L38 51Z" fill="#c8453a"/><path d="M34 40.2L38.4 50.6L35.6 40.6ZM46 40.2L41.6 50.6L44.4 40.6Z" fill="#26304a"/><circle cx="50" cy="46" r="1.3" fill="#e2b84a"/>`,
    front:`<rect x="50" y="48" width="21" height="13.5" rx="2" fill="#8a5a33"/><path d="M56 48v-3.2h9v3.2" stroke="#5a3a1a" stroke-width="1.4" fill="none"/><rect x="59" y="52" width="3" height="2.2" fill="#e2b84a"/>${hand(49.6,52.6,SK.m)}`})},
  student:{color:'#3f9a9c', art:person({skin:SK.l, shirt:'#3f9a9c', hc:'#e8c36a', browc:'#c9a24a', style:'ponytail', mouth:'grin', freckles:true, eyec:'#3d6aa8',
    collar:`<path d="M34 40.4Q40 45 46 40.4" stroke="#2f7f81" stroke-width="1.4" fill="none"/>`,
    front:`<path d="M27.6 41.6Q26.6 50 28.6 61M52.4 41.6Q53.4 50 51.4 61" stroke="#d65a4e" stroke-width="3.2" fill="none"/><g transform="translate(40,52) rotate(-6)"><path d="M-14.5 -6L-5 -8L5 -6L14.5 -8L14.5 6L5 8L-5 6L-14.5 8Z" fill="#f4e9cc"/><path d="M-5 -8V6M5 -6V8" stroke="#d6c39a" stroke-width=".6"/><path d="M-11 2q5 -6 10 -1t9 -4" stroke="#d65a4e" stroke-width=".8" fill="none" stroke-dasharray="1.4 1"/><circle cx="8.4" cy="-2.8" r="1.3" fill="#d65a4e"/></g>${hand(24.5,52)}${hand(55.5,50.4)}`})},
  /* ---- encounters ---- */
  guide_mt:{color:'#5f8a5c', art:person({skin:SK.t, shirt:'#5f8a5c', style:'none', mouth:'grin',
    bg:`<path d="M2 44L16 26L24 34L34 20L44 34L36 44Z" fill="#cfdccd" opacity=".75"/><path d="M34 20l-3 4.4l1.6 -.8l1.4 1.4l1.4 -1.4l1.6 .8z" fill="#fff"/>`,
    collar:`<path d="M33.4 38.6L40 44.6L46.6 38.6Q40 41.6 33.4 38.6Z" fill="#d65a4e"/><path d="M27 41.6Q26 50 27.6 61M53 41.6Q54 50 52.4 61" stroke="#8a5a3a" stroke-width="2.6" fill="none"/>`,
    front:`<path d="M23.4 18.4Q40 14.4 56.6 18.4Q52 20.6 40 19.6Q28 20.6 23.4 18.4Z" fill="#8a7a52"/><path d="M30.6 18.4Q31.4 7 40 7Q48.6 7 49.4 18.4Z" fill="#a3936a"/><path d="M30.8 15.6H49.2" stroke="#5a4a2a" stroke-width="1.4"/><path d="M63 21L56.6 61" stroke="#6b6b6b" stroke-width="1.7"/><path d="M61.6 21h2.6" stroke="#333" stroke-width="2.2" stroke-linecap="round"/>${hand(59.4,43,SK.t)}`})},
  guide_sea:{color:'#4f88b5', art:person({skin:SK.t, shirt:'#8a9aa8', style:'none', eyes:'happy', mouth:'grin', hc:'#888',
    collar:`<path d="M29.6 39.4Q40 46.6 50.4 39.4L52.4 42.4Q40 50.4 27.6 42.4Z" fill="#fbfaf6"/>`,
    front:`<path d="M26.6 19.4Q27.6 8.6 40 8.6Q52.4 8.6 53.4 19.4Z" fill="#3d5a80"/><path d="M23.6 19.4Q40 23.6 56.4 19.4L55.4 22Q40 26 24.6 22Z" fill="#34507a"/><g transform="translate(40,52) rotate(-8)"><path d="M-18 0Q-8 -8.4 6 -4.6L17 -10.4L14.4 0L17 10.4L6 4.6Q-8 8.4 -18 0Z" fill="#8fb8d4"/><path d="M-18 0Q-8 -8.4 6 -4.6Q-6 -1.8 -18 0Z" fill="#6f9cbd"/><circle cx="-12.4" cy="-1.6" r="1.35" fill="#2b2420"/><circle cx="-11.9" cy="-2.1" r=".45" fill="#fff"/><path d="M-7 -3.6q2.4 3.6 0 7.2M-1 -4.2q2.6 4.2 0 8.4" stroke="#6f9cbd" stroke-width=".8" fill="none"/><path d="M-15.4 2.2q2.4 1 4.8 .4" stroke="#5a84a5" stroke-width=".8" fill="none" stroke-linecap="round"/></g>${hand(24.4,52.6,SK.t)}${hand(55.6,49.4,SK.t)}`})},
  guide_field:{color:'#c9a43a', art:person({skin:SK.t, shirt:'#4f6f9a', style:'none', eyes:'happy',
    collar:`<path d="M30 39.6Q40 45.6 50 39.6L49 43Q40 48 31 43Z" fill="#fbfaf6"/><path d="M33 43l-1.4 7M47 43l1.6 6" stroke="#fbfaf6" stroke-width="2.2"/>`,
    front:`<path d="M17 21.4L40 5.6L63 21.4Q40 25.6 17 21.4Z" fill="#dcc08a" stroke="#9c7d4a" stroke-width=".7"/><path d="M25.6 17.6L40 7.6M54.4 17.6L40 7.6M32.6 20L40 6.8M47.4 20L40 6.8" stroke="#b8975a" stroke-width=".5"/><g transform="translate(57,46) rotate(14)"><path d="M-1.8 14V-6M0 14V-9M1.8 14V-6M-3.4 14V-3M3.4 14V-3" stroke="#c9a43a" stroke-width="1"/><g fill="#d9b04a">${[[-1.8,-6],[0,-9],[1.8,-6],[-3.4,-3],[3.4,-3],[0,-5],[-2.6,-8],[2.6,-8]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1" ry="1.9"/>`).join('')}</g><rect x="-4" y="5" width="8" height="2" fill="#8a6a3a"/></g>${hand(55.6,52,SK.t)}`})},
  grandma:{color:'#d6403a', art:person({skin:SK.m, shirt:'#d6403a', hc:'#c9c4bc', style:'bun', eyes:'happy', mouth:'grin', glasses:'#8a6a4a',
    collar:`<path d="M33.6 40.4Q40 45 46.4 40.4" stroke="#b5302b" stroke-width="1.4" fill="none"/><g fill="#fbe3e6">${[[22,50],[30,56],[48,54],[58,49],[18,57],[40,58],[52,59]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1"/><circle cx="${x+1.5}" cy="${y}" r=".8" opacity=".8"/>`).join('')}</g>`,
    front:`<g transform="translate(58,48)"><path d="M-8 -4h16l-1.5 14h-13z" fill="#fbfaf6"/><path d="M-7.7 -1h15.4M-7.4 3h14.8M-7 7h14" stroke="#d6403a" stroke-width="1.6"/><path d="M-5 -4q0 -6 3 -6M5 -4q0 -6 -3 -6" stroke="#ece6da" stroke-width="1.6" fill="none"/><path d="M-3 -5q3 -3 6 0z" fill="#f2b33d"/></g>${hand(51.6,45,SK.m)}`})},
  boss:{color:'#b9493f', art:person({skin:SK.t, shirt:'#2b2b33', hc:'#1f1a17', style:'buzz', mouth:'grin',
    collar:`<path d="M35 39.6L40 46.6L45 39.6Z" fill="${shade(SK.t,.06)}"/><path d="M33 40Q40 49 47 40" stroke="#e2b84a" stroke-width="1.5" fill="none" stroke-dasharray="1.6 .8"/>`,
    front:`${sunglassesUp}<g transform="translate(57,46) rotate(10)"><rect x="-6.4" y="-8.4" width="12.8" height="16.8" rx="1" fill="#d6403a"/><path d="M-6.4 -8.4L0 -3L6.4 -8.4" fill="none" stroke="#b5302b" stroke-width=".8"/><circle cy="1.6" r="3.2" fill="#f2c14e"/><text y="3.3" text-anchor="middle" font-size="4.4" fill="#b5302b" font-weight="900" font-family="serif">福</text></g>${hand(50.6,50.4,SK.t)}`})},
  keeper:{color:'#34507a', art:person({skin:SK.m, shirt:'#34507a', hc:'#b5b0a6', style:'buzz', eyes:'happy', beard:'#e9e6df',
    collar:`<path d="M40 40.4Q45 46 51 47.6" stroke="#26406a" stroke-width="1.2" fill="none"/><g stroke="#e2c98a" stroke-width="1"><path d="M43.6 44.6h3M46.4 46.4h3"/></g>`,
    front:`<g transform="translate(57,46)"><circle r="10" fill="url(#gGlow)"/><path d="M-4 -6h8l1.6 3v7l-1.6 3h-8l-1.6 -3v-7z" fill="#f2b33d"/><path d="M-5.6 -3h11.2M-5.6 4h11.2" stroke="#c8453a" stroke-width="1"/><path d="M0 -6v-4.4" stroke="#7a4a26" stroke-width=".8"/><path d="M0 .6q-1.4 -1.6 0 -3.4q1.4 1.8 0 3.4z" fill="#c8453a"/></g>${hand(51.6,51.6,SK.m)}`})},
  dance:{color:'#c8453a', art:person({skin:SK.t, shirt:'#c8453a', hc:'#1f1a17', style:'long', eyes:'happy', mouth:'grin',
    back:`<path d="M20 44Q12 38 13 28" stroke="#c8453a" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M60 44Q68 38 67 28" stroke="#c8453a" stroke-width="5.5" fill="none" stroke-linecap="round"/>${hand(13,26,SK.t)}${hand(67,26,SK.t)}`,
    collar:`<path d="M21 50H59M20 55H60" stroke="#f2c14e" stroke-width="1.4" stroke-dasharray="3 1.6"/><path d="M20.5 52.6H59.5" stroke="#fbfaf6" stroke-width="1.2" stroke-dasharray="1.2 1.2"/><g>${Array.from({length:9},(_,k)=>{const t=k/8, x=31+18*t, y=41.4+Math.sin(t*Math.PI)*5;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.2" fill="${['#fbfaf6','#f2c14e','#2b2420'][k%3]}"/>`}).join('')}</g>`,
    front:`<path d="M28.4 17.4Q40 12.4 51.6 17.4L51.6 21Q40 16 28.4 21Z" fill="#c8453a"/><path d="M29 19.2Q40 14.2 51 19.2" stroke="#f2c14e" stroke-width="1" stroke-dasharray="2 1.4" fill="none"/><circle cx="29" cy="20" r="1.6" fill="#f2c14e"/><circle cx="51" cy="20" r="1.6" fill="#f2c14e"/>`})},
  taxi:{color:'#c99a1e', art:person({skin:SK.m, shirt:'#e9eef2', hc:'#2b2420', style:'short', mouth:'grin',
    bg:`<g transform="translate(15,13)"><rect x="-10" y="-4.4" width="20" height="8.8" rx="2" fill="#f2c14e" stroke="#c99a1e" stroke-width=".6"/><text y="2" text-anchor="middle" font-size="5.2" font-weight="900" fill="#3b2a1a" font-family="sans-serif">TAXI</text></g>`,
    collar:`<path d="M34 40.2L40 45.6L46 40.2L44 39.2L40 42.4L36 39.2Z" fill="#cfd8de"/><path d="M40 45.6V52" stroke="#cfd8de" stroke-width=".8"/>`,
    front:`${sunglassesUp}<circle cx="40" cy="63" r="13.5" fill="none" stroke="#3b3b3b" stroke-width="2.8"/><path d="M40 63V50" stroke="#3b3b3b" stroke-width="2.2"/><g transform="translate(58,44)"><ellipse rx="3.4" ry="3.6" fill="${SK.m}"/><rect x="-1.2" y="-8.4" width="2.6" height="6" rx="1.3" fill="${SK.m}"/></g>`})},
};

const ART_CACHE = new Map();
const memo = (k, f) => { let v=ART_CACHE.get(k); if(v===undefined){ v=f(); ART_CACHE.set(k,v); } return v; };
/* 肖像背景：依角色主色的水彩小場景（太陽、遠山、波浪、地面），每個人像一張旅行明信片 */
function portraitBG(color){
  const pid='bgw'+color.slice(1);
  return `<rect width="80" height="60" fill="${PAPER}"/>`
    + `<defs><pattern id="${pid}" width="9" height="4.6" patternUnits="userSpaceOnUse"><path d="M0 4.4a4.5 4.5 0 0 1 9 0" fill="none" stroke="${tint(color,.55)}" stroke-width=".55"/><path d="M-4.5 2.2a4.5 4.5 0 0 1 9 0M4.5 2.2a4.5 4.5 0 0 1 9 0" fill="none" stroke="${tint(color,.55)}" stroke-width=".55"/></pattern>`
    + `<clipPath id="${pid}c"><circle cx="40" cy="30" r="26.5"/></clipPath></defs>`
    + `<circle cx="40" cy="30" r="26.5" fill="${tint(color,.86)}"/>`
    + `<rect x="13.5" y="3.5" width="53" height="53" fill="url(#${pid})" opacity=".16" clip-path="url(#${pid}c)"/>`
    + `<circle cx="40" cy="30" r="26.5" fill="none" stroke="${tint(color,.6)}" stroke-width=".55"/>`
    + `<path d="M12 57.4Q40 55.4 68 57.4" stroke="${tint(color,.45)}" stroke-width=".7" fill="none"/>`;
}
function portraitSVG(key){
  const P = PEOPLE[key]; if(!P) return '';
  const seed = [...key].reduce((a,c)=>a+c.charCodeAt(0),0);
  // 人物微偏左下、縮小一號，讓天空留白；右下小印章點綴
  return memo('p:'+key, ()=>`<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">${portraitBG(P.color,seed)}<g transform="translate(2.2,1) scale(.945)"><g class="breathe">${P.art}</g></g>${sealSVG(72.5,51.5)}</svg>`);
}
function avatarHTML(key, ring, size=40){
  return memo(`a:${key}:${ring}:${size}`, ()=>avatarHTML0(key, ring, size));
}
function avatarHTML0(key, ring, size=40){
  const P = PEOPLE[key];
  const art=P.bust ? `<rect width="80" height="60" fill="${tint(P.color,.85)}"/>${P.bust}` : portraitBG(P.color)+P.art;
  return `<span class="avatar" style="--ring:${ring||P.color};width:${size}px;height:${size}px"><svg viewBox="${P.crop||'26.3 2.4 27.4 27.4'}" xmlns="http://www.w3.org/2000/svg"><g class="breathe">${art}</g></svg></span>`;
}
function charCardHTML(id, o={}){
  const C = CHAR[id], P = PEOPLE[id];
  return `<div class="tcard char ${o.cls||''}" data-c="${id}" style="--c:${o.color||P.color}">
    <div class="tc-band"><span>${C.title}</span><span class="coin">${C.coins}</span></div>
    <div class="tc-art">${portraitSVG(id)}</div><div class="tc-name">${o.player?`<small class="tc-player" style="color:${o.color}">${o.player}</small>`:''}${C.name}</div>
    <div class="tc-text">${C.ability}</div>${typeof relSummary==='function'?`<div class="tc-rel">${relSummary(id)}</div>`:''}${o.extra||''}</div>`;
}

/* ---------- snacks (viewBox 0 0 80 60) ---------- */
const MSH = (rx=26,cy=52)=>`<ellipse cx="40" cy="${cy}" rx="${rx}" ry="3.4" fill="#3b2a1a" opacity=".1"/>`;
function bowl(o){
  const {cx=40,cy=30,rx=22,ry=5.5,d=18,col='#f6f3ec',inner='#e3ddcf',fill='#fff',band,top=''} = o;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${inner}"/><ellipse cx="${cx}" cy="${cy+.5}" rx="${rx-1.6}" ry="${ry-1.1}" fill="${fill}"/>${top}<path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy}Q${cx+rx-1.5} ${cy+d} ${cx} ${cy+d}Q${cx-rx+1.5} ${cy+d} ${cx-rx} ${cy}Z" fill="${col}"/>${band?`<path d="M${cx-rx+1.4} ${cy+ry*.9}Q${cx} ${cy+ry+d*.55} ${cx+rx-1.4} ${cy+ry*.9}" stroke="${band}" stroke-width="1.3" fill="none"/>`:''}<path d="M${cx-rx+4} ${cy+3}Q${cx-rx+5} ${cy+d*.7} ${cx-rx+10} ${cy+d*.85}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".45" stroke-linecap="round"/><path d="M${cx-rx*.36} ${cy+d-.4}h${rx*.72}" stroke="${shade(col,.08)}" stroke-width="2.6" stroke-linecap="round"/>`;
}
function plate(cx,cy,rx,ry,col='#f6f3ec'){ return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col}" stroke="#ddd5c4" stroke-width=".7"/><ellipse cx="${cx}" cy="${cy-.6}" rx="${rx*.78}" ry="${ry*.68}" fill="#ebe5d6" opacity=".7"/>`; }
const steam = (xs,y,col='#cdd2d6') => xs.map(x=>`<path d="M${x} ${y}q-2.4 -3 0 -6q2.4 -3 0 -6" stroke="${col}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".85"/>`).join('');
const dots = (list,col,r=.8) => list.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('');
const leaves = (list,col='#6aa35a') => list.map(([x,y,a=0])=>`<ellipse cx="${x}" cy="${y}" rx="1.9" ry="1.05" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`).join('');
const chop = (x1,y1,x2,y2) => `<path d="M${x1} ${y1}L${x2} ${y2}M${x1+2.4} ${y1+1.2}L${x2+2.4} ${y2+1.2}" stroke="#b8834a" stroke-width="1.5" stroke-linecap="round"/>`;
const grid = (x0,y0,x1,y1,step,jit=.6) => { const out=[]; let k=0; for(let y=y0;y<=y1;y+=step) for(let x=x0;x<=x1;x+=step){ k++; out.push([+(x+((k*37)%7-3)*jit/3).toFixed(1), +(y+((k*53)%5-2)*jit/2).toFixed(1)]); } return out; };
const oyster = (x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="1.8" fill="#d9cfc0"/><ellipse cx="${x-.4}" cy="${y-.3}" rx="1.8" ry="1" fill="#efe8dc"/><path d="M${x-3} ${y}q3 1.6 6 0" stroke="#8a7a68" stroke-width=".5" fill="none"/>`;
const shrimp = (x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M-5 0q5 -6 10 -1q-1 4 -5 4" stroke="#f0703a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-5 0l-2.6 -2.4M-5 0l-2.8 1.6" stroke="#e8602a" stroke-width="1.2" stroke-linecap="round"/><path d="M-1 -3.4l.8 1.4M2 -3.8l.4 1.6" stroke="#fbd2b8" stroke-width=".6"/></g>`;
const clam = (x,y,open)=>`<path d="M${x-5} ${y}Q${x} ${y-7} ${x+5} ${y}Q${x} ${y+2} ${x-5} ${y}Z" fill="#e9dcc4" stroke="#b8a888" stroke-width=".6"/><path d="M${x-3} ${y-1.6}Q${x} ${y-5} ${x+3} ${y-1.6}" stroke="#c9b898" stroke-width=".5" fill="none"/>${open?`<ellipse cx="${x}" cy="${y-1}" rx="2.4" ry="1.2" fill="#f2a46a"/>`:''}`;
const blob = (x,y,c,s=1)=>`<path d="M${x-5*s} ${y}q${s} ${-5*s} ${5*s} ${-5*s}q${5*s} 0 ${5*s} ${4*s}q0 ${5*s} ${-5*s} ${5*s}q${-5*s} 0 ${-5*s} ${-4*s}z" fill="${c}"/>`;
function tofu(x,y){ return `<path d="M${x} ${y}l7 -3l7 3l-7 3z" fill="#eebd68"/><path d="M${x} ${y}v7l7 3v-7z" fill="#c9852f"/><path d="M${x+14} ${y}v7l-7 3v-7z" fill="#d99a3f"/>${dots([[x+5,y-.4],[x+8.6,y-1],[x+7,y+1.2],[x+10,y+.4]],'#a8682a',.55)}`; }
function xlb(x,y){ return `<path d="M${x-6} ${y}Q${x-6.4} ${y-6} ${x} ${y-8.4}Q${x+6.4} ${y-6} ${x+6} ${y}Q${x} ${y+2.4} ${x-6} ${y}Z" fill="#fbf8f1" stroke="#e1d8c6" stroke-width=".5"/><path d="M${x} ${y-8.4}l-2.6 5M${x} ${y-8.4}l2.6 5M${x} ${y-8.4}l-4.4 3.6M${x} ${y-8.4}l4.4 3.6" stroke="#e1d8c6" stroke-width=".55"/><circle cx="${x}" cy="${y-8.4}" r="1" fill="#efe8da"/>`; }
const cubes = list => list.map(([x,y])=>`<rect x="${x}" y="${y}" width="4.6" height="4.6" rx="1" fill="#f5a332" transform="rotate(${(x*7)%30-15} ${x+2.3} ${y+2.3})"/><rect x="${x+.6}" y="${y+.6}" width="2" height="1.4" rx=".5" fill="#fbd27a" transform="rotate(${(x*7)%30-15} ${x+2.3} ${y+2.3})"/>`).join('');

const MEAL_ART = {
  '滷肉飯': MSH(20)+bowl({cx:40,cy:32,rx:18,ry:4.6,d:15,fill:'#fbf9f3',band:'#5b86c0', top:`<path d="M24 32Q26 21 40 20Q54 21 56 32Z" fill="#fbf9f3"/>${dots(grid(27,24,53,30,3.4),'#e7e1d2',.6)}<path d="M28 27Q31 20.4 40 20.5Q49 21 52 27Q47 24.4 40 25.2Q33 24.6 28 27Z" fill="#8a4a24"/>${dots([[34,23.4],[39,22.4],[45,23.2],[42,24.8],[36.4,25.4]],'#6e3518',1.4)}<path d="M33 22q4 -1.6 8 -.6" stroke="#c48a55" stroke-width=".8" fill="none"/><path d="M46 25l6.5 -1.5l.8 3l-6.5 1.6z" fill="#f2c94c"/>${leaves([[31,22,-20],[29.6,23.4,30]])}`})+steam([33,40,47],16),
  '肉圓': MSH(28,51)+plate(40,44,28,8)+`<path d="M19 42Q21 26 40 25Q59 26 61 42Q40 48 19 42Z" fill="#f0e4d4"/><ellipse cx="40" cy="37" rx="11" ry="4.6" fill="#c98a5a" opacity=".45"/><path d="M24 36Q30 29 40 28.5" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/><path d="M23 35Q31 29 40 32Q49 27 57 34Q51 37 45 35Q37 39 23 35Z" fill="#d2553f" opacity=".92"/><path d="M27 33q4 -2 8 0t8 -1t8 0" stroke="#fbf3e6" stroke-width="1" fill="none"/>${leaves([[38,29.5,10],[41,28.6,-30],[43,30,40]])}`,
  '碗粿': MSH(20)+bowl({cx:40,cy:31,rx:19,ry:5,d:15,fill:'#a8673a',band:'#5b86c0', top:`<path d="M54 12L46 29" stroke="#d9b47a" stroke-width="3" stroke-linecap="round"/><ellipse cx="40" cy="31.4" rx="14" ry="3" fill="#b9773f"/><path d="M30 30.4q10 -2.4 20 0q-10 3 -20 0z" fill="#7a3f1e" opacity=".55"/><circle cx="44" cy="30.2" r="2.6" fill="#f2b84b"/><circle cx="44" cy="30.2" r="1.3" fill="#f6cf7a"/><ellipse cx="35" cy="30.8" rx="2.6" ry="1.4" fill="#5a3a26"/><ellipse cx="39.6" cy="32.6" rx="2.2" ry="1.1" fill="#8a4a2a"/>`}),
  '刈包': MSH(26,51)+`<path d="M14 40Q40 54 66 40Q66 36 62 35Q40 44 18 35Q14 36 14 40Z" fill="#f6f2ea" stroke="#e3dccd" stroke-width=".6"/><path d="M17 35Q40 44 63 35Q60 30 54 29Q40 33 26 29Q20 30 17 35Z" fill="#a25a32"/><path d="M20 33Q40 40 60 33" stroke="#e8b89a" stroke-width="1" fill="none"/><path d="M22 31q6 -4 12 -1q6 -3 12 0q6 -3 11 1" stroke="#4d6b3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>${dots(grid(24,29,56,31,2.6),'#e3c38a',.65)}${leaves([[30,29,-20],[44,28.6,30],[52,29.6,-10]],'#5aa04a')}<path d="M16 30Q18 14 40 13Q62 14 64 30Q60 26 54 27Q40 23 26 27Q20 26 16 30Z" fill="#fbf8f1" stroke="#e3dccd" stroke-width=".6"/><path d="M24 22Q32 16 42 16" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`,
  '地瓜球': MSH(20,53)+`<path d="M60 4L47 26" stroke="#d9b47a" stroke-width="1.4"/>${[[30,25],[37,21.6],[44,24],[51,21.4],[34,17.4],[41,15],[48,17]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.7" fill="#f2b33d"/><circle cx="${x-1.3}" cy="${y-1.4}" r="1.5" fill="#fbd77a"/><path d="M${x-3} ${y+2.4}q3 1.6 6 0" stroke="#d98a1c" stroke-width=".7" fill="none"/>`).join('')}<path d="M24 26L56 26L52 53L28 53Z" fill="#d9b98a"/><path d="M24 26L56 26L55.4 30L24.6 30Z" fill="#c9a774"/><rect x="32" y="38" width="16" height="7" rx="1" fill="#fbf3e2"/><text x="40" y="43.4" text-anchor="middle" font-size="4.4" fill="#b9493f" font-weight="900" font-family="serif">地瓜球</text>`,
  '豬血糕': MSH(16,54)+`<path d="M40 60V7" stroke="#d9b47a" stroke-width="2.4" stroke-linecap="round"/><rect x="29" y="15" width="22" height="31" rx="3.4" fill="#5a2e2e"/><rect x="29" y="15" width="22" height="31" rx="3.4" fill="#e3c38a" opacity=".52"/>${dots(grid(31,17,49,44,2.4,1),'#efd6a4',.75)}<path d="M30 23q5 3 10 0t10 0" stroke="#8a3a2a" stroke-width="1.3" fill="none"/>${leaves([[34,17,-20],[38,15.6,20],[44,16.4,-30],[47,18,10]],'#4f9a42')}`,
  '胡椒餅': MSH(25,52)+`<path d="M15 46L65 46L59 55L21 55Z" fill="#efe4cc"/><path d="M18 44Q18 22 40 21Q62 22 62 44Q40 49 18 44Z" fill="#e0a65a"/><path d="M18 44Q40 49 62 44Q60.6 47.6 58 48.4Q40 52.4 22 48.4Q19.4 47.6 18 44Z" fill="#8a5a2a"/><path d="M26 30Q34 24 44 24" stroke="#f2c98a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>${grid(25,26,55,38,3.6).map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx=".9" ry=".5" fill="#fbf6e8" transform="rotate(${(x*13)%60-30} ${x} ${y})"/>`).join('')}`+steam([32,40,48],18),
  '豆花': MSH(22)+bowl({cx:40,cy:31,rx:21,ry:5.4,d:15,fill:'#f1dfb5',band:'#c9a43a', top:`<path d="M27 31q6 -3 13 -2q7 -1 13 2q-6 2.6 -13 2q-7 .6 -13 -2z" fill="#fbf8ef"/>${[[30,29.6],[35,32.4],[47,29.4],[50,32]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.7" ry="1.1" fill="#d9a066"/>`).join('')}${dots([[38,32.6],[42,32.8],[44,28.6],[33,28.6]],'#3b2a1a',1.1)}<path d="M54 16L47 29" stroke="#e9e4d8" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="46" cy="30" rx="3.2" ry="1.8" fill="#f4f1ea" transform="rotate(-30 46 30)"/>`}),
  '蚵仔麵線': MSH(22)+bowl({cx:40,cy:30,rx:21,ry:5.4,d:17,fill:'#9c5a34',band:'#b9493f', top:`<path d="M24 30q3 -2 6 0t6 0t6 0t6 0t6 0M27 32q3 -1.6 6 0t6 0t6 0t6 0" stroke="#c98a5a" stroke-width=".8" fill="none"/>${oyster(33,29)}${oyster(45,30.6)}${oyster(39,27.6)}${leaves([[29,28,-20],[50,28.4,30],[42,32,0]])}${dots([[36,31.4],[48,29],[31,31.4]],'#fbf6ea',.6)}`})+steam([34,42,50],16),
  '珍珠奶茶': MSH(16,54)+`<path d="M27 16h26l-3.2 37h-19.6z" fill="#fbfaf6" opacity=".6" stroke="#ddd5c6" stroke-width=".7"/><path d="M27.6 22h24.8l-2.7 31h-19.4z" fill="#d6b48a"/>${grid(32,45,48,50,3.2,.4).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.1" fill="#2d2522"/><circle cx="${x-.6}" cy="${y-.7}" r=".5" fill="#fff" opacity=".4"/>`).join('')}<ellipse cx="40" cy="16" rx="13" ry="3" fill="#f4efe6" stroke="#ddd5c6" stroke-width=".6"/><path d="M31 15.6h18" stroke="#e58aa0" stroke-width=".8" stroke-dasharray="1.6 1.6"/><rect x="42" y="1" width="5" height="34" rx="2.2" transform="rotate(12 44.5 18)" fill="#5b86c0"/><path d="M44 3v30" stroke="#8fb0d8" stroke-width="1" transform="rotate(12 44.5 18)"/><path d="M30 24l2 26" stroke="#fff" stroke-width="2" opacity=".35"/>`,
  '蚵仔煎': MSH(28,51)+plate(40,42,30,9)+`<path d="M16 41Q14 30 28 28Q40 25 54 28Q66 31 64 41Q52 47 40 46Q26 47 16 41Z" fill="#f2e3c4"/><path d="M22 36q6 -6 14 -3q-4 5 -14 3zM42 31q8 -3 14 2q-6 3 -14 -2z" fill="#f4cf6a"/><path d="M25 40q4 -3 8 0q4 -3 8 0q4 -3 8 0" stroke="#5d9a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${oyster(28,33)}${oyster(48,36)}${oyster(38,30)}${oyster(54,32)}<path d="M20 36Q30 30 40 34Q50 29 60 35Q52 40 40 38Q28 41 20 36Z" fill="#e0694e" opacity=".82"/>`,
  '臭豆腐': MSH(28,51)+plate(40,43,30,9)+tofu(20,33)+tofu(33,36)+tofu(26,29)+`<ellipse cx="33" cy="29" rx="3.6" ry="1.6" fill="#c8453a"/><path d="M46 41Q46 30 54 29Q62 30 63 41Q54 44 46 41Z" fill="#eef2cf"/><path d="M48 38q4 -5 8 -6M50 40q5 -6 10 -5M52 34q4 -2 8 0" stroke="#d3dea2" stroke-width=".8" fill="none"/>${dots([[52,35],[57,38],[55,32],[60,36]],'#d6403a',.7)}${dots([[50,36.6],[58,33.6]],'#f08a3e',.7)}`,
  '鹽酥雞': MSH(22,53)+`<path d="M34 6L42 26M46 5L44 25" stroke="#d9b47a" stroke-width="1.1"/>${blob(30,26,'#c98a3a')}${blob(40,22,'#b97a2f',1.1)}${blob(49,25,'#c98a3a')}${blob(35,18,'#d0943f',.9)}${blob(46,16.6,'#c4852f',.9)}${dots(grid(27,16,53,28,3,1),'#e2b06a',.55)}${leaves([[33,22,-30],[44,20,20],[51,20.6,-10],[38,15.4,40]],'#2f7a34')}<path d="M22 30L58 30L54 53L26 53Z" fill="#fbfaf6"/><path d="M23.4 37.6H56.6M24.4 43.6H55.6" stroke="#d6403a" stroke-width="1.6"/><path d="M22 30L58 30" stroke="#e6dfd0" stroke-width="1"/>`,
  '大腸包小腸': MSH(28,52)+`<path d="M10 45L68 37L70 45L14 53Z" fill="#efe4cc"/><g transform="rotate(-9 40 36)"><rect x="11" y="27" width="58" height="17" rx="8.5" fill="#ece5d6" stroke="#d6cdbb" stroke-width=".6"/>${dots(grid(15,37,65,42,2.6,.8),'#ddd4c2',.6)}<path d="M15 31Q40 23 65 31L65 34Q40 27 15 34Z" fill="#d8cfbd"/><rect x="15" y="25" width="50" height="8.4" rx="4.2" fill="#c8553d"/><path d="M19 27H61" stroke="#e98a6f" stroke-width="1.4" stroke-linecap="round"/><path d="M22 25l4 -3M34 24l3 -3.4M46 24l3 -3.2" stroke="#9cc77a" stroke-width="2" stroke-linecap="round"/>${dots([[28,23.6],[40,23],[52,23.4]],'#fbf6ea',1)}</g>`,
  '擔仔麵': MSH(20)+bowl({cx:40,cy:31,rx:18,ry:4.8,d:15,fill:'#d9a85a',band:'#b9493f', top:`<path d="M27 31q4 -2 8 0t8 0t8 0M29 33q3 -1.6 6 0t6 0t6 0" stroke="#f2d27a" stroke-width="1" fill="none"/><ellipse cx="37" cy="29.6" rx="5" ry="1.8" fill="#8a4a24"/>${dots([[35,29.2],[38,29.8],[40,29]],'#6e3518',.7)}${shrimp(47,29.4,-10)}<ellipse cx="30.6" cy="30.4" rx="3" ry="2" fill="#b8703f"/><ellipse cx="30.6" cy="30" rx="1.6" ry="1" fill="#f2b84b"/>${leaves([[42,32.4,10],[33,32.2,-20]])}`})+steam([34,42,49],17),
  '虱目魚粥': MSH(22)+bowl({cx:40,cy:31,rx:21,ry:5.4,d:16,fill:'#f4efe1',band:'#5b86c0', top:`<path d="M29 30.6q11 -6.4 22 -1q-11 4 -22 1z" fill="#fbfaf6" stroke="#9aa4ab" stroke-width=".9"/><path d="M33 30q7 -3 14 -.6" stroke="#e9e4da" stroke-width=".7" fill="none"/><path d="M27 32.4l3 -1M47 33l3 -1.2M44 28l2.4 -1.6" stroke="#e8c44a" stroke-width=".9" stroke-linecap="round"/>${[[31,29],[50,31.6],[36,33]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="none" stroke="#6aa35a" stroke-width=".7"/>`).join('')}${dots([[42,33.2],[28,30.4]],'#a8682a',.7)}`})+steam([34,42,50],17),
  '棺材板': MSH(26,52)+plate(40,46,28,7.5)+`<path d="M29 23L43 16.4L64 19.6L50 26Z" fill="#e8b65e" stroke="#c4873a" stroke-width=".6"/><path d="M18 30L32 24L62 28L48 34Z" fill="#e8b65e"/><path d="M22 30L33 25.6L58 28.6L47 33Z" fill="#f2e4c4"/>${dots([[30,28.4],[42,29.6],[50,29]],'#7fb05f',1)}${dots([[36,28],[46,31],[52,28.4]],'#f08a3e',.9)}${shrimp(39,29.6,10)}<path d="M18 30L48 34L48 48L18 44Z" fill="#d9a04a"/><path d="M48 34L62 28L62 42L48 48Z" fill="#c4873a"/><path d="M20 36L46 39.4" stroke="#e8b65e" stroke-width="1" opacity=".7"/>`,
  '鼎邊趖': MSH(22)+bowl({cx:40,cy:31,rx:21,ry:5.4,d:16,fill:'#e9d3a6',band:'#3f7a55', top:`<path d="M26 31q4 -4 8 -1q4 -3 8 0q-4 3 -8 2q-4 2 -8 -1z" fill="#fbf8ef"/><path d="M38 29q4 -3.4 8 -1q3 -2 6 0q-3 3 -7 2q-4 2 -7 -1z" fill="#fbf8ef" opacity=".95"/><ellipse cx="47" cy="31.6" rx="3" ry="1.8" fill="none" stroke="#f3d6c8" stroke-width="1.4"/><ellipse cx="34" cy="32.6" rx="2.6" ry="1.4" fill="#6e4a2e"/><path d="M50 29q3 -2 6 0" stroke="#9cc77a" stroke-width="2" fill="none" stroke-linecap="round"/>${dots([[30,29.4],[42,32.8],[53,31.8]],'#7fb05f',.7)}`})+steam([34,42,50],17),
  '鱔魚意麵': MSH(28,51)+plate(40,42,30,9)+`<path d="M18 40Q20 28 40 27Q60 28 62 40Q40 46 18 40Z" fill="#e8c77a"/><path d="M22 37q3 -3 6 0t6 0t6 0t6 0t6 0t6 0M24 33q3 -3 6 0t6 0t6 0t6 0t6 0" stroke="#c99a3a" stroke-width=".9" fill="none"/><path d="M26 34q6 -6 12 -2M34 37.4q8 -6 14 -2M42 32q6 -4 12 0" stroke="#5a3a26" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M28 38q3 -3 6 -1M46 38q3 -3 6 -1M38 31q3 -2 5 0" stroke="#efe2ef" stroke-width="1.2" fill="none"/><path d="M24 39Q40 43 56 38" stroke="#8a4a24" stroke-width="1.4" fill="none" opacity=".6"/>`,
  '牛肉麵': MSH(27,53)+bowl({cx:40,cy:28,rx:25,ry:6.2,d:21,fill:'#b8562f',band:'#b9493f', top:`<ellipse cx="33" cy="27" rx="4" ry="1.2" fill="#d97a4a" opacity=".6"/><ellipse cx="49" cy="30" rx="3" ry="1" fill="#d97a4a" opacity=".6"/><path d="M22 30q4 -1.6 8 0M50 26q4 -1.6 8 0" stroke="#f1d9a0" stroke-width="1.2" fill="none"/>${[[28,26],[36,24.6],[43,27.4]].map(([x,y])=>`<rect x="${x}" y="${y}" width="7" height="5" rx="1.8" fill="#7a3a22"/><path d="M${x+1} ${y+1.4}h4" stroke="#a4583a" stroke-width=".7"/>`).join('')}<path d="M50 30q6 -6 9 -1q-3 3 -9 1z" fill="#6aa35a"/><path d="M50 30l6.4 -3" stroke="#d9ecc0" stroke-width="1"/><path d="M52 26q5 -5 8 -1q-3 2.4 -8 1z" fill="#7fb862"/>${[[33,30],[40,31.4],[46,25.4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="none" stroke="#5aa04a" stroke-width=".8"/>`).join('')}`})+chop(52,6,70,30)+steam([30,38],14),
  '小籠包': MSH(27,53)+`<path d="M14 34L66 34L64 48Q40 54 16 48Z" fill="#d9b47a"/><path d="M15 38.6Q40 43 65 38.6M15.6 43Q40 47.6 64.4 43" stroke="#b8935a" stroke-width=".8" fill="none"/><ellipse cx="40" cy="34" rx="26" ry="6.5" fill="#c9a160"/><ellipse cx="40" cy="34.5" rx="23.5" ry="5.2" fill="#efe6cf"/>${xlb(30,34)}${xlb(50,34)}${xlb(40,32.4)}${xlb(35,37.6)}${xlb(45,37.6)}<ellipse cx="66" cy="51" rx="7" ry="2.6" fill="#f4f1ea" stroke="#ddd5c4" stroke-width=".5"/><path d="M62 50.6l3 -.8M65 51.4l3 -.8M67 50.2l3 -.6" stroke="#e8c44a" stroke-width=".8"/>`+steam([32,40,48],22),
  '芒果冰': MSH(24,53)+bowl({cx:40,cy:40,rx:22,ry:5,d:10,col:'#e9f1f3',inner:'#d3dfe3',fill:'#fbf8f1', top:`<path d="M19 40Q21 18 40 15Q59 18 61 40Z" fill="#fbf8f1"/><path d="M24 34Q25 24 34 20" stroke="#fff" stroke-width="2" fill="none"/>${cubes([[24,30],[29,25],[34,30],[39,24],[44,29],[49,25],[53,31],[29,34],[38,34],[47,34],[34,20],[43,19]])}<path d="M23 31q5 -3 9 0t9 -1t9 1t8 -1" stroke="#fff6e0" stroke-width="1.4" fill="none"/><circle cx="40" cy="15" r="6.2" fill="#f7d27a"/><path d="M34 16q3 2 6 0q3 2 6 0" stroke="#e9b84a" stroke-width="1" fill="none"/>${leaves([[44,10,30],[46.4,10.6,-20]],'#5aa04a')}`}),
  '薑母鴨': MSH(27,54)+`<path d="M15 32q-5 1 -4 5h4z" fill="#4a2e20"/><path d="M65 32q5 1 4 5h-4z" fill="#4a2e20"/>`+bowl({cx:40,cy:30,rx:25,ry:6.2,d:20,col:'#5a3a2a',inner:'#3f281c',fill:'#4a2a1a', top:`${blob(30,29.6,'#8a5a3a',.8)}${blob(41,28,'#7a4a2e',.9)}${blob(50,31,'#8a5a3a',.75)}${[[36,31.4],[45,27.4],[54,28.6],[26,31]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.5" fill="#f2d27a" stroke="#d9b04a" stroke-width=".4"/>`).join('')}${dots([[33,27.4],[47,32.4],[39,32.6]],'#d6403a',.9)}<ellipse cx="44" cy="31" rx="3" ry=".9" fill="#a8683a" opacity=".5"/>`})+steam([30,40,50],18),
  '羊肉爐': MSH(27,54)+`<path d="M15 32q-5 1 -4 5h4z" fill="#2a2a2e"/><path d="M65 32q5 1 4 5h-4z" fill="#2a2a2e"/>`+bowl({cx:40,cy:30,rx:25,ry:6.2,d:20,col:'#3a3a40',inner:'#26262b',fill:'#b97a4a', top:`${[[28,28],[44,30.6]].map(([x,y])=>`<path d="M${x} ${y}q5 -3 10 0q-5 2.6 -10 0z" fill="#8a4a3a"/><path d="M${x+2} ${y-.4}q3 -1.4 6 0" stroke="#f1d6c8" stroke-width=".7" fill="none"/>`).join('')}<path d="M36 31q4 -4 8 -1q-4 3 -8 1z" fill="#cfe3a8"/><path d="M50 27q4 -3 7 0q-3 2 -7 0z" fill="#b9d68a"/><rect x="31" y="30.6" width="4" height="3" rx=".6" fill="#fbf8ef"/><rect x="52" y="30" width="4" height="3" rx=".6" fill="#fbf8ef"/>${dots([[40,27.4],[34,27.4],[47,33]],'#d6403a',.9)}`})+steam([30,40,50],18),
  '熱炒海鮮': MSH(28,51)+plate(40,42,30,9,'#fbfaf6')+clam(26,40,true)+clam(34,43,false)+clam(52,42,true)+clam(46,44.6,false)+shrimp(30,33,-15)+shrimp(42,31,10)+shrimp(52,35,-30)+`${leaves([[37,38,30],[45,37,-20],[57,38,10],[24,36,-40]],'#2f7a34')}${[[40,40],[48,39],[33,38.6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="none" stroke="#d6403a" stroke-width=".9"/>`).join('')}${dots([[36,35],[50,40],[28,36.6]],'#fbf6ea',.7)}`,
  '佛跳牆': MSH(22,54)+`<path d="M24 26Q17 38 24 51Q40 57 56 51Q63 38 56 26Z" fill="#f4f1ea" stroke="#cfc8b8" stroke-width=".7"/><path d="M21 34Q40 38 59 34M20.6 45Q40 50 59.4 45" stroke="#3d6aa8" stroke-width="1.2" fill="none"/><path d="M30 40q3 -3 5 0q2 -3 5 0q3 -3 5 0q2 -3 5 0" stroke="#3d6aa8" stroke-width=".9" fill="none"/><ellipse cx="40" cy="26" rx="16" ry="4" fill="#cfc8b8"/><ellipse cx="40" cy="26.4" rx="14" ry="3.2" fill="#b8742f"/><circle cx="35" cy="25.6" r="2.2" fill="#e9d8bc"/><ellipse cx="44" cy="26.2" rx="3.2" ry="1.6" fill="#8a7a62"/><rect x="38.4" y="24.4" width="3" height="2.4" rx=".6" fill="#c9a8c8"/><g transform="rotate(25 63 22)"><ellipse cx="63" cy="22" rx="11" ry="3" fill="#f4f1ea" stroke="#cfc8b8" stroke-width=".7"/><path d="M52 22Q63 12 74 22" fill="#f4f1ea" stroke="#cfc8b8" stroke-width=".7"/><circle cx="63" cy="15.4" r="2" fill="#3d6aa8"/></g>`+steam([36,44],20),
  '烤鵝肉': MSH(28,51)+plate(40,42,30,9)+[0,1,2,3,4].map(k=>`<g transform="rotate(${-26+k*13} 40 46)"><path d="M34 44L36.4 20Q40 18.4 43.6 20L46 44Z" fill="#f1c6b0" stroke="#e6ad94" stroke-width=".4"/><path d="M36.4 20Q40 18.4 43.6 20L44 24Q40 22.4 36 24Z" fill="#d98a3a"/></g>`).join('')+`<path d="M28 47l6 -2M32 48.4l6 -1.6M38 48l6 -2M44 47.6l5 -1.4" stroke="#f2d27a" stroke-width="1" stroke-linecap="round"/><ellipse cx="64" cy="49" rx="6" ry="2.2" fill="#f4f1ea" stroke="#ddd5c4" stroke-width=".5"/><ellipse cx="64" cy="48.6" rx="4.4" ry="1.4" fill="#8a3a2a"/>`,
};
function mealArtSVG(c){ return `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg"><ellipse cx="40" cy="31" rx="34" ry="25" fill="#b9493f" opacity=".06"/>${MEAL_ART[c.name]||''}</svg>`; }

/* override card builders from art.js with illustrated versions */
mealCardHTML = function(c, o={}){
  return `<div class="tcard meal ${o.cls||''}" ${o.i!=null?`data-i="${o.i}"`:''} ${o.free?'data-free="1"':''} style="--c:#b9493f">
    <div class="tc-band"><span>小吃 +6</span><span class="coin">${o.price!=null?o.price:c.cost}</span></div>
    <div class="tc-art">${mealArtSVG(c)}</div><div class="tc-name">${c.name}</div>${o.extra||''}</div>`;
};
encCardHTML = function(k, o={}){
  const E = ENC[k];
  return `<div class="tcard enc ${o.cls||''}" ${o.i!=null?`data-i="${o.i}"`:''} style="--c:${TYPES.meet.color}">
    <div class="tc-band"><span>偶遇</span></div>
    <div class="tc-art">${portraitSVG(k)}</div><div class="tc-name">${E.name}</div>
    <div class="tc-text">${E.text}<b>${E.eff}</b></div></div>`;
};
