'use strict';
/* 台灣道 — 多語系：中文（原文）／English／日本語／ไทย
   做法：
   - 中文原文就是翻譯的鍵。字典在 js/i18n/<語言>.js，只載入目前用到的語言。
   - 會帶入變數的句子用 L`...${x}...` 標記：它回傳一段「訊息記號」字串（JSON 經過 URI 編碼，夾在私用字元之間），
     要等到真正顯示時才依「這台裝置」的語言組成句子。所以連線時房主送出的紀錄，每個人會看到自己選的語言。
   - innerHTML / textContent / insertAdjacentHTML / confirm / alert 都經過 loc()：解開訊息記號，再把中文片段查字典換掉。
   - 地圖插畫、卡圖裡的招牌字（例如「烏龍」「平安」）不翻。 */

const LANGS = [['zh','中文','中'],['en','English','EN'],['ja','日本語','日'],['th','ไทย','ไทย']];
const LANG_KEY = 'taiwandow-lang';
const I18N = {};                 // I18N.en = {'中文原文':'English', ...}
const CJK_RE = /[㐀-鿿豈-﫿]/;
const CJKP_RE = /[，。：；、（）「」『』！？・～　]/;
const KANA_RE = /[\u3041-\u309f\u30a1-\u30fa\u30fc]/;   // 平假名、片假名（不含中文也會用的「・」）          // 已經是日文（有假名）就不再查字典
const jaDone = s => LANG==='ja' && KANA_RE.test(s);
// 日文：已經翻好的部分（有假名）跟還沒翻的中文混在同一段時，把中文的部分挑出來翻
let JAVALS=null, JAVFOR=null, JAONLY=null, JASUB=null;
const CJK_RUN=/[㐀-鿿豈-﫿]+/g;
function jaMix(run, fn){
  const d=dictOf();
  if(JAVFOR!==d){                       // 日文譯文裡出現過的漢字詞，以及只有日文才會用的字（点、駅、渓…）
    JAVFOR=d; const vs=Object.values(d); JAVALS=new Set(vs); JASUB=new Set();
    vs.forEach(v=>(v.match(CJK_RUN)||[]).forEach(r=>JASUB.add(r)));
    const zk=new Set(Object.keys(d).join('')), jo=new Set();
    for(const ch of vs.join('')) if(CJK_RE.test(ch) && !zk.has(ch)) jo.add(ch);
    JAONLY=jo;
  }
  // 這一段的每個漢字詞都在日文譯文裡用過 → 視為日文，不再翻（也讓重複翻譯不會越疊越長）
  const jaish = c => JAVALS.has(c) || (c.match(CJK_RUN)||[]).every(r=>JASUB.has(r) || [...r].some(ch=>JAONLY.has(ch)));
  const toks=[];
  for(const part of run.split(/(<[^>]+>)/)){
    if(!part) continue;
    if(part[0]==='<'){ toks.push([part,'t']); continue; }
    for(const bit of part.split(/(?<=[。！？：，；、）」』])|(?=[（「『])/)){
      if(!bit) continue;
      const c=bit.trim();
      toks.push([bit, KANA_RE.test(c) ? 'j' : (!CJK_RE.test(c) || jaish(c)) ? 'n' : 'z']);
    }
  }
  if(!toks.some(t=>t[1]==='z')) return run;
  let out='';
  for(let i=0;i<toks.length;){
    if(toks[i][1]!=='z'){ out+=toks[i][1]==='j' ? toks[i][0].replace(/，/g,'、') : toks[i][0]; i++; continue; }
    let j=i, last=i;
    while(j<toks.length && toks[j][1]!=='j'){ if(toks[j][1]==='z') last=j; j++; }
    if(j-1>last){                       // 後面接的漢字（例如「獲得 3 元」）如果跟前面合起來剛好是一整句，就整句翻
      const all=toks.slice(i,j).map(t=>t[0]).join(''), w=fn(all);
      if(jaish(w.replace(/<[^>]+>/g,''))){ if(window.__JAMIX) window.__JAMIX.push([all,w]); out+=w; i=j; continue; }
    }
    const ch=toks.slice(i,last+1).map(t=>t[0]).join(''), r=fn(ch);
    if(window.__JAMIX && r!==ch) window.__JAMIX.push([ch,r]);
    out+=r;
    i=last+1;
  }
  return out;
}
let LANG = (function detect(){
  const ok = l => LANGS.some(x=>x[0]===l);
  try{
    const q = new URLSearchParams(location.search).get('lang'); if(ok(q)) return q;
    const s = localStorage.getItem(LANG_KEY); if(ok(s)) return s;
  }catch(e){}
  if(navigator.webdriver) return 'zh';
  const ls = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language||'zh']).map(x=>String(x).toLowerCase());
  if(ls.some(x=>x.startsWith('zh'))) return 'zh';
  for(const x of ls){ if(x.startsWith('ja')) return 'ja'; if(x.startsWith('th')) return 'th'; if(x.startsWith('en')) return 'en'; }
  return 'en';
})();
const dictOf = () => I18N[LANG] || {};
const I18N_MISS = new Set();
const i18nMiss = s => { if(LANG!=='zh' && s && s.length>1 && I18N_MISS.size<4000 && !(LANG==='ja' && !/[\u3400-\u9fff]/.test(s))) I18N_MISS.add(s); };

