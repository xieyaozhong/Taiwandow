'use strict';
/* 台灣道 — online play over a public MQTT relay (MQTT 3.1.1 over secure WebSocket).
   The host's device runs the game; other phones send their decisions and receive the shared state. */

const BROKERS = (()=>{
  const q = new URLSearchParams(location.search).get('broker');
  if(q) return q.split(',').filter(Boolean);
  return ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
})();
const TOPIC_ROOT = 'taiwandow/v1/';

/* ---------- minimal MQTT client ---------- */
class MiniMQTT {
  constructor(url, clientId){ this.url=url; this.cid=clientId; this.buf=new Uint8Array(0); this.subs=new Set(); this.pid=1; this.onmessage=null; this.onstatus=null; this.closedByUser=false; this.retry=0; this.connected=false; }
  static str(s){ const b=new TextEncoder().encode(s); const o=new Uint8Array(2+b.length); o[0]=b.length>>8; o[1]=b.length&255; o.set(b,2); return o; }
  static cat(...parts){ let n=0; parts.forEach(p=>n+=p.length); const o=new Uint8Array(n); let k=0; parts.forEach(p=>{ o.set(p,k); k+=p.length; }); return o; }
  static pkt(type, flags, body){ const len=[]; let n=body.length; do{ let d=n%128; n=Math.floor(n/128); if(n>0) d|=128; len.push(d); }while(n>0); return MiniMQTT.cat(new Uint8Array([(type<<4)|flags, ...len]), body); }
  connect(timeout=6000){
    return new Promise((resolve, reject)=>{
      let done=false;
      const fail = e => { if(done) return; done=true; try{ this.ws && this.ws.close(); }catch(_){} reject(e); };
      let ws;
      try{ ws = new WebSocket(this.url, ['mqtt']); }catch(e){ return fail(e); }
      this.ws = ws; ws.binaryType = 'arraybuffer';
      const timer = setTimeout(()=>fail(new Error('timeout')), timeout);
      ws.onopen = () => {
        const body = MiniMQTT.cat(MiniMQTT.str('MQTT'), new Uint8Array([4, 0x02, 0, 30]), MiniMQTT.str(this.cid));
        ws.send(MiniMQTT.pkt(1, 0, body));
      };
      ws.onmessage = e => this._data(new Uint8Array(e.data));
      ws.onerror = () => fail(new Error('ws error'));
      ws.onclose = () => {
        clearTimeout(timer);
        const was = this.connected; this.connected=false; clearInterval(this.ping);
        if(!done){ fail(new Error('closed')); return; }
        if(was && !this.closedByUser){ this.onstatus && this.onstatus('reconnecting'); this._reconnect(); }
      };
      this._onConnack = rc => {
        clearTimeout(timer);
        if(rc!==0) return fail(new Error('refused '+rc));
        done=true; this.connected=true; this.retry=0;
        this.ping = setInterval(()=>{ try{ this.ws.send(new Uint8Array([0xC0,0])); }catch(_){} }, 20000);
        this.subs.forEach(t=>this._sendSub(t));
        this.onstatus && this.onstatus('online');
        resolve(this);
      };
    });
  }
  _reconnect(now){
    if(this.reconnecting || this.closedByUser) return;
    this.reconnecting=true;
    const wait = now ? 0 : Math.min(15000, 1000*Math.pow(2, this.retry++));
    setTimeout(()=>{ if(this.closedByUser){ this.reconnecting=false; return; } this.connect().then(()=>{ this.reconnecting=false; if(this.closedByUser){ this.close(); return; } this.onreconnect && this.onreconnect(); }).catch(()=>{ this.reconnecting=false; this._reconnect(); }); }, wait);
  }
  _data(chunk){
    this.buf = MiniMQTT.cat(this.buf, chunk);
    while(this.buf.length>=2){
      let mult=1, len=0, i=1, byte;
      do{ if(i>=this.buf.length) return; byte=this.buf[i++]; len+=(byte&127)*mult; mult*=128; }while(byte&128);
      if(this.buf.length < i+len) return;
      const type=this.buf[0]>>4, flags=this.buf[0]&15, body=this.buf.subarray(i,i+len);
      this._handle(type, flags, body);
      this.buf = this.buf.slice(i+len);
    }
  }
  _handle(type, flags, body){
    if(type===2) this._onConnack && this._onConnack(body[1]);
    else if(type===3){
      const tl=(body[0]<<8)|body[1], topic=new TextDecoder().decode(body.subarray(2,2+tl));
      let off=2+tl; const qos=(flags>>1)&3; if(qos>0) off+=2;
      const payload=new TextDecoder().decode(body.subarray(off));
      if(this.onmessage) try{ this.onmessage(topic, payload, !!(flags&1)); }catch(e){ console.error(e); }
    }
  }
  _sendSub(topic){ const id=this.pid++ & 0xffff || 1; this.ws.send(MiniMQTT.pkt(8, 2, MiniMQTT.cat(new Uint8Array([id>>8, id&255]), MiniMQTT.str(topic), new Uint8Array([0])))); }
  subscribe(topic){ this.subs.add(topic); if(this.connected) this._sendSub(topic); }
  publish(topic, text, retain=false){
    if(!this.connected) return false;
    const body = MiniMQTT.cat(MiniMQTT.str(topic), new TextEncoder().encode(text));
    try{ this.ws.send(MiniMQTT.pkt(3, retain?1:0, body)); return true; }catch(_){ return false; }
  }
  close(){ this.closedByUser=true; clearInterval(this.ping); try{ this.ws.send(new Uint8Array([0xE0,0])); this.ws.close(); }catch(_){} }
}

