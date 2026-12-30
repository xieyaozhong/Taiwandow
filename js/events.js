'use strict';
/* 台灣道 — 角色專屬事件卡（分數卡／扣分卡）與偶遇選擇題 */

/* =================== 角色專屬事件 =================== */
// 每位角色至少一好一壞；每張卡一局只會拿到一次。cond(p, ctx) 在每次停下、做完地點動作後檢查。
const FISH_PORT = /漁港|漁市|南方澳|旗津/;
const ATAYAL_HOME = ['烏來','拉拉山','泰安','雪霸','南澳農場'];
const isMidInn = sp => sp.type==='inn' && sp.i!==LAST;
const CHAR_EVENTS = [
  {id:'photo_g',   ch:'photo',   pts:4,  icon:'cup', title:'攝影首獎',   text:'收齊的風景照拿下攝影比賽首獎。',         when:'第一次收齊一整幅風景', cond:(p,c)=>c.panoDone},
  {id:'photo_b',   ch:'photo',   pts:-3, icon:'sea', title:'相機泡水',   text:'在海邊拍浪花，一個大浪打上來……',         when:'停在海景時（30%）', cond:(p,c)=>c.sp.type==='sea', chance:.3},
  {id:'courier_g', ch:'courier', pts:3,  icon:'star', title:'五星好評',   text:'第一個衝進夜市，客人給了五星好評。',     when:'第一個抵達中途夜市', cond:(p,c)=>isMidInn(c.sp) && c.innFirst},
  {id:'courier_b', ch:'courier', pts:-2, icon:'alarm', title:'超時客訴',   text:'最後一個到夜市，訂單超時被客訴。',       when:'最後一個抵達中途夜市', cond:(p,c)=>isMidInn(c.sp) && c.innLast},
  {id:'foodie_g',  ch:'foodie',  pts:4,  icon:'rise', title:'百萬點閱',   text:'夜市美食開箱影片衝破百萬點閱。',         when:'吃到第 3 道小吃', cond:p=>p.meals.length>=3},
  {id:'foodie_b',  ch:'foodie',  pts:-3, icon:'phone', title:'業配翻車',   text:'網友抓包「其實是業配」，留言區炎上。',   when:'點 3 元小吃時（40%）', cond:(p,c)=>c.mealCost===3, chance:.4},
  {id:'chief_g',   ch:'chief',   pts:3,  icon:'ribbon', title:'剪綵致詞',   text:'廟方剛好在辦活動，請里長伯上台剪綵。',   when:'停在廟宇時（60%）', cond:(p,c)=>c.sp.type==='temple', chance:.6},
  {id:'chief_b',   ch:'chief',   pts:-2, icon:'horn', title:'選民陳情',   text:'路上被選民攔下來陳情，耽誤了一整個下午。', when:'停在偶遇時（35%）', cond:(p,c)=>c.sp.type==='meet', chance:.35},
  {id:'grandpa_g', ch:'grandpa', pts:3,  icon:'spring', title:'養生有成',   text:'泡了幾次溫泉，腰不痠、腿也不痛了。',     when:'泡第 2 次溫泉', cond:p=>p.springs>=2},
  {id:'grandpa_b', ch:'grandpa', pts:-2, icon:'patch', title:'閃到腰',     text:'一口氣走太遠，閃到腰了。',               when:'一次走 5 格以上', cond:(p,c)=>c.steps>=5},
  {id:'hipster_g', ch:'hipster', pts:3,  icon:'book', title:'選物挖寶',   text:'在老街挖到一整袋好物，寫成一篇長文。',   when:'在老街一次買 2 件以上', cond:(p,c)=>c.bought>=2},
  {id:'hipster_b', ch:'hipster', pts:-2, icon:'purse', title:'窮文青',     text:'到夜市才發現錢包空空，只能看別人吃。',   when:'抵達夜市時身上 0 元', cond:(p,c)=>c.sp.type==='inn' && c.innCoins===0},
  {id:'devotee_g', ch:'devotee', pts:3,  icon:'lotus', title:'功德圓滿',   text:'一路添的香油錢，終於圓滿了心願。',       when:'香油錢累計 6 元', cond:p=>p.temple>=6},
  {id:'devotee_b', ch:'devotee', pts:-2, icon:'blocks', title:'心神不寧',   text:'擲了半天都沒有聖筊，心裡七上八下。',     when:'擲筊沒擲出聖筊時（50%）', cond:(p,c)=>c.noHoly, chance:.5},
  {id:'busker_g',  ch:'busker',  pts:3,  icon:'guitar', title:'圍觀打賞',   text:'剛好有旅人經過，圍成一圈聽你唱歌。',     when:'停在老街或偶遇，旁邊有其他旅人', cond:(p,c)=>(c.sp.type==='shop'||c.sp.type==='meet') && c.near>0},
  {id:'busker_b',  ch:'busker',  pts:-2, icon:'police', title:'被勸離',     text:'沒申請街頭藝人證，被警察請走了。',       when:'停在老街時（30%）', cond:(p,c)=>c.sp.type==='shop', chance:.3},
  {id:'tycoon_g',  ch:'tycoon',  pts:3,  icon:'rise', title:'投資獲利',   text:'股票剛好漲停，心情大好。',               when:'身上有 7 元以上', cond:p=>p.coins>=7},
  {id:'tycoon_b',  ch:'tycoon',  pts:-2, icon:'phone', title:'被詐騙',     text:'接到「猜猜我是誰」的電話，匯了一筆錢……', when:'停在偶遇時（25%）', cond:(p,c)=>c.sp.type==='meet', chance:.25},
  {id:'student_g', ch:'student', pts:3,  icon:'heart', title:'愛上台灣',   text:'吃了兩座夜市，決定畢業後要留在台灣。',   when:'吃到第 2 道小吃', cond:p=>p.meals.length>=2},
  {id:'student_b', ch:'student', pts:-2, icon:'compass', title:'走錯路',     text:'看不懂路牌，在岔路繞了好大一圈。',       when:'停在岔路上時（30%）', cond:(p,c)=>!!c.sp.br, chance:.3},
  {id:'cat_g',     ch:'cat',     pts:3,  icon:'fish', title:'漁港吃到魚', text:'漁港阿伯丟了一條小魚給你。',             when:'停在漁港', cond:(p,c)=>FISH_PORT.test(c.sp.name)},
  {id:'cat_b',     ch:'cat',     pts:-2, icon:'spring', title:'被抓去洗澡', text:'在溫泉被抓去洗澡，氣了一整天。',         when:'停在溫泉時（50%）', cond:(p,c)=>c.sp.type==='spring', chance:.5},
  {id:'punk_g',    ch:'punk',    pts:3,  icon:'blocks', title:'神明認證',   text:'第一次擲出聖筊，覺得神明在挺自己。',     when:'在廟宇擲出聖筊', cond:(p,c)=>c.holy},
  {id:'punk_b',    ch:'punk',    pts:-2, icon:'scooter', title:'改裝車拋錨', text:'改裝機車半路熄火，只好牽著走。',         when:'一次走 4 格以上（35%）', cond:(p,c)=>c.steps>=4, chance:.35},
  {id:'cyclist_g', ch:'cyclist', pts:3,  icon:'map', title:'秘境騎士',   text:'騎完一段沒人走的路，抵達夜市。',         when:'在沒開放的路線上抵達夜市', cond:(p,c)=>c.sp.type==='inn' && state.closed.includes(c.sp.i)},
  {id:'cyclist_b', ch:'cyclist', pts:-2, icon:'wheel', title:'爆胎',       text:'騎太快壓到碎石，輪胎爆了。',             when:'一次走 4 格以上（30%）', cond:(p,c)=>c.steps>=4, chance:.3},
  {id:'migrant_g', ch:'migrant', pts:3,  icon:'wallet', title:'同鄉的幫忙', text:'同鄉介紹了一份工錢不錯的短期工作。',     when:'停在打工換宿時（50%）', cond:(p,c)=>c.sp.type==='farm', chance:.5},
  {id:'migrant_b', ch:'migrant', pts:-3, icon:'torch', title:'遇到臨檢',   text:'夜市突然臨檢，躲了一整個晚上。',         when:'抵達中途夜市時（25%）', cond:(p,c)=>isMidInn(c.sp), chance:.25},
  {id:'atayal_g',  ch:'atayal',  pts:4,  icon:'house', title:'回到部落',   text:'路過泰雅族的部落，族人留你一起吃晚餐。', when:'停在烏來、拉拉山、泰安、雪霸或南澳', cond:(p,c)=>ATAYAL_HOME.some(n=>c.sp.name.startsWith(n))},
  {id:'atayal_b',  ch:'atayal',  pts:-2, icon:'cloud', title:'颱風坍方',   text:'颱風過後山路坍方，只好繞遠路。',         when:'停在山景時（25%）', cond:(p,c)=>c.sp.type==='mt', chance:.25},
];
// 在路上遇到特定角色（停在同一格或隔壁格）時觸發，兩個人各拿一張
const PAIR_EVENTS = [
  {id:'p_photo_foodie',  a:'photo',   b:'foodie',  icon:'camera', title:'網美合作',   text:'阿光幫阿嬌拍的開箱照，兩個人一起爆紅。', pts:{photo:3, foodie:3}},
  {id:'p_grandpa_student',a:'grandpa',b:'student', icon:'journal', title:'老師教中文', text:'阿公忍不住教莉莉寫毛筆字，兩個人都很開心。', pts:{grandpa:3, student:3}},
  {id:'p_devotee_punk',  a:'devotee', b:'punk',    icon:'shrine', title:'一起扛轎',   text:'師姐找阿至一起去幫忙扛神轎。',           pts:{devotee:2, punk:3}},
  {id:'p_tycoon_chief',  a:'tycoon',  b:'chief',   icon:'envelope', title:'被拉去贊助', text:'里長伯拉著陳董贊助里民旅遊。',           pts:{tycoon:-2, chief:3}},
  {id:'p_cyclist_courier',a:'cyclist',b:'courier', icon:'bike', title:'擦撞',       text:'外送機車和單車在路口擦撞，兩人都摔得不輕。', pts:{cyclist:-2, courier:-2}},
  {id:'p_cat_foodie',    a:'cat',     b:'foodie',  icon:'bento', title:'雞排被叼走', text:'阿嬌才拍完照，雞排就被阿奇叼走了。',     pts:{cat:3, foodie:-2}},
  {id:'p_busker_hipster',a:'busker',  b:'hipster', icon:'note', title:'街角音樂會', text:'阿吉彈琴、小鹿念詩，路人越圍越多。',     pts:{busker:3, hipster:2}},
  {id:'p_devotee_migrant',a:'devotee',b:'migrant', icon:'bento', title:'師姐的便當', text:'師姐多帶了一個便當，硬塞給阿迪。',       pts:{devotee:2, migrant:3}},
  {id:'p_atayal_cyclist',a:'atayal',  b:'cyclist', icon:'pine', title:'帶路走秘境', text:'瓦旦帶阿風騎一段只有族人知道的林道。',   pts:{atayal:2, cyclist:3}},
  {id:'p_cat_grandpa',   a:'cat',     b:'grandpa', icon:'sun', title:'陪阿公曬太陽', text:'阿奇跳上阿公的腿，兩個一起打瞌睡。',   pts:{cat:2, grandpa:2}},
];
const EV_BY_ID = Object.fromEntries([...CHAR_EVENTS, ...PAIR_EVENTS.map(e=>({...e, pair:true}))].map(e=>[e.id,e]));
const evPts = (id, ch) => { const E=EV_BY_ID[id]; return E.pair ? E.pts[ch] : E.pts; };

