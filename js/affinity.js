'use strict';
/* 台灣道 — 動物親和
   每個角色都有一種特別投緣的動物。把牠收進圖鑑時多拿分數（越難遇到加越多），並翻出一張親和卡。
   自己探索時牠比較願意靠近（較容易遇到、較容易看清楚），請導遊時導遊一定會帶去看。 */

const AFF = [
  {id:'a_photo',   ch:'photo',   ani:'swinhoe',     pts:3, title:'夢幻之鳥',     text:'藍腹鷴在鏡頭前慢慢走過，阿光守了三天終於等到。'},
  {id:'a_courier', ch:'courier', ani:'muntjac',     pts:3, title:'宵夜之友',     text:'半夜送餐常在山路遇到山羌，牠們一點也不怕小胖。'},
  {id:'a_foodie',  ch:'foodie',  ani:'salmon',      pts:4, title:'不能吃的鮭魚', text:'寫過一百篇鮭魚料理的阿嬌，第一次看到國寶鮭魚，感動到忘了拍照。'},
  {id:'a_chief',   ch:'chief',   ani:'chulo',       pts:4, title:'竹林守護者',   text:'里長伯帶里民一起顧竹林，諸羅樹蛙在他的手電筒下現身。'},
  {id:'a_grandpa', ch:'grandpa', ani:'sika',        pts:4, title:'課本外的鹿',   text:'小時候課本寫梅花鹿在野外絕跡了，阿公親眼看到復育的鹿群，眼眶都紅了。'},
  {id:'a_hipster', ch:'hipster', ani:'swallowtail', pts:4, title:'鳳蝶之詩',     text:'一隻寬尾鳳蝶停在小鹿的筆記本上，她當場寫了一首詩。'},
  {id:'a_devotee', ch:'devotee', ani:'sambar',      pts:3, title:'吃素的同道',   text:'慈心發現水鹿也只吃草，覺得遇到了同道中人。'},
  {id:'a_busker',  ch:'busker',  ani:'moltrecht',   pts:3, title:'樹蛙合唱團',   text:'阿吉一彈吉他，整片樹林的莫氏樹蛙都跟著唱和。'},
  {id:'a_tycoon',  ch:'tycoon',  ani:'dolphin',     pts:3, title:'白海豚基金會', text:'陳董當場捐了一筆錢保育白海豚，名字刻上了解說牌。'},
  {id:'a_student', ch:'student', ani:'bear',        pts:3, title:'本尊現身',     text:'在紀念品上看過一百次的台灣黑熊，莉莉終於看到本尊。'},
  {id:'a_cat',     ch:'cat',     ani:'leopardcat',  pts:3, title:'遠房表親',     text:'阿奇和石虎隔著草叢對看了好久，好像認出了親戚。'},
  {id:'a_punk',    ch:'punk',    ani:'magpie',      pts:3, title:'這才叫帥',     text:'紅嘴、藍身、長尾巴，阿至說這才是山裡最帥的。'},
  {id:'a_cyclist', ch:'cyclist', ani:'serow',       pts:3, title:'爬坡比賽',     text:'阿風騎上陡坡，長鬃山羊在旁邊的峭壁跳上跳下陪他比賽。'},
  {id:'a_migrant', ch:'migrant', ani:'pangolin',    pts:3, title:'家鄉的老朋友', text:'阿迪的家鄉也有穿山甲，他知道要安安靜靜地等牠出來。'},
  {id:'a_atayal',  ch:'atayal',  ani:'marten',      pts:3, title:'山裡的痕跡',   text:'瓦旦看懂黃喉貂留下的足跡，帶大家找到了牠。'},
  {id:'a_ranger',  ch:'ranger',  ani:'leopardcat',  pts:3, title:'救過的石虎',   text:'阿樹救傷過的石虎回到山裡，今天在步道邊回頭看了他一眼。'},
  {id:'a_volcano', ch:'volcano', ani:'salamander',  pts:4, title:'活化石證人',   text:'屯哥說觀霧山椒魚從冰河時期活到現在，一定見過大屯火山上次爆發。'},
  {id:'a_consort', ch:'consort', ani:'mikado',      pts:3, title:'皇家之鳥',     text:'「迷霧中的王者」緩緩走出，琳妃說這才配得上宮裡的御花園。'},
];
const AFF_BY_ID = Object.fromEntries(AFF.map(a=>[a.id,a]));
const affsOfChar = ch => AFF.filter(a=>a.ch===ch);
const affOf = (p, k) => p ? AFF.find(a=>a.ch===p.char && a.ani===k) || null : null;
const affPts = (p, k) => { const a=affOf(p,k); return a ? a.pts : 0; };

