'use strict';
/* 台灣道 — 功夫大師 熊師傅：三門絕技
   閃身步：每段旅程一次，自動躲開第一件扣分或扣錢的壞事（扣分事件卡、偶遇和怪人的壞結果、動物爭執打輸、討厭的人找麻煩）。
   浪子踢球：每段旅程一次，看到不滿意的伴手禮、偶遇卡或溫泉卡，可以一腳踢掉重翻。
   狗熊哆嗦毛：泡完溫泉、在海景玩水上岸，學狗熊抖毛，各多 +1 分。 */

/* =================== 肖像 =================== */
PEOPLE.kungfu = {color:'#3a3a46', art:person({skin:SK.m, shirt:'#26262e', hc:'#3e3832', style:'buzz', browc:'#231d18', mouth:'smile', mustache:'#3e3832', beard:'#3e3832',
  bg:`<g transform="translate(15,46)" opacity=".35"><path d="M-9 0a9 4 0 1 0 18 0a9 4 0 1 0 -18 0" stroke="#b8a46a" stroke-width="1" fill="none"/><path d="M-5 0a5 2.2 0 1 0 10 0a5 2.2 0 1 0 -10 0" stroke="#b8a46a" stroke-width="1" fill="none"/></g>
    <g transform="translate(64,13) rotate(18)"><path d="M0 2L-5 -8M0 2L-2 -9.4M0 2L1.4 -9.6M0 2L4.6 -8.4" stroke-width="2.4" stroke-linecap="round" fill="none" stroke="#d65a4e"/><path d="M0 2L-2 -9.4M0 2L4.6 -8.4" stroke-width="2.4" stroke-linecap="round" stroke="#3d86b8"/><path d="M0 2L1.4 -9.6" stroke-width="2.4" stroke-linecap="round" stroke="#f2c14e"/><ellipse cx="0" cy="3" rx="3.4" ry="1.6" fill="#b8a46a"/><ellipse cx="0" cy="2.4" rx="3.4" ry="1.4" fill="#d9c58a"/></g>
    <path d="M55 24q4 -2 6 -6M57 27q5 -2 8 -6" stroke="#b8a46a" stroke-width=".8" fill="none" stroke-dasharray="1.4 1.4"/>`,
  collar:`<path d="M34.4 37.2h11.2v3.8q-5.6 1.8 -11.2 0z" fill="#33333c" stroke="#f2efe6" stroke-width=".55"/><path d="M40 41.2V61" stroke="#f2efe6" stroke-width=".6"/>
    ${[44.4,49,53.6,58.2].map(y=>`<path d="M37.2 ${y}h5.6" stroke="#f2efe6" stroke-width="1.2" stroke-linecap="round"/><circle cx="40" cy="${y}" r="1" fill="#f2efe6"/>`).join('')}
    <path d="M14.4 56.6q3 -1 5.4 0M60.2 56.6q3 -1 5.4 0" stroke="#f2efe6" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>`,
  front:`<path d="M28.6 17.6Q40 13.6 51.4 17.6L51 19.8Q40 16 29 19.8Z" fill="#c8453a"/><path d="M50.6 18.4q5 .6 8.4 5.2M50.8 19.6q3.6 3 4.4 8.4" stroke="#c8453a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`})};