// 同一個卡框用在翻牌、圖鑑和收藏。畫中不嵌字，遊戲負責語言和結算資料。
function sceneCardHTML({key, kind, color, label, badge, title, cast, story, group='scene', marker='', index}){
  return `<div class="tcard scene ${group==='story'?'story ':''}${kind}"${Number.isInteger(index)?` data-i="${index}"`:''} style="--c:${color}">
    <div class="tc-band"><span>${label}</span>${badge}</div>
    <div class="tc-art"><svg class="print" aria-hidden="true" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${printImage(group,key,100,100)}</svg>${marker}</div>
    <div class="tc-name">${title}</div><div class="scene-cast">${cast}</div>
    <div class="tc-text">${story}</div></div>`;
}
function storyCardHTML(key, entry, frame){
  const actor=CHAR[entry.ch].name;
  const cast=entry.ani ? `<span>${actor}</span>${uiArt(frame.animalIcon)}<span>${ANIMALS[entry.ani].name}</span>` : actor;
  return sceneCardHTML({group:'story',key,title:entry.title,story:entry.text,cast,...frame});
}
function pairCardHTML(E){
  const cast=[E.a,E.b].map(ch=>{
    const n=E.pts[ch];
    return `<span>${CHAR[ch].name} <b class="${n<0?'loss':'gain'}">${n>0?'+':''}${n}</b></span>`;
  }).join('');
  return sceneCardHTML({key:E.id,kind:'ev',color:'#387769',label:'雙人事件',badge:uiArt(E.icon),title:E.title,cast,story:E.text});
}
function evCardHTML(id, o={}){
  const E=EV_BY_ID[id]; if(!E) return '';
  if(E.pair) return pairCardHTML(E);
  const good=E.pts>0;
  return storyCardHTML(E.id,E,{
    kind:`ev ${good?'good':'bad'} ${o.cls||''}`,color:good?'#4f8a5c':'#9a4a44',
    label:good?'專屬分數卡':'扣分卡',badge:`<span class="coin pts">${good?'+':''}${E.pts}</span>`
  });
}

/* ---------- 觸發 ---------- */
let EVCTX = null;   // 這一步的情境（由各地點動作填入）
const hasEv = (p,id) => (p.evs||[]).includes(id);
function nearCount(p){
  if(BOARD[p.pos].type==='inn') return 0;
  const b=BOARD[p.pos];
  return state.players.filter(q=>q!==p && q.pos<LAST && BOARD[q.pos].type!=='inn' && (q.pos===p.pos || b.next.includes(q.pos) || b.prev.includes(q.pos))).length;
}
function giveEv(p, id){
  const pts=evPts(id, p.char);
  p.evs=p.evs||[]; p.evs.push(id); addPts(p,'event',pts);
  floatText(p, (pts>0?'+':'')+pts, pts>0?'#4f8a5c':'#9a4a44');
  return pts;
}
async function checkEvents(p, ctx){
  if(!state || state.over || !ctx) return;
  ctx.near = nearCount(p);
  for(const E of CHAR_EVENTS){
    if(E.ch!==p.char || hasEv(p,E.id)) continue;
    let ok=false; try{ ok=!!E.cond(p,ctx); }catch(e){ ok=false; }
    if(!ok || (E.chance!=null && Math.random()>=E.chance)) continue;
    if(E.pts<0 && kfReady(p)){ const m=kfUse(p, L`躲開了扣分卡「${E.title}」`); await reveal(p, [m], L`${pn(p)} 閃開了「${E.title}」`, L`${E.text}——還好一個閃身躲開了`); continue; }
    const pts=giveEv(p, E.id);
    addLog(p, L`${pn(p)} 觸發${pts>0?'專屬分數卡':'扣分卡'}「<b>${E.title}</b>」：${E.text}<b>${pts>0?'+':''}${pts} 分</b>`);
    await reveal(p, [{t:'ev', id:E.id, ch:p.char}], `${pn(p)}・${E.title}`, L`${E.when}　${pts>0?'+':''}${pts} 分`);
  }
  if(BOARD[p.pos].type==='inn') return;
  const b=BOARD[p.pos];
  for(const q of state.players){
    if(q===p || q.pos>=LAST || BOARD[q.pos].type==='inn') continue;
    if(!(q.pos===p.pos || b.next.includes(q.pos) || b.prev.includes(q.pos))) continue;
    for(const E of PAIR_EVENTS){
      if(!((E.a===p.char && E.b===q.char) || (E.b===p.char && E.a===q.char))) continue;
      if(hasEv(p,E.id) || hasEv(q,E.id)) continue;
      const a=giveEv(p,E.id), c=giveEv(q,E.id);
      const sg = n => (n>0?'+':'')+n;
      addLog(p, L`${pn(p)} 在路上遇到 ${pn(q)}：「<b>${E.title}</b>」${E.text}（${esc(p.name)} ${sg(a)}、${esc(q.name)} ${sg(c)}）`);
      await reveal(p, [{t:'ev', id:E.id, ch:p.char}, {t:'ev', id:E.id, ch:q.char}], L`${pn(p)} 遇到 ${pn(q)}・${E.title}`, `${esc(p.name)} ${sg(a)}　${esc(q.name)} ${sg(c)}`);
    }
  }
}

