'use strict';
/* 台灣道 — watercolor map of Taiwan, route layout, camera */

const MAP = {lon0:119.3, lat0:25.45, kx:300, ky:327, W:870, H:1210};
const proj = (lon,lat) => [(lon-MAP.lon0)*MAP.kx, (MAP.lat0-lat)*MAP.ky];
function mulberry(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function pip(pt, poly){ let c=false; for(let i=0,j=poly.length-1;i<poly.length;j=i++){ const [xi,yi]=poly[i],[xj,yj]=poly[j]; if(((yi>pt[1])!==(yj>pt[1])) && (pt[0] < (xj-xi)*(pt[1]-yi)/(yj-yi)+xi)) c=!c; } return c; }
function jitter(pts, rnd, levels, amp){
  let cur = pts;
  for(let l=0;l<levels;l++){
    const out=[];
    for(let i=0;i<cur.length;i++){
      const a=cur[i], b=cur[(i+1)%cur.length]; out.push(a);
      const dx=b[0]-a[0], dy=b[1]-a[1], len=Math.hypot(dx,dy)||1, off=(rnd()-.5)*len*amp;
      out.push([(a[0]+b[0])/2 - dy/len*off, (a[1]+b[1])/2 + dx/len*off]);
    }
    cur=out; amp*=.55;
  }
  return cur;
}
const f1 = v => v.toFixed(1);
function smoothPath(pts, closed){
  const n=pts.length, P=i=> closed ? pts[(i+n)%n] : pts[Math.max(0,Math.min(n-1,i))];
  let d=`M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  const last = closed ? n : n-1;
  for(let i=0;i<last;i++){
    const p0=P(i-1), p1=P(i), p2=P(i+1), p3=P(i+2);
    d += `C${f1(p1[0]+(p2[0]-p0[0])/6)} ${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)} ${f1(p2[1]-(p3[1]-p1[1])/6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (closed?'Z':'');
}
function catmull(p0,p1,p2,p3,t){
  const t2=t*t, t3=t2*t;
  return [0,1].map(k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3));
}

/* ---------- geometry ---------- */
const COAST = TW_COAST.map(([a,b])=>proj(a,b));
const COAST_J = jitter(COAST, mulberry(11), 2, .22);
const ISL = ISLANDS.map(is=>({name:is.name, pts:jitter(is.pts.map(([a,b])=>proj(a,b)), mulberry(is.pts.length*7), 1, .3), c:proj(...is.pts[0])}));

function layoutNodes(){
  const N=BOARD.length, o=BOARD.map(b=>proj(b.lon,b.lat)), p=o.map(a=>a.slice());
  for(let it=0; it<520; it++){
    for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){
      const D = (BOARD[i].type==='inn'||BOARD[j].type==='inn') ? 44 : ((BOARD[i].next.includes(j)||BOARD[j].next.includes(i))?31:29);
      let dx=p[j][0]-p[i][0], dy=p[j][1]-p[i][1], d=Math.hypot(dx,dy);
      if(d<D){ if(d<.01){dx=.6;dy=.4;d=.72;} const m=(D-d)/d*.24; p[i][0]-=dx*m; p[i][1]-=dy*m; p[j][0]+=dx*m; p[j][1]+=dy*m; }
    }
    for(let i=0;i<N;i++){
      const k = BOARD[i].type==='inn' ? .07 : .016;
      p[i][0]+=(o[i][0]-p[i][0])*k; p[i][1]+=(o[i][1]-p[i][1])*k;
      if(BOARD[i].type!=='sea' && !pip(p[i],COAST)){ p[i][0]+=(o[i][0]-p[i][0])*.25; p[i][1]+=(o[i][1]-p[i][1])*.25; }
    }
  }
  return p;
}
// 節點排版很花時間：依地圖內容算一個指紋，結果存在瀏覽器裡，下次直接用
const fingerprint = str => { let h=5381; for(let i=0;i<str.length;i++) h=((h<<5)+h+str.charCodeAt(i))|0; return (h>>>0).toString(36); };
const LAYOUT_KEY = 'taiwandow-layout-'+fingerprint(BOARD.map(b=>b.name+b.type+b.lat+b.lon+b.next.join('.')).join('|')+'|'+COAST.length);
const NODE = (()=>{
  try{ const c=JSON.parse(localStorage.getItem(LAYOUT_KEY)||'null'); if(Array.isArray(c) && c.length===BOARD.length) return c; }catch(e){}
  if(typeof NODE_PRE!=='undefined' && NODE_PRE.k===LAYOUT_KEY && NODE_PRE.p.length===BOARD.length) return NODE_PRE.p;
  const p=layoutNodes().map(([x,y])=>[Math.round(x*100)/100, Math.round(y*100)/100]);
  try{ Object.keys(localStorage).filter(k=>k.startsWith('taiwandow-layout-')&&k!==LAYOUT_KEY).forEach(k=>localStorage.removeItem(k)); localStorage.setItem(LAYOUT_KEY, JSON.stringify(p)); }catch(e){}
  return p;
})();
const EDGES = []; BOARD.forEach(b=>b.next.forEach(n=>EDGES.push([b.i,n])));
function edgeCtrl(a,b){
  const A=BOARD[a], B=BOARD[b];
  const p0 = NODE[A.prev.length ? A.prev[0] : a], p1=NODE[a], p2=NODE[b], p3=NODE[B.next.length ? B.next[0] : b];
  return [p0,p1,p2,p3];
}
const EDGE_D = EDGES.map(([a,b])=>{ const [p0,p1,p2,p3]=edgeCtrl(a,b);
  return `M${f1(p1[0])} ${f1(p1[1])}C${f1(p1[0]+(p2[0]-p0[0])/6)} ${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)} ${f1(p2[1]-(p3[1]-p1[1])/6)} ${f1(p2[0])} ${f1(p2[1])}`; });
