'use strict';
/* 台灣道 — rules engine, AI, interface */

const $ = s => document.querySelector(s);
const rnd = n => Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let SPEED = 1;
const sleep = ms => new Promise(r=>setTimeout(r, ms*SPEED));
const store = {
  get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},
  del(k){try{localStorage.removeItem(k);}catch(e){}},
};
const SAVE_KEY='taiwandow-save-v10', CFG_KEY='taiwandow-cfg-v2', SPD_KEY='taiwandow-speed';

let state = null;
let ui = {mode:null, legal:[], sel:null, resolve:null};
let RUN = 0;

const P = id => state.players[id];
const pn = p => `<b class="pn" style="color:${p.color}">${esc(p.name)}</b>`;
const progOf = i => BOARD[i].prog;
const closedSet = () => new Set(state && state.closed ? state.closed : []);
const canRideClosed = p => p && p.char==='cyclist';
function blockedFor(p){ return canRideClosed(p) ? new Set() : closedSet(); }
function reachable(from, blocked=new Set()){
  const out=[], seen=new Set([from]), q=[from];
  while(q.length){ const c=q.shift(); for(const n of BOARD[c].next){ if(seen.has(n)||blocked.has(n)) continue; seen.add(n); out.push(n); if(BOARD[n].type!=='inn') q.push(n); } }
  return out.sort((a,b)=>progOf(a)-progOf(b)||a-b);
}
function pathTo(from, to, blocked=new Set()){
  const par=new Map([[from,-1]]), q=[from];
  while(q.length){ const c=q.shift(); if(c===to) break; for(const n of BOARD[c].next) if(!par.has(n) && (!blocked.has(n)||n===to)){ par.set(n,c); q.push(n); } }
  const path=[]; let c=to; while(c!==-1 && c!==undefined){ path.unshift(c); c=par.get(c); }
  return path;
}
function nextInns(pos, p){ return reachable(pos, blockedFor(p)).filter(i=>BOARD[i].type==='inn'); }
function nextInnIdx(pos, p){ return nextInns(pos, p)[0] ?? LAST; }
/* 每局開放的路線：西部或東部，每個岔路只開一邊 */
function rollRoutes(pref){
  const route = (pref==='W'||pref==='E') ? pref : (Math.random()<.5 ? 'W' : 'E');
  const forks = {}; FORKS.forEach((f,k)=>{ forks[k] = Math.random()<.5 ? 'A' : 'B'; });
  const closed = BOARD.filter(b => (b.route && b.route!==route) || (b.br && forks[b.br.fork]!==b.br.side)).map(b=>b.i);
  return {open:{route, forks}, closed};
}
function openRouteText(open){
  const R=ROUTES[open.route];
  const names=FORKS.map((f,k)=>f.route===open.route ? f.sides[open.forks[k]].name : null).filter(Boolean);
  return `${R.name}${names.length?`（${names.join('、')}）`:''}`;
}
function capacity(i){ return BOARD[i].type==='inn' ? 99 : (DOUBLE_TYPES.has(BOARD[i].type) && state.players.length>=4 ? 2 : 1); }
function occupants(i){ return state.players.filter(p=>p.pos===i).sort((a,b)=>a.tick-b.tick); }

/* =================== setup / decks =================== */
function makeDecks(){
  const d = {
    spring:SPRINGS.map((s,i)=>({id:i,v:s[1]})),
    meet:  ENC_DECK.map((k,i)=>({id:i,k})),
    weird: Object.keys(typeof WEIRD!=='undefined'?WEIRD:{}).map((k,i)=>({id:i,k})),
    bless: BLESSINGS.map(b=>({id:b.id})),
  };
  // 伴手禮依路段分牌堆、小吃依夜市分牌堆
  SOUVENIRS.forEach((s,i)=>{ const k='souv.'+s[0]; (d[k]=d[k]||[]).push({id:i,cat:s[1],name:s[2],cost:s[3]}); });
  MEALS.forEach((m,i)=>{ const k='meal.'+m[0]; (d[k]=d[k]||[]).push({id:i,name:m[1],icon:m[2],cost:m[3]}); });
  for(const k in d) d[k]=shuffle(d[k]);
  return d;
}
function draw(kind,n){
  const D=state.decks, X=state.disc, out=[];
  D[kind]=D[kind]||[]; X[kind]=X[kind]||[];
  for(let i=0;i<n;i++){
    if(!D[kind].length){ if(!X[kind].length) break; D[kind]=shuffle(X[kind]); X[kind]=[]; }
    out.push(D[kind].pop());
  }
  return out;
}
const souvKey = c => 'souv.'+((SOUV_BY_NAME[c.name]||{}).deck||'*');
const mealKey = c => 'meal.'+((MEAL_BY_NAME[c.name]||{}).deck||'*');
function discard(kind, c){ if(!c) return; const k = kind==='souv'?souvKey(c) : kind==='meal'?mealKey(c) : kind; (state.disc[k]=state.disc[k]||[]).push(c); }
// 先抽當地，不夠再補全台的，最後才借別段的
function drawLocal(kind, local, n){
  const out = draw(kind+'.'+(local||'*'), n);
  if(out.length<n) out.push(...draw(kind+'.*', n-out.length));
  for(const k of Object.keys(state.decks)) if(out.length<n && k.startsWith(kind+'.')) out.push(...draw(k, n-out.length));
  return out;
}
const marketOf = sp => sp.type==='inn' ? sp.name : (LEG_MARKET[legOf(sp.i)] || '*');
const legOfSp = sp => legOf(sp.i) || '*';
function newGame(cfg, routePref){
  const order = shuffle(cfg.map((_,i)=>i));
  state = {
    v:2, gid:Math.random().toString(36).slice(2,8), tick:0, over:false, current:null,
    decks:makeDecks(), disc:{},
    meal:{lvl:-1,by:{}}, panoAward:{mt:null,sea:null,field:null}, log:[],
    ...rollRoutes(routePref),
    players: cfg.map((c,i)=>{
      const ch = CHAR[c.char];
      return {id:i, name:c.name, ai:c.ai, color:COLORS[i], char:ch.id, coins:ch.coins, score:0,
        pos:0, tick: order.indexOf(i)-10, sets:[], souvN:0, pano:{mt:0,sea:0,field:0},
        springs:0, springList:[], temple:0, meets:0, encs:[], weirds:[], meals:[], mealSpent:0, ach:[], bless:[], farms:0, temples:0, visited:[], squeeze:1, dash:1, kick:1, dodge:1, refused:0, omenAt:-1, helped:0, evs:[], abil:{}, animals:[],
        bd:{souv:0,pano:0,spring:0,temple:0,meet:0,meal:0,ach:0,bonus:0,bless:0,event:0,rel:0,weird:0,eco:0,clash:0,aff:0}, clashes:[], affs:[]};
    }),
  };
  addLog(null, L`旅程從<b>基隆廟口夜市</b>出發！${state.players.length} 位旅人準備南下。本局開放：<b>${openRouteText(state.open)}</b>`);
}
function addPts(p,cat,n){ p.score+=n; p.bd[cat]+=n; }
function addLog(p, html){ state.log.unshift({c:p?p.color:'#c9b48c', h:html}); if(state.log.length>120) state.log.length=120; renderLog(); }
function note(p, html){ addLog(p, html); gtoast(html, p?p.color:null); }
function gtoast(html,color){ toast(html,color); if(typeof fx==='function') fx({fx:'toast', html, color}); }

/* =================== rules =================== */
function nextPlayer(){
  const live = state.players.filter(p=>p.pos<LAST);
  if(!live.length) return null;
  live.sort((a,b)=> progOf(a.pos)-progOf(b.pos) || b.tick-a.tick);
  return live[0];
}
function legalMoves(p){
  const L=legalMoves0(p);
  if(p && p.panic){ const far=L.filter(i=>progOf(i)-progOf(p.pos)>=3); if(far.length) return far; }
  return L;
}
function legalMoves0(p){
  const closed=closedSet(), here=p.pos;
  return reachable(here, blockedFor(p)).filter(i=>{
    const t=BOARD[i].type;
    if(t==='inn') return true;
    if((closed.has(i)||closed.has(here)) && progOf(i)-progOf(here)<2) return false;
    if(occupants(i).length>=capacity(i) && !(p.char==='cat' && p.squeeze>0)) return false;
    if(PANOS[t] && p.pano[t]>=PANOS[t].n) return false;
    return true;
  });
}
function bestSetFor(sets, cat){ let best=-1,size=-1; sets.forEach((s,i)=>{ if(!s.some(c=>c.cat===cat)&&s.length>size){best=i;size=s.length;} }); return {best,size}; }
function addSouvenir(p, card){
  const {best,size}=bestSetFor(p.sets,card.cat); let pts;
  if(best<0){ p.sets.push([card]); pts=1; } else { p.sets[best].push(card); pts=2*size+1; }
  p.souvN++; addPts(p,'souv',pts); return pts;
}
function simSouvPoints(p, cards){
  const sets=p.sets.map(s=>s.slice()); let pts=0;
  for(const c of cards){ const {best,size}=bestSetFor(sets,c.cat); if(best<0){sets.push([c]);pts+=1;} else {sets[best].push(c);pts+=2*size+1;} }
  return pts;
}
function shopPrice(p, cards){
  if(!cards.length) return 0;
  const costs=cards.map(c=>c.cost); let total=costs.reduce((a,b)=>a+b,0);
  if(p.char==='hipster' && cards.length>=2) total-=Math.min(...costs);
  if(p.char==='tycoon') total-=(Math.max(...costs)-1);
  return Math.max(0,total);
}
const mealPrice = (p,c) => p.char==='foodie' ? Math.max(0,c.cost-1) : c.cost;
const hasEaten = (p,c) => p.meals.some(m=>m.name===c.name);
function gainPano(p, t){
  const PN=PANOS[t];
  if(p.pano[t]>=PN.n) return null;
  p.pano[t]++; const idx=p.pano[t]-1, pts=p.pano[t]; addPts(p,'pano',pts);
  let award=0;
  if(p.pano[t]===PN.n && typeof EVCTX!=='undefined' && EVCTX) EVCTX.panoDone=true;
  if(p.pano[t]===PN.n && state.panoAward[t]==null){
    state.panoAward[t]=p.id; p.ach.push(PN.name+'首位'); award=3+(p.char==='grandpa'?1:0); addPts(p,'ach',award);
    addLog(p, L`${pn(p)} 第一個收齊「${PN.full}」！成就 +${award}`);
  }
  return {t, idx, pts, award};
}

/* =================== decisions =================== */
function localAsk(p, kind, pl){
  switch(kind){
    case 'move':   return humanChooseMove(p, pl.legal);
    case 'shop':   return askShop(p, pl.cards, BOARD[pl.sp]);
    case 'temple': return askTemple(p, BOARD[pl.sp]);
    case 'poe':    return showPoe(p, pl.results, pl.throws, BOARD[pl.sp]);
    case 'enc':    return askEncounter(p, pl.cards, BOARD[pl.sp]);
    case 'pano':   return askPano(p, pl.title);
    case 'meal':   return askMeal(p, pl.display, pl.top, BOARD[pl.sp]);
    case 'bless':  return askBless(p, pl.cards);
    case 'dash':   return askDash(p, BOARD[pl.sp], pl.next);
    case 'encopt': return askEncChoice(p, pl.k, pl.opts, BOARD[pl.sp]);
    case 'eco':    return askEco(p, BOARD[pl.sp]);
    case 'ecopick':return askEcoPick(p, pl.ids);
    case 'rewind': return askRewind(p, pl.opts, pl.left, BOARD[pl.sp]);
    case 'kick':   return askKick(p, pl.specs, pl.what);
  }
  return Promise.resolve(null);
}
async function decide(p, kind, pl, aiFn){
  if(p.ai) return aiFn();
  if(isMine(p)) return await localAsk(p, kind, pl);
  return await remoteAsk(p, kind, pl, aiFn);
}