/* =================== 偶遇選擇題 =================== */
// eff：coins 錢、pts 分、temple 香油、pano 風景（'any' 任選）、souv 在地伴手禮、tea 茶葉、meal 試吃在地小吃、bless 抽籤（2＝抽兩支選一）
// by：同一個選項，某些角色會得到不同的結果；only：只有這些角色才看得到的選項
const ENC_CHOICES = {
  guide_mt:{q:'要不要跟我走一段秘境步道？', opts:[
    {id:'go',  label:'跟著走', eff:{pano:'mt'}, by:{
      atayal:{eff:{pano:'mt', pts:2}, say:'你們用泰雅語聊開了，他帶你走到更深的獵徑'},
      grandpa:{eff:{pts:1}, say:'阿公走到一半腳軟，坐在路邊看雲'},
      cat:{eff:{pano:'mt', coins:1}, say:'嚮導覺得會帶路的貓太神奇，塞了零錢給你'}}},
    {id:'tip', label:'請他推薦私房景點', eff:{pts:2}},
    {id:'bike',label:'騎單車攻頂', only:['cyclist'], eff:{pano:'mt', pts:1}},
  ]},
  guide_sea:{q:'清晨要不要一起出海看日出？', opts:[
    {id:'go',  label:'跟船出海', eff:{pano:'sea'}, by:{
      grandpa:{eff:{pts:1}, say:'阿公一上船就暈船，吐了一路'},
      cat:{eff:{pano:'sea', pts:2}, say:'阿伯把剛撈到的小魚分給你'},
      photo:{eff:{pano:'sea', pts:1}, say:'拍到海面上的日出，張張都能參賽'}}},
    {id:'net', label:'幫忙補漁網', eff:{coins:2}, by:{migrant:{eff:{coins:3}, say:'手腳俐落，阿伯多給了工錢'}}},
    {id:'live',label:'直播漁港現撈海鮮', only:['foodie'], cost:1, eff:{pts:4}},
  ]},
  guide_field:{q:'稻子剛好抽穗，來田裡走走？', opts:[
    {id:'go',   label:'走田埂看稻浪', eff:{pano:'field'}},
    {id:'plant',label:'幫忙插秧', eff:{coins:2}, by:{
      migrant:{eff:{coins:3}, say:'做得又快又好，大叔多給了工錢'},
      grandpa:{eff:{coins:2, pts:1}, say:'阿公年輕時也種過田，還反過來教大叔'},
      student:{eff:{coins:1, pts:2}, say:'第一次插秧，拍成 vlog 大受好評'}}},
    {id:'zine', label:'把稻田畫進手帳', only:['hipster'], eff:{pano:'field', pts:1}},
  ]},
  grandma:{q:'呷飽未？這帶回去吃啦！', opts:[
    {id:'take', label:'收下阿嬤的心意', eff:{souv:1}},
    {id:'chat', label:'陪阿嬤聊天', eff:{pts:3}, by:{
      student:{eff:{pts:4}, say:'阿嬤教你講了好幾句台語'},
      migrant:{eff:{pts:3, coins:1}, say:'阿嬤說你很像她在外地打拚的孫子，塞了紅包'},
      punk:{eff:{pts:1}, say:'阿嬤一直唸你頭髮染太黃'}}},
    {id:'nap',  label:'在阿嬤腿上睡午覺', only:['cat'], eff:{pts:4}},
  ]},
  boss:{q:'來，一起吃個飯，聊聊生意！', opts:[
    {id:'eat',  label:'陪他吃飯', eff:{coins:3}, by:{
      tycoon:{eff:{coins:5}, say:'同行相談甚歡，順手談成一筆小生意'},
      student:{eff:{coins:2, pts:1}, say:'他問了一堆留學的事，最後幫你付了帳'}}},
    {id:'story',label:'跟他分享旅途見聞', eff:{pts:2}},
    {id:'fund', label:'拉他贊助里民活動', only:['chief'], eff:{coins:1, pts:3}},
  ]},
  keeper:{q:'要不要幫你點一盞光明燈？', opts:[
    {id:'lamp', label:'點一盞光明燈', cost:1, eff:{temple:2}, by:{devotee:{eff:{temple:3}, say:'師姐順便幫全家都點了'}}},
    {id:'sweep',label:'幫忙掃廟埕', eff:{temple:1}},
    {id:'carry',label:'幫忙搬神轎', only:['punk'], eff:{temple:1, pts:2}},
  ]},
  dance:{q:'豐年祭正熱鬧，族人拉你一起跳舞！', opts:[
    {id:'join', label:'牽起手跳下去', eff:{pts:3}, by:{
      atayal:{eff:{pts:4}, say:'你也唱起族語古調，大家都圍了過來'},
      grandpa:{eff:{pts:1}, say:'阿公跳不到兩圈就喘了'},
      busker:{eff:{pts:4, coins:1}, say:'拿出吉他伴奏，全場歡呼'}}},
    {id:'clap', label:'在旁邊拍手', eff:{pts:2}},
    {id:'doc',  label:'幫部落拍紀錄照', only:['photo'], eff:{pts:2, coins:2}},
  ]},
  taxi:{q:'要不要我載你去吃私房小吃？', opts:[
    {id:'ride', label:'上車', cost:1, eff:{meal:1}},
    {id:'talk', label:'聽他講古', eff:{pts:2}, by:{grandpa:{eff:{pts:3}, say:'聊起以前的台灣，兩個人越聊越起勁'}}},
    {id:'write',label:'請他推薦、寫成食記', only:['foodie'], eff:{pts:4}},
  ]},
  fortune:{q:'少年仔，要不要算一卦？', opts:[
    {id:'read', label:'算一卦', cost:1, eff:{bless:1}, by:{
      devotee:{eff:{bless:2}, say:'算命仙看師姐虔誠，讓你多抽一支'},
      punk:{eff:{bless:2}, say:'「你跟神明有緣」，讓你多抽一支'},
      tycoon:{eff:{bless:1, coins:2}, say:'算出大財運，心情好又談成了生意'}}},
    {id:'skip', label:'我不信這個', eff:{coins:1}},
    {id:'palm', label:'請他教你看手相', only:['student'], eff:{pts:3}},
  ]},
  santaizi:{q:'電音響起，三太子拉你一起搖擺！', opts:[
    {id:'dance',label:'跟著跳', eff:{pts:2, coins:1}, by:{
      punk:{eff:{pts:4, coins:1}, say:'陣頭步伐一出，全場尖叫'},
      grandpa:{eff:{pts:1}, say:'阿公跟不上節奏，扭到了腳'}}},
    {id:'film', label:'錄影上傳', eff:{pts:1}, by:{
      photo:{eff:{pts:3}, say:'影片被轉發好幾萬次'},
      foodie:{eff:{pts:3}, say:'影片被轉發好幾萬次'},
      hipster:{eff:{pts:3}, say:'配上文青濾鏡，意外爆紅'}}},
  ]},
  backpacker:{q:'Hi! Any secret spots around here?', opts:[
    {id:'swap', label:'互相交換私房景點', eff:{pano:'any'}},
    {id:'guide',label:'幫他指路', eff:{pts:2}, by:{
      student:{eff:{pts:3, coins:1}, say:'一樣是外國人，聊得特別投機'},
      migrant:{eff:{pts:3}, say:'用英文和家鄉話混著聊，聊得很開心'}}},
    {id:'ride', label:'一起騎一段', only:['cyclist'], eff:{pano:'any', pts:1}},
  ]},
  auntie:{q:'來，這個給你試吃！', opts:[
    {id:'taste',label:'試吃', eff:{meal:1}},
    {id:'help', label:'幫她顧攤', eff:{coins:2}, by:{migrant:{eff:{coins:3}, say:'手腳俐落，阿姨多給了工錢'}}},
    {id:'deliv',label:'幫她外送一趟', only:['courier'], eff:{coins:3, pts:1}},
  ]},
  teafarmer:{q:'剛焙好的新茶，帶一包回去吧？', opts:[
    {id:'take', label:'收下新茶', eff:{tea:1}},
    {id:'pick', label:'幫忙採茶', eff:{coins:2}, by:{
      migrant:{eff:{coins:3}, say:'採得又快又乾淨，阿姨多給了工錢'},
      atayal:{eff:{coins:2, pts:1}, say:'阿姨聽說你是嚮導，請你多講山裡的故事'}}},
    {id:'brew', label:'學泡茶、寫進手帳', only:['hipster'], eff:{tea:1, pts:1}},
  ]},
  mazu:{q:'遶境隊伍經過，要不要一起鑽轎腳？', opts:[
    {id:'crawl',label:'鑽轎腳求平安', eff:{temple:1, bless:1}, by:{
      devotee:{eff:{temple:2, bless:1}, say:'師姐跟著走了一整段'},
      punk:{eff:{temple:1, bless:1, pts:2}, say:'你被拉進陣頭隊伍走了一段'}}},
    {id:'cake', label:'發平安餅給香客', cost:1, eff:{pts:3}},
  ]},
};
function encOptions(p, k){
  const C=ENC_CHOICES[k]; if(!C) return [];
  return C.opts.filter(o=>!o.only || o.only.includes(p.char));
}
const optOf = (k, id) => (ENC_CHOICES[k]||{opts:[]}).opts.find(o=>o.id===id);
function effFor(p, o){ const ov=o.by && o.by[p.char]; return ov ? {cost:o.cost, alt:o.alt, ...ov} : {eff:o.eff, cost:o.cost, alt:o.alt}; }
const optCost = (p, o) => { const f=effFor(p,o); return f.cost||0; };
const choiceName = k => (ENC[k]||WEIRD[k]||{name:''}).name;
function effText(eff){
  const out=[];
  if(eff.pano) out.push(eff.pano==='any' ? '任選一種風景' : L`下一張${PANOS[eff.pano].name}`);
  if(eff.souv) out.push('一件在地伴手禮');
  if(eff.tea) out.push('一件茶葉伴手禮');
  if(eff.meal) out.push('試吃在地小吃');
  if(eff.bless) out.push(eff.bless>1 ? '抽兩支籤選一支' : '抽一支祝福籤');
  if(eff.temple) out.push(L`香油 +${eff.temple}`);
  if(eff.pts) out.push(L`${eff.pts>0?'+':''}${eff.pts} 分`);
  if(eff.coins) out.push(L`${eff.coins>0?'+':''}${eff.coins} 元`);
  return out.join('、');
}
function optHint(p, o){
  const f=effFor(p,o), special = !!(o.by && o.by[p.char]);
  const cost = f.cost ? L`花 ${f.cost} 元：` : '';
  if(special) return L`${cost}<span class="spc">✦ 你的角色會有不一樣的結果</span>`;
  const t = e => effText(e) || '什麼事都沒有';
  if(f.alt && p.char==='volcano'){ const best = aiEffValue(p,f.alt.eff)>aiEffValue(p,f.eff) ? f.alt.eff : f.eff; return L`${cost}<span class="spc">✦ 算得出來：</span>${t(best)}`; }
  return cost + (f.alt ? L`看運氣：${t(f.eff)}，或${t(f.alt.eff)}` : t(f.eff));
}
function aiEffValue(p, eff, sp){
  let v=0;
  v += (eff.coins||0)*(p.coins<3?1.3:.95) + (eff.pts||0) + (eff.temple||0)*1.35;
  if(eff.pano){
    const val=t=>{ const k=p.pano[t]; return k>=PANOS[t].n ? 1 : k+1+((k+1===PANOS[t].n&&state.panoAward[t]==null)?3:0); };
    v += eff.pano==='any' ? Math.max(...PANO_KEYS.map(val)) : val(eff.pano);
  }
  if(eff.souv) v+=2.8;
  if(eff.tea) v+=2.6;
  if(eff.meal) v+= 6*Math.max(.25, 1-p.meals.length*.08);
  if(eff.bless) v+= eff.bless>1 ? 3.6 : 3;
  return v;
}
function aiOptValue(p, o, sp){
  const f=effFor(p,o), v=aiEffValue(p, f.eff, sp);
  const va = f.alt ? aiEffValue(p, f.alt.eff, sp) : v;
  return (f.alt ? (p.char==='volcano' ? Math.max(v,va) : (1-f.alt.p)*v + f.alt.p*va) : v) - (f.cost||0)*1.05;
}
function aiEncChoice(p, k, ids, sp){
  let best=ids[0], bv=-1e9;
  for(const id of ids){ const o=optOf(k,id); if(!o || optCost(p,o)>p.coins) continue;
    const v=aiOptValue(p,o,sp) + Math.random()*.6; if(v>bv){bv=v;best=id;} }
  return best;
}
function aiEncCardValue(p, k){ const os=encOptions(p,k).filter(o=>optCost(p,o)<=p.coins); return os.length ? Math.max(...os.map(o=>aiOptValue(p,o))) : 0; }

