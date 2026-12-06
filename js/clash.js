'use strict';
/* 台灣道 — 角色和野生動物起爭執
   在保育區（那裡真的住著那種動物）或山景遇到時，有機會吵起來；每組整趟最多一次。
   win：看運氣的好結果（p 是機率），lose：壞結果。火山大總統算得出來，一定拿到好結果。 */

const CLASH = [
  {id:'c_punk_macaque',   ch:'punk',    ani:'macaque',    title:'大戰獼猴',   text:'阿至對著獼猴嗆聲，猴子二話不說撲了上來。',
    win:{p:.4,  pts:2,  say:'跟猴子打成平手，影片在網路上爆紅'}, lose:{pts:-1, coins:-1, say:'臉被抓花，手搖飲也被搶走'}},
  {id:'c_foodie_macaque', ch:'foodie',  ani:'macaque',    title:'便當被搶',   text:'阿嬌正在拍便當開箱，一隻獼猴從樹上衝下來。',
    win:{p:.4,  pts:2,  say:'拍到猴子搶便當的畫面，點閱破百萬'}, lose:{pts:-1, coins:-1, say:'便當和自拍棒都被搶走'}},
  {id:'c_student_macaque',ch:'student', ani:'macaque',    title:'手機被搶',   text:'莉莉拿手機拍獼猴，猴子一把搶過手機爬上樹。',
    win:{p:.4,  pts:1,  say:'猴子玩膩了，把手機丟還給她'}, lose:{coins:-2, say:'只好花錢請人爬樹把手機拿回來'}},
  {id:'c_chief_macaque',  ch:'chief',   ani:'macaque',    title:'趕猴子',     text:'獼猴跑進果園偷吃水果，里長伯拿竹竿去趕。',
    win:{p:.5,  pts:2,  say:'成功把猴子趕回山上，里民拍手叫好'}, lose:{pts:-1, say:'猴子丟芒果反擊，里長伯落荒而逃'}},
  {id:'c_busker_macaque', ch:'busker',  ani:'macaque',    title:'搶打賞帽',   text:'阿吉在山路邊唱歌，一隻獼猴盯上了他的打賞帽。',
    win:{p:.4,  coins:1, say:'猴子跟著節奏跳舞，圍觀的人打賞更多'}, lose:{coins:-1, say:'帽子和裡面的零錢都被搶走'}},
  {id:'c_cat_magpie',     ch:'cat',     ani:'magpie',     title:'藍鵲護巢',   text:'阿奇走到樹下，台灣藍鵲以為貓要偷蛋，一群俯衝下來。',
    win:{p:.3,  pts:1,  say:'阿奇鑽進草叢躲過一劫'}, lose:{pts:-2, say:'被啄得到處逃，毛掉了一地'}},
  {id:'c_photo_magpie',   ch:'photo',   ani:'magpie',     title:'拍巢被啄',   text:'阿光想拍藍鵲育雛，越靠越近。',
    win:{p:.45, pts:2,  say:'拍到一張藍鵲餵食的好照片'}, lose:{pts:-1, say:'被藍鵲啄了頭，鏡頭蓋也掉了'}},
  {id:'c_cyclist_swinhoe',ch:'cyclist', ani:'swinhoe',    title:'藍腹鷴擋路', text:'一隻藍腹鷴慢慢走過林道，阿風緊急煞車。',
    win:{p:.5,  pts:1,  say:'停下來讓牠先過，還拍到牠的藍色羽毛'}, lose:{pts:-1, say:'煞車太急摔了一跤，膝蓋破皮'}},
  {id:'c_courier_leopard',ch:'courier', ani:'leopardcat', title:'石虎衝出來', text:'外送途中，一隻石虎突然衝出馬路。',
    win:{p:.5,  pts:2,  say:'減速慢行，讓石虎平安過馬路'}, lose:{coins:-1, say:'緊急煞車打翻餐點，只好自己賠錢'}},
  {id:'c_tycoon_leopard', ch:'tycoon',  ani:'leopardcat', title:'開發案卡關', text:'陳董看上的那塊地，被發現是石虎的棲地。',
    win:{p:.3,  pts:2, coins:-1, say:'改捐錢做生態廊道，形象大加分'}, lose:{coins:-2, say:'開發案被擋下，訂金泡湯'}},
  {id:'c_devotee_salmon', ch:'devotee', ani:'salmon',     title:'放生被攔',   text:'慈心帶了一桶魚想來溪邊放生，被巡守員攔下：會吃掉鮭魚苗。',
    win:{p:.5,  pts:1,  say:'改成撿垃圾淨溪，功德一樣圓滿'}, lose:{pts:-1, coins:-1, say:'魚帶回去，還被唸了一頓'}},
  {id:'c_grandpa_muntjac',ch:'grandpa', ani:'muntjac',    title:'跟山羌對吠', text:'半夜聽到「汪！汪！」，阿公以為是野狗，對著樹林吼回去。',
    win:{p:.5,  pts:1,  say:'發現是山羌，阿公笑說活到老學到老'}, lose:{pts:-1, say:'吼了一整晚，隔天腰痠背痛'}},
  {id:'c_hipster_bear',   ch:'hipster', ani:'bear',       title:'太靠近黑熊', text:'小鹿想跟黑熊拍一張文青照，越走越近。',
    win:{p:.3,  pts:1,  say:'保育員及時拉住她，學到正確的賞熊距離'}, lose:{pts:-2, say:'被保育員狠狠訓了一頓，還寫了檢討'}},
  {id:'c_volcano_bear',   ch:'volcano', ani:'bear',       title:'動物在逃難', text:'屯哥看到黑熊往山下跑，大喊「動物都在逃難，火山要爆發了！」',
    win:{p:.4,  pts:2,  say:'算出黑熊只是去找食物，寫成一篇觀察筆記'}, lose:{pts:-1, coins:-1, say:'帶著登山客一起往山下衝，被罰了錢'}},
  {id:'c_consort_bear',   ch:'consort', ani:'bear',       title:'護駕！',     text:'琳妃見到黑熊，大喊「有刺客！快護駕！」',
    win:{p:.4,  pts:2,  say:'尖叫聲嚇跑了黑熊，大家都誇她勇敢'}, lose:{pts:-1, coins:-1, say:'嚇得把玉簪都弄丟了'}},
];
const CLASH_BY_ID = Object.fromEntries(CLASH.map(c=>[c.id,c]));
// 山景也常碰到這些動物
const CLASH_COMMON = {mt:['macaque','magpie','muntjac','swinhoe']};