/* =================== 特性卡 =================== */
Object.assign(ABIL, {
  kf_dodge: {ch:'kungfu', title:'閃身步', text:'壞事迎面而來，一個閃身就躲開了。',
    prop:`${pawnFig(57,42,'#3a3a46',1.05).replace('<g','<g opacity=".22"')}${pawnFig(63.5,42,'#3a3a46',1.05).replace('<g','<g opacity=".45"')}${pawnFig(71,42,'#3a3a46',1.1)}
      <g transform="translate(66,15) rotate(-14)"><rect x="-6" y="-8" width="12" height="16" rx="2" fill="#fbf6ea" stroke="#b9493f" stroke-width="1"/><text x="0" y="3" text-anchor="middle" font-size="7" font-weight="900" fill="#b9493f" font-family="sans-serif">-2</text></g>
      <path d="M52 36h-4M53 40h-5M52 44h-4" stroke="#3a3a46" stroke-width="1" stroke-linecap="round" opacity=".6"/><path d="M59 24q4 4 2 9" stroke="#b9493f" stroke-width=".9" fill="none" stroke-dasharray="1.4 1.4"/>${sparkle(77,26,.7)}`},
  kf_kick:  {ch:'kungfu', title:'浪子踢球', text:'不滿意的卡，一腳踢飛，重翻一次。',
    prop:`<path d="M50 46Q58 18 74 12" stroke="#b8a46a" stroke-width="1" fill="none" stroke-dasharray="2 2"/>
      <g transform="translate(74,12) rotate(30)"><path d="M0 2L-4 -6M0 2L-1.4 -7.4M0 2L1.4 -7.4M0 2L4 -6" stroke-width="2" stroke-linecap="round" stroke="#d65a4e"/><path d="M0 2L1.4 -7.4" stroke-width="2" stroke-linecap="round" stroke="#f2c14e"/><ellipse cx="0" cy="2.6" rx="2.8" ry="1.3" fill="#b8a46a"/></g>
      <g transform="translate(60,40) rotate(-24)"><rect x="-5" y="-7" width="10" height="14" rx="1.6" fill="#fbf6ea" stroke="#8a7a5a" stroke-width=".8"/></g><g transform="translate(70,46) rotate(32)"><rect x="-5" y="-7" width="10" height="14" rx="1.6" fill="#fbf6ea" stroke="#8a7a5a" stroke-width=".8"/></g>
      <path d="M52 50l-4 2M54 53l-4 3" stroke="#c8453a" stroke-width="1.2" stroke-linecap="round"/>${sparkle(64,24,.8)}`},
  kf_shake: {ch:'kungfu', title:'狗熊哆嗦毛', text:'泡完溫泉、玩水上岸，學狗熊抖毛，水花四濺 +1 分。',
    prop:`<g transform="translate(64,30)"><circle r="9" fill="#2b2a2e"/><circle cx="-7" cy="-7" r="3.4" fill="#2b2a2e"/><circle cx="7" cy="-7" r="3.4" fill="#2b2a2e"/><ellipse cx="0" cy="3" rx="4.2" ry="3.2" fill="#c9a77a"/><circle cx="0" cy="1.6" r="1.2" fill="#2b2a2e"/><circle cx="-3.4" cy="-2" r=".9" fill="#fff"/><circle cx="3.4" cy="-2" r=".9" fill="#fff"/><path d="M-4 7.6l4 3l4 -3" stroke="#f2efe6" stroke-width="1.2" fill="none"/></g>
      ${[[48,16],[78,16],[46,40],[79,42],[56,50],[72,52],[52,26],[76,30]].map(([x,y],i)=>`<path d="M${x} ${y-2.4}q1.8 2.6 0 4.2q-1.8 -1.6 0 -4.2z" fill="#7fb8d6" transform="rotate(${(x-64)*2} ${x} ${y})"/>`).join('')}
      <path d="M50 30q-2 2 0 4M78 34q2 2 0 4" stroke="#7fb8d6" stroke-width="1" fill="none"/>`},
});

