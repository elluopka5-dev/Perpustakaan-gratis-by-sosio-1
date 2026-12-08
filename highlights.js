/* PerpusPAC V3 — Highlights (beranda) + 4 halaman penuh. Data: Firestore (status published/scheduled + waktu tayang), cadangan: seed & cache lokal. */
(function(){'use strict';const A=window.PACHLS;if(!A)return;
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ap=(p,...k)=>{k.flat().forEach(x=>x&&p.append(x));return p};
const ICON={pause:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',play:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 5l11 7-11 7z"/></svg>'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const share=t=>window.pacShare?window.pacShare(t):(navigator.share?navigator.share({text:t}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(t));
/* ===== SEED (cadangan bila Firestore kosong/offline) ===== */
const DEF={renungan:{slot:'renungan',category:'Renungan Hari Ini',title:'Tuhan Tempat Berlindung',desc:'Temukan kekuatan melalui Firman Tuhan.',cta:'Baca Renungan'},literasi:{slot:'literasi',category:'Literasi Hari Ini',title:'Teknik Pomodoro',desc:'Belajar lebih fokus dengan kebiasaan sederhana.',cta:'Baca Artikel'},rekomendasi:{slot:'rekomendasi',category:'Rekomendasi Bacaan',title:'Pilihan Buku Minggu Ini',desc:'Temukan bacaan berikutnya dari koleksi PerpusPAC.',cta:'Lihat Rekomendasi'},update:{slot:'update',category:'PerpusPAC Update',title:'Apa yang Baru?',desc:'Pengumuman dan perkembangan terbaru aplikasi.',cta:'Lihat Informasi'}};
const D0=Date.parse('2026-12-06T00:00:00+07:00');
const SEED={
devotionals:[{id:'seed-dev',date:D0,title:'Tuhan Tempat Berlindung',verse:'Mazmur 46:2 (TB)',verseText:'Allah itu bagi kita tempat perlindungan dan kekuatan, sebagai penolong dalam kesesakan sangat terbukti.',
story:'Bayangkan kamu pulang sekolah dan hujan deras turun tiba-tiba. Kamu belum sempat membuka payung, lalu berlari ke halte terdekat. Begitu masuk, bajumu masih basah, tetapi hujan tidak lagi menimpamu. Hujannya belum berhenti, namun kamu sudah punya tempat berteduh.',
body:'<p>Mazmur 46 ditulis untuk umat yang sedang menghadapi ancaman nyata. Pemazmur menggambarkan bumi berguncang dan gunung-gunung goyah, tetapi pusat pengharapannya tidak berpindah: Allah adalah tempat perlindungan dan kekuatan.</p><p>Perhatikan dua kata penting di ayat ini. <strong>Perlindungan</strong> berarti Tuhan menyediakan tempat yang aman ketika hidup terasa bergejolak. <strong>Kekuatan</strong> berarti Ia juga memampukan kita untuk tetap berdiri. Tuhan tidak hanya menjadi tempat sembunyi, tetapi juga sumber tenaga untuk melangkah lagi.</p><p>Ayat ini juga menyebut Tuhan sebagai penolong dalam kesesakan yang <em>sangat terbukti</em>. Artinya, umat sudah berkali-kali mengalami bahwa Tuhan setia. Iman kita tidak dibangun di atas perasaan sesaat, melainkan di atas rekam jejak kesetiaan-Nya.</p><p>Bagi siswa SMA, kesesakan bisa berbentuk ujian yang menumpuk, pertemanan yang renggang, atau rasa takut gagal. Firman Tuhan tidak menjanjikan hidup tanpa hujan, tetapi menjanjikan Tuhan yang hadir di tengah hujan.</p>',
message:'Tuhan tidak selalu langsung menghentikan badai, tetapi Ia selalu menyediakan tempat berlindung bagi mereka yang datang kepada-Nya.',
apply:'Hari ini, ketika rasa cemas muncul, berhentilah sebentar dan ucapkan doa singkat: "Tuhan, aku berlindung kepada-Mu." Lalu lanjutkan satu langkah kecil yang bisa kamu kerjakan, misalnya mulai belajar 15 menit atau menghubungi teman yang bisa kamu percaya.',
reflection:'Apa yang paling membuatku takut atau lelah minggu ini?\nBagaimana Tuhan pernah menolongku sebelumnya?\nLangkah kecil apa yang bisa kulakukan hari ini sambil percaya kepada-Nya?',
support:'Mazmur 119:105 (TB)\nYesaya 41:10 (TB)\nMatius 11:28 (TB)',
prayer:'Tuhan, terima kasih Engkau menjadi tempat perlindungan dan kekuatanku. Saat aku takut dan lelah, ingatkan aku untuk datang kepada-Mu. Tolong aku belajar dengan tenang, bersikap jujur, dan melangkah dengan percaya. Dalam nama Yesus aku berdoa, amin.'}],
literacy_articles:[{id:'seed-lit',date:D0,category:'Tips Belajar',readMin:4,title:'Teknik Pomodoro: Fokus Tanpa Harus Memaksa Diri',
intro:'Pernah duduk dua jam di depan buku tetapi merasa tidak ada yang masuk? Masalahnya sering bukan kurang pintar, melainkan fokus yang cepat habis. Teknik Pomodoro membantu mengatur fokus itu dengan cara yang sangat sederhana.',
body:'<h2>Apa itu Teknik Pomodoro?</h2><p>Teknik ini dikembangkan oleh Francesco Cirillo pada akhir 1980-an. Caranya: belajar dengan fokus selama 25 menit, lalu istirahat 5 menit. Satu putaran disebut satu "pomodoro". Setelah empat putaran, ambil istirahat lebih panjang sekitar 15 sampai 30 menit.</p><h2>Mengapa cara ini membantu?</h2><p>Target 25 menit terasa ringan, sehingga lebih mudah dimulai. Batas waktu yang jelas juga mengurangi godaan membuka media sosial, karena kamu tahu istirahat sebentar lagi tiba. Setelah satu putaran selesai, kamu mendapat rasa berhasil kecil yang mendorong putaran berikutnya.</p><h2>Cara memulainya</h2><ol><li>Pilih satu tugas saja, misalnya merangkum satu bab.</li><li>Setel timer 25 menit dan simpan ponsel di luar jangkauan.</li><li>Kerjakan hanya tugas itu sampai timer berbunyi.</li><li>Istirahat 5 menit: minum, regangkan badan, jangan membuka layar.</li><li>Ulangi, lalu catat berapa putaran yang selesai hari ini.</li></ol><h2>Kesalahan yang sering terjadi</h2><p>Banyak orang melewatkan waktu istirahat karena merasa sedang lancar. Padahal otak tetap perlu jeda. Kesalahan lain adalah memulai tanpa tujuan jelas, sehingga 25 menit habis untuk bingung memilih tugas.</p>',
fact:'Kata "pomodoro" berarti tomat dalam bahasa Italia. Cirillo memakai timer dapur berbentuk tomat saat pertama kali mencoba metode ini.',
example:'Menjelang ujian Sejarah, Dina membagi belajarnya menjadi tiga pomodoro: membaca ringkasan, membuat peta konsep, lalu menjawab soal latihan. Dalam kurang dari dua jam ia selesai tanpa merasa kelelahan.',
tips:'Mulai dengan 2 pomodoro per hari, bukan 8.\nSesuaikan durasi, misalnya 30/5 jika 25 menit terasa pendek.\nTulis gangguan yang muncul di kertas dan urus setelah timer berbunyi.\nGunakan istirahat untuk bergerak, bukan membuka media sosial.',
conclusion:'Fokus adalah kebiasaan yang bisa dilatih. Mulai dari satu putaran 25 menit hari ini, lalu tambahkan perlahan sesuai kemampuanmu.',
sources:'Francesco Cirillo, The Pomodoro Technique (pomodorotechnique.com)'}],
app_updates:[{id:'seed-u1',date:D0,pinned:true,category:'Fitur Baru',title:'PerpusPAC Highlights hadir di beranda',body:'<p>Beranda kini memiliki carousel <strong>PerpusPAC Highlights</strong> berisi Renungan Hari Ini, Literasi Hari Ini, Rekomendasi Bacaan, dan PerpusPAC Update. Renungan dan literasi dipindahkan ke halaman khusus.</p>'},
{id:'seed-u2',date:D0,category:'Pengumuman',title:'Faithfull AI tersedia untuk akun terdaftar',body:'<p>Faithfull AI adalah asisten pembelajaran Kristen di PerpusPAC. Masuk ke akunmu, lalu ketuk maskot di beranda. AI bisa keliru, jadi periksa kembali ayat dan konteksnya.</p>'}]};
/* ===== DATA ===== */
const db=()=>window.PACDB||null;
const ms=v=>v&&v.toMillis?v.toMillis():(typeof v==='number'?v:null);
async function get(col){const key='pacHl_'+col;try{const d=db();if(!d)throw Error('no db');const now=Date.now(),cutoff=window.firebase.firestore.Timestamp.fromMillis(now);const s=await d.collection(col).where('status','in',['published','scheduled']).where('publishAt','<=',cutoff).get();
const a=s.docs.map(x=>{const o=x.data();return Object.assign({},o,{id:x.id,publishAt:ms(o.publishAt),endAt:ms(o.endAt),date:ms(o.date)||ms(o.publishAt)||ms(o.createdAt)})}).filter(x=>(x.status==='published'||(x.status==='scheduled'&&x.publishAt))&&(!x.publishAt||x.publishAt<=now));
try{localStorage.setItem(key,JSON.stringify(a))}catch(e){}return a}catch(e){if(e&&['permission-denied','failed-precondition'].includes(e.code))return[];try{const c=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(c))return c.filter(x=>(x.status==='published'||(x.status==='scheduled'&&x.publishAt))&&(!x.publishAt||x.publishAt<=Date.now()))}catch(_){}return[]}}
const withSeed=(a,col)=>a.length?a:SEED[col]||[];
const daily=window.PACDaily;
const dayKey=t=>daily.dayKey(t);
const dailyCols={renungan:'devotionals',literasi:'literacy_articles'};
const dailyBase=col=>(SEED[col]||[]).map(x=>({...x,source:'daily',publishAt:x.date})).concat(daily.bank[col]||[]);
async function dailyData(col){const docs=(await get(col)).filter(x=>daily.source(x)==='daily').map(x=>({...x,custom:true,date:x.publishAt||x.date}));return dailyBase(col).concat(docs)}
async function dailyItems(col,now=Date.now()){return daily.select(await dailyData(col),now)}
async function schoolItems(col){return latest((await get(col)).filter(x=>daily.source(x)==='school'))}
let currentDaily={},refreshSeq=0;
async function loadDaily(){const pairs=await Promise.all(Object.entries(dailyCols).map(async ([slot,col])=>[slot,(await dailyItems(col))[0]||null]));return Object.fromEntries(pairs)}

const latest=a=>a.slice().sort((x,y)=>(y.date||0)-(x.date||0));
/* ===== CAROUSEL ===== */
let slides=SLOTS(),idx=0,paused=false,last=0,root,track,dots,pbtn;
function SLOTS(){return A.SLOTS.map(s=>DEF[s])}
function build(){root=h('section','hl');root.id='pacHL';root.setAttribute('aria-label','PerpusPAC Highlights');root.setAttribute('aria-roledescription','carousel');pbtn=h('button','hlp');pbtn.innerHTML=ICON.pause;pbtn.type='button';pbtn.setAttribute('aria-label','Jeda carousel');pbtn.onclick=()=>{paused=!paused;pbtn.innerHTML=paused?ICON.play:ICON.pause;pbtn.setAttribute('aria-label',paused?'Putar carousel':'Jeda carousel')};
track=h('div','hltrack');dots=h('div','hldots');const controls=h('div','hlcontrols');controls.append(dots,pbtn);root.append(track,controls);
const touch=()=>{last=Date.now()};['pointerdown','touchstart','wheel','focusin','mouseenter'].forEach(e=>root.addEventListener(e,touch,{passive:true}));
let raf=0;track.addEventListener('scroll',()=>{touch();cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const L=track.scrollLeft;let b=0,d=1e9;[...track.children].forEach((c,i)=>{const x=Math.abs(c.offsetLeft-L);if(x<d){d=x;b=i}});if(b!==idx){idx=b;mark()}})},{passive:true});
setInterval(()=>{if(reduced||paused||document.hidden||document.body.classList.contains('px-open')||!track.children.length||Date.now()-last<6000)return;go((idx+1)%track.children.length)},6000);
return root}
function go(i){const c=track.children[i];if(c)track.scrollTo({left:c.offsetLeft,behavior:reduced?'auto':'smooth'});idx=i;mark()}
function mark(){[...dots.children].forEach((d,i)=>{d.classList.toggle('on',i===idx);d.setAttribute('aria-current',i===idx)})}
function paint(){track.replaceChildren();dots.replaceChildren();slides.forEach((s,i)=>{const b=A.banner(s);const open=()=>openPage(s.slot);b.onclick=open;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};b.setAttribute('aria-label',s.category+': '+s.title);track.append(b);const d=h('button');d.type='button';d.setAttribute('aria-label','Slide '+(i+1));d.onclick=()=>{last=Date.now();go(i)};dots.append(d)});track.style.scrollBehavior='auto';track.scrollLeft=(track.children[idx]||{offsetLeft:0}).offsetLeft;track.style.scrollBehavior='';mark()}
async function refresh(){const seq=++refreshSeq;const [a,items]=await Promise.all([get('highlights'),loadDaily()]);if(seq!==refreshSeq)return;currentDaily=items;const now=Date.now(),by={};
a.filter(x=>A.SLOTS.includes(x.slot)&&(!x.endAt||x.endAt>now)).sort((p,q)=>(p.order||0)-(q.order||0)).forEach(x=>{if(!by[x.slot])by[x.slot]=x});
const order=A.SLOTS.slice().sort((p,q)=>((by[p]&&by[p].order)||A.SLOTS.indexOf(p)+1)-((by[q]&&by[q].order)||A.SLOTS.indexOf(q)+1));
const nextSlides=order.filter(s=>!(by[s]&&by[s].hidden)).map(s=>{const x=Object.assign({},DEF[s],by[s]||{},{slot:s}),it=currentDaily[s];if(it){x.title=it.title;x.category=dayKey(it.date)===dayKey(now)?DEF[s].category:(s==='renungan'?'Renungan Terakhir':'Literasi Terakhir');if(A.okImg(it.image))x.image=it.image;}else if(dailyCols[s]){x.title=s==='renungan'?'Renungan belum tersedia':'Literasi belum tersedia';x.category=s==='renungan'?'Renungan':'Literasi';}return x});if(JSON.stringify(nextSlides)!==JSON.stringify(slides)){slides=nextSlides;idx=Math.max(0,Math.min(idx,slides.length-1));paint()}}