/* =================== loop =================== */
async function gameLoop(){
  const my=++RUN;
  updateAll();
  while(my===RUN){
    const p=nextPlayer();
    if(!p){ finishGame(); return; }
    if(await omenCheck(p, my)) continue;
    if(my!==RUN) return;
    await volcanoPanic(p); if(my!==RUN) return;
    state.current=p.id;
    store.set(SAVE_KEY,state);
    updateAll();
    preloadTurn(p);
    let dest=await chooseDest(p,my); if(my!==RUN) return;
    await moveTo(p,dest,my);
    if(my!==RUN) return;
    // 逃逸移工：每段路可以連續行動一次
    if(canDash(p)){
      updateAll();
      const go = await decide(p, 'dash', {sp:p.pos, next:nextPlayer().id}, ()=>aiDash(p)); if(my!==RUN) return;
      if(go===true && canDash(p)){
        p.dash=0; floatText(p,'⚡ 再走一次','#5a7a5a');
        addLog(p, L`${pn(p)} 不等別人，<b>連續行動</b>！⚡`);
        await showAbil(p,'migrant_dash'); if(my!==RUN) return;
        updateAll();
        dest=await chooseDest(p,my); if(my!==RUN) return;
        await moveTo(p,dest,my); if(my!==RUN) return;
      }
    }
    updateAll();
    await sleep(240);
  }
}
async function chooseDest(p, my){
  const rogue = await volcanoRogue(p); if(my!==RUN) return null; if(rogue!=null) return rogue;
  if(p.ai){
    if(cam.follow) camCenter(...NODE[p.pos], Math.max(cam.s, sDefault()*.9), 520);
    const dest=aiChooseMove(p); preloadStop(p, dest);   // 先想好去哪，停頓的時間拿來載圖
    await sleep(760); if(my!==RUN) return null;
    return dest;
  }
  let dest=await decide(p, 'move', {legal:legalMoves(p)}, ()=>aiChooseMove(p));
  if(my===RUN && !legalMoves(p).includes(dest)) dest=aiChooseMove(p);
  return dest;
}
// 連續行動：只有在不是本來就輪到自己、而且還有路可走的時候才有意義
function canDash(p){
  if(!p || p.char!=='migrant' || !(p.dash>0) || state.over || BOARD[p.pos].type==='inn') return false;
  const nx=nextPlayer();
  return nx && nx.id!==p.id && legalMoves(p).length>0;
}
function aiDash(p){
  const L=legalMoves(p); if(!L.length) return false;
  const best=Math.max(...L.map(i=>aiSpaceValue(p,i)-.6*(progOf(i)-progOf(p.pos)-1)));
  const left=progOf(nextInnIdx(p.pos,p))-progOf(p.pos);
  return best>=3.2 || (left<=4 && best>=1.5);
}
// 逃逸移工：老街、偶遇有 1/3 機會因為身分被拒絕
const REFUSE_TEXT = {
  shop:['老闆要看證件，只好默默離開','門口剛好有警察在巡邏，不敢進去','店員一直盯著看，還是算了'],
  meet:['對方問東問西起了疑心，只好先走','怕被認出來，低著頭走過去','對方說要幫忙「報警找人」，趕緊溜走'],
};
async function refusedFor(p, sp, kind){
  if(p.char!=='migrant' || Math.random()>=1/3) return false;
  const t=REFUSE_TEXT[kind][Math.floor(Math.random()*REFUSE_TEXT[kind].length)];
  p.refused=(p.refused||0)+1;
  floatText(p,'被拒絕','#8a7f72');
  addLog(p, L`${pn(p)} 在${esc(sp.full)}：${t}（沒有身分，被拒絕）`);
  await showAbil(p,'migrant_refused', t);
  return true;
}
function askDash(p, sp, nextId){
  return new Promise(res=>{
    const nx = state.players.find(q=>q.id===nextId);
    const sh=openModal(`<h2>${uiArt('bolt')} 連續行動？</h2><p class="sub">${L`你停在<b>${esc(sp.full)}</b>。現在本來輪到 <b>${nx?esc(nx.name):'下一位'}</b>，要不要不等別人、馬上再走一次？`}<br>每段路（到下一座夜市前）只能用一次。</p>
      <div class="foot"><button class="btn ghost" id="dNo">先不用</button><button class="btn red" id="dGo">${tr('⚡ 馬上再走').replace('⚡ ','')}</button></div>`);
    sh.querySelector('#dGo').onclick=()=>{closeModal();res(true);};
    sh.querySelector('#dNo').onclick=()=>{closeModal();res(false);};
  });
}
function humanChooseMove(p, legal){
  return new Promise(res=>{
    ui.mode='move'; ui.legal=legal||legalMoves(p); ui.sel=null;
    ui.resolve = d=>{ ui.mode=null; ui.legal=[]; ui.sel=null; ui.resolve=null; res(d); };
    updateAll();
    setFollow(true);
    const pts=[NODE[p.pos], ...ui.legal.map(i=>NODE[i])];
    const sd=sDefault();
    camFit(pts, 34, Math.min(1.18,sd*.7), sd*1.15, 700);
  });
}
function setPawnAt(p, x, y, ms, ease='linear'){
  const el=document.getElementById('pawn'+p.id); if(!el) return;
  el.style.transition=`transform ${Math.round(ms*SPEED)}ms ${ease}`;
  el.style.transform=`translate(${x}px,${y}px)`;
}
async function moveTo(p, dest, my){
  const from=p.pos, steps=progOf(dest)-progOf(from), route=pathTo(from,dest,blockedFor(p));
  EVCTX = {sp:BOARD[dest], steps};
  p.panic=false;
  let catSq=false, rideClosed=false;
  if(p.char==='cat' && BOARD[dest].type!=='inn' && occupants(dest).length>=capacity(dest)){ p.squeeze=0; catSq=true; addLog(p, L`${pn(p)} 鑽進了有人的地點 🐾`); }
  if(p.char==='cyclist' && closedSet().has(dest) && !closedSet().has(from)){ rideClosed=true; addLog(p, L`${pn(p)} 騎進了沒開放的路線 🚴`); }
  if(BOARD[dest].type==='inn'){ p.squeeze=1; p.dash=1; p.kick=1; p.dodge=1; }
  const el=document.getElementById('pawn'+p.id);
  if(el){ el.classList.add('walking'); el.parentNode.appendChild(el); }
  fx({fx:'walk', pid:p.id, route});
  preloadStop(p, dest);
  if(cam.follow) camCenter(...NODE[dest], Math.max(cam.s, sDefault()*.85), 260+steps*190);
  for(const i of route.slice(1,-1)){
    setPawnAt(p, NODE[i][0], NODE[i][1], 190);
    await sleep(190); if(my!==RUN) return;
  }
  p.pos=dest; p.tick=++state.tick;
  if(BOARD[dest].type==='inn'){
    const others=state.players.filter(q=>q!==p), same=others.filter(q=>progOf(q.pos)===progOf(dest)).length;
    EVCTX.innFirst = same===0; EVCTX.innLast = others.length>0 && same===others.length; EVCTX.innCoins = p.coins;
  }
  if(el) el.classList.remove('walking');
  updateAll();
  await sleep(380);
  if(my!==RUN) return;
  const sp=BOARD[dest];
  if(catSq) await showAbil(p,'cat_squeeze');
  if(rideClosed) await showAbil(p,'cyclist_ride');
  if(my!==RUN) return;
  addLog(p, L`${pn(p)} 前進 ${steps} 格，抵達<b>${esc(sp.full)}</b>`);
  { const kind = PANOS[sp.type] ? 'pano' : sp.type; if(kind!=='inn' && !p.visited.includes(kind)) p.visited.push(kind); }
  const ttr = ttBegin(p, sp);
  switch(sp.type){
    case 'farm':   doFarm(p,sp); break;
    case 'eco':    await doEco(p,sp); break;
    case 'spring': await doSpring(p,sp); break;
    case 'mt': case 'sea': case 'field': await doPanoSpace(p,sp); break;
    case 'shop':   await doShop(p,sp); break;
    case 'temple': await doTemple(p,sp); break;
    case 'meet':   await doMeet(p,sp); break;
    case 'inn':    await doInn(p,sp); break;
  }
  ttEnd(p, ttr);
  if(my===RUN && p.char==='atayal' && isMountain(dest)) await tribeHelp(p, sp);
  if(my===RUN) await checkEvents(p, EVCTX);
  if(my===RUN) await checkRels(p);
  if(my===RUN){ const ttw=ttBegin(p, sp, 'weird'); await checkWeird(p, sp); ttEnd(p, ttw); }
  updateAll();
}

/* =================== 泰雅族嚮導 =================== */
const isMountain = i => { const b=BOARD[i]; return b.type==='mt' || !!(b.br && /山|縱谷/.test(b.br.name)); };
// 鳥占（sisil）：從夜市出發前聽繡眼畫眉，凶兆就讓其他人先走
async function omenCheck(p, my){
  if(p.char!=='atayal' || BOARD[p.pos].type!=='inn' || p.omenAt===p.pos) return false;
  p.omenAt = p.pos;
  const others = state.players.filter(q=>q!==p && q.pos<LAST && progOf(q.pos)===progOf(p.pos));
  if(!others.length) return false;
  if(Math.random()>=1/3){ floatText(p,'鳥占吉','#5f9472'); addLog(p, L`${pn(p)} 出發前聽了繡眼畫眉的叫聲：吉兆，出發！`); await showAbil(p,'atayal_omen','吉兆，出發！'); return false; }
  p.tick = Math.min(...state.players.map(q=>q.tick)) - 1;
  floatText(p,'鳥占凶','#8a7f72');
  addLog(p, L`${pn(p)} 出發前聽了繡眼畫眉的叫聲：<b>凶兆</b>，先讓其他人出發 🐦`);
  updateAll(); await showAbil(p,'atayal_omen','凶兆：先讓其他人出發');
  return my===RUN;
}
const TRIBE_HELP = [
  {k:'millet', text:'族人分你一袋自家種的小米', eff:'+3 元'},
  {k:'trail',  text:'族人帶你走獵徑，看見更多山景', eff:'獲得下一張山景'},
  {k:'feast',  text:'部落長老請你吃竹筒飯和醃肉', eff:'+3 分'},
];
async function tribeHelp(p, sp){
  if(Math.random()>=.5) return;
  let h=TRIBE_HELP[Math.floor(Math.random()*TRIBE_HELP.length)];
  if(h.k==='trail' && p.pano.mt>=PANOS.mt.n) h=TRIBE_HELP[0];
  p.helped=(p.helped||0)+1;
  if(h.k==='millet'){ p.coins+=3; floatText(p,'+3 元','#5f9472'); }
  if(h.k==='feast'){ addPts(p,'meet',3); floatText(p,'+3','#5f9472'); }
  addLog(p, L`${pn(p)} 在${esc(sp.full)}遇到部落的朋友：${h.text}，<b>${h.eff}</b>`);
  if(h.k==='trail'){ const g=gainPano(p,'mt'); await revealPano(p, g, L`${pn(p)} 跟著族人走獵徑`, [abilMark(p,'atayal_help')]); }
  else await showAbil(p,'atayal_help', `${h.text}，${h.eff}`);
}

