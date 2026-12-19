'use strict';
const SAVE_KEY = 'mon-entreprise-v1';

const BUILDINGS = [
  { id:'stagiaire', name:'🎓 Stagiaire',          desc:'Classe les dossiers',        base:15,     cps:0.5 },
  { id:'assistant', name:'🧑‍💼 Assistant(e)',       desc:'Gère agenda et courriers',   base:100,    cps:3 },
  { id:'logiciel',  name:'💻 Logiciel de gestion', desc:'Automatise la facturation',  base:600,    cps:15 },
  { id:'site',      name:'🛒 Site e-commerce',     desc:'Vend 24h/24',                base:3500,   cps:70 },
  { id:'commercial',name:'🤝 Équipe commerciale',  desc:'Décroche de gros contrats',  base:18000,  cps:300 },
  { id:'agence',    name:'🏙️ Nouvelle agence',     desc:'Tu t\'étends en France',     base:90000,  cps:1500 },
];

const UPGRADES = [
  { id:'pc',     name:'🖥️ Meilleur ordinateur', desc:'+1 € par clic',          cost:50,    apply:g=>g.clickBonus+=1 },
  { id:'excel',  name:'📊 Formation Excel',     desc:'Clics ×2',               cost:400,   apply:g=>g.clickMult*=2 },
  { id:'proc',   name:'📋 Procédures écrites',  desc:'Revenu auto +25 %',      cost:1500,  apply:g=>g.cpsMult*=1.25 },
  { id:'crm',    name:'📇 CRM clients',         desc:'Clics ×3',               cost:6000,  apply:g=>g.clickMult*=3 },
  { id:'marque', name:'🏷️ Image de marque',     desc:'Revenu auto +50 %',      cost:25000, apply:g=>g.cpsMult*=1.5 },
];

const RANKS = [
  [0,'Auto-entrepreneur'],[500,'TPE'],[5000,'PME'],[50000,'Grosse PME'],[500000,'ETI'],[5000000,'Grand groupe']
];

const EVENTS = [
  { title:'📞 Client mécontent', text:'Un client se plaint d\'un retard de livraison.',
    choices:[
      { label:'Le rembourser (-5 % de trésorerie, +réputation)', run:g=>{g.cash*=0.95;g.rep+=2;return 'Client rassuré, ta réputation grimpe.';} },
      { label:'Ignorer', run:g=>{g.rep=Math.max(0,g.rep-1);return 'Mauvais avis en ligne… -1 réputation.';} } ] },
  { title:'🧾 Contrôle administratif', text:'Un contrôle sur ta comptabilité est annoncé.',
    choices:[
      { label:'Dossier impeccable (si tu as de la réputation)', run:g=>{ if(g.rep>=3){g.rep+=1;return 'Tout est en règle, bravo !';} g.cash*=0.9;return 'Erreurs détectées : pénalité de 10 %.'; } },
      { label:'Payer un expert-comptable (-2 % )', run:g=>{g.cash*=0.98;return 'L\'expert a tout validé.';} } ] },
  { title:'🎁 Gros contrat', text:'Une entreprise te propose un contrat exceptionnel.',
    choices:[
      { label:'Accepter (+ 60 s de revenu)', run:g=>{const x=Math.max(50,g.cps()*60);g.cash+=x;g.total+=x;return `+${fmt(x)} encaissés !`;} },
      { label:'Négocier (50 % de chances de x2)', run:g=>{ if(Math.random()<.5){const x=Math.max(100,g.cps()*120);g.cash+=x;g.total+=x;return `Négociation réussie : +${fmt(x)} !`;} return 'Le client a refusé… rien gagné.'; } } ] },
  { title:'💡 Idée d\'équipe', text:'Ton équipe propose d\'organiser une réunion d\'amélioration.',
    choices:[
      { label:'Organiser la réunion (+1 réputation)', run:g=>{g.rep+=1;return 'Bonne ambiance, +1 réputation.';} },
      { label:'Pas le temps', run:g=>'Tu continues à bosser.' } ] },
];