/* ===== HALAMAN PENUH ===== */
const P=h('div');P.id='pxp';P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-modal','true');
const bar=h('div','pxbar'),back=h('button'),ttl=h('b'),shr=h('button',null,'Bagikan');back.innerHTML='<x-i class=ic-arrowl></x-i> Kembali';back.type=shr.type='button';back.onclick=()=>history.back();shr.hidden=true;bar.append(back,ttl,shr);
const W=h('div','pxw');P.append(bar,W);let stack=[],shareText='';
shr.onclick=()=>share(shareText);
function openPage(kind,arg){if(!document.body.contains(P))document.body.append(P);stack.push({kind,arg});history.pushState({px:stack.length},'');view()}
addEventListener('popstate',()=>{if(!stack.length)return;stack.pop();if(!stack.length){P.hidden=true;document.body.classList.remove('px-open');document.body.style.overflow='';return}view()});
function skel(){const d=h('div');d.append(h('div','pxsk'),h('div','pxsk'),h('div','pxsk'));return d}
async function view(){const v=stack[stack.length-1];P.hidden=false;document.body.classList.add('px-open');document.body.style.overflow='hidden';P.className='';P.id='pxp';P.scrollTop=0;shr.hidden=true;W.replaceChildren(skel());
const cls={renungan:'',literasi:'px-lit',rekomendasi:'px-rec',update:'px-upd',archR:'',archL:'px-lit',schoolL:'px-lit'};if(cls[v.kind])P.classList.add(cls[v.kind]);
try{const f={renungan:rDev,literasi:rLit,rekomendasi:rRec,update:rUpd,archR:()=>rArch('devotionals','Arsip Renungan',x=>openPage('detR',x),'daily'),archL:()=>rArch('literacy_articles','Arsip Literasi',x=>openPage('detL',x),'daily'),schoolR:()=>rArch('devotionals','Renungan Sekolah',x=>openPage('detR',x),'school'),schoolL:()=>rArch('literacy_articles','Literasi Sekolah',x=>openPage('detL',x),'school'),detR:()=>detDev(v.arg),detL:()=>detLit(v.arg)}[v.kind];
if(v.kind==='detL')P.classList.add('px-lit');await f()}catch(e){W.replaceChildren(ap(h('div','pxempty'),h('p',null,'Konten belum bisa dimuat. Periksa koneksi lalu coba lagi.'),(()=>{const b=h('button','pxbtn pri','Coba lagi');b.onclick=view;return b})()))}}
const para=(t,tag)=>{const f=document.createDocumentFragment();String(t||'').split(/\n{2,}|\n/).filter(Boolean).forEach(x=>f.append(h(tag||'p',null,x)));return f};
const listOf=(t,tag)=>{const l=h(tag||'ul');String(t||'').split('\n').map(x=>x.trim()).filter(Boolean).forEach(x=>l.append(h('li',null,x)));return l};
const rich=html=>{const d=h('div');d.innerHTML=A.san(html);return d};
function hero(item,slot){const e=h('div','pxhero');if(A.okImg(item.image)){const i=new Image();i.alt='';i.src=item.image;i.onerror=()=>{i.remove();e.insertAdjacentHTML('afterbegin',A.ART[slot]())};e.append(i)}else e.innerHTML=A.ART[slot]();return e}
const sec=(t,...c)=>{const s=h('section');s.append(h('h2',null,t),...c);return s};
function actions(txt){shareText=txt;shr.hidden=false;const r=h('div','pxrow'),a=h('button','pxbtn pri','Bagikan');a.type='button';a.onclick=()=>share(txt);r.append(a);return r}
function contentNav(slot){const dev=slot==='renungan',nav=h('nav','pxcontentnav');nav.setAttribute('aria-label','Navigasi konten');[[dev?'Arsip Renungan':'Arsip Literasi','Konten harian sebelumnya',dev?'archR':'archL'],[dev?'Renungan Sekolah':'Literasi Sekolah','Publikasi resmi sekolah',dev?'schoolR':'schoolL']].forEach(([t,d,k])=>{const b=h('button','pxnavitem');b.type='button';b.append(ap(h('span'),h('b',null,t),h('small',null,d)),h('span','pxarrow','›'));b.onclick=()=>openPage(k);nav.append(b)});return nav}
function contentEmpty(slot){ttl.textContent=slot==='renungan'?'Renungan':'Literasi';W.replaceChildren(h('div','pxempty','Konten harian belum tersedia.'),contentNav(slot))}
function contentLabel(it,slot){if(daily.source(it)==='school')return slot==='renungan'?'Renungan Sekolah':'Literasi Sekolah';return dayKey(it.date)===dayKey(Date.now())?(slot==='renungan'?'Renungan Hari Ini':'Literasi Hari Ini'):(slot==='renungan'?'Renungan Harian':'Literasi Harian')}