/* =================== space actions =================== */
function doFarm(p,sp){ p.coins+=3; p.farms++; floatText(p,'+3 元','#a39a52'); note(p, L`${pn(p)} 在${esc(sp.full)}打工換宿，賺到 <b>3 元</b>`); }
async function doSpring(p,sp){
  let c=draw('spring',1)[0] || {v:2}; const name=springName(sp.name);
  if(c.id!=null && await kfKick(p, [{t:'spring', name, v:c.v}], '溫泉卡', ()=>aiKickSpring(p,c))){ discard('spring',c); c=draw('spring',1)[0] || {v:2}; }
  const shake = p.char==='kungfu';
  const v=c.v+(p.char==='grandpa'?1:0)+(shake?1:0);
  if(c.id!=null) discard('spring',c);
  p.springs++; p.springList.push({name,v}); addPts(p,'spring',v);
  addLog(p, L`${pn(p)} 在${esc(sp.full)}泡湯，♨️ <b>+${v} 分</b>`);
  if(shake) floatText(p,'💦','#7fb8d6');
  await reveal(p, [{t:'spring', name, v}, ...(p.char==='grandpa'?[abilMark(p,'grandpa_spring')]:[]), ...(shake?[abilMark(p,'kf_shake')]:[])], L`${pn(p)} 泡了${esc(name)}`, L`+${v} 分${p.char==='grandpa'?'（泡湯行家 +1）':''}${shake?'（狗熊哆嗦毛 +1）':''}`);
}
async function doPanoSpace(p,sp){
  const g=gainPano(p,sp.type);
  addLog(p, L`${pn(p)} 在${esc(sp.full)}拍下${PANOS[sp.type].name}（${p.pano[sp.type]}/${PANOS[sp.type].n}），<b>+${g.pts} 分</b>`);
  const shake = p.char==='kungfu' && sp.type==='sea' && g;
  if(shake){ addPts(p,'pano',1); floatText(p,'💦+1','#7fb8d6'); addLog(p, L`${pn(p)} 下海玩水，上岸學狗熊抖毛，<b>+1 分</b>`); }
  await revealPano(p, g, L`${pn(p)} 在${esc(sp.full)}看見的風景${shake?'・狗熊哆嗦毛 +1':''}`, shake?[abilMark(p,'kf_shake')]:[]);
  await affSight(p, sp);
  if(sp.type==='mt') await checkClash(p, sp, []);
}
async function revealPano(p, g, cap, extra=[]){
  if(!g) return;
  await reveal(p, [{t:'pano', pt:g.t, i:g.idx}, ...extra], cap, L`+${g.pts} 分${g.award?L`　首位收齊 +${g.award}`:''}`, {t:g.t, have:p.pano[g.t]});
}
async function doShop(p,sp,preset){
  if(!preset && await refusedFor(p,sp,'shop')) return;
  const cards=preset||drawLocal('souv', legOfSp(sp), 3);
  if(!preset && cards.length && await kfKick(p, cards.map(c=>({t:'souv', name:c.name})), '伴手禮', ()=>aiKickShop(p,cards))){
    cards.forEach(c=>discard('souv',c)); cards.splice(0, cards.length, ...drawLocal('souv', legOfSp(sp), 3));
  }
  if(!cards.length){ note(p, L`${pn(p)} 逛了${esc(sp.full)}，伴手禮都賣完了`); return; }
  ttMark({cards:cards.map(c=>({...c}))});
  let pick = await decide(p, 'shop', {cards, sp:sp.i}, ()=>aiShop(p,cards));
  if(!Array.isArray(pick)) pick=[];
  const chosen=pick.map(i=>cards[i]), cost=shopPrice(p,chosen);
  p.coins-=cost;
  let pts=0; chosen.forEach(c=>pts+=addSouvenir(p,c));
  if(EVCTX) EVCTX.bought=chosen.length;
  cards.forEach((c,i)=>{ if(!pick.includes(i)) discard('souv',c); });
  if(chosen.length){
    addLog(p, L`${pn(p)} 在${esc(sp.full)}買了 ${chosen.map(c=>esc(c.name)).join('、')}（花 ${cost} 元），<b>+${pts} 分</b>`);
    const ab=[];
    if(p.char==='hipster' && chosen.length>=2) ab.push(abilMark(p,'hipster_free'));
    if(p.char==='tycoon' && chosen.some(c=>c.cost>1)) ab.push(abilMark(p,'tycoon_deal'));
    await reveal(p, [...chosen.map(c=>({t:'souv', name:c.name})), ...ab], L`${pn(p)} 在${esc(sp.full)}買到伴手禮`, L`花 ${cost} 元　+${pts} 分`);
  } else note(p, L`${pn(p)} 在${esc(sp.full)}逛逛，什麼都沒買`);
}
async function doTemple(p,sp){
  p.temples++; ttMark({});
  let n = await decide(p, 'temple', {sp:sp.i}, ()=>aiTemple(p));
  if(!Number.isInteger(n) || n<0 || n>3 || n>p.coins) n=aiTemple(p);
  p.coins-=n; p.temple+=n; addPts(p,'temple',n);
  let extra=0; if(p.char==='devotee'){ p.temple++; addPts(p,'temple',1); extra=1; }
  if(n+extra) floatText(p,`+${n+extra}`,TYPES.temple.color);
  addLog(p, n+extra ? L`${pn(p)} 在${esc(sp.full)}添了 ${n} 元香油錢${extra?'（師姐加捐 1 元）':''}，<b>+${n+extra} 分</b>` : L`${pn(p)} 在${esc(sp.full)}合掌參拜`);
  if(extra) await showAbil(p,'devotee_extra','公庫替你加捐 1 元香油錢');
  // 擲筊：基本 1 次，每捐 1 元多 1 次
  const throws = Math.min(6, 1 + n + extra + (p.char==='punk'?1:0));
  const results=[];
  for(let k=0;k<throws;k++){ const r=Math.random(), res=r<.5?'holy':r<.75?'laugh':'yin'; results.push(res); if(res==='holy') break; }
  const got = results[results.length-1]==='holy';
  if(!p.ai) await decide(p, 'poe', {results, throws, sp:sp.i}, ()=>null);
  else if(isOnline()) fx({fx:'toast', html:L`${pn(p)} 擲筊：${results.map(r=>POE_NAME[r]).join('、')}`, color:p.color});
  if(EVCTX){ if(got) EVCTX.holy=true; else EVCTX.noHoly=true; }
  if(got) await drawBlessing(p, L`${pn(p)} 在${esc(sp.full)}擲出聖筊，求到一支籤`);
  else note(p, L`${pn(p)} 擲了 ${results.length} 次筊都沒有聖筊，神明說再等等`);
}
async function drawBlessing(p, cap, n){
  const cards = draw('bless', Math.max(n||1, p.char==='punk'?2:1));
  if(!cards.length){ note(p, '籤筒裡的籤都被求光了'); return; }
  let idx=0;
  if(cards.length>1){ idx = await decide(p, 'bless', {cards}, ()=>aiPickBless(p,cards)); if(!(idx>=0 && idx<cards.length)) idx=0; }
  const card=cards[idx];
  cards.forEach((c,i)=>{ if(i!==idx) discard('bless',c); });
  p.bless.push(card.id);
  const b=BLESS[card.id];
  addLog(p, L`${pn(p)} 求到<b>${b.god}・${b.title}</b>籤（${b.desc}，+${b.pts}）`);
  await reveal(p, [{t:'bless', id:card.id, pid:p.id}, ...(p.char==='punk'&&cards.length>1?[abilMark(p,'punk_bless')]:[])], cap, L`旅程結束時「${b.desc}」可得 +${b.pts} 分`);
}
async function doMeet(p, sp, presetK){
  if(!presetK && await refusedFor(p,sp,'meet')) return;
  const cards = presetK ? [{k:presetK}] : draw('meet', p.char==='chief'?2:1);
  if(!presetK && cards.length && await kfKick(p, cards.map(c=>({t:'enc', k:c.k, ch:p.char})), '偶遇卡', ()=>aiKickMeet(p,cards))){
    cards.forEach(c=>discard('meet',c)); cards.splice(0, cards.length, ...draw('meet', 1));
  }
  if(!cards.length) return;
  let idx=0;
  if(cards.length>1){ await showAbil(p,'chief_two'); idx = await decide(p, 'enc', {cards, sp:sp.i}, ()=>aiPickEnc(p,cards)); if(!(idx>=0 && idx<cards.length)) idx=0; }
  const card=cards[idx];
  if(!presetK) cards.forEach(c=>discard('meet',c));
  p.meets++; p.encs.push(card.k);
  // 偶遇選擇題：不同角色看到的選項、得到的結果可能不同
  const ids = encOptions(p, card.k).map(o=>o.id);
  let oid = await decide(p, 'encopt', {k:card.k, opts:ids, sp:sp.i}, ()=>aiEncChoice(p, card.k, ids, sp));
  const oo = optOf(card.k, oid);
  if(!ids.includes(oid) || !oo || optCost(p,oo)>p.coins) oid = aiEncChoice(p, card.k, ids, sp);
  ttMark({k:card.k, opt:oid});
  const res = await applyEncChoice(p, card.k, oid, sp);
  if(p.char==='busker'){ p.coins++; addPts(p,'meet',1); res.text+='（藝人 +1 元 +1 分）'; res.cards.push(abilMark(p,'busker_tip')); }
  addLog(p, L`${pn(p)} 偶遇${ENC[card.k].icon}<b>${ENC[card.k].name}</b>：${res.text}`);
  await reveal(p, [{t:'enc', k:card.k, ch:p.char}, ...res.cards], L`${pn(p)} 偶遇${ENC[card.k].name}`, res.text, res.strip);
  if(res.bless) await drawBlessing(p, L`${pn(p)} 得到${ENC[card.k].name}的祝福`, res.bless);
}
async function doInn(p, sp){
  const idx=sp.i;
  if(p.char==='consort' && idx!==0) await consortRewind(p, sp);
  if(state.meal.lvl!==sp.prog){
    Object.values(state.meal.by).forEach(cs=>cs.forEach(c=>discard('meal',c)));
    state.meal={lvl:sp.prog, by:{}};
  }
  if(!state.meal.by[idx]){
    const first = !Object.keys(state.meal.by).length;
    state.meal.by[idx] = drawLocal('meal', sp.name, first ? state.players.length+1 : 2);
    addLog(null, L`${esc(sp.full)}今天的攤位：${state.meal.by[idx].map(c=>c.icon+esc(c.name)).join('、')}`);
  }
  const stalls = state.meal.by[idx];
  if(idx!==LAST){
    if(p.char==='photo' && PANO_KEYS.some(k=>p.pano[k]<PANOS[k].n)){
      let t = await decide(p, 'pano', {title:'攝影師能力：在夜市整理相簿，選一張風景'}, ()=>aiPickPano(p)); if(!PANO_KEYS.includes(t)||p.pano[t]>=PANOS[t].n) t=aiPickPano(p);
      const g=gainPano(p,t);
      addLog(p, L`${pn(p)} 整理相簿，獲得${PANOS[t].name} +${g.pts} 分`);
      await revealPano(p, g, L`${pn(p)} 整理相簿`, [abilMark(p,'photo_pano')]);
    }
    if(p.char==='courier'){ await showAbil(p,'courier_meet'); await doMeet(p, sp); }
    if(p.char==='cyclist'){ p.coins+=2; floatText(p,'+2 元','#2f8fa0'); addLog(p, L`${pn(p)} 一路騎來省下車資，<b>+2 元</b> 🚴`); await showAbil(p,'cyclist_save','+2 元'); }
  }
  let top=null;
  if(p.char==='student') top=drawLocal('meal', sp.name, 1)[0]||null;
  const choice = await decide(p, 'meal', {display:stalls, top, sp:sp.i}, ()=>aiMeal(p, stalls, top));
  let eaten=null, paid=0, freeTop=false;
  if(choice && choice.free && top && !hasEaten(p,top)){ eaten=top; top=null; freeTop=true; }
  else if(choice && choice.idx!=null && stalls[choice.idx]){ eaten=stalls.splice(choice.idx,1)[0]; paid=mealPrice(p,eaten); p.coins-=paid; }
  if(top) discard('meal',top);
  if(eaten){
    p.meals.push(eaten); p.mealSpent+=eaten.cost; addPts(p,'meal',6); discard('meal',eaten);
    if(EVCTX) EVCTX.mealCost=eaten.cost;
    addLog(p, L`${pn(p)} 在${esc(sp.full)}吃了${eaten.icon}<b>${esc(eaten.name)}</b>（${paid?paid+' 元':'免費'}），<b>+6 分</b>`);
    const ab=[];
    if(p.char==='foodie' && !freeTop && paid<eaten.cost) ab.push(abilMark(p,'foodie_disc'));
    if(freeTop) ab.push(abilMark(p,'student_free'));
    if(!isMine(p)) await reveal(p, [{t:'meal', name:eaten.name, price:paid}, ...ab], L`${pn(p)} 在${esc(sp.full)}`, L`${paid?paid+' 元':'免費'}　+6 分`);
    else { floatText(p,'+6','#b9493f'); gtoast(L`${pn(p)} 吃了${eaten.icon}${esc(eaten.name)}，+6 分`, p.color); if(ab.length) await reveal(p, ab, L`${pn(p)}・${CHAR[p.char].title}的特性`, ABIL[ab[0].k].text, null, 1600); }
  } else note(p, L`${pn(p)} 在${esc(sp.full)}只逛不吃`);
}

/* =================== end =================== */
function finishGame(){
  if(state.over){ showResults(); return; }
  state.over=true; state.current=null;
  const ps=state.players;
  const donors=ps.filter(p=>p.temple>0), vals=[...new Set(donors.map(p=>p.temple))].sort((a,b)=>b-a), prizes=[10,7,4];
  donors.forEach(p=>{ const r=vals.indexOf(p.temple), b=r<3?prizes[r]:2; addPts(p,'bonus',b); addLog(p, L`${pn(p)} 香油錢 ${p.temple} 元（第 ${r+1} 名），廟宇排名 <b>+${b}</b>`); });
  { const mx=Math.max(0,...ps.map(p=>(p.animals||[]).length)); if(mx>0) ps.filter(p=>(p.animals||[]).length===mx).forEach(p=>{ addPts(p,'eco',4); addLog(p, L`${pn(p)} 收集了 ${mx} 種台灣特有動物（最多），生態圖鑑 <b>+4</b>`); }); }
  ACHS.forEach(a=>{
    const max=Math.max(...ps.map(a.key)); if(max<=0) return;
    ps.filter(p=>a.key(p)===max).forEach(p=>{ const v=3+(p.char==='grandpa'?1:0); p.ach.push(a.name); addPts(p,'ach',v); addLog(p, L`${pn(p)} 獲得成就 ${a.icon}<b>${a.name}</b>（${a.desc}）+${v}`); });
  });
  ps.forEach(p=>p.bless.forEach(id=>{ const b=BLESS[id];
    if(blessDone(p,b)){ addPts(p,'bless',b.pts); addLog(p, L`${pn(p)} 的祝福籤「${b.god}・${b.title}」靈驗了！<b>+${b.pts}</b>`); }
    else { const [a,n]=b.prog(p); addLog(p, L`${pn(p)} 的「${b.god}・${b.title}」未達成（${Math.min(a,n)}/${n}）`); } }));
  addLog(null,'<b>抵達墾丁，旅程結束！</b>');
  store.del(SAVE_KEY); ui.mode=null;
  updateAll();
  setTimeout(showResults, 500*SPEED+200);
}
const ranking = () => state.players.slice().sort((a,b)=>b.score-a.score || b.ach.length-a.ach.length);
function showResults(){
  const r=ranking();
  let html=`<h2>${uiArt('cup')} 旅程結束</h2><p class="sub">全員抵達墾丁大街。誰的台灣之旅最精彩？</p>`;
  r.forEach((p,i)=>{
    const win = p.score===r[0].score && p.ach.length===r[0].ach.length;
    html+=`<div class="rank tap ${win?'win':''}" data-pid="${p.id}" role="button" tabindex="0"><div class="no">${win?1:i+1}</div>${avatarHTML(p.char,p.color,46)}
      <div style="min-width:0;flex:1"><b>${esc(p.name)}</b> <small class="muted">${CHAR[p.char].title}・${CHAR[p.char].name}</small>
      <div class="chips2">${Object.entries(p.bd).filter(([k,v])=>v).map(([k,v])=>`<span>${BD_LABEL[k]} ${v}</span>`).join('')}</div>
      ${p.ach.length?`<div class="chips2">${p.ach.map(a=>`<span class="ach">${esc(a)}</span>`).join('')}</div>`:''}</div>
      <div class="tot" style="color:${p.color}">${p.score}<small class="seecards">卡片・計分 ›</small></div></div>`;
  });
  html+=`<p class="sub tapnote">${tr('👆 點頭像，看每個人拿到的卡片和分數怎麼算').replace('👆 ','')}</p>`;
  html+= isClient() ? `<p class="sub" style="margin-top:10px">房主回到房間後，你就能重新選角色，再開一局。</p><div class="foot"><button class="btn ghost" id="rClose">看看地圖</button><button class="btn ghost" id="rLeave">離開房間</button></div>`
    : isHost() ? `<p class="sub" style="margin-top:10px">「回到房間」可以讓大家重新選角色、加減電腦人數；房間代碼不變，大家不用重新加入。</p><div class="foot"><button class="btn ghost" id="rClose">看看地圖</button><button class="btn ghost" id="rAgain">同樣設定再玩</button><button class="btn red" id="rRoom">回到房間</button></div>`
    : `<div class="foot"><button class="btn ghost" id="rClose">看看地圖</button><button class="btn ghost" id="rSetup">換人設定</button><button class="btn red" id="rAgain">再玩一次</button></div>`;
  const sh=openModal(html,true);
  sh.querySelectorAll('.rank.tap').forEach(el=>el.onclick=()=>{ const q=state.players.find(x=>x.id===+el.dataset.pid); if(q) openCollection(q, {back:true}); });
  sh.querySelector('#rClose').onclick=closeModal;
  if(sh.querySelector('#rSetup')) sh.querySelector('#rSetup').onclick=()=>{closeModal();showSetup();};
  if(sh.querySelector('#rRoom')) sh.querySelector('#rRoom').onclick=()=>{ closeModal(); hostBackToRoom(); };
  if(sh.querySelector('#rLeave')) sh.querySelector('#rLeave').onclick=()=>{closeModal(); leaveRoom(); showSetup();};
  if(sh.querySelector('#rAgain')) sh.querySelector('#rAgain').onclick=()=>{closeModal(); if(isHost()){ NET.started=false; hostStart(); return; } const cfg=store.get(CFG_KEY); if(cfg) startGame(cfg); else showSetup();};
}

