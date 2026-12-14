// ART SLOTS: paste image data URIs here to replace the code-drawn art.
// Keys: hero, train, avatar, badge, mission1, mission2, mission3
const ART = {};
const LINKS = {email:'mailto:madhavbsheshwani@gmail.com', github:'https://github.com/MBS-31', linkedin:'https://www.linkedin.com/in/madhav-b-sheshwani-8b36a9404'}; // add your URLs (mailto: for email)

const MISSIONS=[
 {t:'Animal Image Classification',s:'CNN • Computer Vision',d:'A convolutional neural network that learns to tell animals apart from photos.',k:['Python','CNN','Computer Vision']},
 {t:'QR Attendance System',s:'Web Development',d:'A web app that records attendance when a QR code is scanned.',k:['Web','QR codes']},
 {t:'AI-Native CRM',s:'Full-stack project',d:'A full-stack CRM with AI built into how customers are tracked and followed up.',k:['Full-stack','AI']}];
const ACH=[
 ['first','👣','First steps','Reach the player profile'],
 ['inv','🎒','Inventory checked','View the skills inventory'],
 ['m1','🎯','Mission accepted','Open a mission'],
 ['m3','🏆','Mission commander','Open all three missions'],
 ['snd','🎵','Sound on','Turn the music on'],
 ['end','🚂','End of the line','Reach the contact section']];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dk=matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.dataset.theme=dk?'dark':'light';$('#night').checked=dk;

// art slots
$$('[data-slot]').forEach(el=>{const u=ART[el.dataset.slot];if(!u)return;
 if(el.dataset.slot==='hero'){el.innerHTML='<img class="heroart" alt="" src="'+u+'">';$('#title').classList.add('art')}
 else if(el.dataset.slot==='train'){el.innerHTML='<img alt="" style="image-rendering:pixelated;width:min(900px,90vw)" src="'+u+'">'}
 else el.innerHTML='<img alt="" src="'+u+'">'});

// achievements + xp
const got=new Set(), seen=new Set();
$('#ach').innerHTML=ACH.map(a=>`<div class="a px" id="a-${a[0]}"><i>${a[1]}</i><div><b>${a[2]}</b><small>${a[3]}</small></div></div>`).join('');
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600)}
function award(id){if(got.has(id))return;got.add(id);$('#a-'+id).classList.add('on');
 const xp=got.size*20, lv=1+Math.floor(xp/50);
 $('#xpb').style.width=Math.max(8,(xp%50)/50*100)+'%';$('#lv').textContent='Lv. '+lv;
 toast('Achievement unlocked: '+ACH.find(a=>a[0]===id)[2]);blip(880,.12)}
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=e.target.id;
 if(i==='about')award('first');if(i==='skills')award('inv');if(i==='contact')award('end')}),{threshold:.45});
['about','skills','contact'].forEach(i=>obs.observe(document.getElementById(i)));

// navigation
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>{blip(520);
 document.getElementById(b.dataset.go).scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}));

// missions
const opened=new Set(), dlg=$('#dlg');
$$('[data-m]').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.m,m=MISSIONS[i];blip(660);
 dlg.innerHTML=`<h3>Mission 0${i+1}</h3><b>${m.t}</b><div style="color:#b9c6e6">${m.s}</div><p>${m.d}</p>
 <div class="row">${m.k.map(k=>'<span>'+k+'</span>').join('')}</div>
 <button class="btn dis" aria-disabled="true" title="Add your project link">Project link: add yours</button>
 <button class="btn" id="dx" style="margin-top:12px">Close</button>`;
 dlg.showModal();$('#dx').onclick=()=>dlg.close();
 opened.add(i);$('#score').textContent=opened.size+' / 3 ★';
 award('m1');if(opened.size===3)award('m3')}));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

// contact links
$('#links').innerHTML=[['email','✉','Email'],['github','⌂','GitHub'],['linkedin','in','LinkedIn']].map(([k,ic,l])=>
 LINKS[k]?`<a class="plank" href="${LINKS[k]}" target="_blank" rel="noopener"><i>${ic}</i>${l}</a>`
 :`<span class="plank" aria-disabled="true" title="Add your ${l} link in the LINKS object"><i>${ic}</i>${l}: add yours</span>`).join('');