/* =================== 事件、喜歡／討厭、動物 =================== */
CHAR_EVENTS.push(
  {id:'kungfu_g', ch:'kungfu', pts:3,  icon:'temple', title:'廟口收徒', text:'廟口的阿伯們看他打了一套拳，當場要拜他為師。', when:'停在廟宇時（40%）', cond:(p,c)=>c.sp.type==='temple', chance:.4},
  {id:'kungfu_b', ch:'kungfu', pts:-2, icon:'patch', title:'閃到腰',   text:'一口氣走太遠還邊走邊練功，結果真的閃到腰。', when:'一次走 5 步以上（35%）', cond:(p,c)=>c.steps>=5, chance:.35},
);
['kungfu_g','kungfu_b'].forEach(id=>EV_BY_ID[id]=CHAR_EVENTS.find(e=>e.id===id));
PAIR_EVENTS.push({id:'p_kungfu_punk', a:'kungfu', b:'punk', icon:'uniform', title:'拜師學藝', text:'阿至想找熊師傅比劃，三招就被制伏，當場跪下拜師。', pts:{kungfu:2, punk:2}});
EV_BY_ID.p_kungfu_punk = {...PAIR_EVENTS[PAIR_EVENTS.length-1], pair:true};
RELS.push(
  {id:'kungfu_grandpa', a:'kungfu', to:['grandpa'], like:true,  label:'退休老師', title:'晨運夥伴', say:'熊師傅和{b}在公園一起打太極、甩手功', eff:{aPts:1, bPts:1}},
  {id:'kungfu_busker',  a:'kungfu', to:['busker'],  like:false, label:'街頭藝人', title:'練功被吵', say:'{b}在公園放音樂唱歌，熊師傅練功一直分心', eff:{aPts:-1}},
);
RELS.slice(-2).forEach(r=>REL_BY_ID[r.id]=r);
CLASH.push({id:'c_kungfu_macaque', ch:'kungfu', ani:'macaque', title:'猴拳對決', text:'一隻獼猴學熊師傅擺架式，兩邊比劃了起來。',
  win:{p:.5, pts:2, say:'熊師傅以掌法收服了猴子，圍觀遊客拍手叫好'}, lose:{pts:-1, say:'猴子太靈活，搶走他的毽子就跑'}});
CLASH_BY_ID.c_kungfu_macaque = CLASH[CLASH.length-1];
AFF.push({id:'a_kungfu', ch:'kungfu', ani:'bear', pts:3, title:'狗熊同門', text:'黑熊看熊師傅抖毛的樣子，以為遇到同類，也跟著抖了一下。'});
AFF_BY_ID.a_kungfu = AFF[AFF.length-1];

/* =================== 閃身步 =================== */
const kfReady = p => !!p && p.char==='kungfu' && p.dodge>0 && !!state && !state.over;
// 用掉閃身步，回傳要一起翻開的特性卡
function kfUse(p, what){
  p.dodge = 0;
  addLog(p, L`🥋 ${pn(p)} 使出「閃身步」，${what}`);
  return abilMark(p, 'kf_dodge');
}

/* =================== 浪子踢球 =================== */
function askKick(p, specs, what){
  return new Promise(res=>{
    const sh=openModal(`<h2>${uiArt('soccer')} 浪子踢球？<small class="h2sub">這段旅程還能踢 1 次</small></h2>
      <p class="sub">${L`翻到的${esc(what)}不滿意的話，可以一腳踢飛、重翻一次（踢掉的就拿不回來了）。`}</p>
      <div class="cardrow">${(specs||[]).map(specHTML).join('')}</div>
      <div class="foot"><button class="btn ghost" id="kNo">不用，就這些</button><button class="btn red" id="kGo">${tr('⚽ 一腳踢飛重翻').replace('⚽ ','')}</button></div>`);
    sh.querySelector('#kGo').onclick=()=>{ closeModal(); res(true); };
    sh.querySelector('#kNo').onclick=()=>{ closeModal(); res(false); };
  });
}
async function kfKick(p, specs, what, aiFn){
  if(p.char!=='kungfu' || !(p.kick>0) || !state || state.over) return false;
  const v = await decide(p, 'kick', {specs, what}, aiFn);
  if(v!==true) return false;
  p.kick = 0;
  addLog(p, L`⚽ ${pn(p)} 使出「浪子踢球」，把${what}一腳踢飛，重翻一次`);
  await showAbil(p, 'kf_kick', L`把${esc(what)}一腳踢飛，重翻一次`);
  return true;
}
function aiKickShop(p, cards){
  const pick=aiShop(p, cards), pts=simSouvPoints(p, pick.map(i=>cards[i]));
  return p.coins>=3 && pts<3;
}
const aiKickMeet = (p, cards) => Math.max(...cards.map(c=>aiEncCardValue(p, c.k))) < 1;
const aiKickSpring = (p, c) => c.v<=2;