/* =================== 終局預估（透明計分） =================== */
// 若旅程現在結束，這位旅人還會拿到的終局加分（香油排名＋四項成就＋動物最多＋已達成祝福籤）
function projectedEndBonus(p){
  const ps=state.players; let bonus=0; const parts=[];
  if(p.temple>0){
    const vals=[...new Set(ps.filter(q=>q.temple>0).map(q=>q.temple))].sort((a,b)=>b-a);
    const r=vals.indexOf(p.temple), v=r<3?[10,7,4][r]:2;
    bonus+=v; parts.push(L`香油排名 +${v}`);
  }
  ACHS.forEach(a=>{
    const max=Math.max(...ps.map(a.key));
    if(max>0 && a.key(p)===max){ const v=3+(p.char==='grandpa'?1:0); bonus+=v; parts.push(L`${a.name} +${v}`); }
  });
  const mx=Math.max(0,...ps.map(q=>(q.animals||[]).length));
  if(mx>0 && (p.animals||[]).length===mx){ bonus+=4; parts.push(L`動物最多 +4`); }
  p.bless.forEach(id=>{ const b=BLESS[id]; if(blessDone(p,b)){ bonus+=b.pts; parts.push(L`祝福籤「${b.title}」 +${b.pts}`); } });
  return {bonus, parts, total:p.score+bonus};
}
// 選點預覽：用這位旅人目前的收藏，估算停在該地點的大致收益（給真人決策參考）
function movePreview(p,i){
  const t=BOARD[i].type;
  switch(t){
    case 'inn': return p.coins>=1 ? L`夜市小吃 +6 分（花 1～3 元）` : L`身上沒錢，可能吃不到小吃`;
    case 'farm': return L`打工換宿 +3 元`;
    case 'spring': return L`泡湯 +2～3 分${p.char==='grandpa'||p.char==='kungfu'?'（含你的加成）':''}`;
    case 'shop': return p.coins>=1 ? L`翻 3 件在地伴手禮，成套分數 1→3→5→7` : L`身上沒錢，買不了伴手禮`;
    case 'temple': return L`添香油每元 +1 分，還能擲筊求祝福籤`;
    case 'meet': return L`偶遇選擇題，結果依角色而定`;
    case 'eco': return L`找台灣特有動物（免費探索或 2 元請導遊）`;
    default: { const PN=PANOS[t], k=p.pano[t];
      return L`${PN.name}第 ${k+1} 張 +${k+1} 分${k+1===PN.n&&state.panoAward[t]==null?'，首位收齊再 +3':''}（目前 ${k}/${PN.n}）`; }
  }
}

/* =================== AI =================== */
function aiSpaceValue(p,i){
  const t=BOARD[i].type, ch=p.char; let v=0;
  const others=state.players.filter(q=>q!==p);
  const race=(key,mine)=>{ const best=Math.max(0,...others.map(key)); return mine>=best&&mine>0?.7:mine===best-1?.45:0; };
  switch(t){
    case 'inn': {
      // 先到夜市先挑小吃；沒錢到夜市則幾乎沒收益
      const ahead=others.filter(q=>progOf(q.pos)<progOf(i)).length;
      v = p.coins>=1 ? 1.1+ahead*.35 : -.4;
      if(ch==='photo'||ch==='courier'||ch==='cyclist') v+=.8;
      break; }
    case 'farm': v = p.coins<2?5.5 : p.coins<5?3.6 : p.coins<8?2.3 : 1.1; break;
    case 'eco': v = ecoSpaceValue(p,i) + race(q=>(q.animals||[]).length,(p.animals||[]).length); break;
    case 'shop': {
      v = p.coins>=5?3.8 : p.coins>=3?2.8 : p.coins>=1?1.2 : 0;
      const biggest=Math.max(0,...p.sets.map(s=>s.length));
      if(biggest>=3) v+=1.1; else if(biggest===2) v+=.5;      // 快湊滿一組時老街更值錢
      v += race(q=>q.souvN,p.souvN);
      if((ch==='tycoon'||ch==='hipster')&&p.coins>=2) v+=1.2;
      if(ch==='migrant') v*=.67;
      break; }
    case 'spring': v=2.6+(ch==='grandpa'||ch==='kungfu'?1.3:0)+race(q=>q.springs,p.springs); break;
    case 'temple': {
      v = (p.coins>=6?2.6 : p.coins>=3?1.6 : p.coins>=1?.9 : .2) + 1.4;
      const bestOther=Math.max(0,...others.map(q=>q.temple));
      if(p.temple>=bestOther&&p.temple>0) v+=.6;               // 守住香油排名
      else if(bestOther-p.temple<=3&&p.coins>=2) v+=.8;        // 追得上就值得捐
      if(ch==='devotee'||ch==='punk') v+=1.3;
      break; }
    case 'meet': v=3.1+(ch==='busker'?2:0)+(ch==='chief'?.6:0)+race(q=>q.meets,p.meets); if(ch==='migrant') v*=.67; break;
    default: { const PN=PANOS[t], k=p.pano[t];
      v = k>=PN.n ? 0 : k+1+((k+1===PN.n&&state.panoAward[t]==null)?3:0)+(k===0?.4:0);
      // 有人也快收齊同一幅畫時，搶先一步更重要
      if(state.panoAward[t]==null && others.some(q=>q.pano[t]>=PN.n-1) && k>=PN.n-2) v+=.8;
    }
  }
  if(t==='farm' && progOf(nextInnIdx(p.pos,p))-progOf(i)<5 && p.coins<3) v+=1.5;
  if(ch==='atayal' && isMountain(i)) v+=1.3;
  if(ch==='kungfu' && t==='sea' && v>0) v+=1;
  // 祝福籤進度：停的地點若正好推進籤的條件，額外加值
  if(p.bless.length && !blessDone(p,BLESS[p.bless[0]])) v+=.15;
  return v;
}
function aiBranchBonus(p,i){
  const br=BOARD[i].br; if(!br) return 0;
  let sum=0, n=0, c=i;
  while(true){ const nx=BOARD[c].next.find(k=>BOARD[k].br && BOARD[k].br.fork===br.fork && BOARD[k].br.side===br.side); if(nx==null) break; sum+=aiSpaceValue(p,nx); n++; c=nx; }
  return n ? .35*sum/n : 0;
}
function aiValue(p,i){
  const d=progOf(i)-progOf(p.pos);
  let v=aiSpaceValue(p,i) - .82*(d-1) + aiBranchBonus(p,i) + Math.random()*.55;
  // 佔位價值：後面的旅人若也想要這一格，先佔先贏
  const behind=state.players.filter(q=>q!==p && progOf(q.pos)<=progOf(p.pos) && progOf(q.pos)<progOf(i));
  if(behind.length && BOARD[i].type!=='inn'){
    const theirBest=Math.max(...behind.map(q=>aiSpaceValue(q,i)));
    if(theirBest>3) v+=Math.min(.9,(theirBest-3)*.22);
  }
  // 跳過的代價：路過的高價值地點多半會被後面的人拿走
  if(d>1){
    const skipped=reachable(p.pos,blockedFor(p)).filter(j=>progOf(j)>progOf(p.pos)&&progOf(j)<progOf(i)&&BOARD[j].type!=='inn');
    if(skipped.length) v-=.1*Math.max(...skipped.map(j=>aiSpaceValue(p,j)));
  }
  return v;
}
function aiChooseMove(p){ const L=legalMoves(p); let best=L[L.length-1], bv=-1e9; for(const i of L){ const v=aiValue(p,i); if(v>bv){bv=v;best=i;} } return best; }
// 還剩幾座夜市要吃飯，決定現在該留多少錢
const innsLeft = p => INNS.filter(i=>progOf(i)>progOf(p.pos)).length;
function aiShop(p,cards){
  let best=[], bv=.01;
  const reserve = innsLeft(p)>=2 ? 2 : innsLeft(p)===1 ? 1 : 0;
  for(let m=1;m<(1<<cards.length);m++){
    const idx=[...cards.keys()].filter(i=>m&(1<<i)), sel=idx.map(i=>cards[i]), cost=shopPrice(p,sel);
    if(cost>p.coins) continue;
    const pts=simSouvPoints(p,sel), left=p.coins-cost;
    const coinW = p.coins<=3?1.25:1.0;
    const v=pts-cost*coinW-(left<reserve?(reserve-left)*1.7:0);
    if(v>bv){bv=v;best=idx;}
  }
  return best;
}
function aiTemple(p){
  if(p.coins<=0) return 0;
  const reserve = innsLeft(p)>=1 ? 2 : 0;                    // 留吃飯錢
  const budget = Math.max(0, p.coins-reserve);
  const bestOther=Math.max(0,...state.players.filter(q=>q!==p).map(q=>q.temple));
  let want = p.coins>=9?3 : p.coins>=5?2 : p.coins>=2?1 : 0;
  if(bestOther-p.temple>=1 && bestOther-p.temple<=3) want=Math.max(want, Math.min(3,bestOther-p.temple+1));
  if(innsLeft(p)===0) want=3;                                 // 最後一段，錢留著沒用
  return Math.max(0, Math.min(3, want, budget || (p.coins>=6?1:0)));
}
function aiPickBless(p,cards){
  const val=c=>{ const b=BLESS[c.id], [a,n]=b.prog(p); return b.pts*Math.min(1,(a+1)/(n+.5)) + (a>=n?2:0); };
  return val(cards[0])>=val(cards[1])?0:1;
}
function aiPickPano(p){ let best=null,bv=-1; for(const t of PANO_KEYS){ const PN=PANOS[t],k=p.pano[t]; if(k>=PN.n) continue; const v=k+1+((k+1===PN.n&&state.panoAward[t]==null)?3:0)+Math.random()*.3; if(v>bv){bv=v;best=t;} } return best||'mt'; }
function aiPickEnc(p,cards){
  const val=c=>aiEncCardValue(p, c.k);
  return val(cards[0])>=val(cards[1])?0:1;
}
function aiMeal(p,display,top){
  if(top && !hasEaten(p,top)) return {free:true};
  const opts=display.map((c,i)=>({c,i,price:mealPrice(p,c)})).filter(o=>!hasEaten(p,o.c)&&o.price<=p.coins);
  if(!opts.length) return null;
  opts.sort((a,b)=>a.price-b.price);
  const cheap=opts[0], pricey=opts[opts.length-1];
  if(cheap===pricey) return {idx:cheap.i};
  // 小吃都是 +6 分：只有在拚美食家成就、或錢多到花不完時才點貴的
  const bestOther=Math.max(0,...state.players.filter(q=>q!==p).map(q=>q.mealSpent));
  const chasing = p.mealSpent+pricey.c.cost>bestOther && p.mealSpent+cheap.c.cost<=bestOther;
  const rich = p.coins-pricey.price>=6 || innsLeft(p)===0;
  return {idx:(chasing||rich ? pricey : cheap).i};
}

