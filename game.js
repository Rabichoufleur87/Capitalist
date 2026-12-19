'use strict';
const SAVE_KEY = 'mon-entreprise-v1';

const T=[ // modèles : [nom, description, prix de base, revenu/s]
  [15,0.5],[100,3],[600,15],[3500,70],[18000,300],[90000,1500]];
const mk=(prefix,list)=>list.map((x,i)=>({id:prefix?prefix+(i+1):['stagiaire','assistant','logiciel','site','commercial','agence'][i],icon:x[0],name:x[0]+' '+x[1],desc:x[2],base:T[i][0],cps:T[i][1]}));
const SECTORS=[
  {id:'conseil',icon:'📂',name:'Cabinet de conseil',desc:'Dossiers clients et gestion administrative',work:'Traiter un dossier',
   buildings:mk('',[['🎓','Stagiaire','Classe les dossiers'],['🧑‍💼','Assistant(e)','Gère agenda et courriers'],['💻','Logiciel de gestion','Automatise la facturation'],['🛒','Site e-commerce','Vend 24h/24'],['🤝','Équipe commerciale','Décroche de gros contrats'],['🏙️','Nouvelle agence','Tu t\'étends en France']])},
  {id:'resto',icon:'🍽️',name:'Restaurant',desc:'Servez des clients, ouvrez des tables',work:'Servir un client',
   buildings:mk('r',[['🧑‍🍳','Commis','Prépare les plats'],['🍷','Serveur','Fait tourner la salle'],['👨‍🍳','Chef étoilé','Attire les gourmets'],['🌿','Terrasse','Plus de couverts'],['🚚','Food truck','Vend dans toute la ville'],['🍴','Chaîne de restaurants','Franchise nationale']])},
  {id:'tech',icon:'💻',name:'Agence web',desc:'Sites, applications et missions clients',work:'Livrer une mission',
   buildings:mk('t',[['👨‍💻','Dev junior','Corrige les bugs'],['🎨','Designer','Soigne l\'interface'],['☁️','Serveurs cloud','Hébergement scalable'],['📱','Application mobile','Abonnements récurrents'],['🧠','Équipe produit','Roadmap ambitieuse'],['🦄','Licorne','Levée de fonds géante']])},
  {id:'immo',icon:'🏠',name:'Agence immobilière',desc:'Ventes, locations et gros mandats',work:'Signer une vente',
   buildings:mk('i',[['🔑','Agent junior','Fait les visites'],['📸','Photographe','Annonces attractives'],['🗂️','Logiciel de mandats','Suivi des biens'],['🏘️','Programme neuf','Vente sur plan'],['🏢','Réseau d\'agences','Mandats exclusifs'],['🌆','Foncière','Parc immobilier']])},
  {id:'mode',icon:'👗',name:'Boutique de mode',desc:'Vendez des collections, bâtissez une marque',work:'Vendre un article',
   buildings:mk('m',[['🧵','Couturière','Fabrique les pièces'],['🛍️','Vendeuse','Conseille en boutique'],['📦','Logistique','Expédie partout'],['🌐','Boutique en ligne','Ventes 24h/24'],['📸','Influenceurs','Visibilité massive'],['👑','Maison de couture','Défilés internationaux']])},
];
const M=[1,20,300,5000,80000]; // multiplicateur de revenu selon l'ordre de déblocage
const PRICES=[0,60000,600000,6000000,60000000]; // prix des filiales (de plus en plus cher)
const sector=id=>SECTORS.find(s=>s.id===id);
let BUILDINGS=[];
function refreshBuildings(){
  BUILDINGS=g.sectors.flatMap((sid,i)=>sector(sid).buildings.map(b=>({...b,base:b.base*M[i],cps:b.cps*M[i],sec:sid})));
}

