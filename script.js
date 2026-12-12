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
let ac,mi=null,ni=0;
const AC=()=>ac||(ac=new (window.AudioContext||window.webkitAudioContext)());
function tone(f,d,v){try{const c=AC(),o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.value=v;
 g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}catch(e){}}
function blip(f,d=.07){if(sfx)tone(f,d,.05)}
const NOTES=[262,330,392,523,392,330,294,370,440,587,440,370];
$('#mus').onclick=()=>{const b=$('#mus'),on=mi===null;
 if(on){mi=setInterval(()=>tone(NOTES[ni++%NOTES.length],.22,.025),260);award('snd')}else{clearInterval(mi);mi=null}
 b.setAttribute('aria-pressed',on);b.textContent='♪ Music: '+(on?'ON':'OFF')};
if(!calm){const L=$$('[data-p]');addEventListener('scroll',()=>{const y=scrollY;if(y>innerHeight*1.5)return;L.forEach(e=>e.style.transform='translate3d(0,'+(y*e.dataset.p)+'px,0)')},{passive:true})}