/* =================== dialogs =================== */
function openModal(html, dismiss=false){ const sh=$('#sheet'); sh.innerHTML=lazyArt(html); sh.dataset.dismiss=dismiss?'1':''; $('#modal').classList.add('open'); sh.scrollTop=0; watchArt(sh); return sh; }
function closeModal(){
  $('#sheet .ani-detail')?.close();
  $('#modal').classList.remove('open');
}
function setsMini(sets){
  if(!sets.length) return '<span class="empty">還沒有伴手禮</span>';
  return sets.map(s=>`<span class="set">${s.map(c=>`<span class="mini" style="--c:${SOUV_CATS[c.cat].color}" title="${esc(c.name)}">${souvArtSVG(c)}</span>`).join('')}</span>`).join('');
}
function askShop(p,cards,sp){
  return new Promise(res=>{
    const sel=new Set();
    const disc = p.char==='hipster'?'文青：買 2 件以上，最便宜的免費。' : p.char==='tycoon'?'台商：其中一件只要 1 元。' : '';
    const sh=openModal(`<h2>${uiArt(sp.type)} ${esc(sp.full)}<small class="h2sub">${L`${LEG_NAME[legOfSp(sp)]}名產`}</small></h2><p class="sub">點選想買的伴手禮。同一組裡每多一種類別，分數 1 → 3 → 5 → 7。${disc}</p>
      <div class="cardrow">${cards.map((c,i)=>souvCardHTML(c,{i, cls:'pick', extra:`<div class="tc-hint">單買 +${simSouvPoints(p,[c])}</div>`})).join('')}</div>
      <div class="mysets"><b>你的行囊</b>${setsMini(p.sets)}</div>
      <div class="foot"><span class="note" id="shopNote"></span><button class="btn ghost" id="skip">不買</button><button class="btn red" id="buy">購買</button></div>`);
    const refresh=()=>{
      const chosen=[...sel].map(i=>cards[i]), cost=shopPrice(p,chosen), pts=simSouvPoints(p,chosen);
      sh.querySelectorAll('.tcard').forEach(el=>el.classList.toggle('sel', sel.has(+el.dataset.i)));
      sh.querySelector('#shopNote').innerHTML = chosen.length ? L`花 <b>${cost}</b> 元・得 <b>${pts}</b> 分・剩 ${p.coins-cost} 元` : L`身上有 ${p.coins} 元`;
      const b=sh.querySelector('#buy'); b.disabled=!chosen.length||cost>p.coins; b.textContent=cost>p.coins?'錢不夠':'購買';
    };
    sh.querySelectorAll('.tcard').forEach(el=>el.onclick=()=>{ const i=+el.dataset.i; sel.has(i)?sel.delete(i):sel.add(i); refresh(); });
    sh.querySelector('#skip').onclick=()=>{closeModal();res([]);};
    sh.querySelector('#buy').onclick=()=>{closeModal();res([...sel]);};
    refresh();
  });
}
function askTemple(p,sp){
  return new Promise(res=>{
    const bonus=(p.char==='devotee'?1:0)+(p.char==='punk'?1:0);
    const sh=openModal(`<h2>${uiArt(sp.type)} ${esc(sp.full)}</h2><p class="sub">先添香油錢（每 1 元得 1 分），再擲筊求籤。<b>基本擲 1 次，每捐 1 元多擲 1 次</b>${bonus?L`（角色能力再 +${bonus} 次）`:''}，擲出聖筊就能抽一支祝福籤。旅程結束時香油錢最多的再加 10 / 7 / 4 分。<br>${L`你有 ${p.coins} 元，已捐 ${p.temple} 元，手上有 ${p.bless.length} 支籤。`}</p>
      <div class="choices">${[0,1,2,3].map(n=>`<button class="choice" data-n="${n}" aria-pressed="${setupCfg.length===n}" ${n>p.coins?'disabled':''}><b>${n}</b>${n?'元':'不捐'}<small>擲 ${Math.min(6,1+n+bonus)} 次</small></button>`).join('')}</div>`);
    sh.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{closeModal();res(+b.dataset.n);});
  });
}
function showPoe(p, results, throws, sp){
  return new Promise(async res=>{
    const sh=openModal(`<h2>${uiArt('blocks')} 擲筊</h2><p class="sub">${L`${esc(sp.full)}・最多擲 ${throws} 次，一正一反為<b>聖筊</b>。`}</p><div class="poes" id="poes"></div><div class="poe-msg" id="poeMsg">擲筊中……</div><div class="foot"><button class="btn red" id="poeOk" disabled>…</button></div>`);
    const box=sh.querySelector('#poes');
    for(const r of results){
      await sleep(620);
      box.insertAdjacentHTML('beforeend', `<div class="poe ${r}">${poeSVG(r)}<span>${POE_NAME[r]}</span></div>`);
    }
    const got = results[results.length-1]==='holy';
    sh.querySelector('#poeMsg').innerHTML = got ? '神明允了！可以抽一支祝福籤。' : '沒有聖筊……神明說下次再來。';
    const b=sh.querySelector('#poeOk'); b.disabled=false; b.textContent = got ? '抽籤' : '好';
    b.onclick=()=>{ closeModal(); res(); };
  });
}
function askBless(p,cards){
  return new Promise(res=>{
    const sh=openModal(`<h2>${uiArt('lotus')} 求籤</h2><p class="sub">陣頭少年的好運：兩支籤選一支收下。</p><div class="cardrow big">${cards.map((c,i)=>blessCardHTML(c.id,{i,p,cls:'pick'})).join('')}</div>`);
    sh.querySelectorAll('.tcard.pick').forEach(el=>el.onclick=()=>{ closeModal(); res(+el.dataset.i); });
  });
}
function askEncounter(p,cards,sp){
  return new Promise(res=>{
    const two=cards.length>1;
    const sh=openModal(`<h2>${uiArt(sp.type)} ${esc(sp.full)}・偶遇</h2><p class="sub">${two?'里長伯人面廣：兩位都認識，選一位聊聊。':'旅途中遇見了……'}</p>
      <div class="cardrow big">${cards.map((c,i)=>encCardHTML(c.k,{i,ch:p.char, cls:two?'pick':''})).join('')}</div>
      <div class="foot">${two?'':'<button class="btn red" id="ok">太好了</button>'}</div>`);
    if(two) sh.querySelectorAll('.tcard').forEach(el=>{
      el.tabIndex=0;
      el.setAttribute('role','button');
      el.onclick=()=>{closeModal();res(+el.dataset.i);};
      el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();} };
    });
    else sh.querySelector('#ok').onclick=()=>{closeModal();res(0);};
  });
}
function askPano(p,title){
  return new Promise(res=>{
    const sh=openModal(`<h2>${uiArt('mt')} 選擇風景</h2><p class="sub">${esc(title)}</p>
      <div class="cardrow">${PANO_KEYS.map(t=>{ const PN=PANOS[t], k=p.pano[t], done=k>=PN.n;
        return done ? `<div class="tcard pano dis"><div class="tc-art done">已收齊</div><div class="tc-name small">${PN.full}</div></div>`
          : panoCardHTML(t,k,{t:1, cls:'pick', extra:`<div class="tc-hint">+${k+1}${(k+1===PN.n&&state.panoAward[t]==null)?'，首位 +3':''}</div>`}); }).join('')}</div>`);
    sh.querySelectorAll('.tcard.pick').forEach(el=>el.onclick=()=>{closeModal();res(el.dataset.t);});
  });
}
function askMeal(p,display,top,sp){
  return new Promise(res=>{
    const card=(c,i,free)=>{ const eaten=hasEaten(p,c), price=free?0:mealPrice(p,c), poor=price>p.coins;
      return mealCardHTML(c,{i, free, price, cls:(eaten||poor)?'dis':'pick', extra: eaten?'<div class="tc-hint bad">吃過了</div>':poor?'<div class="tc-hint bad">錢不夠</div>':(c.cost!==price&&!free?`<div class="tc-hint">原價 ${c.cost}</div>`:'')}); };
    const sh=openModal(`<h2>${uiArt(sp.type)} ${esc(sp.full)}<small class="h2sub">在地小吃</small></h2><p class="sub">每道小吃 <b>+6 分</b>，同一道整趟只能吃一次。${L`你身上有 ${p.coins} 元`}${p.char==='foodie'?'（美食部落客：每道少 1 元）':''}。</p>
      ${top?`<p class="sub">交換學生的好運：攤販請你吃這道</p><div class="cardrow">${card(top,-1,true)}</div><p class="sub">或是自己點：</p>`:''}
      <div class="cardrow">${display.length?display.map((c,i)=>card(c,i,false)).join(''):'<span class="empty">攤位都收了……</span>'}</div>
      <div class="foot"><button class="btn ghost" id="skip">不吃了</button></div>`);
    sh.querySelectorAll('.tcard.pick').forEach(el=>el.onclick=()=>{ closeModal(); res(el.dataset.free==='1'?{free:true}:{idx:+el.dataset.i}); });
    sh.querySelector('#skip').onclick=()=>{closeModal();res(null);};
  });
}
// 分數怎麼來的：每一類的明細
function scoreRows(p){
  const ps=state.players, rows=[], sg=n=>(n>0?'+':'')+n;
  const tri=n=>Array.from({length:n},(_,k)=>k+1).join('+');
  const D = {
    pano: PANO_KEYS.filter(t=>p.pano[t]).map(t=>L`${PANOS[t].name} ${p.pano[t]} 張（${tri(p.pano[t])}）`).join('、'),
    souv: p.sets.length ? L`${p.souvN} 件分成 ${p.sets.length} 組：${p.sets.map(s=>L`${s.length} 種 ${s.length*s.length} 分`).join('＋')}` : '',
    meal: L`${p.meals.length} 道小吃 × 6 分`,
    spring: p.springList.map(x=>`${x.name} ${x.v}`).join('、'),
    temple: L`香油錢 ${p.temple} 元，每元 1 分`,
    meet: L`${p.meets} 次偶遇的結果${p.char==='busker'?'（含藝人打賞）':''}${p.char==='atayal'&&p.helped?'（含部落請客）':''}`,
    ach: p.ach.join('、'),
    event: L`${(p.evs||[]).length} 張事件卡`,
    rel: '路上遇到喜歡／討厭的人',
    weird: '應付怪人的結果',
    eco: L`${(p.animals||[]).length} 種動物＋森林浴`,
    clash: L`${(p.clashes||[]).length} 次和動物起爭執`,
    aff: (p.affs||[]).map(id=>{ const A=AFF_BY_ID[id]; return A?`${ANIMALS[A.ani].name} +${A.pts}`:''; }).join('、'),
  };
  if(state.over){
    const donors=ps.filter(q=>q.temple>0), vals=[...new Set(donors.map(q=>q.temple))].sort((a,b)=>b-a), r=vals.indexOf(p.temple);
    if(p.temple>0) D.bonus = L`香油錢第 ${r+1} 名${r<3?'':'（有捐就 +2）'}`;
    const mx=Math.max(0,...ps.map(q=>(q.animals||[]).length));
    if(mx>0 && (p.animals||[]).length===mx) D.eco += '，收集最多 +4';
    D.bless = p.bless.map(id=>{ const b=BLESS[id]; return `${b.god}・${b.title}${blessDone(p,b)?` ✓+${b.pts}`:' ✗'}`; }).join('、');
  } else {
    D.bless = p.bless.length ? L`${p.bless.length} 支籤，旅程結束時才算` : '';
  }
  Object.keys(BD_LABEL).forEach(k=>{ const v=p.bd[k]||0; if(v || (k==='bless' && p.bless.length)) rows.push({k, v, d:D[k]||''}); });
  const proj = state.over ? null : projectedEndBonus(p);
  return `<div class="scoretbl">${rows.map(r=>`<div class="sr"><b>${BD_LABEL[r.k]}</b><span>${r.d}</span><em class="${r.v<0?'neg':''}">${sg(r.v)}</em></div>`).join('')||'<p class="empty">還沒有得分</p>'}
    ${proj&&proj.bonus?`<div class="sr"><b>終局預估</b><span>${proj.parts.join('、')}</span><em>+${proj.bonus}</em></div>`:''}
    <div class="sr tot"><b>合計</b><span>${state.over?'終局加分已算進去':proj&&proj.bonus?L`若現在結束，預估總分 ${proj.total}`:'終局還會加：香油排名、四項成就、祝福籤、動物最多'}</span><em>${p.score}</em></div></div>`;
}
function openCollection(p, o={}){
  const C=CHAR[p.char];
  const sh=openModal(`<div class="colhead">
    <div class="tcard char mini-char" style="--c:${p.color}">
      <div class="tc-band"><span class="coin" title="${L`起始 ${C.coins} 元`}">${C.coins}</span></div>
      <div class="tc-art">${portraitSVG(p.char)}</div>
      <div class="tc-name">${C.name}</div><div class="tc-role">${C.title}</div>
    </div>
    <div class="col-profile">
      <h2>${L`${esc(p.name)}的行囊`}</h2>
      <p class="sub">${p.score} 分・${p.coins} 元</p>
      <p>${C.ability}</p><div class="tc-rel">${relSummary(p.char)}</div>
      ${p.ach.map(a=>`<span class="ach">${esc(a)}</span>`).join(' ')}
    </div></div>
    <h3 class="sec">${uiArt('journal')} 分數計算 <small>${state.over?'最後總分':'目前'} ${p.score} 分</small></h3>${scoreRows(p)}
    <h3 class="sec">${uiArt('mt')} 風景</h3><div class="panos">${PANO_KEYS.map(t=>`<div class="panorow"><span>${PANOS[t].full} ${p.pano[t]}/${PANOS[t].n}</span><div style="max-width:${PANOS[t].n*66}px">${panoStripSVG(t,p.pano[t])}</div></div>`).join('')}</div>
    <h3 class="sec">${uiArt('shop')} 伴手禮 <small>${p.souvN} 件</small></h3>${p.sets.length?p.sets.map((s,k)=>`<div class="setrow"><span class="setlbl">${L`第 ${k+1} 組・${s.length} 種`}</span><div class="cardrow sm">${s.map(c=>souvCardHTML(c)).join('')}</div></div>`).join(''):'<p class="empty">還沒有伴手禮</p>'}
    <h3 class="sec">${uiArt('inn')} 小吃 <small>${p.meals.length} 道・${p.mealSpent} 元</small></h3><div class="cardrow sm">${p.meals.length?p.meals.map(m=>mealCardHTML(m)).join(''):'<span class="empty">還沒吃</span>'}</div>
    <h3 class="sec">${uiArt('temple')} 祝福籤 <small>${p.bless.length} 支・結束時達成條件加分</small></h3><div class="cardrow sm">${p.bless.length?p.bless.map(id=>blessCardHTML(id,{p})).join(''):'<span class="empty">到廟宇擲筊求籤吧</span>'}</div>
    <h3 class="sec">${uiArt('eco')} 野生動物圖鑑 <small>${(p.animals||[]).length}/${ANI_KEYS.length} 種・${p.bd.eco||0} 分</small></h3><div class="cardrow sm ani-album">${(p.animals||[]).length?p.animals.map(id=>aniCardHTML(id,{zoom:true})).join(''):'<span class="empty">還沒遇到野生動物（到保育區看看）</span>'}</div>
    ${(p.affs||[]).length?`<h3 class="sec">動物親和 <small>${p.affs.length} 次・+${p.bd.aff||0} 分</small></h3><div class="cardrow sm">${p.affs.map(id=>affCardHTML(id)).join('')}</div>`:''}
    ${(p.clashes||[]).length?`<h3 class="sec">動物爭執 <small>${p.clashes.length} 次・${p.bd.clash>0?'+':''}${p.bd.clash||0} 分</small></h3><div class="cardrow sm">${p.clashes.map(id=>clashCardHTML(id,{w:(p.clashRes||{})[id]})).join('')}</div>`:''}
    <h3 class="sec">事件卡 <small>${(p.evs||[]).length} 張・${p.bd.event>0?'+':''}${p.bd.event||0} 分</small></h3><div class="cardrow sm">${(p.evs||[]).length?p.evs.map(id=>evCardHTML(id,{ch:p.char})).join(''):'<span class="empty">還沒觸發角色事件</span>'}</div>
    ${(p.relCards||[]).length?`<h3 class="sec">${uiArt('heart')} 人情 <small>${p.relCards.length} 張</small></h3><div class="cardrow sm scene-grid">${p.relCards.map(c=>relCardHTML(c.id,REL_BY_ID[c.id]?.a,c.b)).join('')}</div>`:''}
    <h3 class="sec">角色特性卡 <small>觸發能力時翻出・不計分</small></h3><div class="cardrow sm">${Object.keys(p.abil||{}).length?Object.entries(p.abil).map(([k,n])=>abilCardHTML(k,{n})).join(''):'<span class="empty">還沒觸發角色特性</span>'}</div>
    <h3 class="sec">${uiArt('spring')} 溫泉與偶遇</h3><div class="cardrow sm">${p.springList.map(s=>springCardHTML(s,s.v)).join('')}${p.encs.map(k=>encCardHTML(k,{ch:p.char})).join('')}${!p.springList.length&&!p.encs.length?'<span class="empty">還沒有</span>':''}</div>
    ${p.weirds?.length?`<h3 class="sec">${uiArt('meet')} 怪人出沒 <small>${p.weirds.length} 張</small></h3><div class="cardrow sm scene-grid">${p.weirds.map(k=>weirdCardHTML(k,{ch:p.char})).join('')}</div>`:''}
    <div class="foot">${o.back?'<button class="btn ghost" id="cBack">‹ 回到結算</button>':''}<button class="btn red" id="cOk">關閉</button></div>`, true);
  sh.querySelectorAll('[data-animal]').forEach(btn=>{
    btn.onclick=()=>openAnimalDetail(sh,p.animals,btn.dataset.animal);
  });
  bindScenes(sh);
  sh.querySelector('#cOk').onclick=closeModal;
  if(o.back) sh.querySelector('#cBack').onclick=()=>{ closeModal(); showResults(); };
}

/* reveal overlay: shows obtained cards
   停留時間依內容多寡（4～7 秒），點一下可提早關閉，也可以「釘住」慢慢看；
   同時來的翻卡會排隊，不會互相蓋掉。每張翻卡也會記進「動態」。 */
