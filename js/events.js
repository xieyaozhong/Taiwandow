'use strict';
/* 台灣道 — 角色專屬事件卡（分數卡／扣分卡）與偶遇選擇題 */

/* =================== 角色專屬事件 =================== */
// 每位角色至少一好一壞；每張卡一局只會拿到一次。cond(p, ctx) 在每次停下、做完地點動作後檢查。
const FISH_PORT = /漁港|漁市|南方澳|旗津/;
const ATAYAL_HOME = ['烏來','拉拉山','泰安','雪霸','南澳農場'];
const isMidInn = sp => sp.type==='inn' && sp.i!==LAST;
const CHAR_EVENTS = [
  {id:'photo_g',   ch:'photo',   pts:4,  icon:'🏆', title:'攝影首獎',   text:'收齊的風景照拿下攝影比賽首獎。',         when:'第一次收齊一整幅風景', cond:(p,c)=>c.panoDone},
  {id:'photo_b',   ch:'photo',   pts:-3, icon:'💦', title:'相機泡水',   text:'在海邊拍浪花，一個大浪打上來……',         when:'停在海景時（30%）', cond:(p,c)=>c.sp.type==='sea', chance:.3},
  {id:'courier_g', ch:'courier', pts:3,  icon:'⭐', title:'五星好評',   text:'第一個衝進夜市，客人給了五星好評。',     when:'第一個抵達中途夜市', cond:(p,c)=>isMidInn(c.sp) && c.innFirst},
  {id:'courier_b', ch:'courier', pts:-2, icon:'⏰', title:'超時客訴',   text:'最後一個到夜市，訂單超時被客訴。',       when:'最後一個抵達中途夜市', cond:(p,c)=>isMidInn(c.sp) && c.innLast},
  {id:'foodie_g',  ch:'foodie',  pts:4,  icon:'📈', title:'百萬點閱',   text:'夜市美食開箱影片衝破百萬點閱。',         when:'吃到第 3 道小吃', cond:p=>p.meals.length>=3},
  {id:'foodie_b',  ch:'foodie',  pts:-3, icon:'🙈', title:'業配翻車',   text:'網友抓包「其實是業配」，留言區炎上。',   when:'點 3 元小吃時（40%）', cond:(p,c)=>c.mealCost===3, chance:.4},
  {id:'chief_g',   ch:'chief',   pts:3,  icon:'🎀', title:'剪綵致詞',   text:'廟方剛好在辦活動，請里長伯上台剪綵。',   when:'停在廟宇時（60%）', cond:(p,c)=>c.sp.type==='temple', chance:.6},
  {id:'chief_b',   ch:'chief',   pts:-2, icon:'📣', title:'選民陳情',   text:'路上被選民攔下來陳情，耽誤了一整個下午。', when:'停在偶遇時（35%）', cond:(p,c)=>c.sp.type==='meet', chance:.35},
  {id:'grandpa_g', ch:'grandpa', pts:3,  icon:'♨️', title:'養生有成',   text:'泡了幾次溫泉，腰不痠、腿也不痛了。',     when:'泡第 2 次溫泉', cond:p=>p.springs>=2},
  {id:'grandpa_b', ch:'grandpa', pts:-2, icon:'🤕', title:'閃到腰',     text:'一口氣走太遠，閃到腰了。',               when:'一次走 5 格以上', cond:(p,c)=>c.steps>=5},
  {id:'hipster_g', ch:'hipster', pts:3,  icon:'📚', title:'選物挖寶',   text:'在老街挖到一整袋好物，寫成一篇長文。',   when:'在老街一次買 2 件以上', cond:(p,c)=>c.bought>=2},
  {id:'hipster_b', ch:'hipster', pts:-2, icon:'🫙', title:'窮文青',     text:'到夜市才發現錢包空空，只能看別人吃。',   when:'抵達夜市時身上 0 元', cond:(p,c)=>c.sp.type==='inn' && c.innCoins===0},
  {id:'devotee_g', ch:'devotee', pts:3,  icon:'🪷', title:'功德圓滿',   text:'一路添的香油錢，終於圓滿了心願。',       when:'香油錢累計 6 元', cond:p=>p.temple>=6},
  {id:'devotee_b', ch:'devotee', pts:-2, icon:'😟', title:'心神不寧',   text:'擲了半天都沒有聖筊，心裡七上八下。',     when:'擲筊沒擲出聖筊時（50%）', cond:(p,c)=>c.noHoly, chance:.5},
  {id:'busker_g',  ch:'busker',  pts:3,  icon:'👏', title:'圍觀打賞',   text:'剛好有旅人經過，圍成一圈聽你唱歌。',     when:'停在老街或偶遇，旁邊有其他旅人', cond:(p,c)=>(c.sp.type==='shop'||c.sp.type==='meet') && c.near>0},
  {id:'busker_b',  ch:'busker',  pts:-2, icon:'🚓', title:'被勸離',     text:'沒申請街頭藝人證，被警察請走了。',       when:'停在老街時（30%）', cond:(p,c)=>c.sp.type==='shop', chance:.3},
  {id:'tycoon_g',  ch:'tycoon',  pts:3,  icon:'💹', title:'投資獲利',   text:'股票剛好漲停，心情大好。',               when:'身上有 8 元以上', cond:p=>p.coins>=8},
  {id:'tycoon_b',  ch:'tycoon',  pts:-3, icon:'📞', title:'被詐騙',     text:'接到「猜猜我是誰」的電話，匯了一筆錢……', when:'停在偶遇時（30%）', cond:(p,c)=>c.sp.type==='meet', chance:.3},
  {id:'student_g', ch:'student', pts:3,  icon:'❤️', title:'愛上台灣',   text:'吃了兩座夜市，決定畢業後要留在台灣。',   when:'吃到第 2 道小吃', cond:p=>p.meals.length>=2},
  {id:'student_b', ch:'student', pts:-2, icon:'🧭', title:'走錯路',     text:'看不懂路牌，在岔路繞了好大一圈。',       when:'停在岔路上時（30%）', cond:(p,c)=>!!c.sp.br, chance:.3},
  {id:'cat_g',     ch:'cat',     pts:3,  icon:'🐟', title:'漁港吃到魚', text:'漁港阿伯丟了一條小魚給你。',             when:'停在漁港', cond:(p,c)=>FISH_PORT.test(c.sp.name)},
  {id:'cat_b',     ch:'cat',     pts:-2, icon:'🛁', title:'被抓去洗澡', text:'在溫泉被抓去洗澡，氣了一整天。',         when:'停在溫泉時（50%）', cond:(p,c)=>c.sp.type==='spring', chance:.5},
  {id:'punk_g',    ch:'punk',    pts:3,  icon:'🙏', title:'神明認證',   text:'第一次擲出聖筊，覺得神明在挺自己。',     when:'在廟宇擲出聖筊', cond:(p,c)=>c.holy},
  {id:'punk_b',    ch:'punk',    pts:-2, icon:'🛵', title:'改裝車拋錨', text:'改裝機車半路熄火，只好牽著走。',         when:'一次走 4 格以上（35%）', cond:(p,c)=>c.steps>=4, chance:.35},
  {id:'cyclist_g', ch:'cyclist', pts:3,  icon:'🗺️', title:'秘境騎士',   text:'騎完一段沒人走的路，抵達夜市。',         when:'在沒開放的路線上抵達夜市', cond:(p,c)=>c.sp.type==='inn' && state.closed.includes(c.sp.i)},
  {id:'cyclist_b', ch:'cyclist', pts:-2, icon:'🛞', title:'爆胎',       text:'騎太快壓到碎石，輪胎爆了。',             when:'一次走 4 格以上（30%）', cond:(p,c)=>c.steps>=4, chance:.3},
  {id:'migrant_g', ch:'migrant', pts:3,  icon:'🤝', title:'同鄉的幫忙', text:'同鄉介紹了一份工錢不錯的短期工作。',     when:'停在打工換宿時（50%）', cond:(p,c)=>c.sp.type==='farm', chance:.5},
  {id:'migrant_b', ch:'migrant', pts:-3, icon:'🔦', title:'遇到臨檢',   text:'夜市突然臨檢，躲了一整個晚上。',         when:'抵達中途夜市時（25%）', cond:(p,c)=>isMidInn(c.sp), chance:.25},
  {id:'atayal_g',  ch:'atayal',  pts:4,  icon:'🏡', title:'回到部落',   text:'路過泰雅族的部落，族人留你一起吃晚餐。', when:'停在烏來、拉拉山、泰安、雪霸或南澳', cond:(p,c)=>ATAYAL_HOME.some(n=>c.sp.name.startsWith(n))},
  {id:'atayal_b',  ch:'atayal',  pts:-2, icon:'🌀', title:'颱風坍方',   text:'颱風過後山路坍方，只好繞遠路。',         when:'停在山景時（25%）', cond:(p,c)=>c.sp.type==='mt', chance:.25},
];
// 在路上遇到特定角色（停在同一格或隔壁格）時觸發，兩個人各拿一張
const PAIR_EVENTS = [
  {id:'p_photo_foodie',  a:'photo',   b:'foodie',  icon:'📸', title:'網美合作',   text:'阿光幫阿嬌拍的開箱照，兩個人一起爆紅。', pts:{photo:3, foodie:3}},
  {id:'p_grandpa_student',a:'grandpa',b:'student', icon:'📖', title:'老師教中文', text:'阿公忍不住教莉莉寫毛筆字，兩個人都很開心。', pts:{grandpa:3, student:3}},
  {id:'p_devotee_punk',  a:'devotee', b:'punk',    icon:'🏮', title:'一起扛轎',   text:'師姐找阿至一起去幫忙扛神轎。',           pts:{devotee:2, punk:3}},
  {id:'p_tycoon_chief',  a:'tycoon',  b:'chief',   icon:'🧧', title:'被拉去贊助', text:'里長伯拉著陳董贊助里民旅遊。',           pts:{tycoon:-2, chief:3}},
  {id:'p_cyclist_courier',a:'cyclist',b:'courier', icon:'💥', title:'擦撞',       text:'外送機車和單車在路口擦撞，兩人都摔得不輕。', pts:{cyclist:-2, courier:-2}},
  {id:'p_cat_foodie',    a:'cat',     b:'foodie',  icon:'🍗', title:'雞排被叼走', text:'阿嬌才拍完照，雞排就被阿奇叼走了。',     pts:{cat:3, foodie:-2}},
  {id:'p_busker_hipster',a:'busker',  b:'hipster', icon:'🎶', title:'街角音樂會', text:'阿吉彈琴、小鹿念詩，路人越圍越多。',     pts:{busker:3, hipster:2}},
  {id:'p_devotee_migrant',a:'devotee',b:'migrant', icon:'🍱', title:'師姐的便當', text:'師姐多帶了一個便當，硬塞給阿迪。',       pts:{devotee:2, migrant:3}},
  {id:'p_atayal_cyclist',a:'atayal',  b:'cyclist', icon:'🌲', title:'帶路走秘境', text:'瓦旦帶阿風騎一段只有族人知道的林道。',   pts:{atayal:2, cyclist:3}},
  {id:'p_cat_grandpa',   a:'cat',     b:'grandpa', icon:'☀️', title:'陪阿公曬太陽', text:'阿奇跳上阿公的腿，兩個一起打瞌睡。',   pts:{cat:2, grandpa:2}},
];
const EV_BY_ID = Object.fromEntries([...CHAR_EVENTS, ...PAIR_EVENTS.map(e=>({...e, pair:true}))].map(e=>[e.id,e]));
const evPts = (id, ch) => { const E=EV_BY_ID[id]; return E.pair ? E.pts[ch] : E.pts; };