async function applyEncChoice(p, k, id, sp){
  const o=optOf(k,id), res={text:'', cards:[], strip:null, bless:0};
  if(!o) return res;
  const f=effFor(p,o), parts=[], cat = WEIRD[k] ? 'weird' : 'meet';
  let {eff, say} = f;
  if(f.alt){
    if(p.char==='volcano'){ if(aiEffValue(p,f.alt.eff,sp)>aiEffValue(p,f.eff,sp)){ eff=f.alt.eff; say=f.alt.say; } res.cards.push(abilMark(p,'volcano_genius')); }
    else if(Math.random()<f.alt.p){ eff=f.alt.eff; say=f.alt.say; }
  }
  if(((eff.pts||0)<0 || (eff.coins||0)<0) && kfReady(p)){
    res.cards.push(kfUse(p, L`躲開了${choiceName(k)}的壞結果`));
    eff={...eff}; if(eff.pts<0) delete eff.pts; if(eff.coins<0) delete eff.coins;
    say=(say||'')+'——熊師傅一個閃身，壞事全躲開了';
  }
  const cost=Math.min(f.cost||0, p.coins);
  if(cost){ p.coins-=cost; parts.push(L`花 ${cost} 元`); }
  if(eff.coins){ const n = eff.coins<0 ? -Math.min(-eff.coins, p.coins) : eff.coins; if(n){ p.coins+=n; parts.push(L`${n>0?'+':''}${n} 元`); } }
  if(eff.pts){ addPts(p,cat,eff.pts); parts.push(L`${eff.pts>0?'+':''}${eff.pts} 分`); }
  if(eff.temple){ p.temple+=eff.temple; addPts(p,'temple',eff.temple); parts.push(L`香油 +${eff.temple}（+${eff.temple} 分）`); }
  if(eff.pano){
    let t=eff.pano;
    if(t==='any' || p.pano[t]>=PANOS[t].n){
      const open=PANO_KEYS.filter(x=>p.pano[x]<PANOS[x].n);
      if(!open.length){ p.coins+=2; parts.push('風景都收齊了，改拿 2 元'); t=null; }
      else { t = await decide(p, 'pano', {title:L`${choiceName(k)}：選一種風景`}, ()=>aiPickPano(p)); if(!PANO_KEYS.includes(t)||p.pano[t]>=PANOS[t].n) t=aiPickPano(p); }
    }
    if(t){ const g=gainPano(p,t); parts.push(L`${PANOS[t].name}（${p.pano[t]}/${PANOS[t].n}）+${g.pts} 分${g.award?L`，首位收齊 +${g.award}`:''}`); res.cards.push({t:'pano', pt:t, i:g.idx}); res.strip={t, have:p.pano[t]}; }
  }
  if(eff.souv){
    const c=drawLocal('souv', legOfSp(sp), 1)[0];
    if(c){ const pts=addSouvenir(p,c); parts.push(L`收到${fromOf(c)}${c.name} +${pts} 分`); res.cards.push({t:'souv', name:c.name}); } else { p.coins+=1; parts.push('伴手禮沒了，改拿 1 元'); }
  }
  if(eff.tea){
    const leg=legOfSp(sp), keys=['souv.'+leg, 'souv.*', ...Object.keys(state.decks).filter(x=>x.startsWith('souv.'))];
    let c=null;
    for(const key of keys){ for(const src of ['decks','disc']){ const arr=state[src][key]||[], j=arr.findIndex(x=>x.cat==='tea'); if(j>=0){ c=arr.splice(j,1)[0]; break; } } if(c) break; }
    if(c){ const pts=addSouvenir(p,c); parts.push(L`收到${fromOf(c)}${c.name} +${pts} 分`); res.cards.push({t:'souv', name:c.name}); } else { p.coins+=1; parts.push('茶葉沒了，改拿 1 元'); }
  }
  if(eff.meal){
    const m=drawLocal('meal', marketOf(sp), 1)[0];
    if(m && !hasEaten(p,m)){ p.meals.push(m); addPts(p,'meal',6); discard('meal',m); parts.push(L`吃到${fromOf(m)}${m.name} +6 分`); res.cards.push({t:'meal', name:m.name, price:0}); }
    else if(p.char==='foodie'){ discard('meal',m); addPts(p,'meet',2); parts.push(L`${m?m.name+'吃過了，':''}改寫成食記 +2 分`); }
    else { discard('meal',m); p.coins+=1; parts.push(L`${m?m.name+'吃過了，':''}改拿 1 元`); }
  }
  if(eff.bless){ res.bless=eff.bless; parts.push(eff.bless>1?'抽兩支籤選一支':'抽一支祝福籤'); }
  res.text = L`選擇「${o.label}」${say?`——${say}`:''}${parts.length?'：'+parts.join('、'):''}`;
  return res;
}

function askEncChoice(p, k, ids, sp){
  return new Promise(res=>{
    const C=ENC_CHOICES[k], W=WEIRD[k], opts=ids.map(id=>optOf(k,id)).filter(Boolean), q=typeof C.q==='function'?C.q(p):C.q;
    const sh=openModal(`<h2>${uiArt('meet')} ${esc(sp.full)}・${W?'怪人出沒':'偶遇'}</h2>
      <div class="encq">${meetingCardHTML(k,{ch:p.char})}<div class="encq-r"><p class="encq-say"><b>${choiceName(k)}</b>：「${q}」</p>
      <div class="encopts">${opts.map(o=>{ const dis=optCost(p,o)>p.coins;
        return `<button class="encopt ${o.only?'only':''}" data-id="${o.id}" ${dis?'disabled':''}>${o.only?L`<span class="tag">${CHAR[p.char].title}專屬</span>`:''}<b>${esc(o.label)}</b><small>${dis?'錢不夠':optHint(p,o)}</small></button>`; }).join('')}</div></div></div>`);
    sh.querySelectorAll('.encopt').forEach(b=>b.onclick=()=>{ if(b.disabled) return; closeModal(); res(b.dataset.id); });
  });
}