const ROUTE_SAMPLES = (()=>{ const s=[]; EDGES.forEach(([a,b])=>{ const [p0,p1,p2,p3]=edgeCtrl(a,b); for(let t=0;t<1;t+=.125) s.push(catmull(p0,p1,p2,p3,t)); }); s.push(NODE[LAST]); return s; })();
const nodeR = i => BOARD[i].type==='inn' ? 13 : 9;
const minDist = (pt, arr) => { let m=1e9; for(const q of arr){ const d=Math.hypot(pt[0]-q[0],pt[1]-q[1]); if(d<m) m=d; } return m; };

/* label placement: greedy, avoid nodes, labels and the road（寬度依目前語言的文字估算） */
const tw = (s, fs) => { let w=0; for(const c of String(s||'')){ const k=c.codePointAt(0); w += (k>=0x2e80 && k<0xa000) || (k>=0xf900 && k<0xfb00) || (k>=0xff00 && k<0xffef) ? fs : (k>=0x0e31 && k<=0x0e3a) || (k>=0x0e47 && k<=0x0e4e) ? 0 : (k>=0x0e00 && k<=0x0e7f) ? fs*.6 : /[A-Z]/.test(c) ? fs*.66 : fs*.54; } return w; };
const innSub = b => b.full.replace(b.name,'');
function computeLabels(){
  const placed=[], out=[];
  const boxHit = (a,b)=> !(a.x2<b.x1||a.x1>b.x2||a.y2<b.y1||a.y1>b.y2);
  BOARD.forEach((b,i)=>{
    const [x,y]=NODE[i], inn=b.type==='inn', r=nodeR(i);
    const fs = inn?8.4:7, w = inn ? Math.max(tw(tr(b.name),8.4), tw(tr(innSub(b)),5.6)) : tw(tr(b.name),fs), h = inn?16:fs+1;
    const cands = [
      {dx:0, dy:r+3, a:'middle'}, {dx:r+3, dy:-h/2, a:'start'}, {dx:-r-3, dy:-h/2, a:'end'}, {dx:0, dy:-r-3-h, a:'middle'},
      {dx:r*.8, dy:r*.6, a:'start'}, {dx:-r*.8, dy:r*.6, a:'end'},
    ];
    let best=null, bc=1e9;
    cands.forEach((c,ci)=>{
      const x1 = c.a==='middle' ? x+c.dx-w/2 : c.a==='start' ? x+c.dx : x+c.dx-w;
      const box = {x1, y1:y+c.dy, x2:x1+w, y2:y+c.dy+h};
      let cost = ci*.6;
      NODE.forEach((q,j)=>{ if(j===i) return; const R=nodeR(j)+2; const cx=Math.max(box.x1,Math.min(q[0],box.x2)), cy=Math.max(box.y1,Math.min(q[1],box.y2)); if(Math.hypot(cx-q[0],cy-q[1])<R) cost+=12; });
      placed.forEach(pb=>{ if(boxHit(box,pb)) cost+=10; });
      ROUTE_SAMPLES.forEach(s=>{ if(s[0]>box.x1-1&&s[0]<box.x2+1&&s[1]>box.y1-1&&s[1]<box.y2+1) cost+=1.2; });
      if(box.x1<4||box.x2>MAP.W-4) cost+=20;
      if(cost<bc){bc=cost;best={...c,box};}
    });
    placed.push(best.box);
    out.push({x:best.box.x1, y:best.box.y1, w, h, a:best.a, side: best.dy>0&&best.a==='middle'?'below':best.dy<0&&best.a==='middle'?'above':best.a==='start'?'right':'left'});
  });
  return out;
}
let LABELS = computeLabels();
const computeSlot2 = () => BOARD.map((b,i)=>{
  if(b.type==='inn') return [0,-15];
  const [x,y]=NODE[i], cands=[[0,-15],[0,15],[15,0],[-15,0],[11,-11],[-11,-11],[11,11],[-11,11]];
  let best=cands[0], bc=1e9;
  cands.forEach((o,ci)=>{
    const pt=[x+o[0],y+o[1]]; let c=ci*.1;
    NODE.forEach((q,j)=>{ if(j!==i && Math.hypot(pt[0]-q[0],pt[1]-q[1])<nodeR(j)+8) c+=10; });
    LABELS.forEach(l=>{ if(pt[0]>l.x-6&&pt[0]<l.x+l.w+6&&pt[1]>l.y-6&&pt[1]<l.y+l.h+6) c+=8; });
    ROUTE_SAMPLES.forEach(sm=>{ if(Math.hypot(sm[0]-pt[0],sm[1]-pt[1])<5) c+=.6; });
    if(c<bc){bc=c;best=o;}
  });
  return best;
});
let SLOT2 = computeSlot2();
const slot2Offset = i => SLOT2[i];
// 換語言：標籤寬度變了，重新排版、重畫地圖
window.addEventListener('langchange', ()=>{
  LABELS = computeLabels(); SLOT2 = computeSlot2();
  const st = typeof state!=='undefined' && state;
  renderMapForeground(st ? st.players.length : 3, st ? st.closed : undefined);
  if(st && typeof buildPawns==='function') buildPawns();
});