const g = {
  company:'', boss:'',
  cash:0, total:0, rep:0, clickBonus:1, clickMult:1, cpsMult:1,
  owned:{}, bought:{}, last:Date.now(),
  cps(){ return BUILDINGS.reduce((s,b)=>s+b.cps*(this.owned[b.id]||0),0)*this.cpsMult*(1+this.rep*0.01); },
  click(){ return this.clickBonus*this.clickMult*(1+this.rep*0.01); },
};


// ---- Sons (WebAudio, aucun fichier) ----
const Sound={ctx:null,on:true,
  tone(f,d=0.1,type='sine',vol=0.08,delay=0){
    if(!this.on)return;
    try{
      this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();
      const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),gn=this.ctx.createGain();
      o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(0.001,t+d);
      o.connect(gn).connect(this.ctx.destination);o.start(t);o.stop(t+d);
    }catch(e){}
  },
  click(){this.tone(500+Math.random()*200,0.06,'triangle')},
  buy(){this.tone(523,0.1,'square',0.05);this.tone(784,0.15,'square',0.05,0.08)},
  event(){this.tone(660,0.12,'sine',0.1);this.tone(880,0.2,'sine',0.1,0.12)},
  rank(){[523,659,784,1047].forEach((f,i)=>this.tone(f,0.25,'triangle',0.1,i*0.12))},
};

const $ = id => document.getElementById(id);
function fmt(n){
  if(n<1000) return (n<10?n.toFixed(1):Math.floor(n))+' €';
  const u=['k','M','Md','Bn']; let i=-1; while(n>=1000&&i<u.length-1){n/=1000;i++;}
  return n.toFixed(2)+' '+u[i]+' €';
}
const cost = b => Math.ceil(b.base*Math.pow(1.15,g.owned[b.id]||0));
function log(msg){ const p=document.createElement('p'); p.textContent=msg; $('log').prepend(p); while($('log').children.length>30)$('log').lastChild.remove(); }
function floatText(txt,x,y){const e=document.createElement('div');e.className='float';e.textContent=txt;e.style.left=x+'px';e.style.top=y+'px';document.body.appendChild(e);setTimeout(()=>e.remove(),1000);}
function drawScene(){const icons={stagiaire:'🎓',assistant:'🧑‍💼',logiciel:'💻',site:'🛒',commercial:'🤝',agence:'🏙️'};
  $('scene').innerHTML=BUILDINGS.map(b=>Array.from({length:Math.min(g.owned[b.id]||0,8)},(_,i)=>`<span style="animation-delay:${i*.2}s">${icons[b.id]}</span>`).join('')).join('');}
let lastRank='';
function gain(x){ g.cash+=x; g.total+=x; }

function applyNames(){
  $('company').textContent=g.company||'Mon Entreprise';
  $('boss').textContent=g.boss?'Dirigée par '+g.boss:'';
  document.title=(g.company||'Mon Entreprise')+' – Jeu de gestion';
}
function render(){
  $('cash').textContent=fmt(g.cash);
  $('cps').textContent=fmt(g.cps());
  $('rep').textContent='⭐ '+g.rep;
  $('clickval').textContent='+'+fmt(g.click());
  const rk=[...RANKS].reverse().find(r=>g.total>=r[0])[1];
  if(rk!==lastRank){ if(lastRank)Sound.rank(); lastRank=rk; $('rank').textContent=rk; $('rank').classList.remove('rankup'); void $('rank').offsetWidth; $('rank').classList.add('rankup'); }
  document.querySelectorAll('[data-b]').forEach(el=>{
    const b=BUILDINGS.find(x=>x.id===el.dataset.b);
    el.querySelector('button').disabled=g.cash<cost(b);
    el.querySelector('button').textContent=fmt(cost(b));
    el.querySelector('.owned').textContent='×'+(g.owned[b.id]||0);
  });
  document.querySelectorAll('[data-u]').forEach(el=>{
    const u=UPGRADES.find(x=>x.id===el.dataset.u);
    el.style.display=g.bought[u.id]?'none':'flex';
    el.querySelector('button').disabled=g.cash<u.cost;
  });
}

