'use strict';
/* 台灣道 — 穿越者王妃 琳妃
   時光倒流：每到夜市，可以穿越回這段路上的某個時刻，把當時的決定重來一次（每座夜市最多 2 次）。
   做法：每次在老街、廟宇、偶遇、保育區、怪人做決定前後各記一份她的狀態；
   倒流時把那一次造成的變化扣回來（錢、分數、拿到的卡），再用同一批卡重新決定一次。
   走過的路、其他人做的事都不會變；看運氣的結果會重新擲一次。 */

FEMALE.push('consort'); YOUNG_WOMEN.push('consort');

/* =================== 肖像與特性卡 =================== */
PEOPLE.consort = {color:'#9a4a8a', art:person({skin:SK.l, shirt:'#a3589a', hc:'#1f1a22', style:'bun', mouth:'smile', browc:'#2b2420',
  bg:`<g transform="translate(14,22)" opacity=".5"><path d="M0 0m-9 0a9 9 0 1 0 18 0a7 7 0 1 0 -14 0a5 5 0 1 0 10 0a3 3 0 1 0 -6 0" stroke="#b98ad0" stroke-width="1.4" fill="none"/></g><circle cx="9" cy="10" r="1" fill="#d9b8ea"/><circle cx="21" cy="34" r=".8" fill="#d9b8ea"/>`,
  collar:`<path d="M34.6 36.6h10.8v4.2q-5.4 2 -10.8 0z" fill="#f2d6a0" stroke="#c99a4a" stroke-width=".5"/><path d="M35 38.6h10" stroke="#c8453a" stroke-width=".7" stroke-dasharray="1.2 .9"/>
    <path d="M40 41Q47 43.6 55 50.4" stroke="#f2c14e" stroke-width="2.6" fill="none"/><path d="M40 41Q47 43.6 55 50.4" stroke="#c8453a" stroke-width=".7" stroke-dasharray="1.4 1.2" fill="none"/>
    <circle cx="46.4" cy="43.6" r="1" fill="#f2c14e"/><circle cx="51" cy="46.6" r="1" fill="#f2c14e"/><path d="M14 55.4q26 -4 52 0" stroke="#f2c14e" stroke-width="1.6" fill="none" opacity=".8"/><path d="M15 57.6q25 -3.6 50 0" stroke="#7a3a7a" stroke-width="1" fill="none" opacity=".5"/>`,
  front:`<path d="M19 13.4Q16.6 4.6 25 3.4H55Q63.4 4.6 61 13.4Q40 10.4 19 13.4Z" fill="#231c2e"/><path d="M21 11.6Q40 8.8 59 11.6" stroke="#4a3a5e" stroke-width=".8" fill="none"/>
    <path d="M27.4 17.6Q40 10.6 52.6 17.6L51.6 19.4Q40 13.6 28.4 19.4Z" fill="#2e2440"/>
    ${[[31,8.4,2.2,'#e0607a'],[49,8.4,2.2,'#e0607a'],[40,8,3.2,'#f08aa8']].map(([x,y,r,c])=>`<g transform="translate(${x},${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="${-r*.62}" rx="${r*.5}" ry="${r*.62}" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${r*.34}" fill="#f2c14e"/></g>`).join('')}
    ${[[35.4,10.6],[44.6,10.6],[25.6,9.4],[54.4,9.4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".8" fill="#f6f1e4"/>`).join('')}
    <path d="M60 11.4q2.4 8 1 17M61.6 11q3.2 8 2 15.4M58.6 12q1.4 7 .4 13" stroke="#c8453a" stroke-width=".7" fill="none"/><circle cx="61" cy="28.6" r="1.1" fill="#f2c14e"/><circle cx="63.6" cy="26.6" r="1" fill="#c8453a"/><circle cx="59" cy="25.4" r=".9" fill="#f2c14e"/>
    <path d="M29.2 27.6v2.6M50.8 27.6v2.6" stroke="#f2c14e" stroke-width=".5"/><circle cx="29.2" cy="31" r="1" fill="#5fb08a"/><circle cx="50.8" cy="31" r="1" fill="#5fb08a"/>
    <g transform="translate(58,47)"><path d="M-4.4 -7h8.8M-4.4 7h8.8" stroke="#c99a4a" stroke-width="1.6" stroke-linecap="round"/><path d="M-3.6 -6.2Q-3.6 -1.4 0 0Q3.6 -1.4 3.6 -6.2ZM-3.6 6.2Q-3.6 1.4 0 0Q3.6 1.4 3.6 6.2Z" fill="#fbf2dc" stroke="#c99a4a" stroke-width=".6"/><path d="M-2.4 -5.2Q0 -3 2.4 -5.2Z M-3 5.8Q0 2.8 3 5.8Z" fill="#e0a84a"/><path d="M0 -1.4v2" stroke="#e0a84a" stroke-width=".6"/></g>${hand(53.4,50.4)}`})};

ABIL.consort_rewind = {ch:'consort', title:'時光倒流', text:'穿越回剛才的某個時刻，重新做一次決定。',
  prop:`<g transform="translate(62,29)"><circle r="12.6" fill="#fbf6ea" stroke="#9a4a8a" stroke-width="1.4"/>${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<path d="M0 -10.4v1.6" stroke="#9a4a8a" stroke-width=".8" transform="rotate(${a})"/>`).join('')}<path d="M0 0V-7M0 0l4.6 2.6" stroke="#3b2a1a" stroke-width="1.2" stroke-linecap="round"/><circle r="1" fill="#c8453a"/></g>
    <path d="M47 18A17 17 0 0 1 76 18" stroke="#c8453a" stroke-width="1.6" fill="none"/><path d="M44.6 14.6l2.6 4.4l3.6 -3z" fill="#c8453a"/>${sparkle(76,46,1)}${sparkle(48,46,.8)}`};

/* =================== 事件、喜歡／討厭 =================== */
CHAR_EVENTS.push(
  {id:'consort_g', ch:'consort', pts:3,  icon:'film', title:'古裝劇顧問', text:'劇組發現她的宮廷禮儀太道地，請她當顧問。', when:'停在老街時（40%）', cond:(p,c)=>c.sp.type==='shop', chance:.4},
  {id:'consort_b', ch:'consort', pts:-2, icon:'phone', title:'手機是妖物', text:'口袋裡的手機突然響起，她嚇得把它丟進荷花池。', when:'停在偶遇時（35%）', cond:(p,c)=>c.sp.type==='meet', chance:.35},
);
PAIR_EVENTS.push({id:'p_consort_volcano', a:'consort', b:'volcano', icon:'crown', title:'參見皇上', text:'琳妃把屯哥當成皇上跪下請安，屯哥當場宣布大赦天下。', pts:{consort:2, volcano:2}});
['consort_g','consort_b'].forEach(id=>EV_BY_ID[id]=CHAR_EVENTS.find(e=>e.id===id));
EV_BY_ID.p_consort_volcano = {...PAIR_EVENTS[PAIR_EVENTS.length-1], pair:true};
RELS.push(
  {id:'consort_grandpa', a:'consort', to:['grandpa'], like:true,  label:'退休老師', title:'補習近代史', say:'{b}幫琳妃補了兩百年的歷史，她聽得目瞪口呆', eff:{aPts:1, bPts:1}},
  {id:'consort_courier', a:'consort', to:['courier'], like:false, label:'外送員',   title:'鐵馬怪獸',   say:'{b}的機車轟一聲衝過，琳妃以為是怪獸，嚇得花容失色', eff:{aPts:-1}},
);
RELS.slice(-2).forEach(r=>REL_BY_ID[r.id]=r);

/* =================== 時光倒流 =================== */
const TT = {gid:null, recs:{}};
const TT_KINDS = ['shop','temple','meet','eco','weird'];
const TT_NUM = ['coins','souvN','temple','temples','meets','mealSpent'];
const TT_ARR = ['encs','meals','bless','ach','animals','clashes','affs','evs'];
function ttList(p){
  if(TT.gid!==state.gid){ TT.gid=state.gid; TT.recs={}; }
  return (TT.recs[p.id] = TT.recs[p.id] || []);
}
const ttSnap = p => JSON.parse(JSON.stringify(p));
// 在做決定的地方呼叫：記下這次用到的卡和選擇（沒有呼叫就代表沒有可以重來的決定）
function ttMark(ctx){ if(typeof EVCTX!=='undefined' && EVCTX) EVCTX.tt = Object.assign(EVCTX.tt||{}, ctx); }
function ttBegin(p, sp, kind){
  kind = kind || sp.type;
  if(!p || p.char!=='consort' || !state || state.over || !TT_KINDS.includes(kind)) return null;
  if(typeof EVCTX!=='undefined' && EVCTX) EVCTX.tt = null;
  return {kind, i:sp.i, before:ttSnap(p)};
}
function ttEnd(p, r){
  const ctx = typeof EVCTX!=='undefined' && EVCTX ? EVCTX.tt : null;
  if(typeof EVCTX!=='undefined' && EVCTX) EVCTX.tt = null;
  if(!r || !ctx || state.over) return;
  r.ctx = ctx; r.after = ttSnap(p);
  ttList(p).push(r);
}
const ttGain = (r, k) => (r.after[k]||0) - (r.before[k]||0);
function ttWhy(p, r){
  if(r.used) return '已經重來過了';
  if(p.coins - ttGain(r,'coins') < 0) return '那時候拿到的錢已經花掉了';
  return '';
}
function ttNewSouv(r){ const had=new Set(r.before.sets.flat().map(c=>c.id)); return r.after.sets.flat().filter(c=>!had.has(c.id)); }
function ttDesc(r){
  const sp=BOARD[r.i], A=r.before, B=r.after, c=r.ctx||{};
  const add = k => (B[k]||[]).slice((A[k]||[]).length);
  let what='';
  switch(r.kind){
    case 'shop': { const got=ttNewSouv(r); what = got.length ? L`買了${got.map(x=>x.name).join('、')}` : '什麼都沒買'; break; }
    case 'temple': { const n=ttGain(r,'temple'), b=add('bless'); what = `${n?L`捐 ${n} 元香油錢`:'只有參拜'}，${b.length?L`求到「${BLESS[b[0]].god}・${BLESS[b[0]].title}」`:'沒有擲出聖筊'}`; break; }
    case 'meet': case 'weird': { const o=optOf(c.k, c.opt); what = L`${choiceName(c.k)}：選了「${o?o.label:'？'}」`; break; }
    case 'eco': { const a=add('animals'); what = `${c.how==='guide'?'請導遊':'自己探索'}，${a.length?L`看到${ANIMALS[a[0]].name}`:'撲空了'}`; break; }
  }
  const dp=B.score-A.score, dc=ttGain(r,'coins'), sg=n=>(n>0?'+':'')+n;
  const res=[dp?L`${sg(dp)} 分`:'', dc?L`${sg(dc)} 元`:''].filter(Boolean).join('、') || '沒有加分';
  return {t:`${sp.full}・${r.kind==='weird'?'怪人':TYPES[sp.type].name}`, d:`${what}（${res}）`};
}
function ttRemoveOne(arr, v){ const s=JSON.stringify(v); for(let i=arr.length-1;i>=0;i--) if(JSON.stringify(arr[i])===s){ arr.splice(i,1); return true; } return false; }
function ttUndo(p, r){
  const A=r.before, B=r.after;
  TT_NUM.forEach(k=>{ if(typeof p[k]==='number') p[k] -= (B[k]||0)-(A[k]||0); });
  Object.keys(B.bd).forEach(k=>{ if(k!=='souv') p.bd[k] = (p.bd[k]||0) - ((B.bd[k]||0)-(A.bd[k]||0)); });
  PANO_KEYS.forEach(t=>{ p.pano[t] -= (B.pano[t]||0)-(A.pano[t]||0);
    const nm=PANOS[t].name+'首位'; if((B.ach||[]).includes(nm) && !(A.ach||[]).includes(nm) && state.panoAward[t]===p.id) state.panoAward[t]=null; });
  TT_ARR.forEach(k=>{ const added=(B[k]||[]).slice((A[k]||[]).length); p[k]=p[k]||[];
    added.forEach(v=>{ if(ttRemoveOne(p[k], v) && k==='bless') discard('bless', {id:v}); }); });
  // 伴手禮：拿掉那次得到的，放回牌堆，重新計分（每組 n 種 = n² 分）
  ttNewSouv(r).forEach(c=>{ for(const s of p.sets){ const j=s.findIndex(x=>x.id===c.id); if(j>=0){ discard('souv', s.splice(j,1)[0]); break; } } });
  p.sets = p.sets.filter(s=>s.length);
  p.bd.souv = p.sets.reduce((a,s)=>a+s.length*s.length, 0);
  p.coins = Math.max(0, p.coins);
  p.score = Object.values(p.bd).reduce((a,b)=>a+b, 0);
}
// 把某張卡從棄牌堆（或牌堆）拿回來，給重來時用
function ttPull(kind, c){
  const k = kind==='souv' ? souvKey(c) : kind;
  for(const src of ['disc','decks']){ const arr=state[src][k]||[], j=arr.findIndex(x=>x.id===c.id); if(j>=0) return arr.splice(j,1)[0]; }
  return null;
}
async function ttRedo(p, r){
  const sp=BOARD[r.i], saved=EVCTX;
  EVCTX = {sp, steps:0, redo:true};
  try{
    switch(r.kind){
      case 'shop': { const cards=(r.ctx.cards||[]).map(c=>ttPull('souv',c)).filter(Boolean); if(cards.length) await doShop(p, sp, cards); else note(p, L`${pn(p)} 回到${esc(sp.full)}，伴手禮都被買走了`); break; }
      case 'temple': await doTemple(p, sp); break;
      case 'meet':   await doMeet(p, sp, r.ctx.k); break;
      case 'eco':    await doEco(p, sp); break;
      case 'weird':  await weirdMeet(p, sp, r.ctx.k); break;
    }
  } finally { EVCTX = saved; }
}
// 電腦玩家：結果不好的才重來
function aiRewind(p, recs, js){
  let best=null, bv=.9;
  for(const j of js){
    const r=recs[j], dp=r.after.score-r.before.score, dc=ttGain(r,'coins'); let v=0;
    switch(r.kind){
      case 'eco': { const got=(r.after.animals||[]).length>(r.before.animals||[]).length; if(!got && ecoLeft(p,BOARD[r.i]).length) v=2.4; else if(dp<0) v=-dp; break; }
      case 'temple': { const got=(r.after.bless||[]).length>(r.before.bless||[]).length; if(!got) v=1.5; break; }
      case 'meet': case 'weird': v = -(dp + .8*dc); break;
    }
    if(v>bv){ bv=v; best=j; }
  }
  return best;
}
function askRewind(p, opts, left, sp){
  return new Promise(res=>{
    const sh=openModal(`<h2>${uiArt('alarm')} 時光倒流<small class="h2sub">${esc(sp.full)}</small></h2>
      <p class="sub">${L`進夜市前，可以穿越回這段路上的某個時刻，把當時的決定重來一次（還剩 <b>${left}</b> 次）。`}走過的路不會變；看運氣的結果會重新來過，可能更好也可能更糟。</p>
      <div class="encopts tt">${opts.map(o=>`<button class="encopt" data-j="${o.j}" ${o.no?'disabled':''}><b>${uiArt('alarm')} ${esc(o.t)}</b><small>${esc(o.d)}${o.no?`<br><span class="bad">${esc(o.no)}</span>`:''}</small></button>`).join('')}</div>
      <div class="foot"><button class="btn ghost" id="rwNo">不用了，去逛夜市</button></div>`);
    sh.querySelectorAll('.encopt[data-j]').forEach(b=>b.onclick=()=>{ if(b.disabled) return; closeModal(); res(+b.dataset.j); });
    sh.querySelector('#rwNo').onclick=()=>{ closeModal(); res(null); };
  });
}
async function consortRewind(p, sp){
  const recs = ttList(p);
  let left = 2;
  while(left>0 && recs.length && !state.over){
    const opts = recs.map((r,j)=>({j, ...ttDesc(r), no:ttWhy(p,r)}));
    const ok = opts.filter(o=>!o.no).map(o=>o.j);
    if(!ok.length) break;
    let j = await decide(p, 'rewind', {opts, left, sp:sp.i}, ()=>aiRewind(p, recs, ok));
    if(!ok.includes(j)) break;
    const r=recs[j]; r.used=true; left--;
    p.rewinds=(p.rewinds||0)+1;
    const tsp=BOARD[r.i];
    addLog(p, L`⏳ ${pn(p)} 穿越回<b>${esc(tsp.full)}</b>，重新決定：${esc(opts.find(o=>o.j===j).d)}`);
    await showAbil(p, 'consort_rewind', L`回到${esc(tsp.full)}，重新決定`);
    ttUndo(p, r);
    updateAll();
    await ttRedo(p, r);
    updateAll();
  }
  recs.length = 0;
}