const RV = {hist:[], queue:[], busy:false};
function revealDur(specs, caption, sub, ms){
  const txt = locIn('zh', String(caption||'')+String(sub||'')).replace(/<[^>]+>/g,'');   // 用中文長度算，房主和其他人的停留時間才會一樣
  const n = (specs||[]).length, traitOnly = n>0 && specs.every(s=>s.t==='abil');
  const d = Math.min(7000, Math.max(traitOnly?3200:4200, 2800 + 900*n + 30*txt.length));
  return Math.max(d, ms||0);
}
// 保留兩份得分資料和原本的連線格式，翻牌與動態只展示一次共用的雙人畫面。
function revealCards(specs, ch){
  const [a,b]=specs;
  if(specs.length===2 && a?.t==='ev' && b?.t==='ev' && a.id===b.id && EV_BY_ID[a.id]?.pair) return specHTML(a);
  return specs.map(s=>specHTML(s,ch)).join('');
}
function reveal(p, specs, caption, sub, strip, ms){
  const dur = revealDur(specs, caption, sub, ms);
  fx({fx:'reveal', pid:p.id, specs, caption, sub, strip, ms:dur});
  return revealLocal(p, revealCards(specs,p.char), caption, sub, strip?panoStripSVG(strip.t, strip.have):null, dur);
}
function revealLocal(p, cardsHTML, caption, sub, strip, dur){
  p = p || {ai:false, color:"#b9493f"};
  RV.hist.unshift({gid:state&&state.gid, pid:p.id, color:p.color, name:p.name, char:p.char, caption, sub, cards:cardsHTML, at:Date.now()});
  if(RV.hist.length>40) RV.hist.length=40;
  preloadHTML(cardsHTML, true);
  return new Promise(res=>{ RV.queue.push({p, cardsHTML, caption, sub, strip, dur, res}); if(!RV.busy) rvNext(); });
}
function rvNext(){
  const it=RV.queue.shift(); if(!it){ RV.busy=false; return; }
  RV.busy=true;
  const dur = RV.queue.length ? Math.min(it.dur, 1800) : it.dur;   // 釘住之後排隊的，快速補播
  const el=$('#reveal'), p=it.p, sp = state && p.pos!=null && BOARD[p.pos] ? BOARD[p.pos] : null;
  const who = p.char && PEOPLE[p.char] ? `<div class="rv-who">${avatarHTML(p.char,p.color,30)}<b style="color:${p.color}">${esc(p.name||'')}</b>${sp?`<span class="rv-at">${uiArt(sp.type)} ${esc(sp.full)}</span>`:''}<span class="rv-stat">${p.score} 分・${p.coins} 元</span></div>` : '';
  el.innerHTML=`<div class="rv-box" style="--pc:${p.color}">${who}<div class="rv-cap">${it.caption}</div><div class="rv-cards">${it.cardsHTML}</div>${it.sub?`<div class="rv-sub">${it.sub}</div>`:''}${it.strip?`<div class="rv-strip">${it.strip}</div>`:''}<div class="rv-bar"><i style="animation-duration:${Math.round(dur*SPEED)}ms"></i></div><div class="rv-foot"><span class="rv-tip">點一下關閉</span><button class="rv-pin" type="button">${tr('📌 釘住慢慢看').replace('📌 ','')}</button></div></div>`;
  el.classList.remove('pinned'); el.classList.add('show');
  const pawn = p.id!=null ? document.getElementById('pawn'+p.id) : null; if(pawn) pawn.classList.add('acting');
  let done=false, timer=null;
  const fin=()=>{ if(done) return; done=true; clearTimeout(timer); el.onclick=null; el.classList.remove('show','pinned'); if(pawn) pawn.classList.remove('acting'); setTimeout(()=>{ it.res(); rvNext(); }, 180*SPEED); };
  el.onclick=fin;
  el.querySelector('.rv-pin').onclick=e=>{ e.stopPropagation(); clearTimeout(timer); el.classList.add('pinned'); e.currentTarget.textContent='已釘住・點一下關閉'; };
  timer=setTimeout(fin, dur*SPEED);
}
/* 動態：最近翻開的卡＋完整旅途紀錄 */
function showFeed(){
  if(!state) return;
  const ago = t => { const s=Math.max(0,Math.round((Date.now()-t)/1000)); return s<60?L`${s} 秒前`:L`${Math.round(s/60)} 分鐘前`; };
  const items = RV.hist.filter(h=>!state||h.gid===state.gid).slice(0,24).map(h=>`<li class="fd-item" style="--pc:${h.color}"><div class="fd-head">${h.char&&PEOPLE[h.char]?avatarHTML(h.char,h.color,24):'<i class="fd-dot"></i>'}<span class="fd-cap">${h.caption}</span><small>${ago(h.at)}</small></div>${h.sub?`<div class="fd-sub">${h.sub}</div>`:''}${h.cards?`<div class="cardrow sm">${h.cards}</div>`:''}</li>`).join('');
  const log = state.log.slice(0,80).map(l=>`<li><i style="background:${/^#[0-9a-f]{6}$/i.test(l.c)?l.c:'#ccc'}"></i><span>${isClient()?safeHTML(l.h):l.h}</span></li>`).join('');
  const sh=openModal(`<h2>${uiArt('journal')} 動態<small class="h2sub">剛剛發生了什麼事</small></h2>
    <div class="fd-tabs"><button class="on" data-t="cards">翻開的卡</button><button data-t="log">文字紀錄</button></div>
    <ol class="fd-list" data-p="cards">${items||'<p class="empty">還沒有翻開的卡</p>'}</ol>
    <ol class="fd-log" data-p="log" hidden>${log}</ol>
    <div class="foot"><button class="btn red" id="fdOk">關閉</button></div>`, true);
  sh.querySelectorAll('.fd-tabs button').forEach(b=>b.onclick=()=>{ sh.querySelectorAll('.fd-tabs button').forEach(x=>x.classList.toggle('on',x===b)); sh.querySelectorAll('[data-p]').forEach(x=>x.hidden=x.dataset.p!==b.dataset.t); });
  bindScenes(sh);
  sh.querySelector('#fdOk').onclick=closeModal;
}
function renderLastAct(){
  const el=document.getElementById('lastAct'); if(!el) return;
  const l = state && state.log && state.log[0];
  if(!l || (state && state.over)){ el.classList.remove('show'); return; }
  const txt = locText(isClient()?safeHTML(l.h):l.h).replace(/\s+/g,' ').trim();
  const key = txt.slice(0,80);
  if(el.dataset.k===key) return;
  el.dataset.k=key;
  el.innerHTML=`<i style="background:${/^#[0-9a-f]{6}$/i.test(l.c)?l.c:'#ccc'}"></i><span>${esc(txt.length>60?txt.slice(0,58)+'…':txt)}</span><b>動態 ›</b>`;
  el.classList.add('show'); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}
function floatText(p, txt, color){
  fx({fx:'float', pid:p.id, txt, color});
  const g=document.getElementById('pawns'); if(!g) return;
  const [x,y]=NODE[p.pos];
  const t=document.createElementNS('http://www.w3.org/2000/svg','text');
  t.setAttribute('class','float'); t.setAttribute('x',x); t.setAttribute('y',y-24); t.setAttribute('fill',color); t.textContent=txt;
  g.appendChild(t); setTimeout(()=>t.remove(), 1500);
}

/* =================== rendering =================== */
function buildPawns(){
  const g=document.getElementById('pawns'); if(!g||!state) return;
  g.innerHTML = state.players.map(p=>`<g class="pawn" id="pawn${p.id}">${pawnTokenSVG(p)}</g>`).join('');
  state.players.forEach(p=>{ const el=document.getElementById('pawn'+p.id); el.style.transition='none'; const [x,y]=pawnXY(p); el.style.transform=`translate(${x}px,${y}px)`; });
  g.getBoundingClientRect();
}
// 地圖棋子：角色肖像做成的立牌
function pawnTokenSVG(p){
  const c=p.color, P=PEOPLE[p.char], pc=(P&&P.pcrop)||[22.4,1,35.2,35.2];
  const art=P && (P.bust || portraitBG(P.color)+P.art);
  return `<g class="bob"><ellipse class="ground" cy="1.1" rx="9.2" ry="3" fill="${c}"/><ellipse class="shadow" cy=".9" rx="7.4" ry="2.3"/><path d="M-3.8 .4L-2.3 -5.6H2.3L3.8 .4Z" fill="${shade(c,.18)}"/><rect x="-5" y="-.5" width="10" height="1.9" rx=".95" fill="${shade(c,.32)}"/><circle class="mark" r="12.4" cy="-13.4" stroke="${c}"/><circle cy="-13.4" r="9.6" fill="${c}"/><circle cy="-13.4" r="8.3" fill="#fbf6ea"/>${P?`<svg x="-8.1" y="-21.5" width="16.2" height="16.2" viewBox="${pc.join(' ')}" overflow="hidden"><defs><clipPath id="pk${p.id}"><circle cx="${pc[0]+pc[2]/2}" cy="${pc[1]+pc[2]/2}" r="${pc[2]/2}"/></clipPath></defs><g clip-path="url(#pk${p.id})">${art}</g></svg>`:''}<circle cy="-13.4" r="8.3" fill="none" stroke="#fff" stroke-width=".9"/><path d="M-6.4 -18.6a8.3 8.3 0 0 1 9 -3.2" stroke="#fff" stroke-width="1.2" fill="none" opacity=".55" stroke-linecap="round"/></g>`;
}
function pawnXY(p){
  const [x,y]=NODE[p.pos], here=occupants(p.pos), k=here.indexOf(p);
  if(BOARD[p.pos].type==='inn'){ const n=here.length; return [x+(k-(n-1)/2)*(n>3?8.5:12), y+4+(n>3 && k%2 ? -8 : 0)]; }
  if(k<=0) return [x, y+4];
  const o=slot2Offset(p.pos), m=k===1?1:-1; return [x+o[0]*m, y+o[1]*m+4];
}
function updateBoard(){
  if(!state) return;
  const svg=$('#mapFg');
  svg.classList.toggle('moving', ui.mode==='move');
  svg.querySelectorAll('.node').forEach(n=>{ const i=+n.dataset.i; n.classList.toggle('legal', ui.mode==='move'&&ui.legal.includes(i)); n.classList.toggle('sel', ui.sel===i); });
  state.players.forEach(p=>{
    const el=document.getElementById('pawn'+p.id); if(!el) return;
    if(el.classList.contains('walking')) return;
    const [x,y]=pawnXY(p);
    el.style.transition=`transform ${Math.round(360*SPEED)}ms cubic-bezier(.3,.75,.35,1.15)`;
    el.style.transform=`translate(${x}px,${y}px)`;
    el.classList.toggle('active', state.current===p.id && !state.over);
  });
  const cur = state.current!=null && document.getElementById('pawn'+state.current);
  if(cur && cur.parentNode.lastElementChild!==cur) cur.parentNode.appendChild(cur);
}
function onNodeTap(i){
  if(!state) return;
  const b=BOARD[i], T=TYPES[b.type];
  if(ui.mode==='move' && ui.legal.includes(i)){
    if(ui.sel===i){ ui.resolve(i); return; }
    ui.sel=i; updateBoard(); updateBanner(); return;
  }
  const occ=occupants(i).map(pn).join('、');
  toast(`<b>${esc(b.full)}</b>｜${T.name}：${T.desc}${occ?L`<br>在這裡：${occ}`:''}`);
}
// 內容沒變就不重畫，手機上省很多
function setHTML(el, html){ if(!el) return false; if(el._h===html) return false; el.innerHTML=html; el._h=html; return true; }
function updateChips(){
  if(!state){ setHTML($('#chips'),''); return; }
  if(!setHTML($('#chips'), state.players.map(p=>`<button class="chip ${state.current===p.id&&!state.over?'on':''}" data-id="${p.id}" style="--pc:${p.color}" title="${esc(BOARD[p.pos].full)}">${avatarHTML(p.char,p.color,24)}<b>${p.score}</b><small>${uiArt('coin','元')}${p.coins}</small><span class="cprog" style="width:${Math.round(progOf(p.pos)/progOf(LAST)*100)}%"></span></button>`).join(''))) return;
  $('#chips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>openCollection(P(+b.dataset.id)));
}
function updatePlayers(){
  if(!state) return;
  const order = state.players.slice().sort((a,b)=>(isMine(b)&&isOnline()?1:0)-(isMine(a)&&isOnline()?1:0));
  const pl=$('#players'), html = order.map(p=>{
    const C=CHAR[p.char], active=state.current===p.id&&!state.over;
    return `<div class="pcard ${active?'active':''}" style="--pc:${p.color}">
      <div class="phead"><span class="avwrap">${avatarHTML(p.char,p.color,44)}<span class="avpawn">${packArt(p.id)}</span></span>
        <div class="pname">${esc(p.name)}${p.ai?' <span class="ai">電腦</span>':''}${isOnline()&&state.owners&&state.owners[p.id]===NET.id?' <span class="ai you">你</span>':''}${netDot(p)}<small>${C.title}・${C.name}</small></div>
        <div class="pscore">${p.score}<small>分</small></div></div>
      <div class="journey" title="${esc(BOARD[p.pos].full)}"><i style="width:${Math.round(progOf(p.pos)/progOf(LAST)*100)}%"></i></div>
      <div class="pstats"><span class="coins">${uiArt('coin','元')} <b>${p.coins}</b></span><span title="溫泉">${uiArt('spring')}${p.springs}</span><span title="香油錢">${uiArt('temple')}${p.temple} 元</span><span title="偶遇">${uiArt('meet')}${p.meets}</span></div>
      <div class="ppano">${PANO_KEYS.map(t=>panoStripSVG(t,p.pano[t])).join('')}</div>
      <div class="psouv">${setsMini(p.sets)}</div>${p.bless.length?`<div class="pbless">${p.bless.map(id=>{const b=BLESS[id],[a,n]=b.prog(p),ok=a>=n;return `<span class="bchip ${ok?'ok':''}" title="${b.desc}">${ok?'✓':'◇'} ${b.god} ${ok?'':Math.min(a,n)+'/'+n}<b>+${b.pts}</b></span>`}).join('')}</div>`:''}<div class="psouv meals">${p.meals.length?p.meals.map(m=>`<span class="mini" style="--c:#b9493f" title="${esc(m.name)}">${mealArtSVG(m)}</span>`).join(''):'<span class="empty">尚未用餐</span>'}</div>
      ${p.ach.length?`<div class="pach">${p.ach.map(a=>`<span class="ach">${esc(a)}</span>`).join('')}</div>`:''}
      <div class="pfoot"><span class="ability">✦ ${C.ability}</span>${hostSeatBtn(p)}<button class="link" data-id="${p.id}">${uiArt('bag')} 行囊 ›</button></div></div>`;
  }).join('');
  if(!setHTML(pl, html)) return;
  $('#players').querySelectorAll('.link').forEach(b=>b.onclick=()=>openCollection(P(+b.dataset.id)));
  $('#players').querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>takeOver(+b.dataset.take, b.dataset.on==='1'));
}
function netDot(p){
  if(!isOnline() || !state.owners) return '';
  const o=state.owners[p.id]; if(!o || o==='ai') return '';
  if(!isHost()) return '';
  const on = o===NET.id || Date.now()-(NET.seen[o]||0)<25000;
  return ` <span class="ldot ${on?'on':''}" title="${on?'連線中':'可能已斷線'}"></span>`;
}
function hostSeatBtn(p){
  if(!isHost() || !state.owners) return '';
  const o=state.owners[p.id]; if(!o || o==='ai' || o===NET.id || state.over) return '';
  return p.ai ? `<button class="link" data-take="${p.id}" data-on="0">交還玩家</button>` : `<button class="link" data-take="${p.id}" data-on="1">電腦代打</button>`;
}
function renderLog(){ if(!state) return; setHTML($('#log'), state.log.slice(0,80).map(l=>`<li><i style="background:${/^#[0-9a-f]{6}$/i.test(l.c)?l.c:'#ccc'}"></i><span>${isClient()?safeHTML(l.h):l.h}</span></li>`).join('')); }
function updateBanner(){
  const b=$('#banner');
  if(!state){ b.innerHTML=''; b.classList.remove('show'); return; }
  b.classList.add('show');
  if(state.over){ const r=ranking()[0]; b.innerHTML=`<span class="msg">${L`旅程結束！${pn(r)} 以 <b>${r.score}</b> 分獲勝`}</span><button class="btn sm red" id="bRes">看結果</button>`; $('#bRes').onclick=showResults; return; }
  const p=state.current!=null?P(state.current):null;
  if(!p){ b.innerHTML='<span class="msg">…</span>'; return; }
  const who=`<span class="who">${avatarHTML(p.char,p.color,32)}</span>`;
  if(ui.mode==='move'){
    if(ui.sel==null){ const nx=nextInns(p.pos,p).map(i=>esc(BOARD[i].full));
      const guide = p.pos===0 ? `<span class="preview">${L`小訣竅：落後的人先走——走得慢可以多玩幾站，走得快可以搶先佔位`}</span>` : '';
      b.innerHTML=`${who}<span class="msg">${L`輪到 ${pn(p)}：點選發亮的地點`}<small>${nx.length>1?L`不能越過下一站「${nx[0]}」或「${nx[1]}」`:L`不能越過下一站「${nx[0]}」`}${canRideClosed(p)?'；灰色的未開放路線至少要走 2 格':''}</small>${guide}</span>`; }
    else { const sp=BOARD[ui.sel], T=TYPES[sp.type], steps=progOf(ui.sel)-progOf(p.pos);
      const skipped = ui.legal.filter(j=>progOf(j)>progOf(p.pos)&&progOf(j)<progOf(ui.sel)).length;
      b.innerHTML=`${who}<span class="msg">${L`前往 <b>${esc(sp.full)}</b>・${steps} 格`}<small>${uiArt(sp.type)} ${T.name}：${T.desc}</small><span class="preview">${movePreview(p,ui.sel)}${skipped?L`・會跳過 ${skipped} 個可停的地點`:''}</span></span><button class="btn red go" id="bGo">出發</button>`; $('#bGo').onclick=()=>ui.resolve&&ui.resolve(ui.sel); }
  } else { const waitRemote = !p.ai && !isMine(p) && isOnline(); b.innerHTML=`${who}<span class="msg">${pn(p)} ${p.ai?'正在旅行中…':waitRemote?'正在自己的手機上決定…':'行動中…'}<small>${esc(BOARD[p.pos].full)}</small></span>`; }
}
function updateAll(){ updateBoard(); updatePlayers(); updateChips(); updateBanner(); renderLog(); renderLastAct(); if(isHost()) scheduleBroadcast(); }
function toast(html,color){
  const box=$('#toasts'), t=document.createElement('div'); t.className='toast';
  t.innerHTML=(color?`<i style="background:${color}"></i>`:'')+`<span>${html}</span>`;
  box.appendChild(t); while(box.children.length>3) box.firstChild.remove();
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(),400); }, 2600);
}