const UPGRADES = [
  { id:'pc',     name:'🖥️ Meilleur ordinateur', desc:'+1 € par clic',          cost:50,    apply:g=>g.clickBonus+=1 },
  { id:'excel',  name:'📊 Formation Excel',     desc:'Clics ×2',               cost:400,   apply:g=>g.clickMult*=2 },
  { id:'proc',   name:'📋 Procédures écrites',  desc:'Revenu auto +25 %',      cost:1500,  apply:g=>g.cpsMult*=1.25 },
  { id:'crm',    name:'📇 CRM clients',         desc:'Clics ×3',               cost:6000,  apply:g=>g.clickMult*=3 },
  { id:'marque', name:'🏷️ Image de marque',     desc:'Revenu auto +50 %',      cost:25000, apply:g=>g.cpsMult*=1.5 },
];

const FEE=0.003;
const STOCKS=[
  {id:'blm',tick:'BLM',name:'Banque Limousine',  base:80, vol:0.004},
  {id:'pdl',tick:'PDL',name:'Porcelaine de Limoges',base:45, vol:0.008},
  {id:'env',tick:'ENV',name:'Énergie Verte',      base:120,vol:0.012},
  {id:'aut',tick:'AUT',name:'Aurum Tech',         base:200,vol:0.02},
  {id:'mun',tick:'MUN',name:'MoonCoin',           base:12, vol:0.04},
];
const NEWS=[
  [+1,'annonce des résultats record'],[+1,'signe un contrat majeur'],[+1,'lance un produit très attendu'],
  [-1,'visée par une enquête'],[-1,'révise ses prévisions à la baisse'],[-1,'subit une cyberattaque'],
];
let qtyMode='1';