/* ---------- session ---------- */
const NET = {
  mode:'local', id:null, name:'', char:'random', room:null, broker:null, mq:null,
  lobby:[], started:false, seen:{}, pending:null, waiter:null, nonce:0, seq:0, lastSeq:-1,
  myPrompt:null, bcastT:0, status:'', shownResults:false,
};
const SESSION_KEY='taiwandow-session';
NET.id = (store.get('taiwandow-cid')) || ('c'+Math.random().toString(36).slice(2,10));
store.set('taiwandow-cid', NET.id);
const T = k => TOPIC_ROOT + NET.room + '/' + k;
const isOnline = () => NET.mode!=='local';
const isHost = () => NET.mode==='host';
const isClient = () => NET.mode==='client';
function isMine(p){ if(!p || p.ai) return false; if(!isOnline()) return true; return !!(state && state.owners && state.owners[p.id]===NET.id); }
function ownerOf(p){ return state && state.owners ? state.owners[p.id] : null; }
function roomCode(){ const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s=''; for(let i=0;i<5;i++) s+=A[rnd(A.length)]; return s; }
function setNetStatus(st){
  NET.status=st;
  document.body.classList.toggle('online', isOnline());
  const el=document.getElementById('netpill'); if(!el) return;
  if(!isOnline()){ el.hidden=true; return; }
  el.hidden=false;
  el.className='netpill '+(st==='online'?'ok':st==='reconnecting'?'warn':'');
  el.innerHTML = `${st==='online'?'●':'○'} ${NET.room}${isHost()?' · 房主':isClient()&&state&&!Object.values(state.owners||{}).includes(NET.id)?' · 觀戰':''}`;
}
const newMQ = url => new MiniMQTT(url, 'twd-'+NET.id+'-'+Math.random().toString(36).slice(2,6));
// 同時連好幾台，先連上的那台就用；其他的連上了也關掉
function connectAny(list, timeout=9000){
  return new Promise((resolve, reject)=>{
    let left=list.length, won=false;
    if(!left) return reject(new Error('no broker'));
    list.forEach(url=>{
      const mq=newMQ(url);
      mq.connect(timeout).then(()=>{ if(won){ mq.close(); return; } won=true; resolve({mq, broker:url}); })
        .catch(e=>{ if(--left===0 && !won) reject(e); });
    });
  });
}
/* 房主同時掛在每一台連得上的中繼伺服器：朋友不管連到哪一台都找得到房間，
   其中一台慢、當掉或被網路擋住也不會斷。用起來跟單一連線一樣。 */
class MultiMQ {
  constructor(urls){ this.urls=urls; this.list=[]; this.closedByUser=false; this.onmessage=null; this.onstatus=null; this.onreconnect=null; }
  get connected(){ return this.list.some(m=>m.connected); }
  get url(){ const m=this.list.find(m=>m.connected); return m ? m.url : this.urls[0]; }
  start(timeout=9000){
    return new Promise((resolve, reject)=>{
      let left=this.urls.length, done=false;
      this.urls.forEach(url=>{
        const mq=newMQ(url); this.list.push(mq);
        mq.onmessage = (t,p,r) => this.onmessage && this.onmessage(t,p,r);
        mq.onstatus = () => this._status();
        mq.onreconnect = () => { this._status(); this.onreconnect && this.onreconnect(); };
        mq.connect(timeout).then(()=>{
          if(this.closedByUser){ mq.close(); return; }
          if(!done){ done=true; resolve(this); } else mq.onreconnect();   // 晚一點才連上的那台：把房間資料補送過去
        }).catch(()=>{
          if(--left===0 && !done){ done=true; this.close(); reject(new Error('no broker')); return; }
          if(!this.closedByUser) mq._reconnect();
        });
      });
    });
  }
  _status(){ this.onstatus && this.onstatus(this.connected ? 'online' : 'reconnecting'); }
  subscribe(topic){ this.list.forEach(m=>m.subscribe(topic)); }
  publish(topic, text, retain=false){ let ok=false; this.list.forEach(m=>{ if(m.publish(topic, text, retain)) ok=true; }); return ok; }
  _reconnect(now){ this.list.forEach(m=>{ if(!m.connected) m._reconnect(now); }); }
  close(){ this.closedByUser=true; this.list.forEach(m=>m.close()); }
}
async function hostConnect(){
  const mq = await new MultiMQ(BROKERS).start();
  NET.mq=mq; NET.broker=mq.url; NET.mode='host'; NET.hostSince=Date.now(); wireMQ();
  mq.subscribe(T('c'));
  return mq;
}
function wireMQ(){
  NET.mq.onmessage = onNetMessage;
  NET.mq.onstatus = st => { setNetStatus(st); if(isClient()) clientWatch(st); };
  NET.mq.onreconnect = () => { if(isHost()){ publishLobby(); broadcastNow(); } else sendToHost({t:'hello', name:NET.name, char:NET.char}); };
}
function sendToHost(obj){ if(NET.mq) NET.mq.publish(T('c'), JSON.stringify({...obj, from:NET.id})); }