/* =================== setup =================== */
let setupCfg=null;
let setupRoute = store.get('taiwandow-route') || 'random';
const defaultCfg = () => [{name:'你',ai:false,char:'random'},{name:'',ai:true,char:'random'},{name:'',ai:true,char:'random'}];
function showSetup(){
  RUN++; closeModal();
  setupCfg=(store.get(CFG_KEY)||defaultCfg()).map(c=>({name:c.name||'', ai:!!c.ai, char:c.charPref||c.char||'random'}));
  renderSetup();
  $('#resumeBtn').hidden=!store.get(SAVE_KEY);
  $('#setup').classList.add('open');
  if(isOnline()) switchMode('online');
}
function renderSetup(){
  $('#countSeg').innerHTML=[2,3,4,5].map(n=>`<button class="${setupCfg.length===n?'on':''}" data-n="${n}">${n}</button>`).join('');
  $('#countSeg').querySelectorAll('button').forEach(b=>b.onclick=()=>{ const n=+b.dataset.n; while(setupCfg.length<n) setupCfg.push({name:'',ai:true,char:'random'}); setupCfg.length=n; renderSetup(); });
  renderRouteSeg($('#routeSeg'), v=>{ setupRoute=v; store.set('taiwandow-route',v); });
  $('#slots').innerHTML=setupCfg.map((c,i)=>{ const ch=c.char==='random'?null:CHAR[c.char];
    return `<div class="slot" style="--pc:${COLORS[i]}">
      <input data-i="${i}" class="nm" aria-label="${tr('旅人')} ${i+1}" maxlength="8" placeholder="${c.ai?'電腦（用角色名）':tr('旅人')+(i+1)}" value="${esc(c.name==='你'&&LANG!=='zh'?({en:'You',ja:'あなた',th:'คุณ'})[LANG]:c.name)}">
      <div class="segc"><button data-i="${i}" data-ai="0" aria-pressed="${!c.ai}" class="${!c.ai?'on':''}">玩家</button><button data-i="${i}" data-ai="1" aria-pressed="${c.ai}" class="${c.ai?'on':''}">電腦</button></div>
      <button class="charbtn" data-i="${i}"><span class="slot-print">${ch?avatarHTML(ch.id,COLORS[i],52):packArt(i)}</span><span><b>${ch?ch.title+'・'+ch.name:'隨機角色'}</b><small>${ch?L`起始 ${ch.coins} 元｜${ch.ability}`:'開局隨機分配，各有不同起始金錢與能力'}</small></span><span class="chev">›</span></button></div>`; }).join('');
  $('#slots').querySelectorAll('input.nm').forEach(el=>el.oninput=()=>{ setupCfg[+el.dataset.i].name=el.value.trim(); });
  $('#slots').querySelectorAll('.segc button').forEach(b=>b.onclick=()=>{ setupCfg[+b.dataset.i].ai=b.dataset.ai==='1'; renderSetup(); });
  $('#slots').querySelectorAll('.charbtn').forEach(b=>b.onclick=()=>pickChar(+b.dataset.i));
  $('#setupErr').textContent='';
}
function renderRouteSeg(el, onPick){
  if(!el) return;
  const cur = setupRoute;
  el.innerHTML = [['random','隨機','dice'],['W','西部','field'],['E','東部','sea']].map(([v,l,key])=>`<button class="${cur===v?'on':''}" data-v="${v}" aria-pressed="${cur===v}">${uiArt(key)}${l}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{ onPick(b.dataset.v); el.querySelectorAll('button').forEach(x=>{ x.classList.toggle('on', x===b); x.setAttribute('aria-pressed',x===b); }); });
}
// 同機與連線共用選角畫面。隨機放在末格，讓旅人照原本的順序排列。
function showCharPicker(taken, current, choose, online=false){
  const cards = [...CHARS.map(c=>c.id),'random'].map(id=>{
    const disabled = id!=='random' && taken.includes(id), selected = id===current;
    return charCardHTML(id, {choice:true, disabled, selected,
      cls: disabled ? 'dis' : selected ? 'pick sel' : 'pick'});
  });
  const sh = openModal(`<div class="folio-head">
      <h2>選擇角色</h2><span class="folio-brand" aria-hidden="true">TAIWANDŌ</span>
      <button type="button" class="folio-random">${randomAvatar()}隨機</button>
      <button type="button" class="folio-close" aria-label="關閉">×</button>
    </div>
    <p class="sub">每位旅人的起始金錢（右上角）與特殊能力都不同。${online&&taken.some(id=>id!=='random')?'灰色的角色已經被房間裡的人選走了。':''}</p>
    <div class="cardrow chars">${cards.join('')}</div>`,true);
  const select = id=>{ closeModal(); choose(id); };
  const header = sh.querySelector('.folio-head');
  header.querySelector('.folio-random').onclick=()=>select('random');
  header.querySelector('.folio-close').onclick=closeModal;
  sh.querySelectorAll('.tcard.pick').forEach(b=>b.onclick=()=>select(b.dataset.c));
  for(const part of [header,sh.querySelector('.chars')]){
    part.onkeydown=e=>{ if(e.key==='Escape') closeModal(); };
  }
  header.querySelector('.folio-close').focus({preventScroll:true});
}
function pickChar(i){
  const taken=setupCfg.filter((_,k)=>k!==i).map(c=>c.char);
  showCharPicker(taken,setupCfg[i].char,id=>{setupCfg[i].char=id; renderSetup();});
}
function startFromSetup(){
  const picks=setupCfg.map(c=>c.char).filter(c=>c!=='random');
  if(new Set(picks).size!==picks.length){ $('#setupErr').textContent='每位旅人要選不同的角色喔！'; return; }
  const pool=shuffle(CHARS.map(c=>c.id).filter(id=>!picks.includes(id)));
  const cfg=setupCfg.map((c,i)=>{ const ch=c.char==='random'?pool.pop():c.char; return {name:c.name||(c.ai?CHAR[ch].name:'旅人'+(i+1)), ai:c.ai, char:ch, charPref:c.char, rawName:c.name}; });
  const seen={}; cfg.forEach(c=>{ if(seen[c.name]) c.name+=(++seen[c.name]); else seen[c.name]=1; });
  store.set(CFG_KEY, cfg.map(c=>({name:c.rawName, ai:c.ai, charPref:c.charPref})));
  startGame(cfg);
}
function startGame(cfg, owners, routePref){
  if(cfg.some(c=>!c.char||!CHAR[c.char])){
    const picks=cfg.map(c=>c.charPref).filter(c=>c&&c!=='random');
    const pool=shuffle(CHARS.map(c=>c.id).filter(id=>!picks.includes(id)));
    cfg=cfg.map((c,i)=>{ const ch=(c.charPref&&c.charPref!=='random')?c.charPref:pool.pop(); return {name:c.name||(c.ai?CHAR[ch].name:'旅人'+(i+1)), ai:c.ai, char:ch}; });
  }
  closeModal(); $('#setup').classList.remove('open');
  ui={mode:null,legal:[],sel:null,resolve:null};
  newGame(cfg, routePref || setupRoute);
  state.owners = owners || null;
  if(isHost()) state.net={room:NET.room, broker:NET.broker, lobby:NET.lobby};
  renderMapForeground(state.players.length, state.closed);
  buildPawns();
  setFollow(true);
  camCenter(...NODE[0], sDefault(), 900);
  introThenLoop();
}
async function introThenLoop(){
  const my=RUN; NET.shownResults=false;
  await reveal({ai:false,color:'#b9493f'}, state.players.map(p=>({t:'char', id:p.char, color:p.color, player:p.name===CHAR[p.char].name?'電腦':p.name})), '旅人們在基隆廟口集合，準備出發！', L`本局開放：${openRouteText(state.open)}`, null, 4200);
  if(my===RUN) gameLoop();
}
async function resumeGame(){
  const s=store.get(SAVE_KEY); if(!s) return;
  if(s.net && s.owners){
    try{
      NET.room=s.net.room; NET.lobby=s.net.lobby||[]; NET.started=true; NET.name=(NET.lobby[0]||{}).name||'';
      await hostConnect(); startPresenceLoop();
      setNetStatus('online');
    }catch(e){ toast('連不上中繼伺服器，改成單機繼續'); s.owners=null; s.net=null; s.players.forEach(p=>{ if(!p.ai) p.ai = false; }); }
  }
  state=s; $('#setup').classList.remove('open');
  ui={mode:null,legal:[],sel:null,resolve:null};
  renderMapForeground(state.players.length, state.closed); buildPawns();
  addLog(null,'繼續上次的旅程。');
  setFollow(true);
  if(isHost()){ publishLobby(); broadcastNow(); }
  gameLoop();
}
function showRules(){
  const albumTitle={zh:'角色互動圖鑑',en:'Traveler Stories',ja:'旅人の交流図鑑',th:'เรื่องราวของนักเดินทาง'}[LANG];
  const sceneCount=PAIR_EVENTS.length+RELS.reduce((n,r)=>n+r.to.length,0);
  const storyCount=CHAR_EVENTS.length+Object.keys(ABIL).length+AFF.length+CLASH.length+CHARS.length*Object.keys(ENC_CHOICES).length;
  const I=t=>`<span class="ri">${uiArt(t)}</span>`;
  const sh=openModal(`<div class="rules"><h2>${uiArt('journal')} 台灣道・遊戲規則</h2>
  <p class="sub">2–5 位旅人從<b>基隆廟口夜市</b>出發，走西部（新竹、台中、台南夜市）或東部（羅東、花蓮、台東夜市），最後抵達<b>墾丁大街</b>。旅途結束時分數最高者獲勝（同分比成就數）。</p>
  <details class="scene-index"><summary>${uiArt('journal')} ${albumTitle} <small>${sceneCount} 張</small></summary></details>
  <button type="button" class="story-link">${uiArt('bag')} ${storyAlbumTitle()} <small>${storyCount} 張</small><span aria-hidden="true">›</span></button>
  <h3>誰先走？</h3><p>永遠由<b>落後最多</b>的旅人行動；同一格有兩人時，較晚抵達的先走。走得慢可以多玩幾次，走得快可以搶先佔位。</p>
  <h3>怎麼走？</h3><ul><li>往前走任意格數，停在沒人的地點。</li><li><b>每局開放的路線</b>：從基隆出發後，地圖上有「西部縱貫線」（新竹、台中、台南夜市）和「東部花東線」（羅東、花蓮、台東夜市）。每局開局隨機只開放其中一條（也可以在開始畫面指定），而且每個岔路——山線／海線、山線・阿里山／平原線、山路／海路、花東縱谷／東海岸——也只隨機開放一邊。灰色、有路障的就是沒開放的路。</li><li><b>單車環島客</b>可以騎進沒開放的路線，但在那裡每次至少要前進 2 格。</li><li><b>逃逸移工</b>每段路可以連續行動一次：停下來之後，不等別人、馬上再走一步。</li><li><b>泰雅族嚮導</b>停在山景或山區岔路（山線、山線・阿里山、山路、花東縱谷）時，有一半機會得到部落幫忙；從夜市出發前要看鳥占，凶兆就等其他人都先走。</li><li>不能越過下一座夜市——所有人都要在夜市集合，到齊後最晚抵達的人先出發。</li><li>4 人以上時，老街／打工／偶遇／溫泉可容納兩人（地圖上的虛線小圈）。</li><li>已收齊的風景，不能再停在那種風景格。</li><li>地圖可以拖曳、雙指或滾輪縮放；右下角按鈕可看全圖或跟隨目前旅人。</li></ul>
  <h3>地點</h3><ul>
  <li>${I('shop')}<b>老街</b>：翻開 3 張<b>這一段路的在地伴手禮</b>（例如台中的太陽餅、東泉辣椒醬，宜蘭的鴨賞，台東的釋迦；卡片右上角標著產地），分零嘴／茶葉／工藝／生活四類，想買幾張買幾張。同一組裡每多一種類別，分數依序 1、3、5、7。</li>
  <li>${I('farm')}<b>打工換宿</b>：獲得 3 元。</li>
  <li>${I('spring')}<b>溫泉</b>：泡當地的溫泉（北投、礁溪、知本……），得 2 或 3 分。</li>
  <li>${I('temple')}<b>廟宇</b>：添 0～3 元香油錢（每元 1 分），再<b>擲筊</b>：基本擲 1 次，每捐 1 元多擲 1 次，擲出聖筊（一正一反）就能抽一支<b>祝福籤</b>。</li>
  <li>${I('meet')}<b>偶遇</b>：遇到嚮導、阿嬤、台商、廟公、部落歌舞、運將……時要<b>做選擇</b>。同一個選項，不同角色可能有不同結果（選項會標「✦ 你的角色會有不一樣的結果」），有些角色還會多出專屬選項。阿嬤、採茶阿姨送的伴手禮和夜市小吃都是當地名產。</li>
  <li>${I('mt')}${I('sea')}${I('field')}<b>風景</b>：山景 4 張、海景 5 張、田景 3 張，拼成一幅完整的風景畫。第 n 張得 n 分；第一個收齊的人再 +3。</li>
  <li>${I('inn')}<b>夜市</b>：每座夜市賣自己的在地小吃（新竹貢丸湯、台中大麵羹、台南碗粿、花蓮扁食、台東米苔目、墾丁烤魷魚……）。第一位抵達者翻開「人數＋1」道，每人依抵達順序點一道（1～3 元，<b>每道 6 分</b>），同一道菜整趟只能吃一次。</li></ul>
  <h3>祝福籤</h3><p>每支籤都有一位神明和一個願望，例如媽祖「海景收集 3 張以上」、財神爺「結束時還有 5 元以上」、三太子「每種地點都停過」。旅程結束時達成條件，就能得到籤上的分數（+4～+6）。算命仙和遶境香客也會給你籤。</p>
  <h3>角色事件卡</h3><p>每位角色都有自己的好事和壞事，條件達成時會拿到<b>專屬分數卡</b>（加分）或<b>扣分卡</b>（扣分），每張一局最多一次。在路上和特定角色停在同一格或隔壁格，會觸發雙人事件，兩個人各拿一張。在路上遇到自己<b>喜歡或討厭的角色</b>（停在同一格或隔壁格）時，有一半機會發生小插曲：喜歡的可能請客、幫忙，討厭的可能刁難、嗆聲或繞路（每段路同一組最多一次，算在「人情」分數）。另外，每次觸發角色本身的能力（像貓咪鑽縫、攝影師整理相簿、移工被拒絕），都會翻出一張<b>角色特性卡</b>，收進行囊當紀念，不計分。</p>
  <ul>${CHARS.map(c=>`<li>${avatarHTML(c.id,null,24)} <b>${c.title}</b>：${CHAR_EVENTS.filter(e=>e.ch===c.id).map(e=>`「${e.title}」${e.when}（${e.pts>0?'+':''}${e.pts}）`).join('；')}</li>`).join('')}</ul>
  <p><b>喜歡／討厭</b>：</p><ul>${CHARS.map(c=>`<li>${avatarHTML(c.id,null,24)} <b>${c.title}</b>：${relsOf(c.id).map(r=>`${uiArt(r.like?'heart':'bolt',r.like?'喜歡':'討厭')} ${r.label}「${r.title}」`).join('；')}</li>`).join('')}</ul>
  <p><b>雙人事件</b>：${PAIR_EVENTS.map(e=>`${CHAR[e.a].title}×${CHAR[e.b].title}「${e.title}」`).join('、')}</p>
  <h3>${I('eco')}保育區與野生動物</h3><p>停在<b>保育區</b>時，可以自己探索（免費，越稀有的動物越難遇到，撲空就當森林浴 +1 分），或請導遊帶路（2 元，看兩種動物選一種）。每個保育區住著當地真的有的動物，例如雪霸有櫻花鉤吻鮭、苗栗淺山有石虎、社頂有梅花鹿。每種動物卡依稀有度 1～5 分，同一種只算一次；旅程結束時收集最多種的人再 +4。</p>
  <h3>功夫大師的三門絕技</h3><p>熊師傅有三招：<b>閃身步</b>，每段旅程自動躲開第一件扣分或扣錢的壞事（扣分事件卡、偶遇和怪人的壞結果、動物爭執打輸、討厭的人找麻煩）；<b>浪子踢球</b>，每段旅程一次，翻到不滿意的伴手禮、偶遇卡或溫泉卡，可以一腳踢飛重翻；<b>狗熊哆嗦毛</b>，泡完溫泉或在海景玩水上岸，學狗熊抖毛，各多 +1 分。兩招「每段旅程一次」的絕技到夜市就會恢復。</p>
  <h3>動物親和</h3><p>每個角色都有一種特別投緣的台灣動物，例如攝影師和藍腹鷴、旅行貓和石虎、退休阿公和梅花鹿、穿越者王妃和帝雉。把親和的動物收進圖鑑時，會多拿 2～4 分（越難遇到的加越多），並翻出一張親和卡；自己探索時牠們比較願意靠近，請導遊時導遊一定會帶你去看；停在山景、海景或田景時，也有機會巧遇牠（例如海邊的白海豚、田裡的石虎），直接收進圖鑑。角色卡上的 💚 標出他的親和動物。</p>
  <h3>動物爭執</h3><p>有些角色跟某種動物特別合不來：8+9 會跟獼猴打架、旅行貓會被護巢的藍鵲追著啄、台商的開發案會被石虎棲地擋下、穿越者王妃見到黑熊會大喊護駕……在住著那種動物的保育區（或山景）遇到時，有機會起爭執，結果看運氣，可能加分也可能扣分、扣錢（每組整趟最多一次，算在「動物爭執」分數）。角色卡上的 🐾 標出他會跟哪種動物吵起來。</p>
  <h3>穿越者王妃的時光倒流</h3><p>琳妃每到一座夜市（點小吃之前），可以穿越回這段路上的某個時刻，把當時在老街、廟宇、偶遇、保育區或怪人做的決定重來一次，每座夜市最多 2 次。那一次的錢、分數和拿到的卡會先還回去，再用同樣的伴手禮或同一張偶遇卡重新選；看運氣的事（擲筊、探索、偶遇結果）會重新來過。走過的路不會變；如果那時候拿到的錢已經花掉了，就不能重來。</p>
  <h3>怪人事件卡</h3><p>停在老街、廟宇、偶遇或中途夜市時，偶爾會碰上怪人（每段路最多一次），例如一直說你長得像他妹妹的認親大叔、塔位業務、直銷老同學、街頭募款、甩手功阿伯、網美拍照團、化緣的師父、吵架的情侶。一樣要做選擇，有些選項看運氣，有些角色應付起來特別有一套（算在「怪人」分數）。</p>
  <h3>終局計分</h3><ul><li>香油錢排名：第 1 名 +10、第 2 名 +7、第 3 名 +4，其他有捐的 +2（同額同名次）。</li><li>祝福籤：達成條件的籤各加籤上分數。</li><li>成就各 +3（同分都拿）：🍜 美食家（小吃總價最高）、🎁 伴手禮王（最多件）、💬 話題王（偶遇最多）、♨️ 溫泉控（泡湯最多）。</li></ul>
  <h3>連線對戰</h3><ul><li>在開始畫面切到「連線對戰」，一人按「建立房間」，把 5 碼房間代碼或邀請連結傳給朋友，大家用自己的手機輸入代碼加入。</li><li>房主可以加電腦補位，人到齊後按「開始遊戲」。輪到誰，誰的手機就會跳出選擇；其他人會看到棋子移動和翻開的卡片。</li><li>遊戲由房主的手機運算，房主請保持畫面開著。輪到某人卻斷線超過 45 秒，電腦會先幫他代打；房主也能手動讓電腦代打。</li><li>斷線的人回到遊戲：重新打開網頁，按開始畫面上的「回到遊戲」（或用同一個代碼加入），就會拿回自己的位置，分數和卡片都還在。換了手機或瀏覽器的話，用同一個名字加入會自動接回；名字不同也可以點上方的「接手這個位置」。遊戲開始後才加入的其他人會變成觀戰。</li></ul>
  <h3>角色</h3><ul>${CHARS.map(c=>`<li>${avatarHTML(c.id,null,24)} <b>${c.title}・${c.name}</b>（起始 ${c.coins} 元）：${c.ability}</li>`).join('')}</ul>
  <p class="sub" style="margin-top:12px">非官方同人作品，玩法靈感來自 Antoine Bauza 的《東海道》，地圖、卡牌插畫皆為原創。進度會自動存在這台裝置的瀏覽器裡。</p></div>
  <div class="foot"><button class="btn red" id="rOk">了解！</button></div>`, true);
  // 保留舊版翻譯鍵，待整段翻譯完成後再替換規則內文中的圖例。
  const marks={'💚':'greenheart','🐾':'eco','🍜':'inn','🎁':'bag','💬':'meet','♨️':'spring'};
  for(const el of sh.querySelectorAll('.rules p, .rules li')){
    if(!el.childElementCount && /💚|🐾|🍜|🎁|💬|♨️/u.test(el.textContent)){
      el.innerHTML=esc(el.textContent).replace(/💚|🐾|🍜|🎁|💬|♨️/gu, key=>uiArt(marks[key],key));
    }
  }
  sh.querySelector('.story-link').onclick=()=>openStoryAlbum(state?.players[state.current]?.char||'punk',true);
  const album=sh.querySelector('.scene-index');
  album.ontoggle=()=>{
    if(!album.open || album.querySelector('.scene-grid')) return;
    album.insertAdjacentHTML('beforeend',lazyArt(sceneAlbumHTML()));
    bindScenes(sh);
    watchArt(sh);
  };
  sh.querySelector('#rOk').onclick=closeModal;
}

/* =================== boot =================== */
function applySpeed(){
  const btn=$('#btnSpeed'), fast=SPEED<1;
  btn.innerHTML=uiArt(fast?'fast':'slow')+`<span class="lbl">${fast?'快速':'慢遊'}</span>`;
  btn.setAttribute('aria-label',tr('切換電腦速度')+' · '+tr(fast?'快速':'慢遊'));
}
$('#btnSpeed').onclick=()=>{ SPEED=SPEED<1?1:.45; store.set(SPD_KEY,SPEED); applySpeed(); };
$('#btnRules').onclick=showRules; $('#setupRules').onclick=showRules;
$('#lastAct').onclick=showFeed; $('#btnFeed').onclick=showFeed;
$('#btnNew').onclick=()=>{ if(isHost() && state && state.over){ hostBackToRoom(); return; } if(isOnline()){ if(!window.confirm(isHost()?'要結束這個連線房間嗎？其他玩家會被中斷。':'要離開這個連線房間嗎？')) return; leaveRoom(); state=null; showSetup(); return; } if(state&&!state.over&&!window.confirm('要放棄目前的旅程，重新開始嗎？')) return; showSetup(); };
$('#startBtn').onclick=startFromSetup; $('#resumeBtn').onclick=resumeGame;
$('#zMe').onclick=()=>{ setFollow(true); if(state){ const p=state.current!=null?P(state.current):state.players[0]; camCenter(...NODE[p.pos], Math.max(cam.s,sDefault()), 500); } };
$('#modal').addEventListener('click', e=>{ if(e.target.id==='modal' && $('#sheet').dataset.dismiss==='1') closeModal(); });
const renderLegend=()=>$('#legend').innerHTML=Object.entries(TYPES).map(([k,T])=>`<span title="${esc(T.desc)}">${uiArt(k)}${T.name}</span>`).join('');
renderLegend();