/* ---------- 訊息記號 ---------- */
const MK0='', MK1='', MK_RE=/([^]*)/g;
// 只編碼會跟 HTML 或記號本身衝突的字元，中文維持原字（連線傳輸比較省）
const mkEnc = s => s.replace(/[%<>&"'\uE000\uE001]/g, c => c.charCodeAt(0)<128 ? '%'+c.charCodeAt(0).toString(16).toUpperCase().padStart(2,'0') : encodeURIComponent(c));
function L(strs, ...vals){
  let k=strs[0];
  for(let i=0;i<vals.length;i++) k += '{'+i+'}' + strs[i+1];
  return MK0 + mkEnc(JSON.stringify([k, vals.map(v=> typeof v==='number' ? v : v==null ? '' : String(v))])) + MK1;
}
// 用現成的句型（含 {0}、{1}）組訊息，例如資料裡寫好的台詞
const Lk = (k, ...vals) => MK0 + mkEnc(JSON.stringify([k, vals.map(v=> typeof v==='number' ? v : v==null ? '' : String(v))])) + MK1;
function locMsg(k, v){
  let t = k;
  if(LANG!=='zh'){ const d=dictOf(); if(d[k]!=null) t=d[k]; else i18nMiss(k); }
  return t.replace(/\{(\d+)\}/g, (_,i)=>{ const x=v[+i]; return x==null ? '' : typeof x==='number' ? String(x) : loc(x); });
}
function loc(s){
  s = String(s==null?'':s);
  if(s.indexOf(MK0)>=0) s = s.replace(MK_RE, (m,p,off,all)=>{ try{ const [k,v]=JSON.parse(decodeURIComponent(p)); let t=locMsg(k, v||[]); if((LANG==='en'||LANG==='th') && /[.!?;:)]$/.test(t)){ const nx=all.charAt(off+m.length); if(nx && !/[\s<.,;:!?)\]”]/.test(nx)) t+=' '; } return t; }catch(e){ return ''; } });
  if(LANG==='zh' || !(CJK_RE.test(s) || (LANG!=='ja' && CJKP_RE.test(s)))) return LANG==='en' ? enFix(s) : s;
  s = trHTML(s);
  return LANG==='en' ? enFix(s) : LANG==='th' ? s.replace(/([!?]) ([”)])/g,'$1$2') : s;
}
// 英文單複數、標點的小修正
const enFix = s => s.replace(/(^|[^\d.])([+\-−]?1) (coin|pt|space|card|kind|item|dish|player|blessing|species|set|encounter|time)s\b/g, '$1$2 $3').replace(/([!?]) ([”)])/g,'$1$2');
function locText(s){
  const h = loc(s);
  return h.indexOf('<')<0 && h.indexOf('&')<0 ? h : h.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
}
function locIn(lang, s){ const keep=LANG; LANG=lang; try{ return loc(s); } finally{ LANG=keep; } }
// 只翻一個詞（不含 HTML）：給地圖標籤、寬度計算等用
const tr = s => (LANG==='zh' || s==null) ? s : trText(String(s));