/* ---------- host ---------- */
async function hostCreate(name, char){
  NET.name=name; NET.char=char;
  NET.room = roomCode();
  await hostConnect();
  NET.lobby=[{cid:NET.id, name, char, ai:false}];
  NET.started=false;
  publishLobby(); setNetStatus('online');
  startPresenceLoop();
}
function publishLobby(){
  if(!isHost()) return;
  NET.lobbyAt=Date.now();
  const open=openSeats(); NET.openKey=open.join(',');
  NET.mq.publish(T('lobby'), JSON.stringify({t:'lobby', host:NET.id, room:NET.room, players:NET.lobby, started:NET.started, route:setupRoute, round:NET.round||0, open}), true);
  renderLobby();
}
function lobbyAddAI(){ if(NET.lobby.length>=5) return; NET.lobby.push({cid:'ai-'+Math.random().toString(36).slice(2,6), name:'', char:'random', ai:true}); publishLobby(); }
// 一局結束後回到房間：大家可以重新選角色、房主可以加減電腦
function hostBackToRoom(){
  if(!isHost() || !NET.mq) return;
  RUN++;
  NET.started=false; NET.waiter=null; NET.pending=null; NET.round=(NET.round||0)+1;
  NET.mq.publish(T('state'), '', true);   // 清掉上一局的保留狀態
  publishLobby();
  showSetup();
  toast('回到房間了：大家可以重新選角色');
}
function lobbySetChar(cid, c){
  const ex=NET.lobby.find(p=>p.cid===cid); if(!ex) return;
  ex.char=c;
  if(cid===NET.id){ NET.char=c; store.set('taiwandow-online',{name:NET.name,char:c}); }
  if(isHost()) publishLobby(); else { sendToHost({t:'pick', char:c}); renderLobby(); }
}
function lobbyRemove(cid){ NET.lobby=NET.lobby.filter(p=>p.cid!==cid || p.cid===NET.id); publishLobby(); }
function hostStart(){
  if(NET.lobby.length<2){ toast('至少要 2 位旅人（可以加電腦）'); return; }
  const used=new Set(); const fixed=NET.lobby.map(pl=>{ let c=pl.char; if(c==='random'||!CHAR[c]||used.has(c)) c=null; if(c) used.add(c); return c; });
  const pool=shuffle(CHARS.map(c=>c.id).filter(id=>!used.has(id)));
  const cfg=NET.lobby.map((pl,i)=>{ const ch=fixed[i]||pool.pop(); return {name: pl.ai ? CHAR[ch].name : (pl.name||('旅人'+(i+1))), ai:pl.ai, char:ch}; });
  const seen={}; cfg.forEach(c=>{ if(seen[c.name]) c.name+=(++seen[c.name]); else seen[c.name]=1; });
  const owners={}; NET.lobby.forEach((pl,i)=>owners[i]=pl.ai?'ai':pl.cid);
  NET.started=true; publishLobby();
  startGame(cfg, owners);
}
// 牌堆是隱藏資訊，不用送給其他手機
function slimState(){ const {decks, disc, ...rest} = state; return {...rest, decks:{}, disc:{}, log: state.log.slice(0,40)}; }
function scheduleBroadcast(){ if(!isHost()||!state) return; clearTimeout(NET.bcastT); NET.bcastT=setTimeout(broadcastNow, 70); }
function broadcastNow(){
  if(!isHost()||!state||!NET.mq||!NET.started) return;
  clearTimeout(NET.bcastT);
  state.net = {room:NET.room, broker:NET.broker, lobby:NET.lobby};
  NET.mq.publish(T('state'), JSON.stringify({t:'state', seq:++NET.seq, state:slimState(), pending:NET.pending}), true);
}
function fx(obj){ if(isHost() && NET.mq) NET.mq.publish(T('fx'), JSON.stringify({t:'fx', ...obj})); }
const VALIDATE = {
  move:(p,pl,v)=>Number.isInteger(v) && pl.legal.includes(v),
  shop:(p,pl,v)=>Array.isArray(v) && v.length===new Set(v).size && v.every(i=>Number.isInteger(i)&&i>=0&&i<pl.cards.length) && shopPrice(p,v.map(i=>pl.cards[i]))<=p.coins,
  temple:(p,pl,v)=>Number.isInteger(v) && v>=0 && v<=3 && v<=p.coins,
  poe:()=>true,
  enc:(p,pl,v)=>Number.isInteger(v) && v>=0 && v<pl.cards.length,
  pano:(p,pl,v)=>PANO_KEYS.includes(v) && p.pano[v]<PANOS[v].n,
  meal:(p,pl,v)=>v===null || (v&&v.free===true&&pl.top&&!hasEaten(p,pl.top)) || (v&&Number.isInteger(v.idx)&&v.idx>=0&&v.idx<pl.display.length&&!hasEaten(p,pl.display[v.idx])&&mealPrice(p,pl.display[v.idx])<=p.coins),
  bless:(p,pl,v)=>Number.isInteger(v) && v>=0 && v<pl.cards.length,
  dash:(p,pl,v)=>v===true || v===false,
  eco:(p,pl,v)=>v==='self' || v==='guide',
  ecopick:(p,pl,v)=>Number.isInteger(v) && v>=0 && v<pl.ids.length,
  kick:(p,pl,v)=>v===true || v===false,
  rewind:(p,pl,v)=>v===null || (Number.isInteger(v) && Array.isArray(pl.opts) && pl.opts.some(o=>o.j===v && !o.no)),
  encopt:(p,pl,v)=>typeof v==='string' && pl.opts.includes(v) && !!optOf(pl.k,v) && optCost(p,optOf(pl.k,v))<=p.coins,
};
function remoteAsk(p, kind, pl, aiFn){
  return new Promise(resolve=>{
    const nonce = ++NET.nonce;
    NET.pending = {pid:p.id, kind, payload:pl, nonce};
    const finish = v => { if(NET.waiter && NET.waiter.nonce===nonce){ NET.waiter=null; NET.pending=null; broadcastNow(); updateAll(); resolve(v); } };
    NET.waiter = {nonce, pid:p.id, kind, pl, aiFn, finish, since:Date.now()};
    if(kind==='poe') setTimeout(()=>finish(null), 20000);
    broadcastNow(); updateAll();
  });
}
function takeOver(pid, on){
  const p=P(pid); if(!p) return;
  p.ai = on;
  addLog(p, on ? L`${pn(p)} 改由電腦代打` : L`${pn(p)} 回到玩家手上`);
  if(on && NET.waiter && NET.waiter.pid===pid) NET.waiter.finish(NET.waiter.aiFn());
  updateAll(); broadcastNow();
}
/* ---------- 斷線的玩家回到遊戲 ---------- */
// 空出來的位置：玩家的位置（不是電腦、不是房主），而且已經被電腦代打、或那個人 20 秒沒消息
function openSeats(){
  if(!isHost() || !NET.started || !state || !state.owners || state.over) return [];
  const now=Date.now();
  return state.players.filter(p=>{
    const o=state.owners[p.id];
    return o && o!=='ai' && o!==NET.id && (p.ai || now-(NET.seen[o]||NET.hostSince||0) > 20000);
  }).map(p=>p.id);
}
// 同一台裝置回來：位置本來就是他的，電腦代打就交還；換了裝置：名字對得上唯一一個空位就自動接回去
function rejoinSeat(cid, name){
  if(!state || !state.owners || state.over) return;
  const mine=state.players.find(p=>state.owners[p.id]===cid);
  if(mine){
    if(mine.ai){ mine.ai=false; addLog(mine, L`${pn(mine)} 回到遊戲`); updateAll(); }
    return;
  }
  const same=openSeats().map(P).filter(p=>p.name===name);
  if(same.length===1) reseat(same[0], cid);
}
function reseat(p, cid){
  const old=state.owners[p.id];
  state.owners[p.id]=cid;
  const lp=NET.lobby.find(x=>x.cid===old); if(lp) lp.cid=cid;
  NET.seen[cid]=Date.now();
  p.ai=false;
  addLog(p, L`${pn(p)} 改由另一台裝置繼續`);
  if(state.net) state.net.lobby=NET.lobby;
  updateAll(); broadcastNow(); publishLobby();
}
function startPresenceLoop(){
  clearInterval(NET.presT);
  NET.presT = setInterval(()=>{
    if(isHost()){
      renderLobby();
      if(state && !state.over && NET.waiter){
        const p=P(NET.waiter.pid), cid=ownerOf(p), last=NET.seen[cid]||0;
        if(Date.now()-last>45000 && Date.now()-NET.waiter.since>45000){ addLog(p, L`${pn(p)} 斷線太久了`); takeOver(p.id, true); }
      }
      if(state) updatePlayers();
      if(NET.started && openSeats().join(',')!==(NET.openKey||'')) publishLobby();
    } else if(isClient()) sendToHost(!NET.started && !NET.lobby.some(p=>p.cid===NET.id) ? {t:'hello', name:NET.name, char:NET.char||'random'} : {t:'ping'});
  }, 7000);
}

