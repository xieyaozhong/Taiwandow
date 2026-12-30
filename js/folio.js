'use strict';
/* 台灣道・水彩圖鑑。圖檔只放畫，卡名、說明、分數由遊戲依語系排版。
   保留 SVG 畫布，讓行囊縮圖、連線翻牌與棋子共用同一張畫。 */
function printImage(group, id, width, height, x=0, y=0, fit='xMidYMid meet'){
  return `<image href="art/${group}/${encodeURIComponent(id)}.webp" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="${fit}"/>`;
}
function printSVG(group, id, portrait=false){
  const [w,h] = portrait ? [66,100] : [80,60];
  return `<svg class="print${portrait?' portrait-print':''}" aria-hidden="true" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${printImage(group,id,w,h)}</svg>`;
}

{
  // 原畫寬、高，頭像左上角 x、y，正方形邊長。保留頭飾與每位角色的視線方向。
  const faces = {
    photo:[301,509,102,4,103],
    courier:[301,509,109,13,100],
    foodie:[303,509,100,28,108],
    chief:[297,509,108,21,98],
    grandpa:[302,509,95,15,101],
    hipster:[301,513,93,15,108],
    devotee:[301,513,90,11,104],
    busker:[303,513,95,10,103],
    tycoon:[297,513,90,11,99],
    student:[302,513,98,9,108],
    cat:[321,501,48,49,203],
    punk:[289,501,85,7,99],
    atayal:[306,501,92,8,104],
    migrant:[300,501,116,13,103],
    ranger:[317,501,101,4,110],
    volcano:[308,523,97,18,105],
    consort:[290,523,96,19,135],
    kungfu:[314,523,107,34,107],
    cyclist:[311,523,125,8,101],
    guide_mt:[313,523,109,9,110],
    guide_sea:[302,493,102,21,109],
    guide_field:[310,493,80,20,114],
    grandma:[277,493,69,41,107],
    boss:[298,493,85,24,101],
    keeper:[304,493,85,27,98],
    dance:[299,517,79,34,110],
    taxi:[295,517,84,18,98],
    fortune:[299,517,96,20,105],
    santaizi:[308,517,71,36,148],
    backpacker:[305,517,87,2,112],
    auntie:[278,470,107,29,108],
    teafarmer:[282,470,94,20,114],
    mazu:[285,470,74,27,100],
    w_sister:[260,470,65,21,102],
    w_tower:[277,470,92,12,93],
    w_mlm:[293,470,99,23,97],
    w_survey:[273,465,105,6,93],
    w_swing:[271,465,93,45,94],
    w_influencer:[275,465,121,15,112],
    w_monk:[265,465,87,17,97],
    w_couple:[283,465,53,0,179],
  };
  for(const [id,[w,h,x,y,size]] of Object.entries(faces)){
    const p = PEOPLE[id];
    p.bust = printImage('people',id,w,h);
    p.pcrop = [x,y,size,size];
    p.crop = p.pcrop.join(' ');
    // 其餘人物構圖仍使用 80 × 60 座標。
    const width = 60*w/h;
    p.extent = [40-width/2,40+width/2];
    p.art = printImage('people',id,width,60,p.extent[0]);
  }
  for(const id of ANI_KEYS) ANI_ART[id] = printImage('animal',id,80,60);
  for(const t of PANO_KEYS){
    // 一幅畫供單張裁切及完整長卷共用，避免拼接時重複取景。
    PANO_ART[t] = printImage('view',t,PANO_W[t],90,0,0,'xMidYMid slice');
  }
}
/* ---------- 圖片載入 ----------
   圖鑑、行囊、選角：先載眼前這一頁，再往下多載一頁，其餘捲到附近才下載。只有幾張圖的視窗照常直接載。 */
const watchPage = margin => 'IntersectionObserver' in window && new IntersectionObserver(seen=>seen.forEach(e=>{
  if(e.isIntersecting) showArt(e.target);
}),{root:document.getElementById('sheet'),rootMargin:margin});
const artOnPage=watchPage('0px'), artNextPage=watchPage('600px 0px');
const lazyArt = html => artOnPage && html.split('<image href=').length>9 ? html.replace(/<image href=/g,'<image data-href=') : html;
function showArt(el){
  for(const img of el.querySelectorAll('image[data-href]')){
    img.setAttribute('href',img.getAttribute('data-href'));
    img.removeAttribute('data-href');
  }
}
function watchArt(sheet){
  if(!artOnPage) return;
  const watch=page=>sheet.querySelectorAll('image[data-href]').forEach(img=>page.observe(img.closest('svg')));
  artOnPage.disconnect(); artNextPage.disconnect(); clearTimeout(watchArt.timer);
  watch(artOnPage);
  watchArt.timer=setTimeout(watch,1500,artNextPage);
}