/* 偶遇與怪人依旅人選畫。問題與揭曉使用同一幅，選擇結果由原本的規則結算。 */
function meetingCardHTML(k, o={}){
  if(typeof k!=='string' || !Object.hasOwn(ENC_CHOICES,k)) return '';
  const isWeird=Object.hasOwn(WEIRD,k), npc=isWeird?WEIRD[k]:ENC[k];
  const actor=CHARS.find(c=>c.id===o.ch);
  const label=isWeird?'怪人出沒':'偶遇', color=isWeird?'#805e84':TYPES.meet.color;
  const kind=(isWeird?'weird':'enc')+' '+(o.cls||'');
  const q=ENC_CHOICES[k].q;
  const story=typeof q==='function' && !actor ? npc.blurb : `「${typeof q==='function'?q({char:actor.id}):q}」`;
  // 舊版連線與單獨檢視人物時，沒有旅人資料才用原本的單人立繪。
  if(!actor) return `<div class="tcard ${kind}" style="--c:${color}">
    <div class="tc-band"><span>${label}</span></div>
    <div class="tc-art">${portraitSVG(k)}</div><div class="tc-name">${npc.name}</div>
    <div class="tc-text">${story}</div></div>`;
  return sceneCardHTML({
    group:'encounter',key:k+'-'+actor.id,kind:'meeting '+kind,color,label,index:o.i,
    badge:avatarHTML(actor.id,PEOPLE[actor.id].color,20),title:npc.name,cast:actor.name,story
  });
}
encCardHTML = meetingCardHTML;