// settings
let sfx=true;
$('#set').onclick=()=>$('#setd').showModal();$('#setx').onclick=()=>$('#setd').close();
$('#sfx').onchange=e=>sfx=e.target.checked;
$('#night').onchange=e=>document.documentElement.dataset.theme=e.target.checked?'dark':'light';

// audio
let ac,mi=null;
const AC=()=>ac||(ac=new (window.AudioContext||window.webkitAudioContext)());
function tone(f,d,v,w='square'){try{const c=AC(),o=c.createOscillator(),g=c.createGain();o.type=w;o.frequency.value=f;g.gain.value=v;
 g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}catch(e){}}
function blip(f,d=.07){if(sfx)tone(f,d,.05)}

// ---- Music tracks: edit or add your own here ----
// s = melody as MIDI note numbers (0 = rest), ms = time per note, w = wave type, g = loudness
const F=n=>440*Math.pow(2,(n-69)/12);
const TRACKS=[
 {n:'Adventure',w:'square',ms:240,g:1,s:[60,64,67,72,67,64,62,66,69,74,69,66,60,64,67,72,71,67,62,67,65,69,72,69]},
 {n:'Chill night',w:'triangle',ms:400,g:1.6,s:[57,0,60,0,64,0,69,0,67,0,64,0,55,0,59,0,62,0,67,0,65,0,62,0]},
 {n:'Boss fight',w:'sawtooth',ms:150,g:.5,s:[45,45,57,45,45,56,45,45,55,45,45,53,45,45,57,45,44,44,56,44,44,55,44,44]},
 {n:'Arcade',w:'square',ms:130,g:.8,s:[72,76,79,76,72,79,84,79,74,77,81,77,74,81,86,81,71,74,79,74,71,79,83,79]},
 {n:'Sunrise',w:'triangle',ms:320,g:1.4,s:[60,0,64,67,0,72,71,0,67,64,0,60,62,0,65,69,0,74,72,0,69,65,0,62]},
 {n:'Night train',w:'square',ms:280,g:.9,s:[57,57,0,64,57,57,0,62,55,55,0,62,55,55,0,60,53,53,0,60,52,52,0,59]},
 {n:'Victory',w:'square',ms:170,g:1,s:[60,60,60,64,67,0,72,0,71,0,67,0,69,72,76,0,74,0,72,0,67,0,64,60]},
 {n:'Space',w:'sine',ms:500,g:2,s:[48,0,55,0,60,0,67,0,64,0,59,0,52,0,57,0,64,0,69,0,66,0,62,0]},
 {n:'Lo-fi',w:'triangle',ms:360,g:1.6,s:[62,65,69,72,0,69,65,0,60,64,67,71,0,67,64,0,58,62,65,69,0,65,62,0]}
];
let tk=0,vol=.5,step=0;
try{const sv=JSON.parse(localStorage.getItem('mbs')||'{}');if(sv.tk>=0&&sv.tk<TRACKS.length)tk=sv.tk;if(sv.vol>=0&&sv.vol<=1)vol=sv.vol}catch(e){}
const save=()=>{try{localStorage.setItem('mbs',JSON.stringify({tk,vol}))}catch(e){}};
$('#trk').innerHTML=TRACKS.map((t,i)=>`<option value="${i}">${t.n}</option>`).join('');
$('#trk').value=tk;$('#vol').value=vol*100;
function playStep(){const t=TRACKS[tk],n=t.s[step%t.s.length],g=.05*vol*t.g;
 if(n){tone(F(n),t.ms/1000*1.4,g,t.w);if(step%4===0)tone(F(n-12),t.ms/1000*3,g*.8,'triangle')}step++}
function setMusic(on){clearInterval(mi);mi=null;
 if(on){step=0;mi=setInterval(playStep,TRACKS[tk].ms);award('snd')}
 const b=$('#mus');b.setAttribute('aria-pressed',on);b.textContent='♪ Music: '+(on?'ON':'OFF')}
$('#mus').onclick=()=>setMusic(mi===null);
$('#trk').onchange=e=>{tk=+e.target.value;save();setMusic(true)};
$('#vol').oninput=e=>{vol=e.target.value/100;save()};
if(!calm){const L=$$('[data-p]');addEventListener('scroll',()=>{const y=scrollY;if(y>innerHeight*1.5)return;L.forEach(e=>e.style.transform='translate3d(0,'+(y*e.dataset.p)+'px,0)')},{passive:true})}