const owned_n=()=>Object.values(g.owned).reduce((a,b)=>a+b,0);
const pfValue=()=>STOCKS.reduce((s,x)=>s+g.pf[x.id].qty*g.mkt[x.id].price,0);
const ACH=[
  {id:'c1',   icon:'📂',name:'Premier dossier',      desc:'Traite 1 dossier',            prog:()=>[g.clicks,1],        reward:{cash:10}},
  {id:'c100', icon:'🗂️',name:'Bête de travail',      desc:'Traite 100 dossiers',         prog:()=>[g.clicks,100],      reward:{cash:100}},
  {id:'c1000',icon:'🏋️',name:'Machine à dossiers',   desc:'Traite 1 000 dossiers',       prog:()=>[g.clicks,1000],     reward:{rep:1}},
  {id:'e1',   icon:'🎓',name:'Premier recrutement',  desc:'Embauche ton 1er employé ou outil',prog:()=>[owned_n(),1],  reward:{cash:50}},
  {id:'e10',  icon:'👥',name:'Petite équipe',        desc:'Possède 10 employés/outils',  prog:()=>[owned_n(),10],      reward:{rep:1}},
  {id:'e50',  icon:'🏛️',name:'Grande maison',        desc:'Possède 50 employés/outils',  prog:()=>[owned_n(),50],      reward:{rep:3}},
  {id:'u1',   icon:'🚀',name:'Investisseur',         desc:'Achète 1 amélioration',       prog:()=>[Object.keys(g.bought).length,1], reward:{cash:100}},
  {id:'u5',   icon:'💎',name:'Tout équipé',          desc:'Achète toutes les améliorations',prog:()=>[Object.keys(g.bought).length,UPGRADES.length],reward:{rep:2}},
  {id:'t1k',  icon:'💶',name:'Premier millier',      desc:'Gagne 1 000 € au total',      prog:()=>[g.total,1000],      reward:{cash:100}},
  {id:'t100k',icon:'💰',name:'Cent mille',           desc:'Gagne 100 000 € au total',    prog:()=>[g.total,100000],    reward:{rep:2}},
  {id:'t1m',  icon:'🏆',name:'Millionnaire',         desc:'Gagne 1 000 000 € au total',  prog:()=>[g.total,1000000],   reward:{rep:5}},
  {id:'r5',   icon:'⭐',name:'Bonne réputation',     desc:'Atteins 5 de réputation',     prog:()=>[g.rep,5],           reward:{cash:500}},
  {id:'r10',  icon:'🌟',name:'Référence du secteur', desc:'Atteins 10 de réputation',    prog:()=>[g.rep,10],          reward:{cash:5000}},
  {id:'s2',  icon:'🏢',name:'Diversification',      desc:'Rachète une 2e activité',     prog:()=>[g.sectors.length,2],reward:{rep:2}},
  {id:'s5',  icon:'🌍',name:'Conglomérat',          desc:'Possède les 5 secteurs',      prog:()=>[g.sectors.length,5],reward:{rep:5}},
  {id:'ev5',  icon:'📞',name:'Gestionnaire de crise',desc:'Résous 5 événements',         prog:()=>[g.evCount,5],       reward:{rep:1}},
  {id:'b1',   icon:'📈',name:'Premier ordre',        desc:'Achète une action en bourse', prog:()=>[g.trades,1],        reward:{cash:50}},
  {id:'b10k', icon:'🏦',name:'Portefeuille garni',   desc:'Détiens 10 000 € d\'actions', prog:()=>[pfValue(),10000],  reward:{rep:2}},
  {id:'bp',   icon:'🦈',name:'Requin de la bourse',  desc:'Réalise 1 000 € de plus-values',prog:()=>[g.realized,1000], reward:{rep:3}},
];
const rewardTxt=r=>r.cash?'+'+fmt(r.cash):'+'+r.rep+' ⭐';
let toastTimer;
function toast(a){
  const t=$('toast'); t.innerHTML=`<b>🏆 ${a.name}</b>${a.desc} · Récompense ${rewardTxt(a.reward)}`;
  t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),4500);
}
function checkAch(){
  ACH.forEach(a=>{
    if(g.ach[a.id])return;
    const [c,t]=a.prog();
    if(c>=t){ g.ach[a.id]=true; if(a.reward.cash)g.cash+=a.reward.cash; if(a.reward.rep)g.rep+=a.reward.rep; Sound.rank(); toast(a); log('🏆 Succès : '+a.name); }
  });
  $('ach-count').textContent=Object.keys(g.ach).length+' / '+ACH.length;
  $('ach').innerHTML=ACH.map(a=>{
    const done=g.ach[a.id],[c,t]=a.prog(),pct=Math.min(100,c/t*100);
    return `<div class="ach-card ${done?'done':''}"><div class="t">${a.icon} ${a.name} ${done?'✓':''}</div><div class="d">${a.desc}</div>`+
      (done?'':`<div class="bar"><i style="width:${pct}%"></i></div>`)+`<div class="r">Récompense : ${rewardTxt(a.reward)}</div></div>`;
  }).join('');
  const next=ACH.filter(a=>!g.ach[a.id]).map(a=>{const [c,t]=a.prog();return {a,c,t,r:c/t};}).sort((x,y)=>y.r-x.r).slice(0,3);
  $('goals').innerHTML=next.map(n=>`<div class="goal"><div class="row"><span>${n.a.icon} ${n.a.desc}</span><span>${n.c>=1000?fmt(n.c).replace(' €',''):Math.floor(n.c)} / ${n.t}</span></div><div class="bar"><i style="width:${Math.min(100,n.r*100)}%"></i></div></div>`).join('')||'<p class="hint">Tous les succès sont débloqués, bravo patron !</p>';
}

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
  company:'', boss:'', sectors:[], ach:{}, clicks:0, trades:0, realized:0, evCount:0,
  cash:0, total:0, rep:0, clickBonus:1, clickMult:1, cpsMult:1,
  owned:{}, bought:{}, mkt:{}, pf:{}, last:Date.now(),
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
function drawScene(){  $('scene').innerHTML=BUILDINGS.filter(b=>b.sec===tab).map(b=>Array.from({length:Math.min(g.owned[b.id]||0,8)},(_,i)=>`<span style="animation-delay:${i*.2}s">${b.icon}</span>`).join('')).join('');}
let lastRank='';
function gain(x){ g.cash+=x; g.total+=x; }

