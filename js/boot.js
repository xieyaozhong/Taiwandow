'use strict';
/* 台灣道 — startup and online setup form */
let onlineChar = (store.get('taiwandow-online')||{}).char || 'random';
function renderOnChar(){
  const ch=CHAR[onlineChar];
  $('#onChar').innerHTML = (ch?avatarHTML(ch.id,'#b9493f',40):'<span class="ce">🎲</span>')+`<span><b>${ch?ch.title+'・'+ch.name:'隨機角色'}</b><small>${ch?L`起始 ${ch.coins} 元｜${ch.ability}`:'開局時隨機分配，若跟別人重複也會重抽'}</small></span><span class="chev">›</span>`;
}
function pickCharOnline(cb, selfCid){
  const me = selfCid || NET.id;
  const taken = isOnline() ? NET.lobby.filter(p=>p.cid!==me).map(p=>p.char) : [];
  const sh=openModal(`<h2>選擇角色</h2><p class="sub">每位旅人的起始金錢（右上角）與特殊能力都不同。${taken.length?'灰色的角色已經被房間裡的人選走了。':''}</p>
    <div class="cardrow chars"><div class="tcard char pick rand" data-c="random" style="--c:#8a7f72"><div class="tc-band"><span>隨機</span></div><div class="tc-art randart">🎲</div><div class="tc-name">交給命運</div><div class="tc-text">開局隨機分配一位還沒被選走的角色。</div></div>
    ${CHARS.map(c=>charCardHTML(c.id,{cls: taken.includes(c.id)?'dis':'pick'})).join('')}</div>`, true);
  sh.querySelectorAll('.tcard.pick').forEach(b=>b.onclick=()=>{ closeModal(); cb(b.dataset.c); });
}
function switchMode(m){
  $('#modeTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on', b.dataset.m===m));
  $('#paneLocal').hidden = m!=='local';
  $('#paneOnline').hidden = m!=='online';
  if(m==='online') renderLobby();
}
function onlineSave(){ store.set('taiwandow-online', {name:$('#onName').value.trim(), char:onlineChar}); }
function setBusy(b, on, label){ b.disabled=on; if(on){ b.dataset.label=b.textContent; b.textContent=label; } else if(b.dataset.label) b.textContent=b.dataset.label; }
(function boot(){
  const sp=store.get(SPD_KEY); if(sp) SPEED=sp; applySpeed();
  renderMapBackground();
  renderMapForeground(3);
  initCamera(onNodeTap);
  const s=sFit(), {w,h}=vpSize(); setCam((w-MAP.W*s)/2,(h-MAP.H*s)/2,s);
  // online form
  const saved=store.get('taiwandow-online')||{};
  $('#onName').value = saved.name||'';
  renderOnChar();
  $('#onChar').onclick=()=>pickCharOnline(c=>{ onlineChar=c; renderOnChar(); onlineSave(); });
  $('#modeTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>switchMode(b.dataset.m));
  $('#onCode').oninput=e=>{ e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,''); };
  $('#btnHost').onclick=async()=>{
    const b=$('#btnHost'); $('#onErr').textContent=''; onlineSave();
    setBusy(b,true,'連線中…');
    try{ await hostCreate($('#onName').value.trim()||'房主', onlineChar); renderLobby(); }
    catch(e){ $('#onErr').textContent='連不上中繼伺服器，請確認網路後再試一次。'; }
    setBusy(b,false);
  };
  const joinNow=async(hint, btn)=>{
    const b=btn||$('#btnJoin'), code=$('#onCode').value.trim().toUpperCase(); $('#onErr').textContent=''; onlineSave();
    if(code.length!==5){ $('#onErr').textContent='房間代碼是 5 個字元喔。'; return; }
    setBusy(b,true,'尋找中…');
    try{ await clientJoin(code, $('#onName').value.trim()||'旅人', onlineChar, hint); renderLobby(); const r=$('#rejoinBar'); if(r) r.remove(); }
    catch(e){
      $('#onErr').textContent=e.message||'加入失敗';
      const ses=store.get('taiwandow-session');
      if(ses && ses.room===code && /^找不到/.test(e.message||'')){ store.del('taiwandow-session'); const r=$('#rejoinBar'); if(r) r.remove(); }
    }
    setBusy(b,false);
  };
  $('#btnJoin').onclick=()=>joinNow(new URLSearchParams(location.search).get('b'));
  $('#btnLang').onclick=pickLang; $('#btnLang2').onclick=pickLang;
  // 換語言：重畫所有畫面上的文字
  window.addEventListener('langchange', ()=>{
    if($('#sheet').dataset.dismiss==='1') closeModal();   // 正在做決定的視窗不能關，不然會卡住
    applySpeed(); renderLegend(); renderOnChar();
    if($('#setup').classList.contains('open')) renderSetup();
    if(isOnline()) renderLobby();
    if(state) updateAll();
  });
  showSetup();
  const q=new URLSearchParams(location.search);
  if(q.get('room')){ switchMode('online'); $('#onCode').value=q.get('room').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5); }
  // 上次連線玩到一半（關掉分頁、手機把網頁收掉、換瀏覽器以外的情況）：一鍵回到那一局
  const ses=store.get('taiwandow-session');
  if(ses && /^[A-Z0-9]{5}$/.test(ses.room||'') && Date.now()-(ses.at||0) < 8*3600e3){
    switchMode('online');
    if(!q.get('room')) $('#onCode').value=ses.room;
    const bar=document.createElement('div'); bar.className='rejoin'; bar.id='rejoinBar';
    bar.innerHTML=`<p>${L`你在房間 <b>${ses.room}</b> 的連線遊戲中斷了`}</p><button class="btn red" id="btnRejoin">回到遊戲</button>`;
    $('#onlineForm').prepend(bar);
    $('#btnRejoin').onclick=()=>{ $('#onCode').value=ses.room; joinNow(ses.b, $('#btnRejoin')); };
  } else if(ses) store.del('taiwandow-session');
})();