/* ---------- 數字＋單位、標點 ---------- */
const UNIT = {
  en:{pts:n=>`${n} pt${Math.abs(n)===1?'':'s'}`, coin:n=>`${n} coin${Math.abs(n)===1?'':'s'}`, rank:n=>`#${n}`, card:n=>`${n} card${n==1?'':'s'}`, step:n=>`${n} space${n==1?'':'s'}`, times:n=>`${n}×`, kind:n=>`${n} kind${n==1?'':'s'}`, item:n=>`${n} item${n==1?'':'s'}`, dish:n=>`${n} dish${n==1?'':'es'}`, ppl:n=>`${n} player${n==1?'':'s'}`},
  ja:{pts:n=>`${n}点`, coin:n=>`${n}元`, rank:n=>`${n}位`, card:n=>`${n}枚`, step:n=>`${n}マス`, times:n=>`${n}回`, kind:n=>`${n}種`, item:n=>`${n}個`, dish:n=>`${n}品`, ppl:n=>`${n}人`},
  th:{pts:n=>`${n} คะแนน`, coin:n=>`${n} เหรียญ`, rank:n=>`อันดับ ${n}`, card:n=>`${n} ใบ`, step:n=>`${n} ช่อง`, times:n=>`${n} ครั้ง`, kind:n=>`${n} ชนิด`, item:n=>`${n} ชิ้น`, dish:n=>`${n} จาน`, ppl:n=>`${n} คน`},
};
const UNIT_RE = [
  [/([+\-−]?\d+)\s*分(?!鐘)/g,'pts'], [/([+\-−]?\d+)\s*元/g,'coin'], [/第\s*(\d+)\s*名/g,'rank'], [/(\d+)\s*張/g,'card'], [/(\d+)\s*格/g,'step'],
  [/(\d+)\s*次/g,'times'], [/(\d+)\s*種/g,'kind'], [/(\d+)\s*件/g,'item'], [/(\d+)\s*道/g,'dish'], [/(\d+)\s*人/g,'ppl'],
];
function trUnits(s){
  const U=UNIT[LANG]; if(!U) return s;
  UNIT_RE.forEach(([re,k])=>{ s=s.replace(re, (m,n)=>{ const sign=/^[+\-−]/.test(n)?n[0]:''; const v=U[k](Math.abs(+n.replace('−','-'))); return sign+v; }); });
  return s;
}
const PUNCT = {'，':', ','。':'. ','：':': ','；':'; ','、':', ','（':' (','）':') ','「':'“','」':'”','『':'“','』':'”','！':'! ','？':'? ','・':' · ','～':'~','　':' '};
const punct = s => LANG==='ja' ? s.replace(/，/g,'、') : s.replace(/[，。：；、（）「」『』！？・～　]/g, c=>PUNCT[c]);
const SEP_RE = /([・、，,。：:；;（）()「」『』【】\[\]⚡❤💚🐾｜|／/→›‹＋×—–～！!？?…]+)/;
const EDGE_RE = /^([\s，。：；、（）「」『』！？・～　…,.:;!?()—✦◇✓♥⚡💚🐾📍⏳]*)([\s\S]*?)([\s，。：；、（）「」『』！？・～　…,.:;!?()—✦◇✓♥⚡💚🐾📍⏳]*)$/;
const SYM_RE = /^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u;
// 查字典：先查原樣，再查去掉頭尾標點、符號、表情的版本
// 把切掉的頭尾標點接回去；譯文自己已經把括號、引號配好對時，就不要再多接一個
const QO='「『“', QC='」』”', PO='（(', PC='）)';
const balOf = (s, o, c) => { let n=0; for(const ch of s){ if(o.includes(ch)) n++; else if(c.includes(ch)) n--; } return n; };
function edgeJoin(pre, v, post){
  for(const [o,c] of [[QO,QC],[PO,PC]]){
    let n=balOf(pre+v+post, o, c);
    while(n<0){ const i=[...post].findIndex(ch=>c.includes(ch)); if(i<0) break; post=[...post].filter((_,j)=>j!==i).join(''); n++; if(!post.trim()) post=''; }
    while(n>0){ const a=[...pre], i=a.findIndex(ch=>o.includes(ch)); if(i<0) break; pre=a.filter((_,j)=>j!==i).join(''); n--; if(!pre.trim()) pre=''; }
  }
  return pre+v+post;
}
function look(x){
  const d=dictOf(); if(d[x]!=null) return d[x];
  let m=x.match(EDGE_RE);
  if(m && m[2] && (m[1]||m[3]) && d[m[2]]!=null) return edgeJoin(punct(m[1]), d[m[2]], punct(m[3]));
  m=x.match(SYM_RE);
  if(m && m[2] && (m[1]||m[3]) && d[m[2]]!=null) return edgeJoin(punct(m[1]), d[m[2]], punct(m[3]));
  if(/\s{2,}|\n/.test(x)){ const y=x.replace(/\s+/g,' '); if(d[y]!=null) return d[y]; }
  return null;
}
const doneEnough = (out, core) => LANG==='ja' ? out!==core : !CJK_RE.test(out);
function trText(s){
  if(!CJK_RE.test(s)) return CJKP_RE.test(s) ? punct(s) : s;
  if(jaDone(s)) return jaMix(s, trText);
  const lead=s.match(/^\s*/)[0], trail=s.match(/\s*$/)[0], core=s.trim();
  let r=look(core); if(r!=null) return lead+r+trail;
  const u=trUnits(core);
  if(!CJK_RE.test(u)) return lead+punct(u)+trail;
  r=look(u); if(r!=null) return lead+r+trail;
  // 一句一句查
  const sents = core.split(/(?<=[。！？])/);
  if(sents.length>1){ const tt=sents.map(x=>look(x.trim())); if(tt.every(x=>x!=null)) return lead+tt.join(LANG==='ja'?'':' ').trim()+trail; }
  // 整段找字典裡最長的片語替換
  const sub = trSub(core);
  if(LANG==='ja' ? sub!==trUnits(core) : !CJK_RE.test(sub)) return lead+punct(sub).replace(/\s{2,}/g,' ')+trail;
  // 拆成詞再查
  const out = core.split(SEP_RE).map(t=>{
    if(!t) return '';
    if(!CJK_RE.test(t)) return punct(t);
    let v=look(t.trim()); if(v!=null) return t.match(/^\s*/)[0]+v+t.match(/\s*$/)[0];
    const tu=trUnits(t); if(!CJK_RE.test(tu)) return tu;
    v=look(tu.trim()); if(v!=null) return v;
    if(/\s/.test(tu.trim())){ const w=tu.split(/(\s+)/).map(w=> !CJK_RE.test(w) ? w : (look(w) ?? trSub(w))).join(''); if(doneEnough(w,tu)) return w; }
    const sb=trSub(tu); return sb;
  }).join('');
  if(LANG==='ja' ? out===core : CJK_RE.test(out)) i18nMiss(core);
  return lead+out.replace(/\s{2,}/g,' ')+trail;
}
// 片語索引：依第一個字分組、由長到短
let SUBIDX=null, SUBFOR=null;
function trSub(s){
  const d=dictOf();
  if(SUBFOR!==d){ SUBFOR=d; SUBIDX={}; Object.keys(d).forEach(k=>{ if(k.length<2 || !CJK_RE.test(k) || k.indexOf('{')>=0 || k.indexOf('<')>=0) return; (SUBIDX[k[0]]=SUBIDX[k[0]]||[]).push(k); }); Object.values(SUBIDX).forEach(a=>a.sort((x,y)=>y.length-x.length)); }
  let out='', i=0;
  while(i<s.length){
    const c=s[i], cand=SUBIDX[c];
    if(cand){ const k=cand.find(k=>s.startsWith(k,i)); if(k){ const v=d[k]; const pre=out && /[A-Za-z0-9]$/.test(out) && LANG==='en' ? ' ' : ''; out+=pre+v; i+=k.length; continue; } }
    out+=c; i++;
  }
  return trUnits(out);
}
const INLINE_TAG = /^(b|i|em|strong|small|span|br|u|s|sup|sub|mark|code|wbr)$/;
const SVG_TR = /\bclass="[^"]*\b(lbl|lm|tag|cty|sea-lbl|isl-lbl|cart-t|cart-s|brt|i18n)\b/;
const unAttr = v => v.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const enAttr = v => String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// 一段文字頭尾如果夾著沒成對的標籤（例如圖示後面的 </span>），查字典時先拿掉
function edgeTags(run){
  let pre='', post='', mid=run, m;
  while((m=mid.match(/^\s*<\/[^>]+>/))){ pre+=m[0]; mid=mid.slice(m[0].length); }
  while((m=mid.match(/^\s*<([a-zA-Z]+)\b[^>]*>/)) && !new RegExp('</'+m[1]+'>').test(mid.slice(m[0].length))){ pre+=m[0]; mid=mid.slice(m[0].length); }
  while((m=mid.match(/<([a-zA-Z]+)\b[^>]*>\s*$/)) && !/\/>\s*$/.test(m[0])){ post=m[0]+post; mid=mid.slice(0,-m[0].length); }
  while((m=mid.match(/<\/([a-zA-Z]+)>\s*$/)) && !new RegExp('<'+m[1]+'\\b').test(mid.slice(0,-m[0].length))){ post=m[0]+post; mid=mid.slice(0,-m[0].length); }
  return [pre, mid, post];
}
function trRun(run){
  if(jaDone(run.replace(/<[^>]+>/g,''))) return jaMix(run, trRun);
  if(!CJK_RE.test(run)) return CJKP_RE.test(run) && LANG!=='ja' ? run.split(/(<[^>]+>)/).map(x=>x[0]==='<'?x:punct(x)).join('') : run;
  const lead=run.match(/^\s*/)[0], trail=run.match(/\s*$/)[0];
  const [pre, core0, post] = edgeTags(run.trim()), core=core0.trim();
  let r=look(core); if(r!=null) return lead+pre+r+post+trail;
  if(core.indexOf('<')<0) return lead+pre+trText(core)+post+trail;
  r=look(trUnits(core)); if(r!=null) return lead+pre+r+post+trail;
  const out = core.split(/(<[^>]+>)/).map(x=> x[0]==='<' ? x : trText(x)).join('');
  return lead+pre+out+post+trail;
}
function trHTML(h){
  h = h.replace(/\b(title|placeholder|aria-label|alt)="([^"]*)"/g, (m,a,v)=> CJK_RE.test(v) ? `${a}="${enAttr(trText(unAttr(v)))}"` : m);
  const parts = h.split(/(<[^>]+>)/);
  let out='', run='';
  const tstack=[];                      // SVG <text>：只翻地圖標籤
  const skip = () => tstack.length && !tstack[tstack.length-1];
  const flush = () => { if(run){ out += skip() ? run : trRun(run); run=''; } };
  for(const part of parts){
    if(!part) continue;
    if(part[0]!=='<'){ run+=part; continue; }
    const m=part.match(/^<\/?([a-zA-Z0-9-]+)/), tag=m?m[1].toLowerCase():'';
    if(INLINE_TAG.test(tag)){ run+=part; continue; }
    flush();
    if(tag==='text'){
      if(part[1]==='/') tstack.pop();
      else if(!part.endsWith('/>')) tstack.push(SVG_TR.test(part));
    }
    out+=part;
  }
  flush();
  return out;
}