let tab='';
const isSector=t=>g.sectors.includes(t);
function renderTabs(){
  const fixed=[['filiales','🏢 Filiales'],['bourse','📈 Bourse'],['succes','🏆 Succès']];
  $('tabs').innerHTML=g.sectors.map(id=>`<button data-t="${id}" class="${tab===id?'on':''}">${sector(id).icon} ${sector(id).name}</button>`).join('')+'<span class="sep"></span>'+fixed.map(([id,l])=>`<button data-t="${id}" class="${tab===id?'on':''}">${l}</button>`).join('');
}
function setTab(t){
  tab=t; renderTabs();
  document.querySelectorAll('[data-tab]').forEach(el=>el.classList.toggle('off',!(el.dataset.tab==='sector'?isSector(tab):el.dataset.tab===tab)));
  if(isSector(tab)){ build(); drawScene(); $('worklbl').textContent=sector(tab).icon+' '+sector(tab).work; }
  render();
}
function sectorPrice(){ return PRICES[g.sectors.length]; }
function buildSectors(){
  $('sectors').innerHTML=SECTORS.map(s=>{
    const own=g.sectors.includes(s.id);
    return `<div class="sec-card ${own?'own':''}" data-sec="${s.id}"><div class="t">${s.icon} ${s.name} ${own?'✓':''}</div><div class="d">${s.desc}</div>`+
      (own?'<div class="hint">Filiale active</div>':(g.sectors.length>=SECTORS.length?'':`<button></button>`))+`</div>`;
  }).join('');
  $('sectors').onclick=e=>{
    const b=e.target.closest('button'),el=e.target.closest('[data-sec]'); if(!b||!el)return;
    const p=sectorPrice(); if(g.cash<p)return;
    g.cash-=p; g.sectors.push(el.dataset.sec); g.rep+=1; refreshBuildings(); buildSectors(); setTab(el.dataset.sec); Sound.rank();
    log(`🏢 Nouvelle filiale : ${sector(el.dataset.sec).name} (+1 ⭐)`); render();
  };
}
function applyNames(){
  $('company').textContent=g.company||'Mon Entreprise';
  $('boss').textContent=g.boss?'Dirigée par '+g.boss+(g.sectors[0]?' · '+sector(g.sectors[0]).name:''):'';
  document.title=(g.company||'Mon Entreprise')+' – Jeu de gestion';
}
function initMarket(){
  STOCKS.forEach(s=>{ if(!g.mkt[s.id]) g.mkt[s.id]={price:s.base,hist:Array(60).fill(s.base)}; if(!g.pf[s.id]) g.pf[s.id]={qty:0,avg:0}; });
}
function tickMarket(){
  STOCKS.forEach(s=>{
    const m=g.mkt[s.id];
    const z=(Math.random()+Math.random()+Math.random()-1.5)*2;
    const r=z*s.vol+(s.base-m.price)/s.base*0.003;
    m.price=Math.max(1,m.price*Math.exp(r));
    m.hist.push(m.price); if(m.hist.length>60)m.hist.shift();
  });
  updateStocks(true);
}
function marketNews(){
  const s=STOCKS[Math.floor(Math.random()*STOCKS.length)], n=NEWS[Math.floor(Math.random()*NEWS.length)];
  const m=g.mkt[s.id], k=1+n[0]*(0.05+Math.random()*0.1)*(1+s.vol*10);
  m.price=Math.max(1,m.price*k);
  log(`${n[0]>0?'📈':'📉'} ${s.name} ${n[1]} : ${n[0]>0?'+':'-'}${Math.abs((k-1)*100).toFixed(1)} %`);
}
function qtyFor(s,side){
  const m=g.mkt[s.id],own=g.pf[s.id].qty;
  if(side==='sell') return qtyMode==='max'?own:Math.min(+qtyMode,own);
  const max=Math.floor(g.cash/(m.price*(1+FEE)));
  return qtyMode==='max'?max:(+qtyMode<=max?+qtyMode:0);
}
function trade(id,side){
  const s=STOCKS.find(x=>x.id===id), m=g.mkt[id], p=g.pf[id], q=qtyFor(s,side);
  if(q<=0)return;
  if(side==='buy'){
    const c=m.price*q*(1+FEE); g.cash-=c; p.avg=(p.avg*p.qty+m.price*q)/(p.qty+q); p.qty+=q; g.trades++; Sound.buy();
  } else {
    const p0=p.avg,v=m.price*q*(1-FEE); g.cash+=v; p.qty-=q; if(!p.qty)p.avg=0; Sound.click();
    const pl=(m.price-p0)*q; g.realized+=pl; log(`Vente ${q} × ${s.tick} : ${pl>=0?'plus-value':'moins-value'} de ${fmtSigned(pl)}`);
  }
  updateStocks(false); render();
}
function fmtSigned(n){return (n>=0?'+':'-')+fmt(Math.abs(n));}
const fmtP=n=>n.toFixed(2).replace('.',',')+' €';
function buildStocks(){
  $('stocks').innerHTML=STOCKS.map(s=>`<div class="stock" data-s="${s.id}">
    <div><div class="nm">${s.name}</div><div class="tk">${s.tick}</div></div>
    <canvas width="260" height="76"></canvas>
    <div><div class="px"></div><div class="chg"></div></div>
    <div class="pos"></div>
    <div class="trade"><button class="buy">Acheter</button><button class="sell">Vendre</button></div></div>`).join('');
  $('stocks').onclick=e=>{ const b=e.target.closest('button'),el=e.target.closest('[data-s]'); if(!b||!el)return; trade(el.dataset.s,b.classList.contains('buy')?'buy':'sell'); };
  $('qty').onclick=e=>{ const b=e.target.closest('button'); if(!b)return; qtyMode=b.dataset.q; $('qty').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); updateStocks(false); };
}
function updateStocks(draw){
  let pv=0;
  STOCKS.forEach(s=>{
    const m=g.mkt[s.id],p=g.pf[s.id],el=document.querySelector(`[data-s="${s.id}"]`); if(!el)return;
    pv+=p.qty*m.price;
    const ch=(m.price/m.hist[0]-1)*100, up=ch>=0;
    el.querySelector('.px').textContent=fmtP(m.price);
    const c=el.querySelector('.chg'); c.textContent=(up?'▲ +':'▼ ')+ch.toFixed(2)+' % (1 min)'; c.className='chg '+(up?'up':'down');
    const pl=(m.price-p.avg)*p.qty;
    el.querySelector('.pos').innerHTML=p.qty?`Détenu : <b>${p.qty}</b> · PRU ${fmtP(p.avg)}<br>Valeur <b>${fmt(p.qty*m.price)}</b> · <span class="${pl>=0?'up':'down'}">${fmtSigned(pl)}</span>`:'Aucune action détenue';
    el.querySelector('.buy').disabled=qtyFor(s,'buy')<=0;
    el.querySelector('.sell').disabled=qtyFor(s,'sell')<=0;
    if(draw){
      const cv=el.querySelector('canvas'),x=cv.getContext('2d'),h=m.hist,mn=Math.min(...h),mx=Math.max(...h),W=cv.width,H=cv.height;
      x.clearRect(0,0,W,H); x.strokeStyle=h[h.length-1]>=h[0]?'#4ade80':'#f87171'; x.lineWidth=3; x.lineJoin='round'; x.beginPath();
      h.forEach((v,i)=>{const px=i/(h.length-1)*W,py=H-6-(v-mn)/((mx-mn)||1)*(H-12); i?x.lineTo(px,py):x.moveTo(px,py);}); x.stroke();
    }
  });
  $('pf').textContent=fmt(pv);
}
function render(){
  document.querySelectorAll('[data-sec] button').forEach(b=>{ b.textContent='Débloquer · '+fmt(sectorPrice()); b.disabled=g.cash<sectorPrice(); });
  $('cash').textContent=fmt(g.cash);
  $('cps').textContent=fmt(g.cps());
  if(typeof updateStocks==='function'&&document.querySelector('[data-s]'))updateStocks(false);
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
  $('buildings').innerHTML=[tab].map(sid=>BUILDINGS.filter(b=>b.sec===sid).map(b=>`<div class="item" data-b="${b.id}"><div class="info"><div class="name">${b.name} <span class="owned"></span></div><div class="desc">${b.desc} (+${fmt(b.cps)}/s)</div></div><button></button></div>`).join('')).join('');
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
  const {sectors,ach,clicks,trades,realized,evCount,mkt,pf,company,boss,cash,total,rep,clickBonus,clickMult,cpsMult,owned,bought}=g;
  localStorage.setItem(SAVE_KEY,JSON.stringify({sectors,ach,clicks,trades,realized,evCount,mkt,pf,company,boss,cash,total,rep,clickBonus,clickMult,cpsMult,owned,bought,last:Date.now()}));
}
function load(){
  try{
    const s=JSON.parse(localStorage.getItem(SAVE_KEY)); if(!s)return;
    Object.assign(g,s);
    if(g.company&&!(g.sectors&&g.sectors.length))g.sectors=['conseil'];
    refreshBuildings();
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
    btn.onclick=()=>{ g.evCount++; log(ev.title+' → '+c.run(g)); $('modal').classList.add('hidden'); render(); scheduleEvent(); };
    $('ev-choices').appendChild(btn);
  });
  $('modal').classList.remove('hidden');Sound.event();
}
function scheduleEvent(){ setTimeout(showEvent,(45+Math.random()*60)*1000); }