function clashArtSVG(id){
  const C=CLASH_BY_ID[id], P=PEOPLE[C.ch];
  return memo('clash:'+id, ()=>`<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="60" fill="#c8602a" opacity=".07"/><path d="M0 52q40 -6 80 0V60H0z" fill="#c8602a" opacity=".08"/>
    <g transform="translate(-15,14) scale(.66)">${P.art}</g><g transform="translate(33,13) scale(.6)">${ANI_ART[C.ani]||''}</g>
    <g transform="translate(40,13)"><circle r="7.4" fill="#fbf6ea" stroke="#c8602a" stroke-width="1.2"/><path d="M1.6 -6L-3 1h3l-2 6l5 -8h-3l2 -5z" fill="#f2b33d" stroke="#8a4a1e" stroke-width=".5"/></g>
    <path d="M29 24.6l3 2M28.6 30h3.6M51 24.6l-3 2M51.4 30h-3.6" stroke="#c8602a" stroke-width="1" stroke-linecap="round"/><rect width="80" height="60" fill="url(#gArtLight)"/></svg>`);
}
function clashCardHTML(id, o={}){
  const C=CLASH_BY_ID[id]; if(!C || !PEOPLE[C.ch] || !ANIMALS[C.ani]) return '';
  const w = o.w===1||o.w===0 ? o.w : null;
  return `<div class="tcard clash ${w===1?'win':w===0?'lose':''} ${o.cls||''}" style="--c:#c8602a">
    <div class="tc-band"><span>動物爭執</span><span class="rel-ico">⚡</span></div>
    <div class="tc-art">${clashArtSVG(id)}${w!=null?`<span class="cl-res">${w?'好結果':'壞結果'}</span>`:''}</div>
    <div class="tc-name">${C.title}</div><div class="tc-text">${CHAR[C.ch].name} ⚡ ${ANIMALS[C.ani].name}</div></div>`;
}
const clashesOf = ch => CLASH.filter(c=>c.ch===ch);

async function checkClash(p, sp, seen){
  if(!state || state.over || !sp) return;
  const pool = sp.type==='eco' ? (ECO_POOL[sp.name]||[]) : (CLASH_COMMON[sp.type]||[]);
  for(const C of clashesOf(p.char)){
    if(!pool.includes(C.ani) || (p.clashes||[]).includes(C.id)) continue;
    const chance = sp.type==='eco' ? ((seen||[]).includes(C.ani) ? .7 : .45) : .25;
    if(Math.random()>=chance) continue;
    await doClash(p, C, sp);
    return;
  }
}
async function doClash(p, C, sp){
  p.clashes=p.clashes||[]; p.clashes.push(C.id);
  let win = Math.random()<C.win.p; const ab=[];
  if(p.char==='volcano'){ win=true; ab.push(abilMark(p,'volcano_genius')); }
  let o = win ? C.win : C.lose; const parts=[];
  if(!win && kfReady(p)){ ab.push(kfUse(p, L`躲開了${ANIMALS[C.ani].name}`)); o={say:'一個閃身躲開，毫髮無傷'}; win=true; }
  if(o.coins){ const n = o.coins<0 ? -Math.min(-o.coins, p.coins) : o.coins; if(n){ p.coins+=n; parts.push(L`${n>0?'+':''}${n} 元`); } }
  if(o.pts){ addPts(p,'clash',o.pts); parts.push(L`${o.pts>0?'+':''}${o.pts} 分`); }
  p.clashRes = p.clashRes||{}; p.clashRes[C.id] = win?1:0;
  const eff = parts.join('、') || '沒有影響';
  floatText(p, parts.join(' ') || '⚡', win?'#5f9472':'#c8602a');
  addLog(p, L`⚡ ${pn(p)} 在${esc(sp.full)}和<b>${ANIMALS[C.ani].name}</b>起了爭執：${C.text}${o.say}（${eff}）`);
  await reveal(p, [{t:'clash', id:C.id, w:win?1:0}, ...ab], `${pn(p)} ⚡ ${ANIMALS[C.ani].name}・${C.title}`, `${C.text}<br>${o.say}　${eff}`);
}

// 角色卡上也標出會跟哪種動物吵架
{
  const relSummary0 = relSummary;
  relSummary = ch => { const cs=clashesOf(ch); return relSummary0(ch) + (cs.length ? `<span class="rh">🐾 ${cs.map(c=>ANIMALS[c.ani].name).join('、')}</span>` : ''); };
}