/* =================== 角色特性卡（觸發能力時翻出，不計分） =================== */
const coinFig = (x,y,r=4.2,t='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2c14e" stroke="#c99a1e" stroke-width=".7"/><circle cx="${x}" cy="${y}" r="${r*.68}" fill="none" stroke="#e0ab2a" stroke-width=".5"/>${t?`<text x="${x}" y="${y+r*.42}" text-anchor="middle" font-size="${r*1.15}" font-weight="900" fill="#9a6a10">${t}</text>`:''}`;
const sparkle = (x,y,s=1,c='#f2c14e') => `<path d="M${x} ${y-4*s}l${s} ${3*s}l${3*s} ${s}l${-3*s} ${s}l${-s} ${3*s}l${-s} ${-3*s}l${-3*s} ${-s}l${3*s} ${-s}z" fill="${c}"/>`;
const ABIL = {
  photo_pano: {ch:'photo', title:'整理相簿', text:'在夜市把一路拍的照片整理成冊。'},
  courier_meet: {ch:'courier', title:'順路接單', text:'送餐途中又遇到一位有趣的人。'},
  foodie_disc: {ch:'foodie', title:'部落客價', text:'老闆認出你是美食部落客，算便宜一點。'},
  chief_two: {ch:'chief', title:'人面很廣', text:'走到哪都有人跟里長伯打招呼，兩位都認識。'},
  grandpa_spring: {ch:'grandpa', title:'泡湯行家', text:'老人家最懂泡湯，泡得特別舒服。'},
  hipster_free: {ch:'hipster', title:'買二送一', text:'跟老闆聊得投緣，最便宜的那件送你。'},
  devotee_extra: {ch:'devotee', title:'公庫加捐', text:'師姐的功德會，替你多捐一份香油錢。'},
  busker_tip: {ch:'busker', title:'街頭打賞', text:'聊著聊著彈了一首，對方丟了零錢。'},
  tycoon_deal: {ch:'tycoon', title:'老客戶價', text:'台商的老朋友價，其中一件只要 1 元。'},
  student_free: {ch:'student', title:'攤販請客', text:'攤販說「外國朋友，這道請你吃！」'},
  cat_squeeze: {ch:'cat', title:'貓咪鑽縫', text:'有人的地方，貓也鑽得進去。'},
  punk_bless: {ch:'punk', title:'陣頭少年', text:'跟神明特別有緣，籤筒裡抽兩支選一支。'},
  cyclist_ride: {ch:'cyclist', title:'騎進秘境', text:'路障擋不住單車，騎進沒開放的路線。'},
  cyclist_save: {ch:'cyclist', title:'省下車資', text:'一路騎來沒花車錢，多了 2 元。'},
  migrant_refused: {ch:'migrant', title:'沒有身分', text:'被要求出示證件，只好默默離開。'},
  migrant_dash: {ch:'migrant', title:'拚一點', text:'不等別人，馬上再走一段。'},
  atayal_help: {ch:'atayal', title:'山裡的族人', text:'部落的朋友伸出援手。'},
  atayal_omen: {ch:'atayal', title:'鳥占', text:'出發前，聽繡眼畫眉（sisil）的叫聲。'},
};
function abilCardHTML(k,o={}){
  const A=ABIL[k]; if(!A || !CHAR[A.ch]) return '';
  const color=PEOPLE[A.ch].color;
  return storyCardHTML(k,A,{
    kind:`abil ${o.cls||''}`,color,label:'角色特性',
    badge:`<span class="ab-emo">${avatarHTML(A.ch,color,20)}</span>`,
    marker:o.n>1?`<span class="ab-n">×${Number(o.n)}</span>`:''
  });
}
function abilMark(p, k){ p.abil=p.abil||{}; p.abil[k]=(p.abil[k]||0)+1; return {t:'abil', k}; }
async function showAbil(p, k, sub){
  const s=abilMark(p,k);
  await reveal(p, [s], L`${pn(p)}・${CHAR[p.char].title}的特性`, sub||ABIL[k].text, null, p.abil[k]===1 ? 2200 : 1300);
}

/* =================== 喜歡／討厭的角色 =================== */
// 在路上遇到（同一格或隔壁格）時有一半機會發生；同一組每段路最多一次。
// eff：pay 由喜歡的人出錢給對方（有多少出多少）、aPts/bPts 分數、aCoins/bCoins 金錢（扣到 0 為止）
const YOUNG_WOMEN = ['foodie','hipster','student'];
const RELS = [
  {id:'photo_cat',      a:'photo',   to:['cat'],      like:true,  label:'旅行貓',   title:'貓咪寫真',   say:'阿光追著{b}拍了一整卷寫真', eff:{aPts:2}},
  {id:'photo_cyc',      a:'photo',   to:['cyclist'],  like:false, label:'單車環島客', title:'衝進畫面', say:'{b}突然騎進鏡頭，照片全糊了', eff:{aPts:-1}},
  {id:'courier_foodie', a:'courier', to:['foodie'],   like:true,  label:'美食部落客', title:'頭號粉絲', say:'小胖是{b}的粉絲，幫她排隊買了一份小吃', eff:{pay:1, bPts:1}},
  {id:'courier_cat',    a:'courier', to:['cat'],      like:false, label:'旅行貓',   title:'偷吃訂單',   say:'{b}跳上機車偷吃訂單，小胖只好賠錢', eff:{aCoins:-1, bPts:1}},
  {id:'foodie_busker',  a:'foodie',  to:['busker'],   like:true,  label:'街頭藝人', title:'幫拍影片',   say:'阿嬌幫{b}拍表演影片，順便打賞', eff:{aPts:1, bCoins:1}},
  {id:'foodie_punk',    a:'foodie',  to:['punk'],     like:false, label:'8+9',      title:'被搭訕好煩', say:'{b}一直來搭訕，阿嬌翻了個白眼走掉', eff:{bPts:-1}},
  {id:'chief_devotee',  a:'chief',   to:['devotee'],  like:true,  label:'師姐',     title:'地方好夥伴', say:'里長伯和{b}一起討論下個月的進香', eff:{aPts:1, bPts:1}},
  {id:'chief_punk',     a:'chief',   to:['punk'],     like:false, label:'8+9',      title:'唸他太吵',   say:'里長伯嫌{b}的改裝車太吵，罰他去掃廟埕', eff:{bCoins:-1}},
  {id:'grandpa_student',a:'grandpa', to:['student'],  like:true,  label:'交換學生', title:'好為人師',   say:'阿公忍不住幫{b}上了一堂台灣史', eff:{aPts:1, bPts:1}},
  {id:'grandpa_courier',a:'grandpa', to:['courier'],  like:false, label:'外送員',   title:'騎太快了',   say:'{b}的機車從旁邊呼嘯而過，阿公嚇了一跳', eff:{aPts:-1}},
  {id:'hipster_busker', a:'hipster', to:['busker'],   like:true,  label:'街頭藝人', title:'買獨立專輯', say:'小鹿跟{b}買了一張手工專輯', eff:{pay:1, aPts:1}},
  {id:'hipster_tycoon', a:'hipster', to:['tycoon'],   like:false, label:'台商',     title:'受不了炫富', say:'{b}一直炫耀名錶，小鹿聽得好累', eff:{aPts:-1}},
  {id:'devotee_migrant',a:'devotee', to:['migrant'],  like:true,  label:'逃逸移工', title:'當自己孩子', say:'慈心把{b}當自己孩子，塞了零用錢給他', eff:{pay:2}},
  {id:'devotee_women',  a:'devotee', to:YOUNG_WOMEN,  like:false, label:'其他女生', title:'師姐的刁難', say:'慈心嫌{b}拜拜不懂規矩，硬要她多添香油錢', eff:{aPts:1, bCoins:-1}},
  {id:'busker_hipster', a:'busker',  to:['hipster'],  like:true,  label:'文青',     title:'遇到知音',   say:'阿吉唱了一首新歌，{b}聽得好感動', eff:{aPts:1, bPts:1}},
  {id:'busker_chief',   a:'busker',  to:['chief'],    like:false, label:'里長',     title:'又被趕了',   say:'{b}說這裡不能表演，阿吉只好收攤', eff:{aCoins:-1}},
  {id:'tycoon_foodie',  a:'tycoon',  to:['foodie'],   like:true,  label:'美食部落客', title:'找她業配', say:'陳董找{b}幫公司的鳳梨酥業配', eff:{pay:2, aPts:1}},
  {id:'tycoon_punk',    a:'tycoon',  to:['punk'],     like:false, label:'8+9',      title:'怕他刮車',   say:'陳董怕{b}刮到他的名車，繞了好遠的路', eff:{aPts:-1}},
  {id:'student_cat',    a:'student', to:['cat'],      like:true,  label:'旅行貓',   title:'好可愛！',   say:'莉莉抱著{b}拍了一堆照片', eff:{aPts:1, bPts:1}},
  {id:'student_tycoon', a:'student', to:['tycoon'],   like:false, label:'台商',     title:'一直被推銷', say:'{b}一直推銷投資，莉莉聽得頭好痛', eff:{aPts:-1}},
  {id:'cat_grandpa',    a:'cat',     to:['grandpa'],  like:true,  label:'退休老師', title:'腿上午睡',   say:'阿奇跳上{b}的腿，睡了一個好覺', eff:{aPts:1, bPts:1}},
  {id:'cat_cyclist',    a:'cat',     to:['cyclist'],  like:false, label:'單車環島客', title:'鈴聲嚇人', say:'{b}的車鈴一響，阿奇嚇得炸毛', eff:{aPts:-1}},
  {id:'punk_girls',     a:'punk',    to:YOUNG_WOMEN,  like:true,  label:'年輕女生', title:'耍帥請客',   say:'阿至想在{b}面前耍帥，請她喝了一杯珍奶', eff:{pay:2, aPts:1}},
  {id:'punk_chief',     a:'punk',    to:['chief'],    like:false, label:'里長',     title:'嗆里長',     say:'阿至嫌{b}愛管閒事，當街嗆了回去', eff:{bPts:-1}},
  {id:'cyc_atayal',     a:'cyclist', to:['atayal'],   like:true,  label:'泰雅族嚮導', title:'聊山',     say:'阿風和{b}聊起哪條林道最美', eff:{aPts:1, bPts:1}},
  {id:'cyc_courier',    a:'cyclist', to:['courier'],  like:false, label:'外送員',   title:'機車逼車',   say:'{b}的機車一直逼車，阿風只好下來牽車', eff:{aPts:-1}},
  {id:'migrant_devotee',a:'migrant', to:['devotee'],  like:true,  label:'師姐',     title:'謝謝師姐',   say:'阿迪幫{b}提重物，師姐笑得好開心', eff:{aPts:1, bPts:1}},
  {id:'migrant_chief',  a:'migrant', to:['chief'],    like:false, label:'里長',     title:'怕被通報',   say:'看到{b}在巡里，阿迪只好繞路', eff:{aPts:-1}},
  {id:'atayal_student', a:'atayal',  to:['student'],  like:true,  label:'交換學生', title:'教泰雅語',   say:'瓦旦教{b}說「Lokah su?」（你好嗎）', eff:{aPts:1, bPts:1}},
  {id:'atayal_tycoon',  a:'atayal',  to:['tycoon'],   like:false, label:'台商',     title:'不准亂開發', say:'{b}想在部落旁邊蓋飯店，被瓦旦和族人擋下', eff:{bPts:-1}},
];
const REL_BY_ID = Object.fromEntries(RELS.map(r=>[r.id,r]));
const relsOf = ch => RELS.filter(r=>r.a===ch);

function relCardHTML(id, a, b){
  const R=REL_BY_ID[id];
  if(!R || R.a!==a || !Array.isArray(R.to) || !R.to.includes(b)) return '';
  const key=R.to.length>1 ? R.id+'-'+b : R.id;
  const cast=`<span>${CHAR[a].name}</span><i aria-hidden="true">→</i><span>${CHAR[b].name}</span>`;
  const story=Lk(R.say.replace('{b}','{0}'),CHAR[b].name);
  return sceneCardHTML({key,kind:'rel',color:R.like?'#ae4d46':'#695482',label:R.like?'喜歡':'討厭',
    badge:uiArt(R.like?'heart':'bolt'),title:R.title,cast,story});
}
// 只讓行囊、圖鑑和動態中的縮圖可放大，翻牌時保留點擊關閉的操作。
function bindScenes(sheet){
  const cards=[...sheet.querySelectorAll('.cardrow .scene')];
  cards.forEach(card=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='scene-zoom';
    btn.setAttribute('aria-label',card.querySelector('.tc-name').textContent+' '+card.querySelector('.scene-cast').textContent);
    btn.onclick=()=>openCardDetail(sheet,cards,card,el=>el.querySelector('.tc-name').textContent,(page,el)=>{
      const copy=el.cloneNode(true);
      copy.querySelector('.scene-zoom').remove();
      showArt(copy);
      page.replaceChildren(copy);
    });
    card.append(btn);
  });
}
function sceneAlbumHTML(){
  const pairs=PAIR_EVENTS.map(pairCardHTML);
  const rels=RELS.flatMap(r=>r.to.map(b=>relCardHTML(r.id,r.a,b)));
  return `<div class="cardrow sm scene-grid">${pairs.join('')}${rels.join('')}</div>`;
}
function relSummary(ch){
  const rs=relsOf(ch); if(!rs.length) return '';
  const l=rs.filter(r=>r.like).map(r=>r.label), h=rs.filter(r=>!r.like).map(r=>r.label);
  return `${l.length?`<span class="rl">${uiArt('heart','喜歡')} ${l.join('、')}</span>`:''}${h.length?`<span class="rh">${uiArt('bolt','討厭')} ${h.join('、')}</span>`:''}`;
}
async function applyRel(R, A, B){
  let e=R.eff; const sg=n=>(n>0?'+':'')+n, partsA=[], partsB=[], marks=[];
  for(const [X, pk, ck] of [[A,'aPts','aCoins'],[B,'bPts','bCoins']]){
    if(((e[pk]||0)<0 || (e[ck]||0)<0) && kfReady(X)){ marks.push(kfUse(X, L`躲開了${R.like?'':'討厭的人'}找的麻煩`)); e={...e}; if(e[pk]<0) delete e[pk]; if(e[ck]<0) delete e[ck]; }
  }
  if(e.pay){ const n=Math.min(e.pay, A.coins); if(n>0){ A.coins-=n; B.coins+=n; partsA.push(L`-${n} 元`); partsB.push(L`+${n} 元`); } }
  if(e.aCoins){ const n=e.aCoins<0 ? -Math.min(-e.aCoins, A.coins) : e.aCoins; if(n){ A.coins+=n; partsA.push(L`${sg(n)} 元`); } }
  if(e.bCoins){ const n=e.bCoins<0 ? -Math.min(-e.bCoins, B.coins) : e.bCoins; if(n){ B.coins+=n; partsB.push(L`${sg(n)} 元`); } }
  if(e.aPts){ addPts(A,'rel',e.aPts); partsA.push(L`${sg(e.aPts)} 分`); }
  if(e.bPts){ addPts(B,'rel',e.bPts); partsB.push(L`${sg(e.bPts)} 分`); }
  const say = Lk(R.say.replace('{b}','{0}'), esc(B.name));
  const eff = [partsA.length?`${esc(A.name)} ${partsA.join(' ')}`:'', partsB.length?`${esc(B.name)} ${partsB.join(' ')}`:''].filter(Boolean).join('　') || '沒有影響';
  A.rels=(A.rels||0)+1;
  // 只收藏真正觸發的情節，同一對角色再度遇見時仍照常結算。
  for(const p of [A,B]){
    p.relCards=p.relCards||[];
    if(!p.relCards.some(c=>c.id===R.id && c.b===B.char)) p.relCards.push({id:R.id,b:B.char});
  }
  if(partsA.length) floatText(A, partsA.join(' '), R.like?'#d0607a':'#6f5f9a');
  if(partsB.length) floatText(B, partsB.join(' '), R.like?'#d0607a':'#6f5f9a');
  addLog(A, `${R.like?'♥':'⚡'} ${say}（${eff}）`);
  await reveal(A, [{t:'rel', id:R.id, a:A.char, b:B.char}, ...marks], `${pn(A)} ${R.like?'喜歡':'討厭'} ${pn(B)}・${R.title}`, `${say}${marks.length?'——熊師傅一個閃身躲開了':''}<br>${eff}`, null, 2200);
}
async function checkRels(p){
  if(!state || state.over || BOARD[p.pos].type==='inn') return;
  const b=BOARD[p.pos], leg=Math.max(1, Math.ceil(progOf(p.pos)/14));
  state.relDone = state.relDone || [];
  for(const q of state.players){
    if(q===p || q.pos>=LAST || BOARD[q.pos].type==='inn') continue;
    if(!(q.pos===p.pos || b.next.includes(q.pos) || b.prev.includes(q.pos))) continue;
    for(const [A,B] of [[p,q],[q,p]]){
      for(const R of RELS){
        if(R.a!==A.char || !R.to.includes(B.char)) continue;
        const key=`${R.id}:${A.id}:${B.id}:${leg}`;
        if(state.relDone.includes(key)) continue;
        state.relDone.push(key);
        if(Math.random()>=.5) continue;
        await applyRel(R, A, B);
        if(state.over) return;
      }
    }
  }
}