$('work').onclick=e=>{ g.clicks++; gain(g.click()); Sound.click(); floatText('+'+fmt(g.click()),e.clientX-10,e.clientY-20); render(); };
$('mute').onclick=()=>{ Sound.on=!Sound.on; $('mute').textContent=Sound.on?'🔊 Son activé':'🔇 Son coupé'; localStorage.setItem(SAVE_KEY+'-mute',Sound.on?'1':'0'); };
if(localStorage.getItem(SAVE_KEY+'-mute')==='0'){Sound.on=false;$('mute').textContent='🔇 Son coupé';}
$('save').onclick=()=>{ save(); log('Partie sauvegardée.'); };
$('reset').onclick=()=>{ if(confirm('Tout effacer et recommencer ?')){ localStorage.removeItem(SAVE_KEY); g.company=''; location.reload(); } };

initMarket(); load(); initMarket(); refreshBuildings(); build(); buildSectors(); buildStocks(); updateStocks(true); render(); applyNames(); $('tabs').onclick=e=>{const b=e.target.closest('button'); if(b)setTab(b.dataset.t);}; setTab(g.sectors[0]||'filiales');
if(!g.company){
  $('sector-pick').innerHTML=SECTORS.map((s,i)=>`<label><input type="radio" name="sector" value="${s.id}" ${i?'':'checked'}><span class="opt"><b>${s.icon}</b>${s.name}<small>${s.desc}</small></span></label>`).join('');
  $('intro').classList.remove('hidden');
  $('intro-form').onsubmit=e=>{
    e.preventDefault();
    g.company=$('in-company').value.trim(); g.boss=$('in-boss').value.trim();
    g.sectors=[document.querySelector('input[name=sector]:checked').value]; refreshBuildings(); buildSectors(); setTab(g.sectors[0]);
    $('intro').classList.add('hidden'); Sound.rank(); applyNames(); save();
    log(`Bienvenue ${g.boss} ! ${g.company} ouvre ses portes. Traitez des dossiers pour lancer l'activité.`);
  };
} else log(`Content de vous revoir, ${g.boss} !`);
let t=Date.now();
setInterval(()=>{ const n=Date.now(),dt=(n-t)/1000; t=n; gain(g.cps()*dt); render(); },100);
setInterval(save,15000);
scheduleEvent();
setInterval(tickMarket,1000);
checkAch(); setInterval(checkAch,700);
(function news(){ setTimeout(()=>{ marketNews(); news(); },(20+Math.random()*25)*1000); })();