/* ---------- client ---------- */
async function clientJoin(code, name, char, hint){
  NET.name=name; NET.char=char; NET.room=code.toUpperCase();
  let order = BROKERS.slice();
  if(hint!=null && BROKERS[hint]) order = [BROKERS[hint], ...BROKERS.filter((_,k)=>k!==+hint)];
  const lobbyT=T('lobby'), all=[];
  let reached=false;
  // 每一台同時找：先看有沒有留著的房間資料，再敲門請房主重送一次（有些伺服器不保留訊息）
  const hit = await new Promise(res=>{
    let left=order.length, over=false;
    const end = v => { if(over) return; over=true; clearTimeout(giveUp); res(v); };
    const giveUp = setTimeout(()=>end(null), 16000);
    const miss = () => { if(--left===0) end(null); };
    order.forEach(url=>{
      const mq=newMQ(url); all.push(mq);
      mq.connect(9000).then(()=>{
        if(over) return;
        reached=true;
        mq.onmessage = (t,p) => { const m=t===lobbyT && parse(p); if(m && m.t==='lobby'){ clearInterval(knock); end({mq, url, payload:p}); } };
        mq.subscribe(lobbyT);
        const probe = () => { if(over){ clearInterval(knock); return; } mq.publish(T('c'), JSON.stringify({t:'probe', from:NET.id})); };
        const knock = setInterval(probe, 1500); probe();
        setTimeout(()=>{ clearInterval(knock); miss(); }, 6500);
      }).catch(miss);
    });
  });
  all.forEach(m=>{ if(!hit || m!==hit.mq) m.close(); });
  if(!hit) throw new Error(reached ? '找不到這個房間（請確認代碼，並請房主回到遊戲畫面）' : '連不上中繼伺服器，請確認網路後再試一次。');
  const mq=hit.mq;
  NET.mq=mq; NET.broker=hit.url; NET.mode='client'; wireMQ();
  onNetMessage(lobbyT, hit.payload);
  mq.subscribe(T('state')); mq.subscribe(T('fx'));
  sendToHost({t:'hello', name, char});
  setNetStatus('online'); startPresenceLoop();
  store.set(SESSION_KEY, {room:NET.room, b:Math.max(0, BROKERS.indexOf(NET.broker)), at:Date.now()});
  return true;
}
// 連線的中繼伺服器斷太久：換一台（房主每一台都在）
function clientWatch(st){
  clearTimeout(NET.foT);
  if(st==='reconnecting') NET.foT=setTimeout(clientFailover, 8000);
}
async function clientFailover(){
  const old=NET.mq;
  if(!isClient() || !old || old.connected || old.closedByUser) return;
  try{
    const {mq, broker} = await connectAny(BROKERS.filter(u=>u!==NET.broker).concat(NET.broker));
    if(NET.mq!==old || old.connected || !isClient()){ mq.close(); return; }
    old.close();
    NET.mq=mq; NET.broker=broker; wireMQ();
    mq.subscribe(T('lobby')); mq.subscribe(T('state')); mq.subscribe(T('fx'));
    sendToHost({t:'hello', name:NET.name, char:NET.char||'random'});
    setNetStatus('online');
  }catch(e){ if(NET.mq===old && isClient()) NET.foT=setTimeout(clientFailover, 12000); }
}
function leaveRoom(){
  if(isClient()) sendToHost({t:'leave'});
  store.del(SESSION_KEY);
  if(isHost() && NET.mq){ NET.mq.publish(T('lobby'), '', true); NET.mq.publish(T('state'), '', true); }
  if(NET.mq) NET.mq.close();
  clearInterval(NET.presT); clearTimeout(NET.foT);
  Object.assign(NET, {mode:'local', room:null, mq:null, lobby:[], started:false, pending:null, waiter:null, myPrompt:null, lastSeq:-1, shownResults:false, open:[]});
  setNetStatus(''); updateClaim();
}