/* =================== 怪人事件卡 =================== */
// 停在老街、廟宇、偶遇或中途夜市時，有機會碰上怪人（每段路最多一次），一樣是選擇題
const FEMALE = ['foodie','hipster','student','devotee'];
const you = p => FEMALE.includes(p.char) ? '妳' : '你';
const WEIRD = {
  w_sister:     {name:'認親大叔',   blurb:'「你長得好像我妹妹！真的好像！」'},
  w_tower:      {name:'塔位業務',   blurb:'「這個塔位現在買，明年翻倍！」'},
  w_mlm:        {name:'直銷老同學', blurb:'「好久不見！我最近在做一個很棒的事業…」'},
  w_survey:     {name:'街頭募款',   blurb:'「可以耽誤你三分鐘嗎？」'},
  w_swing:      {name:'甩手功阿伯', blurb:'「少年仔，一起來甩手，活到九十九！」'},
  w_influencer: {name:'網美拍照團', blurb:'「可以幫我們拍一百張嗎？要拍到腿長！」'},
  w_monk:       {name:'化緣的師父', blurb:'「阿彌陀佛，結個善緣吧。」'},
  w_couple:     {name:'吵架的情侶', blurb:'「你說！是不是他的錯！」'},
};
Object.assign(ENC_CHOICES, {
  w_sister:{q:p=>p.char==='cat' ? '這隻貓長得好像我以前養的阿花！' : L`${you(p)}長得好像我${FEMALE.includes(p.char)?'妹妹':'弟弟'}！真的好像！`, opts:[
    {id:'chat', label:'陪他聊聊', eff:{coins:2}, say:'他說家人搬到國外好多年了，硬塞了紅包給你', alt:{p:.5, eff:{pts:-2}, say:'他一路跟著你講了兩個小時'}, by:{
      cat:{eff:{pts:2}, say:'他抱著你哭了一場，還餵你吃罐罐'},
      student:{eff:{pts:2, coins:1}, say:'聊開才知道，他的家人也在國外念書'}}},
    {id:'run',  label:'說認錯人了，快步離開', eff:{}},
    {id:'bro',  label:'叫他大哥，一起去吃宵夜', only:['punk'], eff:{coins:-1, pts:2}, say:'吃完已經稱兄道弟'},
  ]},
  w_tower:{q:p=>L`${FEMALE.includes(p.char)?'小姐':'先生'}，這個塔位現在買，明年翻倍！`, opts:[
    {id:'listen',label:'聽他說完', eff:{pts:-1}, say:'整整聽了一個小時的投資說明', by:{
      tycoon:{eff:{pts:2}, say:'陳董反過來跟他談代理，越聊越開心'},
      grandpa:{eff:{coins:-2}, say:'阿公差點簽約，付了訂金才後悔'}}},
    {id:'no',    label:'直接拒絕', eff:{}},
    {id:'karma', label:'跟他講因果', only:['devotee'], eff:{pts:2}, say:'業務被師姐講到默默收起 DM'},
  ]},
  w_mlm:{q:'好久不見！我最近在做一個很棒的事業…', opts:[
    {id:'buy',   label:'買一瓶保健食品', cost:2, eff:{pts:1}, say:'老同學很開心，錢包不太開心', by:{grandpa:{eff:{pts:3}, say:'阿公吃了說腰不痠了（應該是心理作用）'}}},
    {id:'excuse',label:'說要趕車', eff:{}, alt:{p:.4, eff:{pts:-1}, say:'他追到車站，還塞了一疊 DM'}},
    {id:'pitch', label:'反過來推銷他', only:['tycoon'], eff:{coins:2}, say:'結果是他跟你下了訂單'},
  ]},
  w_survey:{q:'可以耽誤你三分鐘嗎？', opts:[
    {id:'stop', label:'停下來聽', eff:{coins:-2, pts:1}, say:'捐了一點錢，心裡踏實', alt:{p:.4, eff:{pts:2}, say:'原來是真的公益團體，還送你一張明信片'}, by:{
      devotee:{eff:{coins:-1, pts:3}, say:'師姐捐了錢，還幫忙發傳單'},
      student:{eff:{pts:1}, say:'聽不太懂，對方笑著放你走了'}}},
    {id:'ear',  label:'戴上耳機假裝沒聽到', eff:{}},
  ]},
  w_swing:{q:'少年仔，一起來甩手，活到九十九！', opts:[
    {id:'join', label:'一起甩', eff:{pts:2}, by:{
      grandpa:{eff:{pts:3}, say:'阿公甩得比阿伯還標準'},
      punk:{eff:{pts:1}, say:'甩到一半覺得有點丟臉'},
      cat:{eff:{pts:-1}, say:'被甩來甩去的手嚇跑了'}}},
    {id:'no',   label:'笑笑婉拒', eff:{}},
  ]},
  w_influencer:{q:'可以幫我們拍一百張嗎？要拍到腿長！', opts:[
    {id:'shoot',label:'幫忙拍', eff:{pts:-1}, say:'拍了四十分鐘，她們還是不滿意', by:{
      photo:{eff:{pts:3}, say:'專業的來了，她們把你拍的照片 PO 上網大推'},
      foodie:{eff:{pts:2}, say:'互相追蹤 IG，多了好多粉絲'}}},
    {id:'no',   label:'假裝趕時間', eff:{}},
  ]},
  w_monk:{q:'阿彌陀佛，結個善緣吧。', opts:[
    {id:'give', label:'給他一點香油錢', cost:1, eff:{}, say:'走沒幾步，看到他在巷口換上便服', alt:{p:.35, eff:{pts:2}, say:'他回送你一串佛珠，好像是真的師父'}, by:{
      devotee:{cost:0, eff:{pts:2}, say:'師姐一眼看出是假師父，當場請他離開'}}},
    {id:'no',   label:'雙手合十走開', eff:{}},
  ]},
  w_couple:{q:'你說！是不是他的錯！', opts:[
    {id:'her',  label:'幫女生說話', eff:{pts:2}, say:'女生破涕為笑，請你喝飲料', alt:{p:.5, eff:{pts:-2}, say:'兩個人突然和好，一起轉頭罵你'}},
    {id:'him',  label:'幫男生說話', eff:{coins:2}, say:'男生感激地塞了 2 元給你', alt:{p:.5, eff:{pts:-2}, say:'女生更生氣了，連你一起罵'}},
    {id:'run',  label:'默默溜走', eff:{}},
    {id:'ward', label:'用里長的身分調解', only:['chief'], eff:{pts:3}, say:'兩人當場和好，還說下次要投里長伯一票'},
  ]},
});