/* ---------- 所有顯示文字的出口都經過 loc() ---------- */
const needsLoc = v => typeof v==='string' && (v.indexOf(MK0)>=0 || (LANG!=='zh' && (CJK_RE.test(v) || (LANG!=='ja' && CJKP_RE.test(v)))));
const IH = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
const TC = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
const NV = Object.getOwnPropertyDescriptor(Node.prototype, 'nodeValue');
(function patchSinks(){
  Object.defineProperty(Element.prototype, 'innerHTML', {configurable:true, enumerable:IH.enumerable, get:IH.get,
    set(v){ IH.set.call(this, needsLoc(v) ? loc(v) : v); }});
  Object.defineProperty(Node.prototype, 'textContent', {configurable:true, enumerable:TC.enumerable, get:TC.get,
    set(v){ TC.set.call(this, needsLoc(v) ? locText(v) : v); }});
  const ia = Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML = function(pos, html){ return ia.call(this, pos, needsLoc(html) ? loc(html) : html); };
  const c0=window.confirm.bind(window), a0=window.alert.bind(window), p0=window.prompt.bind(window);
  window.confirm = m => c0(locText(m)); window.alert = m => a0(locText(m)); window.prompt = (m,d) => p0(locText(m), d);
})();

/* ---------- index.html 裡寫死的文字 ---------- */
const I18N_ORIG = new Map();          // element/node -> 原文
function i18nStatic(root){
  const visit = el => {
    if(el.classList && (el.classList.contains('seal') || el.classList.contains('hero-seal'))) return;   // 「台」字印章是標誌，不翻
    for(const a of ['title','placeholder','aria-label']){
      const v=el.getAttribute && el.getAttribute(a);
      if(v && CJK_RE.test(v)){ el.dataset['i18n_'+a.replace('-','_')]=v; }
    }
    const kids=[...el.childNodes];
    const hasText = kids.some(n=>n.nodeType===3 && CJK_RE.test(n.nodeValue));
    const allInline = kids.every(n=>n.nodeType!==1 || (INLINE_TAG.test(n.tagName.toLowerCase()) && !n.id && !n.children.length));
    if(hasText && allInline && el.tagName!=='SCRIPT' && el.tagName!=='STYLE' && el.tagName!=='text'){ I18N_ORIG.set(el, IH.get.call(el)); return; }
    kids.forEach(n=>{
      if(n.nodeType===3 && CJK_RE.test(n.nodeValue)) I18N_ORIG.set(n, n.nodeValue);
      else if(n.nodeType===1 && n.tagName!=='SCRIPT' && n.tagName!=='STYLE' && n.tagName.toLowerCase()!=='svg') visit(n);
    });
  };
  visit(root);
}
function i18nApplyStatic(){
  I18N_ORIG.forEach((o,n)=>{
    if(n.nodeType===3) NV.set.call(n, LANG==='zh' ? o : trText(o));
    else IH.set.call(n, LANG==='zh' ? o : trRun(o));
  });
  document.querySelectorAll('[data-i18n_title],[data-i18n_placeholder],[data-i18n_aria_label]').forEach(el=>{
    for(const a of ['title','placeholder','aria-label']){ const o=el.dataset['i18n_'+a.replace('-','_')]; if(o) el.setAttribute(a, LANG==='zh'?o:trText(o)); }
  });
  if(!i18nApplyStatic.title) i18nApplyStatic.title=document.title;
  document.title = LANG==='zh' ? i18nApplyStatic.title : (dictOf()['台灣道 Taiwandō — 從基隆到墾丁的環島旅行桌遊'] || 'Taiwandō');
  document.documentElement.lang = {zh:'zh-Hant-TW', en:'en', ja:'ja', th:'th'}[LANG];
  document.documentElement.dataset.lang = LANG;
  document.querySelectorAll('.langcur').forEach(b=>TC.set.call(b, LANGS.find(x=>x[0]===LANG)[b.id==='btnLang'?2:1]));
}