/* ---------- map art ---------- */
const PAPER_GRAIN = '<feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .4  0 0 0 0 .32  0 0 0 .08 0"/>';
function bgSVG(grain=true){
  const coast = smoothPath(COAST_J, true);
  const isl = ISL.map(s=>smoothPath(s.pts,true)).join(' ');
  const chains = MOUNTAIN_CHAINS.map(c=>c.map(([a,b])=>proj(a,b)));
  const ridge = chains.map(c=>`<path d="${smoothPath(c,false)}" stroke="#a8c4a3" stroke-width="64" stroke-linecap="round" fill="none"/>`).join('');
  const ridge2 = chains.map(c=>`<path d="${smoothPath(c,false)}" stroke="#8cb4a0" stroke-width="26" stroke-linecap="round" fill="none"/>`).join('');
  const r = mulberry(5); let blot='';
  for(let k=0;k<26;k++){ blot+=`<ellipse cx="${f1(r()*MAP.W)}" cy="${f1(r()*MAP.H)}" rx="${f1(40+r()*120)}" ry="${f1(30+r()*80)}" fill="${r()<.5?'#cfe0e4':'#e9f1f1'}"/>`; }
  // 西部平原的田野拼布（嘉南／彰化平原一帶，水彩色塊，路線與站點會蓋在上面）
  const rf = mulberry(17); let fields='';
  const fieldCols=['#e7d894','#d9e2ae','#cfe0b4','#f0dfa8','#e2d7a4'];
  for(let k=0;k<150;k++){
    const pt=proj(120.02+rf()*.72, 22.55+rf()*2.15);
    if(!pip(pt,COAST)) continue;
    const w=16+rf()*30, h=9+rf()*18, a=(rf()-.5)*24;
    fields+=`<rect x="${f1(pt[0]-w/2)}" y="${f1(pt[1]-h/2)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="${fieldCols[k%fieldCols.length]}" opacity="${(.16+rf()*.16).toFixed(2)}" transform="rotate(${f1(a)} ${f1(pt[0])} ${f1(pt[1])})"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${MAP.W}" height="${MAP.H}" viewBox="0 0 ${MAP.W} ${MAP.H}">
  <defs>
    <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0ece6"/><stop offset="1" stop-color="#cce2e2"/></linearGradient>
    <radialGradient id="land" cx=".55" cy=".45" r=".75"><stop offset="0" stop-color="#e7edcf"/><stop offset="1" stop-color="#faf1d7"/></radialGradient>
    <filter id="b6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="b14" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="b26" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
    <filter id="tex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .5  0 0 0 0 .32  0 0 0 .22 -.02"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">${PAPER_GRAIN}</filter>
    <clipPath id="landclip"><path d="${coast}"/></clipPath>
  </defs>
  <rect width="${MAP.W}" height="${MAP.H}" fill="url(#sea)"/>
  <g filter="url(#b26)" opacity=".55">${blot}</g>
  <ellipse cx="790" cy="120" rx="210" ry="150" fill="#fbe3b8" opacity=".35" filter="url(#b26)"/>
  <path d="${coast} ${isl}" fill="none" stroke="#98c9cc" stroke-width="86" opacity=".45" filter="url(#b26)"/>
  <path d="${coast} ${isl}" fill="none" stroke="#abd5d2" stroke-width="40" filter="url(#b14)"/>
  <path d="${coast} ${isl}" fill="none" stroke="#d9e8e4" stroke-width="20" opacity=".7" filter="url(#b6)"/>
  <path d="${coast} ${isl}" fill="none" stroke="#f1efe1" stroke-width="9" filter="url(#b6)"/>
  <path d="${coast} ${isl}" fill="url(#land)"/>
  <g clip-path="url(#landclip)">
    ${fields}
    <g filter="url(#b26)" opacity=".85">${ridge}</g>
    <g filter="url(#b14)" opacity=".7">${ridge2}</g>
    <ellipse cx="${proj(120.35,23.4)[0]}" cy="${proj(120.35,23.4)[1]}" rx="70" ry="160" fill="#f5ecc8" opacity=".55" filter="url(#b26)"/>
    <ellipse cx="${proj(121.55,23.6)[0]}" cy="${proj(121.55,23.6)[1]}" rx="46" ry="330" fill="#9db8a4" opacity=".28" filter="url(#b26)"/>
  </g>
  <path d="${coast} ${isl}" fill="#000" filter="url(#tex)"/>
  ${grain?`<rect width="${MAP.W}" height="${MAP.H}" filter="url(#grain)"/>`:''}
</svg>`;
}

function fgSVG(nPlayers, closedList){
  const closed = new Set(closedList||[]);
  const r = mulberry(21);
  const coast = smoothPath(COAST_J, true);
  const nearNode = (pt, d) => NODE.some(q=>Math.hypot(pt[0]-q[0],pt[1]-q[1])<d);
  const nearRoute = (pt, d) => minDist(pt, ROUTE_SAMPLES) < d;
  const nearLabel = (pt, pad) => LABELS.some(l=>pt[0]>l.x-pad&&pt[0]<l.x+l.w+pad&&pt[1]>l.y-pad&&pt[1]<l.y+l.h+pad);
  const free = (pt, d) => !nearNode(pt, d+9) && !nearRoute(pt, d) && !nearLabel(pt, d*.6);
  let s = `<defs>
    <linearGradient id="hillg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3c9a0"/><stop offset="1" stop-color="#e6ecd4" stop-opacity="0"/></linearGradient>
  </defs>`;
  // waves
  let waves='';
  for(let y=14;y<MAP.H;y+=24) for(let x=10;x<MAP.W;x+=30){
    const pt=[x+(r()-.5)*18, y+(r()-.5)*12];
    if(r()<.45) continue;
    if(pip(pt,COAST) || minDist(pt,COAST_J)<16 || ISL.some(s=>minDist(pt,s.pts)<12)) continue;
    if(pt[0]<190&&pt[1]<92) continue;              // cartouche
    if(pt[0]>720&&pt[1]>1080) continue;            // compass
    if(nearNode(pt,20) || nearLabel(pt,4)) continue;
    const w=6+r()*4;
    waves += `<path d="M${f1(pt[0])} ${f1(pt[1])}q${f1(w/2)} ${f1(-w*.45)} ${f1(w)} 0q${f1(w/2)} ${f1(-w*.45)} ${f1(w)} 0" />`;
  }
  s += `<g class="waves">${waves}</g>`;
  // coast lines
  s += `<path class="coast2" d="${coast}" transform="translate(1.6 1.4)"/><path class="coast" d="${coast}"/>`;
  s += ISL.map(is=>`<path class="coast" d="${smoothPath(is.pts,true)}"/>`).join('');
  // rivers
  s += RIVERS.map(rv=>`<path class="river" d="${smoothPath(rv.map(([a,b])=>proj(a,b)),false)}"/>`).join('');
  // hills on western plains
  let hills='';
  for(let k=0;k<70;k++){
    const pt=proj(120.25+r()*1.0, 22.4+r()*2.7);
    if(!pip(pt,COAST) || !free(pt,14)) continue;
    const w=8+r()*8;
    hills += `<path d="M${f1(pt[0]-w)} ${f1(pt[1])}Q${f1(pt[0])} ${f1(pt[1]-w*.9)} ${f1(pt[0]+w)} ${f1(pt[1])}Z" fill="url(#hillg)"/>`;
  }
  s += `<g>${hills}</g>`;
  // mountains
  const mts=[];
  MOUNTAIN_CHAINS.forEach((ch,ci)=>{
    const P = ch.map(([a,b])=>proj(a,b));
    for(let i=0;i<P.length-1;i++){
      const seg=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]), steps=Math.ceil(seg/11);
      for(let k=0;k<steps;k++){
        const t=k/steps, base=[P[i][0]+(P[i+1][0]-P[i][0])*t, P[i][1]+(P[i+1][1]-P[i][1])*t];
        for(let m=0;m<2;m++){
          const pt=[base[0]+(r()-.5)*(ci===1?46:30), base[1]+(r()-.5)*20];
          const sc=(ci===1?1.0:.75)+r()*.6;
          if(!pip(pt,COAST) || !free(pt,12*sc)) continue;
          mts.push({pt,sc});
        }
      }
    }
  });
  mts.sort((a,b)=>a.pt[1]-b.pt[1]);
  // 每組山巒都有多個山頭，留出霧氣的空間，避免山峰彼此覆蓋。
  const peaks=[];
  for(const m of mts){
    if(!peaks.some(p=>Math.hypot(p.pt[0]-m.pt[0],p.pt[1]-m.pt[1])<18*m.sc)) peaks.push(m);
  }
  s += `<g class="mts">${peaks.map(({pt,sc})=>`<g transform="translate(${f1(pt[0])},${f1(pt[1])}) scale(${sc.toFixed(2)})">${printImage('ui','ridge',27,26,-13.5,-15)}</g>`).join('')}</g>`;
  // trees
  let trees='';
  for(let k=0;k<90;k++){
    const pt=proj(120.2+r()*1.6, 22.1+r()*3.1);
    if(!pip(pt,COAST) || !free(pt,9)) continue;
    const n=1+Math.floor(r()*3);
    for(let m=0;m<n;m++){ const x=pt[0]+m*4.2-(n-1)*2.1, y=pt[1]+(m%2)*1.6; trees+=`<circle cx="${f1(x)}" cy="${f1(y-3)}" r="2.8" fill="#9bb889"/><circle cx="${f1(x-.8)}" cy="${f1(y-3.8)}" r="1.4" fill="#b7cfa3"/><path d="M${f1(x)} ${f1(y)}v1.6" stroke="#8a7458" stroke-width=".7"/>`; }
  }
  s += `<g>${trees}</g>`;
  // landmarks
  const lm = [];
  const put = (lon,lat,svg,d=26)=>{ let pt=proj(lon,lat); for(let k=0;k<14 && (nearNode(pt,d)||nearLabel(pt,3)); k++){ pt=[pt[0]+(k%2?14:-10), pt[1]+(k%3?8:-6)]; } if(!nearNode(pt,d)) lm.push(`<g transform="translate(${f1(pt[0])},${f1(pt[1])})">${svg}</g>`); };
  put(121.60,25.02,printImage('ui','taipei',19,28,-9.5,-28)+'<text y="6" class="lm">台北101</text>');
  put(120.33,22.64,printImage('ui','kaohsiung',17,24,-8.5,-24)+'<text y="6" class="lm">85大樓</text>');
  const boat = printImage('ui','sail',27,31,-13.5,-21);
  [[119.95,24.55],[119.75,22.75],[121.95,23.15],[120.05,21.95]].forEach(([a,b])=>{ const p=proj(a,b); lm.push(`<g transform="translate(${f1(p[0])},${f1(p[1])})">${boat}</g>`); });
  const cloud = printImage('ui','cloud',31,28,-15.5,-14);
  [[119.6,22.3],[121.95,24.25],[120.1,25.15],[121.8,22.4],[119.7,24.95]].forEach(([a,b])=>{ const p=proj(a,b); lm.push(`<g transform="translate(${f1(p[0])},${f1(p[1])})">${cloud}</g>`); });
  s += `<g class="lmk">${lm.join('')}</g>`;
  // labels
  const vt = (lon,lat,txt,cls)=>{ const [x,y]=proj(lon,lat);
    if(LANG!=='zh' && LANG!=='ja') return `<text class="${cls} hz" x="${f1(x)}" y="${f1(y+12)}" text-anchor="middle">${tr(txt)}</text>`;
    const t = LANG==='ja' ? tr(txt) : txt;
    return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}">${[...t].map((c,k)=>`<tspan x="${f1(x)}" dy="${k?'1.25em':0}">${c}</tspan>`).join('')}</text>`; };
  s += vt(119.78,24.25,'台灣海峽','sea-lbl') + vt(122.08,23.75,'太平洋','sea-lbl');
  { const [x,y]=proj(120.42,21.84); s += `<text class="sea-lbl" x="${f1(x)}" y="${f1(y)}" letter-spacing="${LANG==='zh'||LANG==='ja'?6:1}">${tr('巴士海峽')}</text>`; }
  [['南投',121.10,23.92]].forEach(([t,a,b])=>{ const [x,y]=proj(a,b); s+=`<text class="cty" x="${f1(x)}" y="${f1(y)}">${tr(t)}</text>`; });
  s += vt(121.30,24.12,'中央山脈','mtn-lbl');
  ISL.forEach(is=>{ if(is.name){ const xs=is.pts.map(p=>p[0]), ys=is.pts.map(p=>p[1]); s+=`<text class="isl-lbl" x="${f1(Math.max(...xs)+4)}" y="${f1((Math.min(...ys)+Math.max(...ys))/2+2)}">${tr(is.name)}</text>`; } });
  // cartouche & compass
  s += `<g transform="translate(18,20)"><rect width="166" height="62" rx="4" fill="#fbf8f1" opacity=".9" stroke="#cbbf9f" stroke-width=".8"/><rect x="3" y="3" width="160" height="56" rx="3" fill="none" stroke="#e1d6bc" stroke-width=".6"/><rect x="12" y="13" width="26" height="26" rx="4" fill="#b9493f"/><text x="25" y="31" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" class="serif">台</text><text x="46" y="31" class="cart-t">台灣道</text><text x="46" y="48" class="cart-s">西部縱貫線・東部花東線</text></g>`;
  s += `<g transform="translate(800,1140)"><circle r="22" fill="#fbf8f1" opacity=".75" stroke="#cbbf9f" stroke-width=".7"/><path d="M0 -18L4 0L0 18L-4 0Z" fill="#cbbf9f"/><path d="M0 -18L4 0H-4Z" fill="#b9493f"/><path d="M-18 0L0 -3L18 0L0 3Z" fill="#ddd2b8"/><text y="-24" text-anchor="middle" class="cart-s">北</text></g>`;
  // road
  const isClosedEdge = k => closed.has(EDGES[k][0]) || closed.has(EDGES[k][1]);
  const closedD = EDGE_D.filter((_,k)=>isClosedEdge(k)).join('');
  // 開放路線依所屬線別上色：西部暖赭、東部海藍、共同路段（基隆出發／墾丁會合）金色
  const routeOfEdge = k => BOARD[EDGES[k][1]].route || BOARD[EDGES[k][0]].route || '';
  const openByRoute = {W:'', E:'', '':''};
  EDGE_D.forEach((d,k)=>{ if(!isClosedEdge(k)) openByRoute[routeOfEdge(k)] += d; });
  if(closedD) s += `<path class="road-closed-under" d="${closedD}"/><path class="road-closed" d="${closedD}"/>`;
  s += `<path class="road-under" d="${openByRoute.W}${openByRoute.E}${openByRoute['']}"/>`;
  if(openByRoute.W) s += `<path class="road road-w" d="${openByRoute.W}"/>`;
  if(openByRoute.E) s += `<path class="road road-e" d="${openByRoute.E}"/>`;
  if(openByRoute['']) s += `<path class="road road-shared" d="${openByRoute['']}"/>`;
  const sign = (mx,my,text,color,off) => { text=tr(text); const w=tw(text,6.4)+10; return `<g class="brsign ${off?'off':''}" transform="translate(${f1(mx)},${f1(my)})"><rect x="${f1(-w/2)}" y="-6.4" width="${f1(w)}" height="12" rx="6" fill="${off?'#b8afa2':color}"/><text class="brt" y="2.4">${text}</text></g>`; };
  const barrier = (from,to) => { const x=from[0]+(to[0]-from[0])*.3, y=from[1]+(to[1]-from[1])*.3, a=Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI+90;
    return `<g class="barrier" transform="translate(${f1(x)},${f1(y)}) rotate(${f1(a)})"><rect x="-7" y="-2" width="14" height="4" rx="1" fill="#fff" stroke="#c8453a" stroke-width=".6"/><path d="M-5 -2l-2 4M-1 -2l-2 4M3 -2l-2 4M7 -2l-2 4" stroke="#c8453a" stroke-width="1.3"/><path d="M-5.5 2v3.4M5.5 2v3.4" stroke="#8a7f72" stroke-width=".9"/></g>`; };
  const signPair = (fromIdx, entries) => {
    const from=NODE[fromIdx];
    const mids=entries.map(e=>{ if(e.far){ const a=NODE[e.first], b=NODE[BOARD[e.first].next[0]]; return [(a[0]+b[0])/2, (a[1]+b[1])/2+(e.dy||0)]; }
      const to=NODE[e.first]; return [from[0]+(to[0]-from[0])*.55, from[1]+(to[1]-from[1])*.55]; });
    entries.forEach((e,k)=>{
      let [mx,my]=mids[k]; const o=mids[1-k], dx=mx-o[0], dy=my-o[1], d=Math.hypot(dx,dy)||1;
      if(d<34){ mx+=dx/d*(34-d)/2+dx/d*4; my+=dy/d*(34-d)/2+dy/d*4; }
      const off = closed.has(e.first);
      s += sign(mx, my, off && closed.size ? tr(e.name)+(LANG==='zh'?'・未開放':tr('・未開放')) : e.name, e.color, off && closed.size);
      if(off && closed.size && !closed.has(fromIdx)) s += barrier(from, NODE[e.first]);
    });
  };
  signPair(0, [{first:ROUTES.W.first, name:ROUTES.W.name, color:'#b9493f', far:1, dy:-24}, {first:ROUTES.E.first, name:ROUTES.E.name, color:'#3d86b8'}]);
  FORKS.forEach(f=>signPair(f.from[0], Object.entries(f.sides).map(([side,info])=>({first:info.first, name:info.name, color:side==='A'?'#5f9472':'#4f88b5'}))));
  // nodes
  let nodes='';
  BOARD.forEach((b,i)=>{
    const [x,y]=NODE[i], T=TYPES[b.type], L=LABELS[i];
    const lx = L.a==='middle'? L.x+L.w/2 : L.a==='start'? L.x : L.x+L.w;
    if(b.type==='inn'){
      const tag = tr(i===0?'起點':i===LAST?'終點':''), tgw = Math.max(20, tw(tag,6)+6);
      nodes += `<g class="node inn ${closed.has(i)?'closed':''}" data-i="${i}" style="--c:${T.color};color:#f0cd7a" transform="translate(${f1(x)},${f1(y)})">
        <circle class="hit" r="20"/><ellipse class="base" cy="5" rx="15.5" ry="6.2"/><ellipse class="shd" cy="4.2" rx="13.4" ry="5.6"/><circle class="halo" r="18"/><circle class="ring" r="13"/><circle class="inner" r="10.4"/><g class="ico">${printImage('ui','inn',17,17,-8.5,-8.5)}</g>
        ${tag?`<g transform="translate(${i===0?'25,3':'0,-21'})"><rect x="${f1(-tgw/2)}" y="-6" width="${f1(tgw)}" height="9" rx="2" fill="#b9493f"/><text class="tag" y="1.2">${tag}</text></g>`:''}
        <text class="lbl big" x="${f1(lx-x)}" y="${f1(L.y-y+8)}" text-anchor="${L.a}">${tr(b.name)}</text><text class="lbl sub" x="${f1(lx-x)}" y="${f1(L.y-y+15)}" text-anchor="${L.a}">${tr(innSub(b))}</text></g>`;
    } else {
      const dbl = nPlayers>=4 && DOUBLE_TYPES.has(b.type), so = slot2Offset(i);
      nodes += `<g class="node ${closed.has(i)?'closed':''}" data-i="${i}" style="--c:${T.color};color:${T.color}" transform="translate(${f1(x)},${f1(y)})">
        <circle class="hit" r="15"/><circle class="halo" r="13"/>${dbl?`<circle class="slot2" cx="${so[0]}" cy="${so[1]}" r="5.6"/>`:''}
        <ellipse class="base" cy="3.6" rx="11" ry="4.8"/><ellipse class="shd" cy="3" rx="9.4" ry="4.2"/><circle class="ring" r="9"/><g class="ico">${printImage('ui',b.type,13.5,13.5,-6.75,-6.75)}</g>
        <text class="lbl" x="${f1(lx-x)}" y="${f1(L.y-y+6.2)}" text-anchor="${L.a}">${tr(b.name)}</text></g>`;
    }
  });
  s += `<g class="nodes">${nodes}</g><g id="pawns"></g>`;
  return s;
}