// 剛收進圖鑑時呼叫：加分、記下來，回傳要一起翻開的卡和說明文字
function affGain(p, k){
  const A=affOf(p,k), none={specs:[], log:'', sub:''};
  if(!A || (p.affs||[]).includes(A.id)) return none;
  p.affs=p.affs||[]; p.affs.push(A.id);
  addPts(p,'aff',A.pts);
  floatText(p, `💚+${A.pts}`, '#4f8a5c');
  return {specs:[{t:'aff', id:A.id}], log:L`，💚 親和「${A.title}」<b>+${A.pts} 分</b>`, sub:L`・💚 親和 +${A.pts}`};
}

function affArtSVG(id){
  const A=AFF_BY_ID[id], P=PEOPLE[A.ch];
  return memo('aff:'+id, ()=>`<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="60" fill="#4f8a5c" opacity=".07"/><path d="M0 52q40 -6 80 0V60H0z" fill="#4f8a5c" opacity=".1"/>
    <g transform="translate(-15,14) scale(.66)">${P.art}</g><g transform="translate(33,13) scale(.6)">${ANI_ART[A.ani]||''}</g>
    <g transform="translate(40,13)"><circle r="7.4" fill="#fbf6ea" stroke="#4f8a5c" stroke-width="1.2"/><path d="M0 4.6C-6 0 -5.6 -4.6 -2.6 -4.6C-1.2 -4.6 -.4 -3.6 0 -2.6C.4 -3.6 1.2 -4.6 2.6 -4.6C5.6 -4.6 6 0 0 4.6Z" fill="#6cbf7e" stroke="#2f6a3e" stroke-width=".5"/></g>
    <circle cx="31" cy="22" r=".9" fill="#6cbf7e"/><circle cx="49" cy="21" r="1.1" fill="#6cbf7e"/><circle cx="46" cy="27" r=".7" fill="#6cbf7e"/><rect width="80" height="60" fill="url(#gArtLight)"/></svg>`);
}
function affCardHTML(id, o={}){
  const A=AFF_BY_ID[id]; if(!A || !PEOPLE[A.ch] || !ANIMALS[A.ani]) return '';
  return `<div class="tcard aff ${o.cls||''}" style="--c:#4f8a5c">
    <div class="tc-band"><span>動物親和</span><span class="coin pts">+${A.pts}</span></div>
    <div class="tc-art">${affArtSVG(id)}</div>
    <div class="tc-name">${A.title}</div><div class="tc-text">${A.text}</div></div>`;
}

// 角色卡上標出親和的動物
{
  const relSummary1 = relSummary;
  relSummary = ch => { const as=affsOfChar(ch); return relSummary1(ch) + (as.length ? `<span class="rh">💚 ${as.map(a=>ANIMALS[a.ani].name).join('、')}</span>` : ''); };
}

// 在風景格也可能巧遇親和的動物（山景、海景、田景各有常見的動物），巧遇就直接收進圖鑑
const AFF_SIGHT = {
  mt:['bear','mikado','sambar','marten','serow','muntjac','swinhoe','magpie','salamander','salmon','swallowtail','moltrecht','pangolin'],
  sea:['dolphin'],
  field:['chulo','sika','leopardcat'],
};
async function affSight(p, sp){
  if(!state || state.over || !sp) return;
  const A = affsOfChar(p.char).find(a=>(AFF_SIGHT[sp.type]||[]).includes(a.ani) && !(p.animals||[]).includes(a.ani));
  if(!A || Math.random()>=.3) return;
  const pts=addAnimal(p, A.ani), af=affGain(p, A.ani);
  addLog(p, L`${pn(p)} 在${esc(sp.full)}巧遇最投緣的<b>${ANIMALS[A.ani].name}</b>，收進圖鑑 <b>+${pts} 分</b>${af.log}`);
  await reveal(p, [{t:'ani', id:A.ani}, ...af.specs], L`${pn(p)} 在${esc(sp.full)}巧遇${ANIMALS[A.ani].name}`, L`${ANIMALS[A.ani].tag}・+${pts} 分${af.sub}`);
}