/* 對局：趁旅人走路或思考時，先抓接下來會翻到的卡。馬上要翻的（now）立刻載；其餘排隊，
   一次兩張、優先度最低，等前面的都載完才輪到。省流量模式和 2G 不先抓。
   留著 Image 是為了讓圖待在記憶體裡，翻牌時馬上畫得出來。 */
const preload = {kept:new Map(), queue:[], busy:0};
function preloadHTML(html,now){
  const net=navigator.connection;
  if(net && (net.saveData || /2g/.test(net.effectiveType))) return;
  const urls=[...new Set(Array.from(html.matchAll(/(?:href|src)="(art\/[^"]+)"/g),m=>m[1]))].filter(u=>!preload.kept.has(u));
  preload.queue=preload.queue.filter(u=>!urls.includes(u));
  if(now) urls.forEach(u=>preloadStart(u,'auto'));
  else preload.queue.unshift(...urls);
  preloadNext();
}
function preloadNext(){
  while(preload.busy<2 && preload.queue.length) preloadStart(preload.queue.shift(),'low');
}
function preloadStart(url,priority){
  const img=new Image();
  preload.kept.set(url,img); preload.busy++;
  img.onload=img.onerror=()=>{ preload.busy--; preloadNext(); };
  img.fetchPriority=priority; img.src=url;
}
function preloadCards(p,pick,now){
  try{ preloadHTML(pick().map(s=>specHTML(s,p.char)).join(''),now); }
  catch(e){ console.warn('preload',e); }   // 先載圖只是加速，出錯也不能卡住遊戲
}
// 停在這一格會翻到的卡。牌堆洗好就排定了，單機和房主知道是哪幾張；其他手機看不到牌堆，改抓當地整批。
function cardsAt(p,i){
  const sp=BOARD[i], next=(pile,n)=>(state.decks[pile]||[]).slice(-n);
  const names=(t,list)=>list.map(name=>({t,name}));
  const meet=n=>next('meet',n).map(c=>({t:'enc',k:c.k}));
  switch(sp.type){
    case 'spring': return names('spring',[springName(sp.name)]);
    case 'eco': return ecoLeft(p,sp).map(id=>({t:'ani',id}));
    case 'temple': return next('bless',p.char==='punk'?2:1).map(c=>({t:'bless',id:c.id}));
    case 'meet': return meet(p.char==='chief'?2:1);
    case 'shop': {
      const leg=legOfSp(sp);
      return names('souv', isClient() ? SOUVENIRS.filter(s=>s[0]===leg).map(s=>s[2]) : next('souv.'+leg,3).map(c=>c.name));
    }
    case 'inn': {
      const open=state.meal.lvl===sp.prog && state.meal.by[i];
      const meals=open ? open.map(c=>c.name) : isClient() ? MEALS.filter(m=>m[0]===sp.name).map(m=>m[1]) : next('meal.'+sp.name,state.players.length+1).map(c=>c.name);
      return [...(p.char==='courier' && i!==LAST ? meet(1) : []),...names('meal',meals)];
    }
  }
  return [];   // 風景長卷開局就在旅人卡上，打工換宿沒有卡
}
// 這位旅人常翻到的卡：自己的特性、下一位怪人、自己的事件，還有和同局旅人的互動
function cardsOf(p){
  const ch=p.char, here=state.players.map(q=>q.char);
  return [
    ...Object.keys(ABIL).filter(k=>ABIL[k].ch===ch).map(k=>({t:'abil',k})),
    ...(state.decks.weird||[]).slice(-1).map(c=>({t:'weird',k:c.k})),
    ...CHAR_EVENTS.filter(e=>e.ch===ch && !hasEv(p,e.id)).map(e=>({t:'ev',id:e.id,ch})),
    ...PAIR_EVENTS.filter(e=>[e.a,e.b].includes(ch) && [e.a,e.b].every(c=>here.includes(c))).map(e=>({t:'ev',id:e.id,ch})),
    ...RELS.filter(r=>r.a===ch).flatMap(r=>r.to.filter(b=>here.includes(b)).map(b=>({t:'rel',id:r.id,a:ch,b})))
  ];
}
const preloadStop = (p,i) => preloadCards(p,()=>cardsAt(p,i),true);
// 輪到自己時還不知道會走去哪，能停的地點都先抓
const preloadTurn = p => preloadCards(p,()=>[...(isMine(p) ? legalMoves(p).flatMap(i=>cardsAt(p,i)) : []),...cardsOf(p)]);
// 封面出來後先抓旅人立繪和三幅風景長卷，選角和開場不用等。不等 load 事件，因為它會被網頁字型拖住
window.addEventListener('DOMContentLoaded',()=>document.querySelector('.frontispiece').decode().catch(()=>{}).then(()=>
  setTimeout(preloadCards,1200,{},()=>[...CHARS.map(c=>({t:'char',id:c.id})),...PANO_KEYS.map(pt=>({t:'pano',pt,i:0}))])));

function randomAvatar(){
  return '<img class="random-avatar" src="art/people/random.webp" alt="">';
}

// 依角色翻閱。切換旅人時只載入該角色的故事，不會改變這局的收藏。
function storyAlbumTitle(){
  return {zh:'角色故事圖鑑',en:'Traveler Tales',ja:'旅人の物語図鑑',th:'บันทึกนักเดินทาง'}[LANG];
}
function openStoryAlbum(ch,fromRules=false,chapter='story'){
  const titles={zh:'個人故事',en:'Stories',ja:'物語',th:'เรื่องราว'};
  if(chapter!=='enc' && chapter!=='weird') chapter='story';
  const sh=openModal(`<div class="folio-head story-head">
    <h2>${storyAlbumTitle()}</h2><span class="folio-brand">TAIWANDŌ</span>
    <button type="button" class="folio-close" aria-label="關閉">×</button>
  </div>
  <div class="story-nav">
    <button type="button" class="story-prev">‹</button>
    <select aria-label="角色">${CHARS.map(c=>`<option value="${c.id}">${c.name} ・ ${c.title}</option>`).join('')}</select>
    <button type="button" class="story-next">›</button>
  </div>
  <div class="story-tabs">
    <button type="button" data-chapter="story">${titles[LANG]}</button>
    <button type="button" data-chapter="enc">偶遇</button>
    <button type="button" data-chapter="weird">怪人出沒</button>
  </div>
  <div class="cardrow sm scene-grid story-grid" aria-live="polite"></div>`,true);
  const select=sh.querySelector('select'), grid=sh.querySelector('.story-grid');
  const prev=sh.querySelector('.story-prev'), next=sh.querySelector('.story-next');
  const tabs=sh.querySelectorAll('[data-chapter]');
  const neighbor=step=>CHARS[(select.selectedIndex+step+CHARS.length)%CHARS.length];
  function show(id){
    const c=CHAR[id];
    select.value=id;
    prev.setAttribute('aria-label',tr(neighbor(-1).name));
    next.setAttribute('aria-label',tr(neighbor(1).name));
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.chapter===chapter)));
    const guests=chapter==='enc'?ENC:chapter==='weird'?WEIRD:null;
    const cards=guests ? Object.keys(guests).map(k=>meetingCardHTML(k,{ch:id})) : [
      ...CHAR_EVENTS.filter(e=>e.ch===id).map(e=>evCardHTML(e.id)),
      ...clashesOf(id).map(e=>clashCardHTML(e.id)),
      ...Object.keys(ABIL).filter(k=>ABIL[k].ch===id).map(k=>abilCardHTML(k)),
      ...affsOfChar(id).map(e=>affCardHTML(e.id))
    ];
    grid.innerHTML=lazyArt(`<div class="story-traveler">${portraitSVG(id)}<strong>${c.name}</strong><span>${c.title}</span></div>${cards.join('')}`);
    bindScenes(sh);
    sh.scrollTop=0;
    watchArt(sh);
  }
  tabs.forEach(tab=>tab.onclick=()=>{ chapter=tab.dataset.chapter; show(select.value); });
  select.onchange=()=>show(select.value);
  prev.onclick=()=>show(neighbor(-1).id);
  next.onclick=()=>show(neighbor(1).id);
  const close=sh.querySelector('.folio-close');
  close.onclick=fromRules?showRules:closeModal;
  show(ch);
  if(fromRules) close.focus({preventScroll:true});
}