/* ---------- render ---------- */
let mapBuiltFor = -1;
// 底圖的暈染現場算要好幾秒，所以先畫好存成 art/ui/map-base.webp，載入後只補上最上層的紙紋。
// 改過海岸線、山脈或 bgSVG 時指紋會對不上，自動改回現場畫，不會看到舊地圖；重新輸出的方法在 README。
const MAP_ART_KEY = '1n30uvr';
const svgURL = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
const loadImage = src => new Promise((ok,fail)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=fail; i.src=src; });
async function renderMapBackground(){
  const cv = document.getElementById('mapBg');
  cv.style.width = MAP.W+'px'; cv.style.height = MAP.H+'px';
  const R = Math.min(2.4, Math.max(1.25, (window.devicePixelRatio||1)*1.2));
  const svg = bgSVG();
  const paint = (img, grain) => {
    cv.width=Math.round(MAP.W*R); cv.height=Math.round(MAP.H*R);
    const g=cv.getContext('2d'); g.imageSmoothingQuality='high';
    g.drawImage(img,0,0,cv.width,cv.height);
    if(grain){ g.fillStyle=g.createPattern(grain,'repeat'); g.fillRect(0,0,cv.width,cv.height); }
    cv.classList.add('ready');
  };
  if(fingerprint(svg)===MAP_ART_KEY){
    try{
      const art=new Image(); art.fetchPriority='low'; art.src='art/ui/map-base.webp';
      const [grain] = await Promise.all([paperGrain(R), art.decode()]);
      paint(art, grain); return;
    }catch(e){}   // 圖沒抓到就照舊現場畫
  }
  try{ paint(await loadImage(svgURL(svg))); }
  catch(e){ const holder=document.createElement('div'); holder.className='bgsvg'; holder.innerHTML=svg; cv.replaceWith(holder); }
}
// 紙紋是細小的雜點，算一小塊接起來鋪滿就好
async function paperGrain(R){
  const T=120, c=document.createElement('canvas'); c.width=c.height=Math.round(T*R);
  const tile=await loadImage(svgURL(`<svg xmlns="http://www.w3.org/2000/svg" width="${c.width}" height="${c.width}" viewBox="0 0 ${T} ${T}"><filter id="g" x="0" y="0" width="100%" height="100%">${PAPER_GRAIN.replace('seed','stitchTiles="stitch" seed')}</filter><rect width="${T}" height="${T}" filter="url(#g)"/></svg>`));
  c.getContext('2d').drawImage(tile,0,0,c.width,c.width);
  return c;
}
const mapKey = (n, closed) => n + '|' + (closed||[]).join(',');
function renderMapForeground(nPlayers, closed){
  const svg = document.getElementById('mapFg');
  svg.setAttribute('viewBox', `0 0 ${MAP.W} ${MAP.H}`);
  svg.setAttribute('width', MAP.W); svg.setAttribute('height', MAP.H);
  svg.innerHTML = fgSVG(nPlayers, closed);
  mapBuiltFor = mapKey(nPlayers, closed);
}