/* ---------- 載入字典、切換語言 ---------- */
const I18N_VER = '3';
function loadLang(l, cb){
  if(l==='zh' || I18N[l]) return cb();
  const s=document.createElement('script'); s.src=`js/i18n/${l}.js?v=${I18N_VER}`; s.onload=cb; s.onerror=cb; document.head.appendChild(s);
}
function setLang(l){
  if(l===LANG || !LANGS.some(x=>x[0]===l)) return;
  loadLang(l, ()=>{
    LANG=l; try{ localStorage.setItem(LANG_KEY, l); }catch(e){}
    i18nApplyStatic();
    document.querySelectorAll('*').forEach(el=>{ if(el._h!==undefined) el._h=null; });
    window.dispatchEvent(new Event('langchange'));
  });
}
function pickLang(){
  const sh=openModal(`<h2 class="language-title">語言 Language</h2><div class="langs">${LANGS.map(([k,name])=>`<button class="langbtn ${k===LANG?'on':''}" data-l="${k}">${name}</button>`).join('')}</div>`, true);
  // 選單本身不翻，四種語言都照原樣顯示
  sh.querySelectorAll('.langbtn').forEach(b=>{ TC.set.call(b, LANGS.find(x=>x[0]===b.dataset.l)[1]); b.onclick=()=>{ closeModal(); setLang(b.dataset.l); }; });
}
// 目前語言的字典要在其他程式之前就位
if(LANG!=='zh') document.write(`<script src="js/i18n/${LANG}.js?v=${I18N_VER}"><\/script>`);
i18nStatic(document.body);