/* 怪人肖像 */
const angry = (x,y,c='#e0453a') => `<path d="M${x-3} ${y-1}q2 0 2 -2M${x+3} ${y-1}q-2 0 -2 -2M${x-3} ${y+1}q2 0 2 2M${x+3} ${y+1}q-2 0 -2 2" stroke="${c}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
const drop = (x,y) => `<path d="M${x} ${y}q-2 3 0 4q2 -1 0 -4z" fill="#9fd3dc"/>`;
Object.assign(PEOPLE, {
  w_sister:{color:'#7a8a9a', art:person({skin:SK.m, shirt:'#7a8a9a', hc:'#5a524a', style:'bald', mouth:'open', browc:'#3b2a1a',
    collar:`<path d="M34 40.4L40 44.6L46 40.4" stroke="#5f6f7f" stroke-width="1.6" fill="none"/><circle cx="40" cy="47" r=".8" fill="#5f6f7f"/><circle cx="40" cy="51" r=".8" fill="#5f6f7f"/>`,
    front:`<g transform="translate(57,40) rotate(10)"><rect x="-7" y="-9" width="14" height="17" rx="1" fill="#fbf6ea" stroke="#d6cfbf" stroke-width=".6"/><rect x="-5.4" y="-7.4" width="10.8" height="10.4" fill="#e3d4b4"/><circle cx="0" cy="-3.6" r="2.4" fill="#8a6a4a"/><path d="M-3.6 3q0 -3.4 3.6 -3.4q3.6 0 3.6 3.4z" fill="#b5664a"/></g>${hand(54,46,SK.m)}<path d="M17 15l3 3M15 21h4M64 11l-2 3" stroke="#e86f4e" stroke-width="1.4" stroke-linecap="round"/>${drop(31,27)}`})},
  w_tower:{color:'#3a3a48', art:person({skin:SK.l, shirt:'#26262e', hc:'#141210', style:'short', mouth:'grin',
    collar:`<path d="M31 42L40 50L49 42L46 41L40 46L34 41Z" fill="#fbfaf6"/><path d="M39 46.4l1 -1.4l1 1.4l-.6 8.6h-.8z" fill="#c8453a"/><path d="M31 42L37 61M49 42L43 61" stroke="#121218" stroke-width="1"/>`,
    front:`<path d="M30 13q10 -5 20 0" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/><g transform="translate(58,42) rotate(-8)"><rect x="-8" y="-11" width="16" height="21" rx="1" fill="#f6efe0" stroke="#d9cdb4" stroke-width=".5"/><path d="M0 -8l-4 3h8z M-2.6 -5h5.2v2h-5.2z M0 -3l-5 3h10z M-3.6 0h7.2v2.2h-7.2z M0 2.2l-6 3.4h12z" fill="#b8862e"/><path d="M-5 8h10" stroke="#c8453a" stroke-width="1"/></g>${hand(55,48,SK.l)}${sparkle(68,14,1.1)}`})},
  w_mlm:{color:'#d9607a', art:person({skin:SK.l, shirt:'#e98aa0', hc:'#4a2a1a', style:'ponytail', mouth:'grin', eyes:'happy',
    collar:`<path d="M33 41L40 52L47 41" fill="#fbfaf6"/><path d="M33 41L40 52L47 41" stroke="#c9607a" stroke-width="1.2" fill="none"/><path d="M36 44l4 9l4 -9" stroke="#3d86b8" stroke-width=".9" fill="none"/><rect x="37.4" y="52.4" width="5.2" height="6.4" rx=".8" fill="#fff" stroke="#3d86b8" stroke-width=".6"/>`,
    front:`<g transform="translate(58,42) rotate(6)"><rect x="-4.6" y="-8" width="9.2" height="16" rx="2.4" fill="#f2c14e"/><rect x="-3" y="-11" width="6" height="3.4" rx="1" fill="#fff"/><rect x="-4.6" y="-2" width="9.2" height="5.4" fill="#fff"/><path d="M-2.6 .6h5.2" stroke="#c8453a" stroke-width="1"/></g>${hand(55,47,SK.l)}${sparkle(66,14)}${sparkle(14,18,.8)}`})},
  w_survey:{color:'#5a9a5a', art:person({skin:SK.m, shirt:'#f4f1ea', hc:'#2b2420', style:'short', mouth:'grin',
    collar:`<path d="M20 61Q21.4 46 31 42.6L35 61Z M60 61Q58.6 46 49 42.6L45 61Z" fill="#6aaa5a"/><circle cx="27" cy="50" r="3" fill="#fbfaf6"/><path d="M25.6 50l1 1l2 -2" stroke="#6aaa5a" stroke-width=".8" fill="none"/>`,
    front:`<g transform="translate(56,44) rotate(-6)"><rect x="-8" y="-11" width="16" height="21" rx="1.4" fill="#b8935a"/><rect x="-6.6" y="-8.6" width="13.2" height="17.4" fill="#fbfaf6"/><rect x="-3" y="-12.4" width="6" height="3" rx="1" fill="#8a8a8a"/><path d="M-5 -5h2M-1.6 -5h6M-5 -1h2M-1.6 -1h6M-5 3h2M-1.6 3h6" stroke="#9a9a9a" stroke-width=".8"/><path d="M-5.2 -5.4l.8 .8l1.4 -1.6M-5.2 -1.4l.8 .8l1.4 -1.6" stroke="#5a9a5a" stroke-width=".7" fill="none"/></g>${hand(53,49,SK.m)}`})},
  w_swing:{color:'#c8453a', art:person({skin:SK.m, shirt:'#c8453a', hc:'#d9d4ca', style:'bald', mouth:'open', eyes:'happy', browc:'#bdb7ac',
    collar:`<path d="M34 41.4L40 45L46 41.4" stroke="#fbfaf6" stroke-width="1.6" fill="none"/><path d="M24 46l4 15M56 46l-4 15" stroke="#fbfaf6" stroke-width="1.4"/>`,
    front:`<path d="M10 36q-4 -10 2 -18M70 36q4 -10 -2 -18M14 40q-6 -8 -2 -16M66 40q6 -8 2 -16" stroke="#e8a466" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>${hand(13,22,SK.m)}${hand(67,22,SK.m)}<path d="M18 46q-4 -12 -5 -22M62 46q4 -12 5 -22" stroke="#c8453a" stroke-width="4.4" stroke-linecap="round" fill="none"/>`})},
  w_influencer:{color:'#e8913a', art:person({skin:SK.l, shirt:'#fbf0e0', hc:'#6a3a1e', style:'long', mouth:'open',
    collar:`<path d="M30 42q10 6 20 0" stroke="#e8913a" stroke-width="1.4" fill="none"/>`,
    front:`<path d="M24.4 15Q40 6 55.6 15Q63 17 64 20Q40 15 16 20Q17 17 24.4 15Z" fill="#e8c37a"/><path d="M27 13Q40 4 53 13Q40 10 27 13Z" fill="#d9a85a"/><path d="M26.6 14.6Q40 11.6 53.4 14.6" stroke="#c8453a" stroke-width="1.6" fill="none"/>${sunglassesUp.replace(/15\.6/g,'17.4').replace(/19/g,'20.8').replace(/16\.4/g,'18.2')}<path d="M54 50L70 12" stroke="#6a6a72" stroke-width="1.6" stroke-linecap="round"/><g transform="translate(70,11) rotate(22)"><rect x="-4" y="-6.6" width="8" height="13.2" rx="1.4" fill="#2f2f33"/><rect x="-3.2" y="-5.6" width="6.4" height="10.6" rx=".8" fill="#f6c4cf"/></g>${hand(55,48,SK.l)}`})},
  w_monk:{color:'#a8925a', art:person({skin:SK.m, shirt:'#b9a26a', hc:SK.m, style:'none', mouth:'smile', eyes:'happy',
    collar:`<path d="M30 43L52 61H44L28 46Z" fill="#8a6a3a"/><path d="M34 41.4Q40 45 46 41.4" stroke="#9a8450" stroke-width="1.2" fill="none"/>`,
    front:`<path d="M30 13q10 -4 20 0" stroke="${shade(SK.m,.12)}" stroke-width="1" fill="none"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${30+i*2.5}" cy="${45+Math.sin(i/8*Math.PI)*6}" r="1.2" fill="#6a3a1e"/>`).join('')}<g transform="translate(57,48)"><path d="M-8 -2q0 8 8 8q8 0 8 -8z" fill="#5a4a3a"/><ellipse cx="0" cy="-2" rx="8" ry="2" fill="#7a6a5a"/>${coinFig(-2,-3,1.6)}</g>${hand(50,50,SK.m)}${hand(64,50,SK.m)}`})},
  w_couple:{color:'#b9607a', art:`<g transform="translate(-12,6) scale(.84)">${person({skin:SK.l, shirt:'#e98aa0', hc:'#3b2a1a', style:'ponytail', mouth:'open', browc:'#3b2a1a',
      front:`${angry(52,10)}<path d="M33.4 20.6l3.6 1.4M46.6 20.6l-3.6 1.4" stroke="#3b2a1a" stroke-width="1.1" stroke-linecap="round"/>`})}</g><g transform="translate(30,10) scale(.8)">${person({skin:SK.m, shirt:'#5b86c0', hc:'#2b2420', style:'short', browc:'#2b2420',
      front:`${drop(54,16)}${drop(58,22)}`})}</g>`},
});
const weirdCardHTML=meetingCardHTML;
const WEIRD_SPOTS = ['shop','temple','meet'];
async function checkWeird(p, sp){
  if(!state || state.over || !sp) return;
  if(!(WEIRD_SPOTS.includes(sp.type) || (sp.type==='inn' && sp.i!==LAST))) return;
  const key = sp.type==='inn' ? 'inn'+sp.i : (legOf(sp.i)||'*');
  p.weirdAt = p.weirdAt || [];
  if(p.weirdAt.includes(key) || Math.random()>=.16) return;
  p.weirdAt.push(key);
  const card=draw('weird',1)[0]; if(!card) return;
  discard('weird',card);
  await weirdMeet(p, sp, card.k);
}
async function weirdMeet(p, sp, k){
  const ids=encOptions(p,k).map(o=>o.id);
  addLog(p, L`${pn(p)} 在${esc(sp.full)}遇到怪人：<b>${WEIRD[k].name}</b>`);
  let oid = await decide(p, 'encopt', {k, opts:ids, sp:sp.i}, ()=>aiEncChoice(p, k, ids, sp));
  const oo=optOf(k,oid);
  if(!ids.includes(oid) || !oo || optCost(p,oo)>p.coins) oid=aiEncChoice(p, k, ids, sp);
  if(state.over) return;
  ttMark({k, opt:oid});
  const res = await applyEncChoice(p, k, oid, sp);
  addLog(p, L`${pn(p)} 應付${WEIRD[k].name}：${res.text}`);
  p.weirds=p.weirds||[];
  p.weirds.push(k);
  await reveal(p, [{t:'weird', k, ch:p.char}, ...res.cards], L`${pn(p)} 遇到怪人・${WEIRD[k].name}`, res.text);
}