/* ---------- camera ---------- */
const cam = {x:0, y:0, s:1, follow:true, anim:0, wcT:0};
const vpEl = () => document.getElementById('mapVP');
const worldEl = () => document.getElementById('world');
function vpSize(){ const r=vpEl().getBoundingClientRect(); return {w:r.width||360, h:r.height||500, left:r.left, top:r.top}; }
// 頂端回合提示和下方分數列會依語系、旅人數換行。縮放時以中間的可見範圍取景。
function mapFrame(){
  const {w,h}=vpSize();
  const top=Math.min(h*.42,document.querySelector('.hudtop').offsetHeight+14);
  const bottom=Math.min(h*.23,document.getElementById('chips').offsetHeight+14);
  return {w,h,top,bottom,space:h-top-bottom,cy:(h+top-bottom)/2};
}
function sFit(){ const {w,space}=mapFrame(); return Math.min(w/MAP.W,space/MAP.H)*.98; }
function sDefault(){ const {w,h}=vpSize(); return w<640 ? Math.max(1.5, Math.min(2.4, w/180)) : Math.max(1.2, Math.min(2.0, h/480)); }
const S_MAX = 4.5;
function clampS(s){ return Math.max(sFit(), Math.min(S_MAX, s)); }
function clampXY(x,y,s){
  const {w,h,top,bottom,space,cy}=mapFrame(), W=MAP.W*s, H=MAP.H*s, m=60;
  x = W<=w ? (w-W)/2 : Math.min(m, Math.max(w-W-m, x));
  y = H<=space ? cy-H/2 : Math.min(top+m, Math.max(h-bottom-H-m, y));
  return [x,y];
}
function willChange(on){
  const w=worldEl();
  clearTimeout(cam.wcT);
  if(on) w.style.willChange='transform';
  else cam.wcT=setTimeout(()=>{ w.style.willChange='auto'; }, 140);
}
function setCam(x,y,s){ cam.x=x; cam.y=y; cam.s=s; worldEl().style.transform=`translate(${x}px,${y}px) scale(${s})`; }
function stopCam(){ if(cam.anim){ cancelAnimationFrame(cam.anim); cam.anim=0; } }
function animateCam(tx,ty,ts,dur=600){
  stopCam();
  ts = clampS(ts); [tx,ty] = clampXY(tx,ty,ts);
  const fx=cam.x, fy=cam.y, fs=cam.s, t0=performance.now();
  dur = Math.max(1, dur*(typeof SPEED==='number'?Math.max(.5,SPEED):1));
  willChange(true);
  return new Promise(res=>{
    const step = now => {
      const k = Math.min(1,(now-t0)/dur), e = k<.5 ? 4*k*k*k : 1-Math.pow(-2*k+2,3)/2;
      // interpolate in screen-centre space so zoom feels natural
      const s = fs + (ts-fs)*e;
      setCam(fx+(tx-fx)*e, fy+(ty-fy)*e, s);
      if(k<1) cam.anim=requestAnimationFrame(step); else { cam.anim=0; willChange(false); res(); }
    };
    cam.anim=requestAnimationFrame(step);
  });
}
function camCenter(wx,wy,s,dur){
  const {w,cy}=mapFrame(); s = clampS(s||cam.s);
  return animateCam(w/2 - wx*s, cy - wy*s, s, dur);
}
function camFit(pts, pad, sLo, sHi, dur){
  const {w,space,cy}=mapFrame();
  const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]);
  const x1=Math.min(...xs), x2=Math.max(...xs), y1=Math.min(...ys), y2=Math.max(...ys);
  let s = Math.min((w-2*pad)/Math.max(1,x2-x1), (space-2*pad)/Math.max(1,y2-y1));
  s = Math.max(sLo, Math.min(sHi, s));
  return animateCam(w/2-(x1+x2)/2*s, cy-(y1+y2)/2*s, s, dur);
}
function zoomAt(px,py,ns){
  ns = clampS(ns);
  const wx=(px-cam.x)/cam.s, wy=(py-cam.y)/cam.s;
  const [x,y] = clampXY(px-wx*ns, py-wy*ns, ns);
  setCam(x,y,ns);
}
function setFollow(on){ cam.follow=on; const b=document.getElementById('zMe'); if(b){ b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); } }