function build(){
  $('buildings').innerHTML=BUILDINGS.map(b=>`<div class="item" data-b="${b.id}"><div class="info"><div class="name">${b.name} <span class="owned"></span></div><div class="desc">${b.desc} (+${b.cps} €/s)</div></div><button></button></div>`).join('');
  $('upgrades').innerHTML=UPGRADES.map(u=>`<div class="item" data-u="${u.id}"><div class="info"><div class="name">${u.name}</div><div class="desc">${u.desc}</div></div><button>${fmt(u.cost)}</button></div>`).join('');
  $('buildings').onclick=e=>{
    const el=e.target.closest('[data-b]'); if(!el||!e.target.closest('button'))return;
    const b=BUILDINGS.find(x=>x.id===el.dataset.b), c=cost(b);
    if(g.cash>=c){g.cash-=c;g.owned[b.id]=(g.owned[b.id]||0)+1;Sound.buy();el.classList.add('pop');setTimeout(()=>el.classList.remove('pop'),300);drawScene();render();}
  };
  $('upgrades').onclick=e=>{
    const el=e.target.closest('[data-u]'); if(!el||!e.target.closest('button'))return;
    const u=UPGRADES.find(x=>x.id===el.dataset.u);
    if(g.cash>=u.cost&&!g.bought[u.id]){g.cash-=u.cost;g.bought[u.id]=true;u.apply(g);Sound.buy();log('Amélioration : '+u.name);render();}
  };
}

function save(){
  const {company,boss,cash,total,rep,clickBonus,clickMult,cpsMult,owned,bought}=g;
  localStorage.setItem(SAVE_KEY,JSON.stringify({company,boss,cash,total,rep,clickBonus,clickMult,cpsMult,owned,bought,last:Date.now()}));
}
function load(){
  try{
    const s=JSON.parse(localStorage.getItem(SAVE_KEY)); if(!s)return;
    Object.assign(g,s);
    const away=Math.min((Date.now()-s.last)/1000,7200);
    if(away>10&&g.cps()>0){const x=g.cps()*away*0.5; gain(x); log(`Pendant ton absence (${Math.round(away/60)} min), l'entreprise a rapporté ${fmt(x)}.`);}
  }catch(e){}
}

function showEvent(){
  const ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];
  $('ev-title').textContent=ev.title; $('ev-text').textContent=ev.text;
  $('ev-choices').innerHTML='';
  ev.choices.forEach(c=>{
    const btn=document.createElement('button'); btn.textContent=c.label;
    btn.onclick=()=>{ log(ev.title+' → '+c.run(g)); $('modal').classList.add('hidden'); render(); scheduleEvent(); };
    $('ev-choices').appendChild(btn);
  });
  $('modal').classList.remove('hidden');Sound.event();
}
function scheduleEvent(){ setTimeout(showEvent,(45+Math.random()*60)*1000); }

$('work').onclick=e=>{ gain(g.click()); Sound.click(); floatText('+'+fmt(g.click()),e.clientX-10,e.clientY-20); render(); };
$('mute').onclick=()=>{ Sound.on=!Sound.on; $('mute').textContent=Sound.on?'🔊 Son activé':'🔇 Son coupé'; localStorage.setItem(SAVE_KEY+'-mute',Sound.on?'1':'0'); };
if(localStorage.getItem(SAVE_KEY+'-mute')==='0'){Sound.on=false;$('mute').textContent='🔇 Son coupé';}
$('save').onclick=()=>{ save(); log('Partie sauvegardée.'); };
$('reset').onclick=()=>{ if(confirm('Tout effacer et recommencer ?')){ localStorage.removeItem(SAVE_KEY); g.company=''; location.reload(); } };

build(); load(); drawScene(); render(); applyNames();
if(!g.company){
  $('intro').classList.remove('hidden');
  $('intro-form').onsubmit=e=>{
    e.preventDefault();
    g.company=$('in-company').value.trim(); g.boss=$('in-boss').value.trim();
    $('intro').classList.add('hidden'); Sound.rank(); applyNames(); save();
    log(`Bienvenue ${g.boss} ! ${g.company} ouvre ses portes. Traitez des dossiers pour lancer l'activité.`);
  };
} else log(`Content de vous revoir, ${g.boss} !`);
let t=Date.now();
setInterval(()=>{ const n=Date.now(),dt=(n-t)/1000; t=n; gain(g.cps()*dt); render(); },100);
setInterval(save,15000);
scheduleEvent();