function evCardHTML(id, o={}){
  const E=EV_BY_ID[id]; if(!E) return '';
  const owner = o.ch || E.ch || E.a, pts = evPts(id, owner), good = pts>0;
  const other = E.pair ? (E.a===owner ? E.b : E.a) : null;
  return `<div class="tcard ev ${good?'good':'bad'} ${o.cls||''}" style="--c:${good?'#4f8a5c':'#9a4a44'}">
    <div class="tc-band"><span>${good?'專屬分數卡':'扣分卡'}</span><span class="coin pts">${good?'+':''}${pts}</span></div>
    <div class="tc-art">${portraitSVG(owner)}<span class="ev-ico">${E.icon}</span>${other?`<span class="ev-with">${avatarHTML(other,null,28)}</span>`:''}</div>
    <div class="tc-name${E.title.length>=5?' small':''}">${E.title}</div><div class="tc-text">${E.text}</div></div>`;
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
    const pts=giveEv(p, E.id);
    addLog(p, `${pn(p)} 觸發${pts>0?'專屬分數卡':'扣分卡'}「<b>${E.title}</b>」：${E.text}<b>${pts>0?'+':''}${pts} 分</b>`);
    await reveal(p, [{t:'ev', id:E.id, ch:p.char}], `${pn(p)}・${E.title}`, `${E.when}　${pts>0?'+':''}${pts} 分`);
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
      addLog(p, `${pn(p)} 在路上遇到 ${pn(q)}：「<b>${E.title}</b>」${E.text}（${esc(p.name)} ${sg(a)}、${esc(q.name)} ${sg(c)}）`);
      await reveal(p, [{t:'ev', id:E.id, ch:p.char}, {t:'ev', id:E.id, ch:q.char}], `${pn(p)} 遇到 ${pn(q)}・${E.title}`, `${esc(p.name)} ${sg(a)}　${esc(q.name)} ${sg(c)}`);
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
function effFor(p, o){ const ov=o.by && o.by[p.char]; return ov ? ov : {eff:o.eff}; }
function effText(eff){
  const out=[];
  if(eff.pano) out.push(eff.pano==='any' ? '任選一種風景' : `下一張${PANOS[eff.pano].name}`);
  if(eff.souv) out.push('一件在地伴手禮');
  if(eff.tea) out.push('一件茶葉伴手禮');
  if(eff.meal) out.push('試吃在地小吃');
  if(eff.bless) out.push(eff.bless>1 ? '抽兩支籤選一支' : '抽一支祝福籤');
  if(eff.temple) out.push(`香油 +${eff.temple}`);
  if(eff.pts) out.push(`${eff.pts>0?'+':''}${eff.pts} 分`);
  if(eff.coins) out.push(`${eff.coins>0?'+':''}${eff.coins} 元`);
  return out.join('、');
}
function optHint(p, o){
  const special = !!(o.by && o.by[p.char]);
  const cost = o.cost ? `花 ${o.cost} 元：` : '';
  return special ? `${cost}<span class="spc">✦ 你的角色會有不一樣的結果</span>` : cost + effText(o.eff);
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
function aiEncChoice(p, k, ids, sp){
  let best=ids[0], bv=-1e9;
  for(const id of ids){ const o=optOf(k,id); if(!o || (o.cost||0)>p.coins) continue;
    const v=aiEffValue(p, effFor(p,o).eff, sp) - (o.cost||0)*1.05 + Math.random()*.6; if(v>bv){bv=v;best=id;} }
  return best;
}
function aiEncCardValue(p, k){ const ids=encOptions(p,k).filter(o=>(o.cost||0)<=p.coins).map(o=>o.id); return ids.length ? Math.max(...ids.map(id=>{ const o=optOf(k,id); return aiEffValue(p, effFor(p,o).eff) - (o.cost||0); })) : 0; }

async function applyEncChoice(p, k, id, sp){
  const o=optOf(k,id), res={text:'', cards:[], strip:null, bless:0};
  if(!o) return res;
  const {eff, say} = effFor(p,o), parts=[];
  if(o.cost){ p.coins-=o.cost; parts.push(`花 ${o.cost} 元`); }
  if(eff.coins){ p.coins+=eff.coins; parts.push(`${eff.coins>0?'+':''}${eff.coins} 元`); }
  if(eff.pts){ addPts(p,'meet',eff.pts); parts.push(`${eff.pts>0?'+':''}${eff.pts} 分`); }
  if(eff.temple){ p.temple+=eff.temple; addPts(p,'temple',eff.temple); parts.push(`香油 +${eff.temple}（+${eff.temple} 分）`); }
  if(eff.pano){
    let t=eff.pano;
    if(t==='any' || p.pano[t]>=PANOS[t].n){
      const open=PANO_KEYS.filter(x=>p.pano[x]<PANOS[x].n);
      if(!open.length){ p.coins+=2; parts.push('風景都收齊了，改拿 2 元'); t=null; }
      else { t = await decide(p, 'pano', {title:`${ENC[k].name}：選一種風景`}, ()=>aiPickPano(p)); if(!PANO_KEYS.includes(t)||p.pano[t]>=PANOS[t].n) t=aiPickPano(p); }
    }
    if(t){ const g=gainPano(p,t); parts.push(`${PANOS[t].name}（${p.pano[t]}/${PANOS[t].n}）+${g.pts} 分${g.award?`，首位收齊 +${g.award}`:''}`); res.cards.push({t:'pano', pt:t, i:g.idx}); res.strip={t, have:p.pano[t]}; }
  }
  if(eff.souv){
    const c=drawLocal('souv', legOfSp(sp), 1)[0];
    if(c){ const pts=addSouvenir(p,c); parts.push(`收到${fromOf(c)}${c.name} +${pts} 分`); res.cards.push({t:'souv', name:c.name}); } else { p.coins+=1; parts.push('伴手禮沒了，改拿 1 元'); }
  }
  if(eff.tea){
    const leg=legOfSp(sp), keys=['souv.'+leg, 'souv.*', ...Object.keys(state.decks).filter(x=>x.startsWith('souv.'))];
    let c=null;
    for(const key of keys){ for(const src of ['decks','disc']){ const arr=state[src][key]||[], j=arr.findIndex(x=>x.cat==='tea'); if(j>=0){ c=arr.splice(j,1)[0]; break; } } if(c) break; }
    if(c){ const pts=addSouvenir(p,c); parts.push(`收到${fromOf(c)}${c.name} +${pts} 分`); res.cards.push({t:'souv', name:c.name}); } else { p.coins+=1; parts.push('茶葉沒了，改拿 1 元'); }
  }
  if(eff.meal){
    const m=drawLocal('meal', marketOf(sp), 1)[0];
    if(m && !hasEaten(p,m)){ p.meals.push(m); addPts(p,'meal',6); discard('meal',m); parts.push(`吃到${fromOf(m)}${m.name} +6 分`); res.cards.push({t:'meal', name:m.name, price:0}); }
    else if(p.char==='foodie'){ discard('meal',m); addPts(p,'meet',2); parts.push(`${m?m.name+'吃過了，':''}改寫成食記 +2 分`); }
    else { discard('meal',m); p.coins+=1; parts.push(`${m?m.name+'吃過了，':''}改拿 1 元`); }
  }
  if(eff.bless){ res.bless=eff.bless; parts.push(eff.bless>1?'抽兩支籤選一支':'抽一支祝福籤'); }
  res.text = `選擇「${o.label}」${say?`——${say}`:''}：${parts.join('、')}`;
  return res;
}

function askEncChoice(p, k, ids, sp){
  return new Promise(res=>{
    const C=ENC_CHOICES[k], E=ENC[k], opts=ids.map(id=>optOf(k,id)).filter(Boolean);
    const sh=openModal(`<h2>${esc(sp.full)}・偶遇</h2>
      <div class="encq">${encCardHTML(k)}<div class="encq-r"><p class="encq-say"><b>${E.name}</b>：「${C.q}」</p>
      <div class="encopts">${opts.map(o=>{ const dis=(o.cost||0)>p.coins;
        return `<button class="encopt ${o.only?'only':''}" data-id="${o.id}" ${dis?'disabled':''}>${o.only?`<span class="tag">${CHAR[p.char].title}專屬</span>`:''}<b>${esc(o.label)}</b><small>${dis?'錢不夠':optHint(p,o)}</small></button>`; }).join('')}</div></div></div>`);
    sh.querySelectorAll('.encopt').forEach(b=>b.onclick=()=>{ if(b.disabled) return; closeModal(); res(b.dataset.id); });
  });
}

/* 偶遇卡面：顯示對方說的話 */
encCardHTML = function(k, o={}){
  const E = ENC[k], C = ENC_CHOICES[k];
  return `<div class="tcard enc ${o.cls||''}" ${o.i!=null?`data-i="${o.i}"`:''} style="--c:${TYPES.meet.color}">
    <div class="tc-band"><span>偶遇</span></div>
    <div class="tc-art">${portraitSVG(k)}</div><div class="tc-name">${E.name}</div>
    <div class="tc-text">「${C?C.q:E.text}」</div></div>`;
};
