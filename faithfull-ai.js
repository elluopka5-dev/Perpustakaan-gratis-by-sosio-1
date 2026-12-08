/* Faithfull AI — PerpusPAC V3. The backend contract and session-only history are unchanged. */
(function(){'use strict';
const prompts=['Jelaskan Yohanes 3:16','Buat renungan singkat hari ini','Buat doa sebelum belajar','Apa arti iman menurut Alkitab?','Bagaimana tetap kuat saat takut?','Apa makna Sabat dalam Alkitab?'];
const face=()=>'<svg class="fai-avatar" viewBox="0 0 100 100" aria-hidden="true"><circle class="fai-face" cx="50" cy="50" r="47"/><g class="fai-eyes"><g class="fai-lids"><rect x="32" y="35" width="11" height="25" rx="5.5" fill="white"/><rect x="56" y="35" width="12" height="25" rx="6" fill="white"/></g></g></svg>';
function mount(config={}){
 if(document.getElementById('faiMascotBtn'))return;
 const endpoint=typeof config.endpoint==='string'?config.endpoint.trim():'';
 const btn=document.createElement('button');btn.type='button';btn.id='faiMascotBtn';btn.title='Faithfull AI';btn.setAttribute('aria-label','Buka Faithfull AI');btn.setAttribute('aria-haspopup','dialog');btn.innerHTML=face();
 const dialog=document.createElement('dialog');dialog.id='faiDialog';dialog.setAttribute('aria-labelledby','faiTitle');
 dialog.innerHTML=`<header class="fai-header">${face()}<div class="fai-brand"><h2 id="faiTitle">Faithfull AI</h2><p>Asisten pembelajaran Kristen · PerpusPAC</p></div><button class="fai-icon" data-action="new" type="button">+ Baru</button><button class="fai-icon" data-action="close" type="button" aria-label="Kembali ke perpustakaan">Tutup</button></header><div class="fai-body" aria-live="polite" aria-relevant="additions text"></div><footer class="fai-footer"><p class="fai-status" role="status"></p><label class="fai-consent"><input type="checkbox" class="fai-agree">Saya memahami chat diproses melalui backend PerpusPAC (Cloudflare Workers AI). Jangan sertakan data pribadi.</label><form class="fai-compose"><textarea rows="1" maxlength="2000" aria-label="Pertanyaan" placeholder="Tulis pertanyaanmu…" required></textarea><button type="submit">Kirim</button></form><p class="fai-notice">AI bisa keliru. Periksa ayat dan konteksnya. Bukan pengganti guru, pendeta, atau bantuan profesional.</p></footer>`;
 document.body.append(btn,dialog);const body=dialog.querySelector('.fai-body'),form=dialog.querySelector('form'),input=form.querySelector('textarea'),send=form.querySelector('button'),status=dialog.querySelector('.fai-status'),agree=dialog.querySelector('.fai-agree'),eyes=btn.querySelector('.fai-eyes');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),dark=matchMedia('(prefers-color-scheme: dark)');let messages=[],active=null,opening=false,step=0,lastMotion=0,owner=null,tiltEnabled=false,oldOverflow='';
 function theme(){[btn,dialog].forEach(e=>e.classList.toggle('fai-system-dark',dark.matches));}theme();dark.addEventListener?.('change',theme);
 function look(x,y){if(!reduced.matches)eyes.style.transform=`translate(${x}px,${y}px)`;}
 const sequence=[[0,0],[-10,1],[-6,0],[0,0],[10,1],[0,0]];
 setInterval(()=>{if(!dialog.open&&!opening&&!btn.hidden&&!document.hidden&&Date.now()-lastMotion>3500){look(...sequence[step++%sequence.length]);}},3200);
 window.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||dialog.open||opening||btn.hidden)return;const r=btn.getBoundingClientRect();lastMotion=Date.now();look(Math.max(-10,Math.min(10,(e.clientX-r.x-r.width/2)/25)),Math.max(-6,Math.min(6,(e.clientY-r.y-r.height/2)/35)));},{passive:true});
 function tilt(e){if(!tiltEnabled||dialog.open||opening||btn.hidden||!Number.isFinite(e.gamma)||!Number.isFinite(e.beta))return;lastMotion=Date.now();look(Math.max(-10,Math.min(10,e.gamma/4)),Math.max(-6,Math.min(6,(e.beta-45)/9)));}
 async function enableTilt(button){try{if(!window.DeviceOrientationEvent)throw Error();if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error();tiltEnabled=true;window.addEventListener('deviceorientation',tilt,{passive:true});button.textContent='Gerakan HP aktif';button.disabled=true;}catch{button.textContent='Sensor tidak tersedia / izin ditolak';}}
 function refreshPosition(){const nav=document.querySelector('nav.bn');let hidden=false;if(nav){const r=nav.getBoundingClientRect();if(r.height&&getComputedStyle(nav).display!=='none')btn.style.setProperty('--fai-bottom',Math.max(74,innerHeight-r.top+12)+'px');else hidden=true;const home=nav.querySelector('#bnh');if(config.homeOnly!==false&&home&&!home.classList.contains('on'))hidden=true;}if(document.querySelector('.reader.show,.modal.show'))hidden=true;btn.hidden=hidden||dialog.open;}
 const nav=document.querySelector('nav.bn');if(nav)new MutationObserver(refreshPosition).observe(nav,{subtree:true,attributes:true,attributeFilter:['class','style']});window.addEventListener('resize',refreshPosition);setInterval(refreshPosition,700);refreshPosition();
 function welcome(){body.replaceChildren();const w=document.createElement('div');w.className='fai-welcome';w.innerHTML=`${face()}<h3>Shalom! Aku Faithfull AI.</h3><p>Mari bertumbuh dalam iman dan memahami Firman Tuhan. Apa yang ingin kamu pelajari hari ini?</p><div class="fai-suggestions"></div><button type="button" class="fai-icon fai-tilt">Aktifkan mata mengikuti HP</button>`;for(const q of prompts){const b=document.createElement('button');b.className='fai-chip';b.type='button';b.textContent=q;b.addEventListener('click',()=>{input.value=q;input.focus();});w.querySelector('.fai-suggestions').append(b);}const motion=w.querySelector('.fai-tilt');if(tiltEnabled){motion.disabled=true;motion.textContent='Gerakan HP aktif';}motion.addEventListener('click',()=>enableTilt(motion));body.append(w);}
 function scroll(){body.scrollTop=body.scrollHeight;}
 function renderText(el, text) {
  // Model output is untrusted. Build DOM nodes; never interpret it as HTML.
  el.classList.add('fai-markdown');
  const lines = String(text).replace(/\r\n?/g, '\n').split('\n');
  const make = (tag, value) => { const n = document.createElement(tag); if (value !== undefined) n.textContent = value; return n; };
  function inline(parent, value) {
   const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|\[[^\]\n]+\]\(https:\/\/[^\s)]+\))/g;
   let pos = 0;
   for (const match of value.matchAll(pattern)) {
    parent.append(document.createTextNode(value.slice(pos, match.index)));
    const token = match[0];
    if (token.startsWith('`')) parent.append(make('code', token.slice(1, -1)));
    else if (token.startsWith('**') || token.startsWith('__')) parent.append(make('strong', token.slice(2, -2)));
    else if (token.startsWith('*')) parent.append(make('em', token.slice(1, -1)));
    else {
     const parts = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/.exec(token);
     try { const u = new URL(parts[2]); if (u.username || u.password || u.protocol !== 'https:') throw Error(); const a = make('a', parts[1]); a.href = u.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; parent.append(a); }
     catch { parent.append(document.createTextNode(token)); }
    }
    pos = match.index + token.length;
   }
   parent.append(document.createTextNode(value.slice(pos)));
  }
  const cells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
  const separator = line => !!line && line.includes('|') && cells(line).every(c => /^:?-{3,}:?$/.test(c));
  const listMatch = line => /^\s*(?:([-+*])|(\d+)[.)])\s+(.+)$/.exec(line);
  const blockStart = (line, next) => /^\s*(?:```|#{1,6}\s|>\s?|(?:-{3,}|\*{3,}|_{3,})\s*$)/.test(line) || !!listMatch(line) || (line.includes('|') && separator(next));
  let i = 0;
  while (i < lines.length) {
   const line = lines[i];
   if (!line.trim()) { i++; continue; }
   if (/^\s*```/.test(line)) {
    i++; const code = []; while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
    if (i < lines.length) i++; const pre = make('pre'); pre.append(make('code', code.join('\n'))); el.append(pre); continue;
   }
   const heading = /^\s*(#{1,6})\s+(.+)$/.exec(line);
   if (heading) { const h = make(heading[1].length <= 2 ? 'h3' : 'h4'); inline(h, heading[2]); el.append(h); i++; continue; }
   if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { el.append(make('hr')); i++; continue; }
   if (/^\s*>/.test(line)) {
    const quote = make('blockquote'); while (i < lines.length && /^\s*>/.test(lines[i])) { const q = make('p'); inline(q, lines[i++].replace(/^\s*>\s?/, '')); quote.append(q); } el.append(quote); continue;
   }
   const item = listMatch(line);
   if (item) {
    const ordered = !!item[2], list = make(ordered ? 'ol' : 'ul'); if (ordered) list.start = Number(item[2]);
    while (i < lines.length) { const m = listMatch(lines[i]); if (!m || !!m[2] !== ordered) break; const li = make('li'); inline(li, m[3]); list.append(li); i++; }
    el.append(list); continue;
   }
   if (line.includes('|') && separator(lines[i + 1])) {
    const head = cells(line); const wrap = make('div'); wrap.className = 'fai-table-wrap'; wrap.tabIndex = 0; wrap.setAttribute('role','region'); wrap.setAttribute('aria-label','Tabel jawaban');
    const table = make('table'), thead = make('thead'), tbody = make('tbody'), tr = make('tr');
    for (const cell of head) { const th = make('th'); th.scope = 'col'; inline(th, cell); tr.append(th); } thead.append(tr); i += 2;
    while (i < lines.length && lines[i].trim() && lines[i].includes('|')) { const row = make('tr'), data = cells(lines[i++]); for (let j=0;j<head.length;j++) { const td = make('td'); inline(td, data[j] || ''); row.append(td); } tbody.append(row); }
    table.append(thead, tbody); wrap.append(table); el.append(wrap); continue;
   }
   const para = make('p'); inline(para, line); i++;
   while (i < lines.length && lines[i].trim() && !blockStart(lines[i], lines[i+1])) { para.append(make('br')); inline(para, lines[i++]); }
   el.append(para);
  }
 }
 function bubble(role,text,refs=[],error=false){body.querySelector('.fai-welcome')?.remove();const el=document.createElement('article');el.className='fai-msg '+role+(error?' error':'');if(role==='ai'){const label=document.createElement('div');label.className='fai-role';label.textContent=error?'Informasi sistem':'Faithfull AI';el.append(label);}const t=document.createElement('div');if(role==='ai')renderText(t,text);else t.textContent=text;el.append(t);if(refs.length){const r=document.createElement('div');r.className='fai-refs';r.textContent='Referensi dari basis pengetahuan awal:';for(const ref of refs){if(!ref||typeof ref.ref!=='string')continue;const a=document.createElement('a');a.textContent=ref.ref;a.href='https://www.biblegateway.com/passage/?search='+encodeURIComponent(ref.ref)+'&version=KJV';a.target='_blank';a.rel='noopener noreferrer';r.append(a);}el.append(r);}if(role==='ai'&&!error){const actions=document.createElement('div');actions.className='fai-actions';const c=document.createElement('button');c.type='button';c.textContent='Salin';c.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);c.textContent='Disalin';}catch{c.textContent='Salin manual teks';}});actions.append(c);el.append(actions);}body.append(el);if(role==='ai'&&!error){const top=el.getBoundingClientRect().top-body.getBoundingClientRect().top;body.scrollTop+=top-8;}else scroll();return el;}
 function clear(){if(active){active.abort();active=null;}messages=[];input.value='';input.style.height='';send.textContent='Kirim';welcome();update();}
 function update(){status.textContent=!endpoint?'Mode pratinjau — backend AI belum diaktifkan.':(!agree.checked?'Centang pemberitahuan privasi untuk mulai.':'Siap · riwayat chat dikirim sebagai konteks jawaban.');if(active)status.textContent='Menyiapkan jawaban…';send.disabled=!active&&(!endpoint||!agree.checked);input.readOnly=!!active;}
 function authUser(){try{return window.firebase?.apps?.length?window.firebase.auth().currentUser:null;}catch{return null;}}
 function open(){if(dialog.open)return;const uid=authUser()?.uid||null;if(uid!==owner){clear();agree.checked=false;owner=uid;}oldOverflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow='hidden';btn.hidden=true;refreshPosition();update();dialog.querySelector('[data-action=close]').focus({preventScroll:true});}
 function close(){if(active){active.abort();}if(dialog.open)dialog.close();}
 btn.addEventListener('click',()=>{if(opening||dialog.open)return;opening=true;btn.classList.add('fai-focus');look(0,0);setTimeout(()=>{opening=false;btn.classList.remove('fai-focus');open();},reduced.matches?0:700);});
 dialog.querySelector('[data-action=close]').addEventListener('click',close);dialog.querySelector('[data-action=new]').addEventListener('click',()=>{clear();});dialog.addEventListener('cancel',e=>{e.preventDefault();close();});dialog.addEventListener('close',()=>{document.body.style.overflow=oldOverflow;refreshPosition();if(!btn.hidden)btn.focus({preventScroll:true});});agree.addEventListener('change',update);
 // Detect sign-out/account change, without writing private chat data to Firestore.
 setInterval(()=>{if(owner&&authUser()?.uid!==owner){close();clear();agree.checked=false;owner=null;}},1000);
 async function ask(q){if(active||!endpoint||!agree.checked)return;const user=authUser();if(!user){bubble('ai','Masuk ke akun PerpusPAC terlebih dahulu untuk menggunakan AI.',[],true);return;}if(user.uid!==owner){clear();owner=user.uid;agree.checked=false;update();return;}input.value='';input.style.height='';bubble('user',q);const controller=new AbortController();active=controller;send.textContent='Berhenti';send.disabled=false;update();const pending=document.createElement('div');pending.className='fai-msg fai-pending';pending.textContent='Faithfull sedang menyiapkan jawaban…';body.append(pending);scroll();let timedOut=false;const timeout=setTimeout(()=>{timedOut=true;controller.abort();},65000);
 try{const token=await user.getIdToken();const u=new URL(endpoint,location.href);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error('Alamat backend harus HTTPS.');const res=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({question:q,history:messages.slice(-6)}),signal:controller.signal,credentials:'omit',cache:'no-store'});const data=await res.json().catch(()=>({}));if(!res.ok){const err=Error(typeof data.error==='string'?data.error:'Server AI tidak tersedia.');err.status=res.status;throw err;}if(typeof data.answer!=='string'||!data.answer.trim())throw Error('Jawaban kosong.');if(active!==controller||controller.signal.aborted||authUser()?.uid!==user.uid)return;messages.push({role:'user',text:q},{role:'assistant',text:data.answer});messages=messages.slice(-12);pending.remove();bubble('ai',data.answer,Array.isArray(data.references)?data.references.slice(0,4):[]);
 }catch(e){if(active===controller&&authUser()?.uid===user.uid){
  const message=controller.signal.aborted?(timedOut?'Waktu tunggu habis.':'Permintaan dihentikan.'):(e.status===429?'Batas penggunaan AI tercapai. Coba lagi nanti.':(e.message||'Koneksi AI gagal.'));
  const notice=bubble('ai',message,[],true);
  if(e.status!==429){const retry=document.createElement('button');retry.type='button';retry.className='fai-icon fai-retry';retry.textContent='Edit dan coba lagi';retry.onclick=()=>{if(active)return;input.value=q;input.dispatchEvent(new Event('input'));input.focus();};notice.append(retry);}
 }}
 finally{clearTimeout(timeout);pending.remove();if(active===controller){active=null;send.textContent='Kirim';update();}}}
 form.addEventListener('submit',e=>{e.preventDefault();if(active){active.abort();return;}const q=input.value.trim();if(q)ask(q);});send.addEventListener('click',e=>{if(active){e.preventDefault();active.abort();}});input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,120)+'px';});input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.ctrlKey){e.preventDefault();form.requestSubmit();}});welcome();update();
 }
 window.FaithfullAI={mount};})();