function initCamera(onTap){
  const vp = vpEl();
  const ptrs = new Map(); let gest=null, moved=0;
  const snap = () => {
    const pts=[...ptrs.values()];
    if(pts.length>=2){ const [a,b]=pts; return {m:2, cx:(a[0]+b[0])/2, cy:(a[1]+b[1])/2, d:Math.hypot(a[0]-b[0],a[1]-b[1])||1, x:cam.x, y:cam.y, s:cam.s}; }
    const [a]=pts; return {m:1, cx:a[0], cy:a[1], x:cam.x, y:cam.y, s:cam.s};
  };
  vp.addEventListener('pointerdown', e=>{
    if(e.button>0) return;
    try{ vp.setPointerCapture(e.pointerId); }catch(_){}
    ptrs.set(e.pointerId,[e.clientX,e.clientY]);
    if(ptrs.size===1) moved=0;
    stopCam(); willChange(true); gest=snap();
    vp.classList.add('grab');
  });
  vp.addEventListener('pointermove', e=>{
    if(!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId,[e.clientX,e.clientY]);
    const r=vpSize();
    if(ptrs.size===1 && gest && gest.m===1){
      const [a]=[...ptrs.values()], dx=a[0]-gest.cx, dy=a[1]-gest.cy;
      moved=Math.max(moved,Math.hypot(dx,dy));
      if(moved>6){ setFollow(false); const [x,y]=clampXY(gest.x+dx,gest.y+dy,cam.s); setCam(x,y,cam.s); }
    } else if(ptrs.size>=2){
      if(!gest || gest.m!==2) gest=snap();
      const pts=[...ptrs.values()], cx=(pts[0][0]+pts[1][0])/2, cy=(pts[0][1]+pts[1][1])/2, d=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);
      const s=clampS(gest.s*d/gest.d), px=gest.cx-r.left, py=gest.cy-r.top;
      const wx=(px-gest.x)/gest.s, wy=(py-gest.y)/gest.s;
      const [x,y]=clampXY((cx-r.left)-wx*s,(cy-r.top)-wy*s,s);
      setCam(x,y,s); moved=99; setFollow(false);
    }
  });
  const end = e=>{
    if(!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    if(ptrs.size===0){
      vp.classList.remove('grab');
      if(moved<=6 && e.type==='pointerup'){
        const el=document.elementFromPoint(e.clientX,e.clientY);
        const n = el && el.closest && el.closest('.node');
        if(n) onTap(+n.dataset.i);
      }
      willChange(false); gest=null;
    } else gest=snap();
  };
  vp.addEventListener('pointerup', end);
  vp.addEventListener('pointercancel', end);
  vp.addEventListener('wheel', e=>{
    e.preventDefault(); stopCam(); willChange(true);
    const r=vpSize(); zoomAt(e.clientX-r.left, e.clientY-r.top, cam.s*Math.exp(-e.deltaY*.0018));
    setFollow(false); willChange(false);
  }, {passive:false});
  const zoomBtn = f => { const {w,h}=vpSize(); const ns=clampS(cam.s*f), wx=(w/2-cam.x)/cam.s, wy=(h/2-cam.y)/cam.s; animateCam(w/2-wx*ns, h/2-wy*ns, ns, 260); };
  document.getElementById('zIn').onclick = ()=>zoomBtn(1.35);
  document.getElementById('zOut').onclick = ()=>zoomBtn(1/1.35);
  document.getElementById('zFit').onclick = ()=>{ setFollow(false); const s=sFit(), {w,cy}=mapFrame(); animateCam((w-MAP.W*s)/2,cy-MAP.H*s/2,s,500); };
  window.addEventListener('resize', ()=>{ const [x,y]=clampXY(cam.x,cam.y,clampS(cam.s)); setCam(x,y,clampS(cam.s)); });
}