async function rDev(){const it=(await dailyItems('devotionals'))[0];if(it)detDev(it,true);else contentEmpty('renungan')}
function detDev(it){ttl.textContent=contentLabel(it,'renungan');const q=h('div','pxq',it.verseText||'');q.append(h('cite',null,it.verse||''));
const k=ap(h('div'),hero(it,'renungan'),ap(h('div','pxmeta'),h('span','pxpill',contentLabel(it,'renungan')),h('span',null,A.fmtLong(it.date))),h('h1',null,it.title),q);
if(daily.source(it)==='daily'&&dayKey(it.date)!==dayKey(Date.now())&&stack[stack.length-1].kind==='renungan')k.append(h('p','pxnotice','Renungan untuk hari ini belum tersedia. Berikut bacaan terakhir.'));if(it.story)k.append(sec('Cerita pembuka',para(it.story)));if(it.body)k.append(sec('Isi renungan',rich(it.body)));if(it.message)k.append(sec('Pesan rohani',para(it.message)));if(it.apply)k.append(sec('Penerapan sehari-hari',para(it.apply)));
if(it.reflection)k.append(sec('Pertanyaan refleksi',listOf(it.reflection,'ol')));if(it.support)k.append(sec('Ayat pendukung',listOf(it.support)));if(it.prayer)k.append(ap(h('div','pxbox'),h('b',null,'Doa penutup'),para(it.prayer)));
k.append(actions(it.title+' ('+it.verse+')\n'+(it.verseText||'')+'\n\n- PerpusPAC'),contentNav('renungan'));W.replaceChildren(k)}
async function rLit(){const it=(await dailyItems('literacy_articles'))[0];if(it)detLit(it);else contentEmpty('literasi')}
function detLit(it){ttl.textContent=contentLabel(it,'literasi');const k=h('article','pxlit');
ap(k,hero(it,'literasi'),ap(h('div','pxmeta'),h('span','pxpill',contentLabel(it,'literasi')),h('span',null,it.category||'Literasi'),h('span',null,A.fmt(it.date)),h('span',null,(it.readMin||Math.max(1,Math.round(String(it.body||'').replace(/<[^>]+>/g,' ').split(/\s+/).length/200)))+' menit baca')),h('h1',null,it.title));
if(daily.source(it)==='daily'&&dayKey(it.date)!==dayKey(Date.now())&&stack[stack.length-1].kind==='literasi')k.append(h('p','pxnotice','Literasi untuk hari ini belum tersedia. Berikut bacaan terakhir.'));if(it.intro)k.append(h('p','pxlead',it.intro));if(it.body)k.append(rich(it.body));if(it.fact)k.append(ap(h('div','pxbox'),h('b',null,'Fakta menarik'),para(it.fact)));if(it.example)k.append(sec('Contoh penerapan',para(it.example)));
if(it.tips)k.append(sec('Tips praktis',listOf(it.tips)));if(it.conclusion)k.append(sec('Kesimpulan',para(it.conclusion)));if(it.sources)k.append(sec('Sumber',listOf(it.sources)));
k.append(actions(it.title+'\n'+(it.intro||'')+'\n\n- PerpusPAC'),contentNav('literasi'));W.replaceChildren(k)}
async function rArch(col,title,onPick,source){ttl.textContent=title;const now=Date.now(),data=source==='daily'?await dailyData(col):null,all=data?daily.select(data,now):await schoolItems(col),a=data?all.filter(x=>dayKey(x.date)<dayKey(now)):all,l=h('div','pxlist'),filters=h('div','pxfilters'),q=h('input'),date=h('input'),clear=h('button','pxbtn','Reset');q.type='search';q.placeholder='Cari judul…';q.setAttribute('aria-label','Cari judul');date.type='date';date.setAttribute('aria-label','Filter tanggal');clear.type='button';clear.onclick=()=>{q.value='';date.value='';render()};filters.append(q,date,clear);
const render=()=>{l.replaceChildren();const needle=q.value.trim().toLowerCase();const pool=data&&date.value?[daily.at(data,date.value,now)].filter(Boolean):a;const found=pool.filter(x=>(!needle||[x.title,x.category,x.verse].some(t=>String(t||'').toLowerCase().includes(needle)))&&(!date.value||dayKey(x.date)===date.value));if(!found.length){l.append(h('div','pxempty',a.length?'Tidak ada hasil yang sesuai.':source==='daily'?'Belum ada konten harian sebelumnya.':'Belum ada publikasi sekolah.'));return}found.forEach(x=>{const b=h('button','pxitem');b.type='button';const thumb=h('div','pxthumb');if(A.okImg(x.image)){const img=new Image();img.src=x.image;img.alt='';img.loading='lazy';img.onerror=()=>{img.remove();thumb.innerHTML=A.ART[col==='devotionals'?'renungan':'literasi']()};thumb.append(img)}else thumb.innerHTML=A.ART[col==='devotionals'?'renungan':'literasi']();b.append(thumb,ap(h('div'),h('b',null,x.title),h('small',null,[x.category,A.fmt(x.date)].filter(Boolean).join(' / '))),h('span','pxarrow','›'));b.onclick=()=>onPick(x);l.append(b)})};q.oninput=date.onchange=render;W.replaceChildren(h('h1',null,title),...(data?[h('p','pxnotice','Arsip menampilkan satu entri per bacaan rotasi dengan tanggal tayang terakhir. Pilih tanggal untuk melihat bacaan pada hari tersebut.')]:[]),filters,l);render()}
async function rUpd(){ttl.textContent='PerpusPAC Update';const a=withSeed(await get('app_updates'),'app_updates').slice().sort((x,y)=>(!!y.pinned-!!x.pinned)||((y.date||0)-(x.date||0)));
const k=ap(h('div'),hero({},'update'),h('h1',null,'Apa yang Baru?'));if(!a.length)k.append(h('div','pxempty','Belum ada informasi.'));
a.forEach(x=>{const c=h('article','pxbox');if(x.pinned)c.append(h('span','pxpin','DISEMATKAN'));ap(c,ap(h('div','pxmeta'),h('span','pxpill',x.category||'Info'),h('span',null,A.fmt(x.date))),h('h2',null,x.title));
if(A.okImg(x.image)){const i=new Image();i.alt='';i.loading='lazy';i.src=x.image;i.onerror=()=>i.remove();c.append(i)}c.append(rich(x.body));k.append(c)});W.replaceChildren(k)}
/* ===== REKOMENDASI ===== */
let CAT=null;const hue=id=>['#29485a','#5a3945','#365448','#514663'][Array.from(id).reduce((n,c)=>n+c.charCodeAt(0),0)%4];
async function catalog(){if(CAT)return CAT;let a=[];try{a=await (await fetch('./drive-books.json')).json()}catch(e){}
CAT=a.filter(b=>typeof b.title==='string'&&/^[\w-]+$/.test(b.id)).map(b=>Object.assign({},b,{title:b.title.replace(/^_?OceanofPDF\.com[_ -]*/i,'').replace(/_/g,' ').trim()}));return CAT}
const opened=()=>{try{return JSON.parse(localStorage.getItem('pacHlOpened')||'[]')}catch(e){return[]}};
function card(b,open){const x=h('button','pxbook');x.type='button';const cv=h('div','cv',b.title);cv.style.background=hue(b.id);const i=new Image();i.loading='lazy';i.alt='';i.src=/^https:\/\//.test(b.cover||'')||/^data:image\/(jpeg|png|webp);base64,/.test(b.cover||'')?b.cover:'https://drive.google.com/thumbnail?id='+encodeURIComponent(b.id)+'&sz=w300';i.onerror=()=>i.remove();cv.append(i);x.append(cv,h('b',null,b.title));x.onclick=()=>open(b);return x}
function sheet(b){const s=h('div','pxsheet');s.setAttribute('role','dialog');const c=h('button','pxbtn','Tutup'),r=h('button','pxbtn pri','Baca');c.type=r.type='button';c.onclick=()=>s.remove();
r.onclick=()=>{s.remove();try{const o=opened();if(!o.includes(b.id))localStorage.setItem('pacHlOpened',JSON.stringify(o.concat(b.id).slice(-300)))}catch(e){}readBook(b)};
ap(s,h('h2',null,b.title),h('p',null,[b.author,(b.ext||'').toUpperCase(),b.category].filter(Boolean).join(' / ')),h('p',null,b.desc||b.reason||'Buku dari koleksi PerpusPAC.'),ap(h('div','pxrow'),r,c));document.body.append(s)}
function readBook(b){const d=document.createElement('dialog');d.style.cssText='width:100%;height:100%;max-width:100%;max-height:100%;margin:0;padding:0;border:0;background:var(--bg);color:var(--ink)';const t=h('div');t.style.cssText='display:flex;align-items:center;gap:12px;padding:12px;height:60px;box-sizing:border-box';const x=h('button','pxbtn','Kembali');x.onclick=()=>d.close();const u='https://drive.google.com/file/d/'+b.id,rk=b.resourceKey?'?resourcekey='+encodeURIComponent(b.resourceKey):'';const l=h('a',null,'Buka Drive');l.href=u+'/view'+rk;l.target='_blank';l.rel='noopener';ap(t,x,h('strong',null,b.title),l);d.append(t);
if(b.ext==='pdf'){const f=document.createElement('iframe');f.src=u+'/preview'+rk;f.title=b.title;f.style.cssText='width:100%;height:calc(100% - 60px);border:0';d.append(f)}else d.append(h('p',null,'File EPUB: buka melalui Drive dan gunakan aplikasi pembaca EPUB.'));
d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal()}
function seedPick(a,n,salt){const wk=Math.floor(Date.now()/6048e5);const r=a.map((b,i)=>[((i+1)*2654435761+wk*40503+salt*977)%100003,b]).sort((x,y)=>x[0]-y[0]);return r.slice(0,n).map(x=>x[1])}
async function rRec(){ttl.textContent='Rekomendasi Bacaan';const cat=await catalog();let docs=[];try{docs=await get('book_recommendations')}catch(e){}
const now=Date.now(),ok=docs.filter(d=>!d.endAt||d.endAt>now).sort((a,b)=>(a.order||0)-(b.order||0)),by=id=>cat.find(b=>b.id===id),mk=d=>Object.assign({},by(d.bookId)||{},{id:d.bookId,title:d.title||(by(d.bookId)||{}).title||'Buku',author:d.author,ext:d.ext||(by(d.bookId)||{}).ext,cover:d.cover||(by(d.bookId)||{}).cover||'',desc:d.desc,category:d.category,resourceKey:(by(d.bookId)||{}).resourceKey});
const top=new Set([...document.querySelectorAll('#hs1 .tc')].map(e=>e.textContent.trim().toLowerCase())),pool=cat.filter(b=>(b.cover||b.author)&&!top.has(b.title.toLowerCase())),
weekly=ok.filter(d=>d.kind==='weekly').map(mk),adm=ok.filter(d=>d.kind==='admin').map(mk),bycat=ok.filter(d=>d.kind==='category').map(mk);
const k=ap(h('div'),hero({},'rekomendasi'),h('h1',null,'Rekomendasi Bacaan'));let any=false;
const row=(t,list,note)=>{if(!list.length)return;any=true;const r=h('div','pxbooks');list.forEach(b=>r.append(card(b,sheet)));k.append(sec(t,...(note?[h('p',null,note)]:[]),r))};
row('Buku pilihan minggu ini',weekly.length?weekly:seedPick(pool,6,1),weekly.length?'':'Pilihan otomatis dari koleksi PerpusPAC, berganti tiap minggu.');
row('Pilihan admin',adm);
const groups={};bycat.forEach(b=>{(groups[b.category||'Lainnya']=groups[b.category||'Lainnya']||[]).push(b)});Object.keys(groups).forEach(g=>row(g,groups[g]));
if(!bycat.length){row('Novel EPUB untuk kamu',seedPick(pool.filter(b=>b.ext==='epub'),6,2));row('Bacaan PDF',seedPick(pool.filter(b=>b.ext==='pdf'),6,3))}
const o=new Set(opened());row('Belum kamu buka',seedPick(pool.filter(b=>!o.has(b.id)),6,4),'Buku yang belum pernah dibuka dari halaman ini.');
if(!any)k.append(h('div','pxempty','Belum ada rekomendasi.'));W.replaceChildren(k)}
/* ===== PASANG DI BERANDA ===== */
function mount(n){const hi=document.getElementById('hi'),tb=document.getElementById('topbox');if(!hi||!tb){if(n<80)return setTimeout(()=>mount(n+1),250);return}
document.querySelectorAll('#topbox h2').forEach(e=>e.remove());tb.before(build());paint();refresh();let seenDay=dayKey(Date.now()),midnightTimer;
const sync=()=>{if(document.hidden)return;const next=dayKey(Date.now()),changed=next!==seenDay;seenDay=next;refresh().catch(()=>{});if(changed&&stack.length&&['renungan','literasi','archR','archL'].includes(stack[stack.length-1].kind))view()};
const arm=()=>{clearTimeout(midnightTimer);const next=(Math.floor((Date.now()+25200000)/86400000)+1)*86400000-25200000;midnightTimer=setTimeout(()=>{sync();arm()},Math.max(25,next-Date.now()+50))};arm();setInterval(sync,300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();arm()}});document.addEventListener('pac:login',sync);setTimeout(sync,1500)}
mount(0);
})();
