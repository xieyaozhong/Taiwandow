'use strict';
/* 台灣道 — 保育區與台灣特有種動物圖鑑、動物保育員、火山大總統 */

/* =================== 動物資料 =================== */
// pts：越稀有分數越高、自行探索越難看到
const ANI_GROUP = {mam:{name:'哺乳類', color:'#8a6a4a'}, bird:{name:'鳥類', color:'#356b93'}, fish:{name:'魚類', color:'#247286'}, amph:{name:'兩棲類', color:'#49783a'}, bug:{name:'昆蟲', color:'#8d5bb5'}};
const ANIMALS = {
  leopardcat:{name:'石虎',       g:'mam',  pts:5, tag:'瀕危保育類', note:'額頭有兩條白線，耳後有白斑'},
  bear:      {name:'台灣黑熊',   g:'mam',  pts:5, tag:'特有亞種',   note:'胸前有白色 V 字形的月牙'},
  salmon:    {name:'櫻花鉤吻鮭', g:'fish', pts:5, tag:'特有亞種',   note:'國寶魚，身側有一排橢圓斑'},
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

/* 同一張卡用於翻牌、導遊選擇與行囊。動物與棲地插畫見 wild-art.js。 */
const ANI_GLYPH={
  mam:'<path d="M4 14Q4 12 8 8Q10 6 12 8Q16 12 16 15C16 19 12 16 10 16C7 16 4 19 4 14"/><circle cx="3.4" cy="8.3" r="2.1"/><circle cx="7.4" cy="4.2" r="2.1"/><circle cx="12.6" cy="4.2" r="2.1"/><circle cx="16.6" cy="8.3" r="2.1"/>',
  bird:'<path d="M1 16L5 11L2 3Q8 3 11 9C12 4 16 4 17 7L20 8L17 9Q14 17 6 14L1 18Z"/>',
  fish:'<path fill-rule="evenodd" d="M1 5L6 8Q13 1 20 10Q13 19 6 12L1 15ZM16 9a1.3 1.3 0 1 0-2.6 0a1.3 1.3 0 1 0 2.6 0"/>',
  amph:'<path d="M5 14L2 11L5 9L7 10L5 6L8 4L10 8L12 4L15 6L13 10L15 9L18 11L15 14L13 18H7Z"/><circle cx="3" cy="9" r="2.3"/><circle cx="7" cy="4" r="2.3"/><circle cx="13" cy="4" r="2.3"/><circle cx="17" cy="9" r="2.3"/>',
  bug:'<path d="M10 9C0-4-2 8 5 12C2 17 8 20 10 13C12 20 18 17 15 12C22 8 20-4 10 9"/>'
};
function aniCardHTML(id, o={}){
  const A=ANIMALS[id]; if(!A) return '';
  const G=ANI_GROUP[A.g];
  const tag=(o.zoom || o.i!=null) ? 'button' : 'div';
  const attr=o.zoom?`type="button" data-animal="${id}" aria-haspopup="dialog" title="放大"`:
    o.i!=null?`type="button" data-i="${o.i}"`:'';
  const tier=A.pts>=5?'rare':A.pts>=4?'uncommon':'';
  return `<${tag} class="tcard ani ${tier} ${o.cls||''}" ${attr} style="--c:${G.color}">
    <span class="ani-head"><span class="ani-group"><svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">${ANI_GLYPH[A.g]}</svg>${G.name}</span><span class="ani-points">${A.pts}</span></span>
    <span class="tc-art">${aniArtSVG(id)}</span>
    <span class="tc-name">${A.name}${o.zoom?'<svg class="ani-zoom" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6.5" cy="6.5" r="5"/><path d="M10 10l4.5 4.5M3.6 6.5h5.8M6.5 3.6v5.8"/></svg>':''}</span>
    <span class="ani-tag">${A.tag}</span>
    <span class="tc-text">${A.note}</span>${o.extra||''}</${tag}>`;
}

// 放大只開在行囊內，左右鍵僅切換已收集的卡，不影響主視窗與選擇中的導遊卡。
function openAnimalDetail(sheet,ids,id){
  openCardDetail(sheet,ids,id,key=>locText(ANIMALS[key].name),(page,key)=>{
    const parks=Object.keys(ECO_POOL).filter(name=>ECO_POOL[name].includes(key));
    page.innerHTML=aniCardHTML(key)+`<div class="ani-parks"><b>保育區</b><span>${parks.join('、')}</span></div>`;
  });
}

// 動物與旅人互動共用翻頁、焦點和鍵盤操作。
function openCardDetail(sheet,ids,id,title,render){
  let index=ids.indexOf(id);
  if(index<0) return;
  const dialog=document.createElement('dialog');
  dialog.className='ani-detail';
  dialog.innerHTML=`<div class="ani-page" aria-live="polite"></div>
    <div class="ani-nav">
      ${ids.length>1?'<button type="button" class="ani-prev">‹</button>':''}
      <button type="button" class="btn ghost" autofocus>關閉</button>
      ${ids.length>1?'<button type="button" class="ani-next">›</button>':''}
    </div>`;
  const page=dialog.querySelector('.ani-page');
  function show(step){
    index=(index+step+ids.length)%ids.length;
    render(page,ids[index]);
    dialog.setAttribute('aria-label',title(ids[index]));
    if(ids.length>1){
      const label=delta=>title(ids[(index+delta+ids.length)%ids.length]);
      dialog.querySelector('.ani-prev').setAttribute('aria-label',label(-1));
      dialog.querySelector('.ani-next').setAttribute('aria-label',label(1));
    }
    dialog.scrollTop=0;
  }
  dialog.onclick=e=>{
    if(e.target===dialog || e.target.closest('.btn')) dialog.close();
    else if(e.target.closest('.ani-prev')) show(-1);
    else if(e.target.closest('.ani-next')) show(1);
  };
  dialog.onkeydown=e=>{
    if(ids.length>1 && (e.key==='ArrowLeft'||e.key==='ArrowRight')){
      e.preventDefault();
      show(e.key==='ArrowLeft'?-1:1);
    }
  };
  dialog.onclose=()=>dialog.remove();
  sheet.appendChild(dialog);
  show(0);
  dialog.showModal();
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
    const sh=openModal(`<h2>${uiArt('eco')} ${esc(sp.full)}<small class="h2sub">保育區</small></h2>
      <p class="sub">這裡住著：${pool.map(k=>`<b class="${(p.animals||[]).includes(k)?'got':''}">${affOf(p,k)?uiArt('greenheart','動物親和'):''}${ANIMALS[k].name}</b>`).join('、')}${left.length?'':'（你都收集到了）'}</p>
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
    const sh=openModal(`<h2>${uiArt('eco')} 導遊帶你看到了…</h2><p class="sub">選一種收進你的動物圖鑑。</p>
      <div class="cardrow ani-choice">${ids.map((k,i)=>aniCardHTML(k,{i, cls:'pick', extra:affOf(p,k)?`<span class="aff-badge">${uiArt('greenheart')} 親和 +${affPts(p,k)}</span>`:''})).join('')}</div>`);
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
  {id:'ranger_g',  ch:'ranger',  pts:4,  icon:'scope', title:'發現新族群', text:'在保育區記錄到一個從沒被發現的族群。', when:'收集到第 3 種動物', cond:p=>(p.animals||[]).length>=3},
  {id:'ranger_b',  ch:'ranger',  pts:-2, icon:'wasp', title:'被虎頭蜂追', text:'巡山時誤觸虎頭蜂窩，一路狂奔。', when:'停在保育區時（25%）', cond:(p,c)=>c.sp.type==='eco', chance:.25},
  {id:'volcano_g', ch:'volcano', pts:3,  icon:'letter', title:'論文登上期刊', text:'大屯火山觀測論文登上國際期刊。', when:'第一次停在山景', cond:(p,c)=>c.sp.type==='mt'},
  {id:'volcano_b', ch:'volcano', pts:-2, icon:'horn', title:'疏散演練',   text:'在大屯山腳下堅持要大家疏散，被當成怪人。', when:'停在陽明山或北投', cond:(p,c)=>['陽明山','北投'].includes(c.sp.name)},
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