/* ---------- message handling ---------- */
function parse(s){ try{ return JSON.parse(s); }catch(_){ return null; } }
function onNetMessage(topic, payload){
  const kind = topic.slice((TOPIC_ROOT+NET.room+'/').length);
  const m = parse(payload); if(!m) return;
  if(isHost() && kind==='c'){
    const from=m.from; if(typeof from!=='string') return;
    if(m.t==='probe'){ if(Date.now()-(NET.lobbyAt||0)>700) publishLobby(); return; }
    NET.seen[from]=Date.now();
    if(m.t==='hello'){
      const name=String(m.name||'').slice(0,8), char=CHAR[m.char]?m.char:'random';
      const ex=NET.lobby.find(p=>p.cid===from);
      if(ex){ if(!NET.started){ ex.name=name; ex.char=char; } }
      else if(!NET.started && NET.lobby.length<5) NET.lobby.push({cid:from, name, char, ai:false});
      if(NET.started) rejoinSeat(from, name);
      publishLobby(); if(state && NET.started) broadcastNow();
    } else if(m.t==='pick' && !NET.started){ const ex=NET.lobby.find(p=>p.cid===from); if(ex && (CHAR[m.char]||m.char==='random')){ ex.char=m.char; publishLobby(); } }
    else if(m.t==='claim' && NET.started && state && state.owners && !state.over){
      const p=P(m.pid);
      if(p && !Object.values(state.owners).includes(from) && openSeats().includes(p.id)) reseat(p, from);
      else publishLobby();
    }
    else if(m.t==='leave' && !NET.started){ NET.lobby=NET.lobby.filter(p=>p.cid!==from); publishLobby(); }
    else if(m.t==='ans' && NET.waiter && m.nonce===NET.waiter.nonce){
      const w=NET.waiter, p=P(w.pid);
      if(ownerOf(p)!==from) return;
      const ok = VALIDATE[w.kind] ? VALIDATE[w.kind](p, w.pl, m.value) : false;
      w.finish(ok ? m.value : w.aiFn());
    }
    return;
  }
  if(!isClient()) return;
  if(kind==='lobby'){ if(m.t==='lobby'){
    const wasStarted=NET.started, prevRound=NET.round;
    NET.lobby=Array.isArray(m.players)?m.players:[]; NET.started=!!m.started; NET.route=['W','E','random'].includes(m.route)?m.route:'random';
    NET.round = Number.isInteger(m.round) ? m.round : 0;
    NET.open = Array.isArray(m.open) ? m.open.filter(Number.isInteger) : [];
    // 房主回到房間：關掉結算、打開房間畫面；中途觀戰的人也可以加入下一局
    if(!NET.started && (wasStarted || (prevRound!=null && prevRound!==NET.round))){
      NET.myPrompt=null; NET.shownResults=false;
      if(ui.resolve){ ui.mode=null; ui.legal=[]; ui.sel=null; ui.resolve=null; }
      if(!NET.lobby.some(p=>p.cid===NET.id)) sendToHost({t:'hello', name:NET.name, char:NET.char||'random'});
      showSetup();
    }
    renderLobby(); updateClaim();
  } }
  else if(kind==='state' && m.t==='state' && m.state){ if(typeof m.seq==='number' && m.seq<NET.lastSeq && m.seq>3) return; NET.lastSeq=m.seq; applyRemoteState(m.state, m.pending); }
  else if(kind==='fx' && m.t==='fx' && state) handleFx(m);
}
function applyRemoteState(s, pending){
  const isNew = !state || state.gid!==s.gid;
  if(isNew){ NET.shownResults=false; NET.myPrompt=null; if(state && state.over) closeModal(); }
  const first = isNew || !state.players || state.players.length!==s.players.length || mapBuiltFor!==mapKey(s.players.length, s.closed);
  const prevCur = state ? state.current : null;
  state = s;
  if(state.current!==prevCur && P(state.current)) preloadTurn(P(state.current));
  if(document.getElementById('setup').classList.contains('open')) { document.getElementById('setup').classList.remove('open'); closeModal(); }
  if(first){ renderMapForeground(state.players.length, state.closed); buildPawns(); setFollow(true); if(state.current!=null) camCenter(...NODE[P(state.current).pos], sDefault(), 700); }
  updateAll(); setNetStatus(NET.status||'online');
  if(state.current!==prevCur && state.current!=null && cam.follow && !(pending && state.owners[pending.pid]===NET.id && pending.kind==='move')) camCenter(...NODE[P(state.current).pos], Math.max(cam.s, sDefault()*.9), 520);
  // my decision?
  if(pending && state.owners && state.owners[pending.pid]===NET.id){
    if(NET.myPrompt!==pending.nonce){
      NET.myPrompt=pending.nonce;
      const p=P(pending.pid), n=pending.nonce;
      localAsk(p, pending.kind, pending.payload).then(v=>{ if(NET.myPrompt===n) sendToHost({t:'ans', nonce:n, value: v===undefined?null:v}); });
    }
  } else if(NET.myPrompt!=null){
    // host moved on (e.g. AI took over): drop any open dialog
    NET.myPrompt=null;
    if(ui.resolve){ ui.mode=null; ui.legal=[]; ui.sel=null; ui.resolve=null; updateAll(); }
    closeModal();
  }
  if(state.over && !NET.shownResults){ NET.shownResults=true; setTimeout(showResults, 900); }
  if(state.over) store.del(SESSION_KEY);
  updateClaim();
}
/* 觀戰中的人：有玩家斷線時，可以接手那個位置 */
const iHaveSeat = () => !!(state && state.owners && Object.values(state.owners).includes(NET.id));
function updateClaim(){
  const b=document.getElementById('claimBar'); if(!b) return;
  const open=(NET.open||[]).filter(id=>state && P(id));
  const show = isClient() && NET.started && state && !state.over && !iHaveSeat() && open.length>0;
  b.hidden=!show;
  if(show) b.innerHTML = open.length===1 ? L`🙋 ${esc(P(open[0]).name)} 斷線了，接手這個位置 ›` : L`🙋 有 ${open.length} 位玩家斷線，接手位置 ›`;
  b.onclick=openClaimSheet;
}
function openClaimSheet(){
  const open=(NET.open||[]).map(P).filter(Boolean);
  if(!open.length || iHaveSeat()) return;
  const sh=openModal(`<h2>回到遊戲</h2><p class="sub">選一個斷線玩家的位置接著玩（分數、卡片都會保留）。如果是你自己剛剛斷線，選你原本的位置。</p>
    <div class="claimlist">${open.map(p=>`<button class="claimopt" data-pid="${p.id}" style="--pc:${p.color}">${avatarHTML(p.char,p.color,40)}<span class="ct"><b>${esc(p.name)}</b><small>${CHAR[p.char].title}・${CHAR[p.char].name}・${p.score} 分</small></span><i>›</i></button>`).join('')}</div>
    <div class="acts"><button class="btn ghost" id="claimNo">繼續觀戰</button></div>`, true);
  sh.querySelectorAll('.claimopt').forEach(b=>b.onclick=()=>{ closeModal(); sendToHost({t:'claim', pid:+b.dataset.pid}); toast('接手中…'); });
  sh.querySelector('#claimNo').onclick=closeModal;
}
async function handleFx(m){
  switch(m.fx){
    case 'walk': {
      const p=P(m.pid); if(!p || !Array.isArray(m.route)) return;
      const el=document.getElementById('pawn'+p.id); if(!el) return;
      el.classList.add('walking'); el.parentNode.appendChild(el);
      const dest=m.route[m.route.length-1];
      if(BOARD[dest]) preloadStop(p,dest);
      if(cam.follow && NODE[dest]) camCenter(...NODE[dest], Math.max(cam.s, sDefault()*.85), 260+m.route.length*190);
      for(const i of m.route.slice(1,-1)){ if(!NODE[i]) break; setPawnAt(p, NODE[i][0], NODE[i][1], 190); await sleep(190); }
      el.classList.remove('walking'); updateBoard();
      break;
    }
    case 'reveal': {
      const pp = m.pid!=null ? P(m.pid) : null, p = pp || {ai:false, color:'#b9493f'};
      const mine = !!pp && isMine(pp);
      revealLocal(p, revealCards(m.specs||[],p.char), safeHTML(m.caption||''), safeHTML(m.sub||''), m.strip && PANO_KEYS.includes(m.strip.t) ? panoStripSVG(m.strip.t, +m.strip.have||0) : null, m.ms || (mine?4200:1500));
      break;
    }
    case 'toast': toast(safeHTML(m.html||''), /^#[0-9a-f]{6}$/i.test(m.color||'')?m.color:null); break;
    case 'float': { const p=P(m.pid); if(p) floatText(p, String(m.txt).slice(0,12), /^#[0-9a-f]{6}$/i.test(m.color||'')?m.color:'#333'); break; }
  }
}

/* ---------- safe rendering of host-provided text ---------- */
function safeHTML(html){
  const tpl=document.createElement('template'); tpl.innerHTML=String(html);
  const walk = node => {
    let out='';
    node.childNodes.forEach(n=>{
      if(n.nodeType===3) out+=esc(n.textContent);
      else if(n.nodeType===1){
        const tag=n.tagName.toLowerCase();
        if(tag==='br'){ out+='<br>'; return; }
        const inner=walk(n);
        if(tag==='b'||tag==='small'){
          const c=(n.getAttribute('style')||'').match(/^color:\s*(#[0-9a-fA-F]{6})$/);
          out+=`<${tag}${n.classList.contains('pn')?' class="pn"':''}${c?` style="color:${c[1]}"`:''}>${inner}</${tag}>`;
        } else out+=inner;
      }
    });
    return out;
  };
  return walk(tpl.content);
}
function specHTML(s,ch){
  if(!s || typeof s!=='object') return '';
  switch(s.t){
    case 'souv': { const r=SOUV_BY_NAME[s.name]; return r?souvCardHTML(r):''; }
    case 'pano': return PANO_KEYS.includes(s.pt) && s.i>=0 && s.i<PANOS[s.pt].n ? panoCardHTML(s.pt, s.i|0) : '';
    case 'spring': { const ok=BOARD.some(b=>b.type==='spring'&&springName(b.name)===s.name); return ok?springCardHTML({name:s.name}, Math.max(1,Math.min(9,+s.v||2))):''; }
    case 'meal': { const r=MEAL_BY_NAME[s.name]; return r?mealCardHTML(r,{price:s.price!=null?Math.max(0,Math.min(9,+s.price||0)):r.cost}):''; }
    case 'enc': return ENC[s.k] ? encCardHTML(s.k,{ch:s.ch||ch}) : '';
    case 'ev': return EV_BY_ID[s.id] && CHAR[s.ch] ? evCardHTML(s.id, {ch:s.ch}) : '';
    case 'abil': return ABIL[s.k] ? abilCardHTML(s.k) : '';
    case 'ani': return ANIMALS[s.id] ? aniCardHTML(s.id) : '';
    case 'clash': return CLASH_BY_ID[s.id] ? clashCardHTML(s.id, {w:s.w}) : '';
    case 'aff': return AFF_BY_ID[s.id] ? affCardHTML(s.id) : '';
    case 'weird': return WEIRD[s.k] ? weirdCardHTML(s.k,{ch:s.ch||ch}) : '';
    case 'rel': return REL_BY_ID[s.id] && CHAR[s.a] && CHAR[s.b] ? relCardHTML(s.id, s.a, s.b) : '';
    case 'bless': return BLESS[s.id] ? blessCardHTML(s.id, {p: s.pid!=null && state ? P(s.pid) : null}) : '';
    case 'char': return CHAR[s.id] ? charCardHTML(s.id, {color:/^#[0-9a-f]{6}$/i.test(s.color||'')?s.color:null, player: s.player?esc(String(s.player).slice(0,10)):''}) : '';
  }
  return '';
}

/* ---------- lobby UI ---------- */
function renderLobby(){
  const box=document.getElementById('lobby'); if(!box) return;
  const form=document.getElementById('onlineForm');
  if(!isOnline()){ box.hidden=true; if(form) form.hidden=false; return; }
  box.hidden=false; if(form) form.hidden=true;
  const now=Date.now();
  const link = location.origin + location.pathname + '?room=' + NET.room + '&b=' + Math.max(0, BROKERS.indexOf(NET.broker));
  const rows = NET.lobby.map((pl,i)=>{
    const ch = CHAR[pl.char];
    const online = pl.ai || pl.cid===(NET.lobby[0]&&NET.lobby[0].cid) || !isHost() || (now-(NET.seen[pl.cid]||0) < 25000);
    return `<li style="--pc:${COLORS[i]}">${ch?avatarHTML(ch.id,COLORS[i],38):packArt(i)}
      <div class="lname"><b>${esc(pl.ai?(ch?ch.name:'電腦'):(pl.name||'旅人'))}</b>${pl.cid===NET.id?' <small>（你）</small>':''}${i===0?' <small>房主</small>':''}<small class="lch">${pl.ai&&ch?'電腦・':''}${ch?`${ch.title}・${ch.name}`:'隨機角色'}</small></div>
      <span class="ldot ${online?'on':''}"></span>
      ${!NET.started && (pl.cid===NET.id || (isHost() && pl.ai)) ? `<button class="btn ghost sm" data-pick="${esc(pl.cid)}">換角色</button>`:''}
      ${isHost() && !NET.started && i>0 ? `<button class="btn ghost sm" data-rm="${esc(pl.cid)}">移除</button>`:''}</li>`;
  }).join('');
  box.innerHTML = `<div class="roomcode"><span>房間代碼</span><b>${NET.room}</b><button class="btn ghost sm" id="btnShare">分享連結</button></div>
    <p class="sub">${isHost()?(NET.started?'遊戲進行中。':'把代碼或連結傳給朋友，大家用自己的手機加入。'):(NET.started?'遊戲已開始，你在觀戰或等待重新連線。':'已加入！等待房主開始遊戲……')}</p>
    <ul class="lobbylist">${rows}</ul>
    ${isHost()&&!NET.started?'<div class="row lroute"><label>路線</label><div class="segc" id="lobbyRoute"></div></div>':`<p class="sub">路線：${({random:'開局隨機',W:'西部縱貫線',E:'東部花東線'})[isHost()?setupRoute:(NET.route||'random')]}</p>`}
    <div class="acts">${isHost()&&!NET.started?`<button class="btn ghost" id="btnAddAI" ${NET.lobby.length>=5?'disabled':''}>＋ 加電腦</button><button class="btn red" id="btnStart">開始遊戲</button>`:''}
      <button class="btn ghost" id="btnLeave">離開房間</button></div>`;
  box.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>lobbyRemove(b.dataset.rm));
  box.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{ const cid=b.dataset.pick; pickCharOnline(c=>lobbySetChar(cid,c), cid); });
  const q=id=>box.querySelector('#'+id);
  q('btnShare').onclick=async()=>{ try{ if(navigator.share){ await navigator.share({title:tr('台灣道'), text:locText(L`一起來玩台灣道！房間代碼 ${NET.room}`), url:link}); return; } }catch(_){}
    try{ await navigator.clipboard.writeText(link); toast('已複製邀請連結'); }catch(_){ toast(link); } };
  if(q('lobbyRoute')) renderRouteSeg(q('lobbyRoute'), v=>{ setupRoute=v; store.set('taiwandow-route',v); publishLobby(); });
  if(q('btnAddAI')) q('btnAddAI').onclick=lobbyAddAI;
  if(q('btnStart')) q('btnStart').onclick=hostStart;
  q('btnLeave').onclick=()=>{ if(!confirm('要離開這個房間嗎？')) return; leaveRoom(); renderLobby(); };
}

document.addEventListener('visibilitychange', ()=>{
  if(document.visibilityState==='visible' && NET.mq && !NET.mq.connected && !NET.mq.closedByUser){ setNetStatus('reconnecting'); NET.mq._reconnect(true); }
});
