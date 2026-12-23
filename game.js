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
SECTORS.push(
  {id:'hotel',icon:'🏨',name:'Hôtellerie de luxe',desc:'Palaces, resorts et clientèle VIP',work:'Accueillir un client',
   buildings:mk('h',[['🛎️','Réceptionniste','Accueil 5 étoiles'],['🧹','Gouvernante','Chambres impeccables'],['🍾','Room service','Service 24h/24'],['🏝️','Resort','Séjours de rêve'],['🏰','Palace','Clientèle d\'élite'],['🌐','Chaîne mondiale','Hôtels sur tous les continents']])},
  {id:'sante',icon:'🧪',name:'Laboratoire de santé',desc:'Recherche, médicaments et cliniques',work:'Lancer une analyse',
   buildings:mk('s',[['🔬','Laborantin','Analyses quotidiennes'],['👩‍⚕️','Chercheuse','Découvertes médicales'],['💊','Usine de médicaments','Production massive'],['🏥','Clinique privée','Soins haut de gamme'],['🧬','Biotech','Thérapies géniques'],['🌍','Groupe pharmaceutique','Leader mondial']])},
  {id:'energie',icon:'⚡',name:'Énergie',desc:'Solaire, éolien et réseaux électriques',work:'Signer un contrat d\'énergie',
   buildings:mk('n',[['🔧','Technicien','Maintenance des installations'],['☀️','Ferme solaire','Énergie verte'],['🌬️','Parc éolien','Production offshore'],['🔋','Méga-batteries','Stockage géant'],['⚛️','Centrale à fusion','Énergie illimitée'],['🛰️','Réseau mondial','Électricité pour la planète']])},
  {id:'luxe',icon:'💎',name:'Maison de luxe',desc:'Joaillerie, haute couture et prestige',work:'Vendre une pièce unique',
   buildings:mk('l',[['💍','Joaillier','Bijoux sur mesure'],['👜','Maroquinerie','Sacs iconiques'],['⌚','Haute horlogerie','Montres d\'exception'],['🏛️','Flagship store','Boutiques mythiques'],['🛥️','Yachts de luxe','Clientèle milliardaire'],['👑','Empire du luxe','Marques légendaires']])},
  {id:'espace',icon:'🚀',name:'Conquête spatiale',desc:'Fusées, satellites et colonies',work:'Lancer une mission',
   buildings:mk('x',[['🧑‍🚀','Astronaute','Missions en orbite'],['🛰️','Satellites','Internet spatial'],['🚀','Fusées réutilisables','Lancements low-cost'],['🌕','Base lunaire','Exploitation minière'],['🪐','Colonie martienne','Une nouvelle planète'],['🌌','Flotte interstellaire','Au-delà du système solaire']])}
);

// ---- Planètes (débloquées après la Conquête spatiale) ----
SECTORS.push(
  {id:'lune',cur:{sym:'☾',name:'Crédits lunaires'},icon:'🌕',name:'Colonie lunaire',planet:true,desc:'Mines d\'hélium-3 et villes sous dôme',work:'Exporter une cargaison',
   buildings:mk('pl',[['⛏️','Mineur lunaire','Extrait l\'hélium-3'],['🏠','Dôme résidentiel','Loge les colons'],['🏭','Usine sous dôme','Fabrique sur place'],['🛰️','Relais de lancement','Exporte vers la Terre'],['🎢','Parc en apesanteur','Tourisme lunaire'],['🌆','Capitale lunaire','Métropole sous cloche']])},
  {id:'mars',cur:{sym:'♂',name:'Ares'},icon:'🔴',name:'Mars Industries',planet:true,desc:'Terraformation et villes rouges',work:'Lancer un chantier',
   buildings:mk('pm',[['🤖','Robot foreur','Creuse le sol martien'],['💧','Extracteur d\'eau','Eau des calottes polaires'],['🌱','Serre géante','Premières cultures'],['🏗️','Atelier de terraformation','Épaissit l\'atmosphère'],['🚄','Hyperloop martien','Relie les cités'],['🏙️','Cité Olympus','Capitale martienne']])},
  {id:'venus',cur:{sym:'♀',name:'Aphros'},icon:'🟡',name:'Cités de Vénus',planet:true,desc:'Villes flottantes dans les nuages',work:'Vendre une suite flottante',
   buildings:mk('pv',[['🎈','Ballon-station','Plateforme dans les nuages'],['⚗️','Collecteur d\'acide','Ressource chimique'],['🏨','Hôtel nuage','Séjours au-dessus des nuages'],['🔬','Laboratoire atmosphérique','Recherches uniques'],['⚡','Centrale thermique','Énergie du sol brûlant'],['🏛️','Cité-nuage','Métropole flottante']])},
  {id:'europe',cur:{sym:'❄',name:'Cryos'},icon:'🧊',name:'Europe · Lune de Jupiter',planet:true,desc:'Océans sous la glace',work:'Forer la glace',
   buildings:mk('pe',[['🧊','Foreuse de glace','Perce la banquise'],['🐙','Base sous-marine','Explore l\'océan caché'],['🧪','Labo biologique','Cherche la vie'],['💎','Mine de glace','Eau pure exportée'],['🚢','Flotte abyssale','Transport sous-marin'],['🌊','Capitale des abysses','Cité sous la glace']])},
  {id:'titan',cur:{sym:'◉',name:'Méthanos'},icon:'🟠',name:'Titan Énergie',planet:true,desc:'Lacs de méthane et carburant',work:'Pomper du méthane',
   buildings:mk('pt',[['🛢️','Pompe à méthane','Remplit les réservoirs'],['⛽','Raffinerie orbitale','Carburant de fusée'],['🪁','Drone d\'exploration','Cartographie Titan'],['🏭','Usine cryogénique','Produits à -180 °C'],['🚀','Port de ravitaillement','Plaque tournante du système'],['🌌','Station Saturne','Base de l\'anneau']])},
  {id:'proxima',cur:{sym:'✦',name:'Stellions'},icon:'⭐',name:'Proxima b · Autre étoile',planet:true,desc:'Le premier monde hors du Système solaire',work:'Fonder un comptoir',
   buildings:mk('pp',[['🛸','Vaisseau pionnier','Premiers colons'],['🔭','Observatoire stellaire','Cartographie la galaxie'],['🌍','Biosphère','Terre de remplacement'],['⚛️','Réacteur à fusion','Énergie stellaire'],['📡','Réseau interstellaire','Commerce entre étoiles'],['✨','Capitale galactique','Empire de plusieurs mondes']])},
);
const BASE=SECTORS.filter(s=>!s.planet),PLANETS=SECTORS.filter(s=>s.planet);
// Objectif pour coloniser une planète : GAGNER (au total) un montant dans la monnaie précédente. Rien n'est dépensé : les monnaies ne sont jamais échangées.
const PNEED={lune:3e21,mars:1.3e6,venus:7e6,europe:4.5e7,titan:7.9e8,proxima:9.1e8};
const nBase=()=>g.sectors.filter(id=>{const x=sector(id);return x&&!x.planet;}).length;
// Monnaies : chaque planète a sa propre monnaie (les entreprises d'une planète rapportent et se paient dans cette monnaie)
const isPl=sec=>{ const x=sector(sec); return !!(x&&x.planet); };
const bal=sec=>isPl(sec)?((g.cur||{})[sec]||0):g.cash;
const spend=(sec,x)=>{ if(isPl(sec)){ g.cur=g.cur||{}; g.cur[sec]=(g.cur[sec]||0)-x; } else g.cash-=x; };
const earnP=(sec,x)=>{ g.cur=g.cur||{}; g.cur[sec]=(g.cur[sec]||0)+x; g.curTot=g.curTot||{}; g.curTot[sec]=(g.curTot[sec]||0)+x; };
const fmtS=(sec,n)=>isPl(sec)?fmt(n).replace(' €',' '+sector(sec).cur.sym):fmt(n);
// ---- Planètes : un gameplay à part (logistique coloniale), totalement indépendant de la Terre ----
const PSC={lune:1,mars:4,venus:16,europe:64,titan:256,proxima:1000};
const PW=7,PH=5,PN=PW*PH,PCOLS=[3,4,5,6,7]; // carte 7×5 ; on découvre 2 colonnes de plus à chaque exploration
const BLD={
  sol:{n:'Centrale solaire',i:'🔋',b:30,en:4,dem:0,d:'+4 énergie par niveau'},
  geo:{n:'Centrale géothermique',i:'♨️',b:160,dem:0,only:'geo',d:'+14 énergie · uniquement sur une faille 🌋'},
  mine:{n:'Mine',i:'⛏️',b:40,dem:2,wk:2,d:'Extrait du minerai, sur n\'importe quelle case'},
  ref:{n:'Raffinerie',i:'🏭',b:140,dem:4,wk:3,d:'Transforme le minerai en alliage (bien plus cher) · +15 % par mine voisine'},
  hab:{n:'Habitat',i:'🏠',b:60,dem:1,d:'Loge 8 colons : ce sont eux qui font tourner les bâtiments'},
  farm:{n:'Serre',i:'🌱',b:70,dem:2,wk:2,d:'Nourrit les colons · +50 % à côté de la glace 🧊'},
  sto:{n:'Entrepôt',i:'📦',b:90,dem:0,d:'+120 de stockage'},
  pad:{n:'Comptoir commercial',i:'🏪',b:220,dem:1,wk:2,d:'+6 % sur les prix de vente · ×2 à côté d\'un entrepôt'},
  lab:{n:'Laboratoire',i:'🔬',b:260,dem:3,wk:3,d:'+10 % de minerai aux mines voisines (cases collées)'},
  shd:{n:'Bouclier anti-météorites',i:'🛡️',b:200,dem:2,d:'Les incidents durent moins longtemps (−12 % par niveau, cumulable)'},
  ant:{n:'Antenne de commerce',i:'📡',b:180,dem:1,wk:1,d:'Plus de contrats, mieux payés (+8 % de valeur, +10 % de fréquence par niveau)'},
  rec:{n:'Dôme de loisirs',i:'🎡',b:150,dem:2,d:'Loge 4 colons et les rend plus efficaces (+3 % de rendement par niveau, jusqu\'à 5)'},
  spc:{n:'Module spécial',i:'🛠️',b:500,dem:3,d:''}
};
const BORDER=['sol','mine','sto','lab'];
const TERRA=[{n:'Désert',ic:'🔴',at:0},{n:'Atmosphère',ic:'☁️',at:600,fx:'+10 % d\'extraction'},{n:'Premières plantes',ic:'🌿',at:4000,fx:'+10 % de stockage'},{n:'Planète verte',ic:'🌍',at:20000,fx:'+10 % de prix de vente'},{n:'Âge d\'or',ic:'🌳',at:80000,fx:'+20 % d\'extraction, de stockage et de prix'}]; // paliers (eau investie)
// Europe : plongée sous la banquise (glace investie pour forer), avec bonus permanents par palier
const DIVE=[{n:'Banquise',ic:'🧊',at:0},{n:'Grande faille',ic:'🕳️',at:1500,fx:'+10 % d\'extraction'},{n:'Océan noir',ic:'🌊',at:10000,fx:'+15 % de stockage'},{n:'Cheminées hydrothermales',ic:'♨️',at:50000,fx:'+25 % d\'énergie'},{n:'Vie extraterrestre',ic:'🪼',at:200000,fx:'+20 % d\'extraction, de stockage et de prix'}];
const diveStage=s=>{ const v=(s&&s.dive)||0; let k=0; DIVE.forEach((x,i)=>{ if(v>=x.at)k=i; }); return k; };
const diveFx=(id,s)=>{ const k=id==='europe'?diveStage(s):0; return {ext:1+(k>=1?0.1:0)+(k>=4?0.2:0),cap:1+(k>=2?0.15:0)+(k>=4?0.2:0),en:1+(k>=3?0.25:0),price:1+(k>=4?0.2:0)}; };
const terraStage=s=>{ const v=(s&&s.terra)||0; let k=0; TERRA.forEach((t,i)=>{ if(v>=t.at)k=i; }); return k; };
const terraFx=s=>{ const k=terraStage(s); return {ext:1+(k>=1?0.1:0)+(k>=4?0.2:0),cap:1+(k>=2?0.1:0)+(k>=4?0.2:0),price:1+(k>=3?0.1:0)+(k>=4?0.2:0)}; };
// Titan : la Station Saturne, chantier commun approvisionné par les anciennes colonies (bonus permanents sur TOUTES les colonies)
const SAT=[{n:'Orbite vide',ic:'🪐'},{n:'Quai orbital',ic:'⚓',fx:'+10 % d\'extraction partout'},{n:'Entrepôts en anneau',ic:'📦',fx:'+10 % de stockage partout'},{n:'Comptoir de Saturne',ic:'💱',fx:'+10 % de prix de vente partout'},{n:'Station Saturne',ic:'🛰️',fx:'+20 % d\'extraction, de stockage et de prix partout'}];
const SAT_NEED={lune:50000,mars:175000,venus:475000,europe:750000}; // quantité demandée à chaque colonie, à chaque étape
const SAT_FROM=['lune','mars','venus','europe'];
const satStage=()=>{ const t=g.pl&&g.pl.titan; return (t&&t.sat&&t.sat.k)||0; };
const satGot=id=>{ const t=g.pl&&g.pl.titan; return (t&&t.sat&&t.sat.d&&t.sat.d[id])||0; };
const satFx=()=>{ const k=satStage(); return {ext:1+(k>=1?0.1:0)+(k>=4?0.2:0),cap:1+(k>=2?0.1:0)+(k>=4?0.2:0),price:1+(k>=3?0.1:0)+(k>=4?0.2:0)}; };
function satCheck(){ // termine l'étape dès que les quatre colonies ont fourni leur part
  const t=g.pl&&g.pl.titan,sat=t&&t.sat,nx=SAT[satStage()+1]; if(!sat||!nx||!SAT_FROM.every(id=>satGot(id)>=SAT_NEED[id]))return;
  sat.k++; sat.d={}; Sound.rank(); toast({head:nx.ic,name:nx.n,desc:'Étape terminée : '+nx.fx}); log('🪐 Station Saturne : « '+nx.n+' » terminé ('+nx.fx+')');
}
function satDeliver(from){ // livre le stock d'une colonie au chantier ; renvoie la quantité prise
  const nx=SAT[satStage()+1],src=g.pl&&g.pl[from]; if(!nx||!src)return 0;
  const n=Math.floor(Math.min(src.raw,SAT_NEED[from]-satGot(from))); if(n<1)return 0;
  const t=pst('titan'),sat=t.sat||(t.sat={k:0,d:{}}); src.raw-=n; sat.d[from]=satGot(from)+n;
  satCheck();
  return n;
}
const satAuto=id=>{ const t=g.pl&&g.pl.titan; return !!(t&&t.satAuto&&t.satAuto[id]); };
const PSOON=['titan','proxima']; // mondes « bientôt disponibles » : impossible de les acheter (les colonies déjà possédées restent jouables)
const PV_LIVE=['lune','mars','venus','europe','titan','proxima']; // mondes dont la vidéo d'intro est active pour les joueurs
// Contenu propre à chaque monde : ressource vendue + noms/icônes/effets des 4 bâtiments
const PCUS={
  lune:{cap:'Minerai',ic:'⛏️',low:'minerai',du:'du minerai',le:'le minerai',ton:'ton minerai',de:'de minerai',unit:'minerai',
    a:{sol:['Centrale solaire','🔋','+4 énergie par niveau'],mine:['Mine','⛏️','Extrait du minerai, sur n\'importe quelle case'],sto:['Entrepôt','📦','+120 de stockage'],lab:['Laboratoire','🔬','+10 % de minerai aux mines voisines (cases collées)']}},
  mars:{cap:'Eau',ic:'💧',low:'eau',du:'de l\'eau',le:'l\'eau',ton:'ton eau',de:'d\'eau',unit:'litres d\'eau',
    a:{sol:['Panneau solaire martien','🔋','+4 énergie par niveau'],mine:['Extracteur d\'eau','💧','Pompe l\'eau des calottes polaires, sur n\'importe quelle case'],sto:['Réservoir','🛢️','+120 de stockage'],lab:['Atelier de terraformation','🌱','+5 % d\'eau et de stockage sur TOUTE la colonie, par niveau']}},
  venus:{cap:'Acide',ic:'⚗️',low:'acide',du:'de l\'acide',le:'l\'acide',ton:'ton acide',de:'d\'acide',unit:'litres d\'acide',
    a:{sol:['Centrale thermique','⚡','+4 énergie par niveau'],mine:['Collecteur d\'acide','⚗️','Aspire l\'acide des nuages, sur n\'importe quelle case'],sto:['Ballon-citerne','🎈','+120 de stockage'],lab:['Station météo','🌀','Amplifie le jet-stream : la colonne balayée par le vent produit +50 % (+10 % par niveau, jusqu\'à +120 %)']}},
  europe:{cap:'Glace',ic:'🧊',low:'glace',du:'de la glace',le:'la glace',ton:'ta glace',de:'de glace',unit:'blocs de glace',
    a:{sol:['Centrale géothermique','♨️','+4 énergie par niveau'],mine:['Foreuse de glace','🧊','Perce la banquise, sur n\'importe quelle case'],sto:['Entrepôt cryogénique','📦','+120 de stockage'],lab:['Labo biologique','🧪','Fait des découvertes : chaque découverte donne +4 % d\'extraction pour toujours (plus vite avec plus de labos)']}},
  titan:{cap:'Méthane',ic:'🛢️',low:'méthane',du:'du méthane',le:'le méthane',ton:'ton méthane',de:'de méthane',unit:'barils de méthane',
    a:{sol:['Turbine à méthane','🔥','+4 énergie par niveau'],mine:['Pompe à méthane','🛢️','Pompe les lacs de méthane, sur n\'importe quelle case'],sto:['Réservoir cryogénique','📦','+120 de stockage'],lab:['Raffinerie orbitale','⛽','Carburant : +4 % de prix de vente dans TOUTES tes colonies, par niveau']}},
  proxima:{cap:'Données',ic:'📡',low:'données',du:'des données',le:'les données',ton:'tes données',de:'de données',unit:'téraoctets de données',
    a:{sol:['Réacteur à fusion','⚛️','+4 énergie par niveau'],mine:['Antenne de collecte','📡','Capte les signaux stellaires, sur n\'importe quelle case'],sto:['Serveur quantique','🖥️','+120 de stockage'],lab:['Observatoire stellaire','🔭','+10 % aux mines voisines, et +3 % de prix de vente sur toute la colonie par niveau']}}
};
const pcu=id=>PCUS[id]||PCUS.lune;
const pT=(t,id)=>{ id=id||(typeof tab!=='undefined'?tab:null); const c=PCUS[id]; if(!c||id==='lune')return t; return t.replace(/du minerai/g,c.du).replace(/le minerai/g,c.le).replace(/ton minerai/g,c.ton).replace(/de minerai/g,c.de).replace(/Minerai/g,c.cap).replace(/minerai/g,c.low); };
const bdef=(id,k)=>{ const b=BLD[k],c=PCUS[id]&&PCUS[id].a[k]; return c?{...b,n:c[0],i:c[1],d:c[2]}:b; };
const lvM=l=>1+0.4*(l-1);
const PCFG={lune:{ore:8,ice:3,geo:2,sun:5},mars:{ore:7,ice:3,geo:2,sun:8},venus:{ore:6,ice:2,geo:5,sun:2},europe:{ore:6,ice:9,geo:2,sun:2},titan:{ore:7,ice:6,geo:3,sun:3},proxima:{ore:9,ice:4,geo:3,sun:6}};
const PTER={};
function pter(id){ // carte du monde : toujours la même pour une planète donnée
  if(PTER[id])return PTER[id]; let h=2166136261; for(const ch of id)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;
  const rnd=()=>{ h=(h+0x6D2B79F5)>>>0; let t=h; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; };
  const T=Array.from({length:PN},()=>({t:'plain',r:0})),cf=PCFG[id];
  const put=(type,n,maxCol)=>{ for(let k=0;k<n;k++)for(let tr=0;tr<300;tr++){ const c=Math.floor(rnd()*(maxCol||PW)),r=Math.floor(rnd()*PH),i=r*PW+c; if(T[i].t==='plain'){ T[i].t=type; if(type==='ore')T[i].r=1+Math.floor(rnd()*3); break; } } };
  return PTER[id]=T;
}
const PSPEC={lune:['🚀','Catapulte électromagnétique','Expédie seule une partie du stock (−10 %), de plus en plus souvent'],mars:['🌱','Terraformeur','+6 % de production et de stockage par niveau'],venus:['☁️','Stabilisateur de nuages','Moins d\'incidents, et plus courts'],europe:['📡','Sonde profonde','+10 % d\'extraction, bonnes surprises plus fréquentes'],titan:['❄️','Raffinerie cryogénique','Il faut moins de brut pour 1 raffiné'],proxima:['🛰️','Relais interstellaire','Prix de base +10 % et marché plus profond']};
const PEVB={lune:{n:'Éclipse prolongée',d:'Les panneaux solaires ne produisent presque plus.',fx:{gen:0.35}},mars:{n:'Tempête de sable',d:'Poussière partout : énergie et extraction ralenties.',fx:{gen:0.6,ext:0.6}},venus:{n:'Pluie acide',d:'Les extracteurs rouillent à vue d\'œil.',fx:{ext:0.5}},europe:{n:'Séisme glaciaire',d:'La banquise craque : extraction très réduite.',fx:{ext:0.4}},titan:{n:'Tempête de méthane',d:'Les générateurs et les foreuses souffrent.',fx:{gen:0.5,ext:0.8}},proxima:{n:'Sursaut stellaire',d:'Énergie coupée et clients inquiets.',fx:{gen:0.4,price:0.7}}};
const PEVG=[{n:'Filon exceptionnel',d:'Veine riche : extraction doublée.',fx:{ext:2}},{n:'Pénurie sur le marché',d:'Les acheteurs paient plus cher.',fx:{price:1.7}}];
const PDOC={ind:{i:'🏗️',n:'Industrielle',d:'+25 % d\'extraction, mais prix de vente −10 %.'},com:{i:'💼',n:'Commerciale',d:'Prix +15 %, mais extraction −10 %.'},res:{i:'🛡️',n:'Résiliente',d:'Stockage +20 %.'}};
const exiled=()=>g.sectors.includes('lune');
const spOk=()=>g.sectors.includes('espace')||g.sectors.includes('lune')||!!(g.colSec&&g.colSec.length);
// Aller-retour Terre <-> colonies : l'état de l'autre monde est mis de côté (g.earth / g.colSec)
const CRV_DEFS=(id,cat)=>[['cred','💰 Crédits',v=>fmtS(id,v)],['inc','📈 Valeur produite / s',v=>fmtS(id,v)],['raw','⛏️ Minerai',v=>Math.floor(v).toLocaleString('fr-FR')],['mk','💹 Cours du minerai',v=>Math.max(1,Math.round(v*50))],cat?['cat','🚀 Catapulte (crédits cumulés)',v=>fmtS(id,v)]:['en','⚡ Énergie (produite / consommée)',v=>Math.round(v)+' %']];
let crvOpen=null; // {id,k}
function drawCrvBig(){
  if(!crvOpen)return; const {id,k}=crvOpen,st=pstat(id),cat=id==='lune'&&st.sp>0,def=CRV_DEFS(id,cat).find(d=>d[0]===k),ph=CRV[id],a=(ph&&ph.d[k])||[]; if(!def)return;
  const f=def[2],box=$('crv-big'); $('crv-title').textContent=def[1]+' · '+sector(id).name;
  if(a.length<2){ box.innerHTML='<p class="hint">Pas encore assez de données : reviens dans quelques secondes.</p>'; $('crv-stats').innerHTML=''; return; }
  const mn=Math.min(...a),mx=Math.max(...a),avg=a.reduce((x,y)=>x+y,0)/a.length,last=a[a.length-1],rg=mx-mn||Math.max(1,Math.abs(mx)*0.1),W=640,H=240,L=64,R=12,T=12,B=26,pw=W-L-R,ph2=H-T-B;
  const X=i=>L+i/(a.length-1)*pw,Y=v=>T+ph2-(v-mn)/rg*ph2;
  let g2=''; for(let i=0;i<=4;i++){ const y=T+ph2*i/4,v=mx-rg*i/4; g2+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="#ffffff14"/><text x="${L-8}" y="${y+4}" text-anchor="end" fill="#9a9484" font-size="11">${f(v)}</text>`; }
  const secs=(a.length-1)*5; for(let i=0;i<=3;i++){ const x=L+pw*i/3,t=Math.round(secs*(1-i/3)); g2+=`<text x="${x}" y="${H-6}" text-anchor="${i===0?'start':i===3?'end':'middle'}" fill="#9a9484" font-size="11">${t===0?'maintenant':'−'+(t>=60?Math.floor(t/60)+' min '+(t%60?String(t%60).padStart(2,'0')+' s':''):t+' s')}</text>`; }
  const pts=a.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
  box.innerHTML=`<svg id="crv-svg" viewBox="0 0 ${W} ${H}">${g2}<polygon points="${pts} ${X(a.length-1)},${T+ph2} ${L},${T+ph2}" fill="#e3bf5a" opacity=".13"/><polyline points="${pts}" fill="none" stroke="#e3bf5a" stroke-width="2"/><circle cx="${X(a.length-1)}" cy="${Y(last)}" r="4" fill="#e3bf5a"/><line id="crv-cur" y1="${T}" y2="${T+ph2}" stroke="#ffffff55" visibility="hidden"/><text id="crv-tip" fill="#fff" font-size="12" visibility="hidden"></text></svg>`;
  const svg=$('crv-svg'),cur=$('crv-cur'),tip=$('crv-tip');
  svg.onmousemove=e=>{ const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W,i=Math.max(0,Math.min(a.length-1,Math.round((px-L)/pw*(a.length-1)))),x=X(i); cur.setAttribute('x1',x); cur.setAttribute('x2',x); cur.setAttribute('visibility','visible'); tip.textContent=f(a[i]); tip.setAttribute('x',Math.min(W-90,x+8)); tip.setAttribute('y',Y(a[i])-8); tip.setAttribute('visibility','visible'); };
  svg.onmouseleave=()=>{ cur.setAttribute('visibility','hidden'); tip.setAttribute('visibility','hidden'); };
  const d=last-a[0],ds=(d>=0?'+':'−')+f(Math.abs(d));
  $('crv-stats').innerHTML=[['Actuel',f(last)],['Minimum',f(mn)],['Maximum',f(mx)],['Moyenne',f(avg)],['Variation sur la période',ds]].map(([l,v])=>`<div class="crv-s"><span>${l}</span><b>${v}</b></div>`).join('');
}
const REFUND=[]; // remboursements de la refonte (affichés au démarrage)
const CRV={}; // historique des courbes (mémoire seulement)
const pst=id=>{ g.pl=g.pl||{}; return g.pl[id]||(g.pl[id]={map:Array(PN).fill(0),ex:0,v:0,pop:6,fd:60,raw:0,rf:0,mk:1,t:0,ev:null,evAt:90,au:0,hist:[],d:null,con:[],conAt:100,cid:0,cat:0,catU:0,catUr:0,catUf:0,catR:0,soldU:0,soldR:0,bestMk:1,bestSale:0,ch:0,rp:0,tech:{},evN:0,conN:0}); };
const plVis=(id,i)=>(i%PW)<PCOLS[pst(id).ex||0];
const plAdj=i=>{ const c=i%PW,r=Math.floor(i/PW),a=[]; if(c>0)a.push(i-1); if(c<PW-1)a.push(i+1); if(r>0)a.push(i-PW); if(r<PH-1)a.push(i+PW); return a; };
const plCnt=(s,k)=>s.map.reduce((n,x)=>n+(x&&x[0]===k?1:0),0);
const plStored=s=>Array.isArray(s.store)?s.store:(s.store=[]);
const plCost=(id,k)=>{ const s=pst(id); return Math.ceil(BLD[k].b*PSC[id]*Math.pow(1.22,plCnt(s,k)+plStored(s).filter(x=>x[0]===k).length)); }; // les bâtiments rangés comptent dans le prix (pas d'astuce)
function plStore(id,i){ const s=pst(id),x=s.map[i]; if(!x||(s.bad&&s.bad[i]))return false; plStored(s).push([x[0],x[1]]); if(s.deep)delete s.deep[i]; s.map[i]=0; s.v++; return true; }
function plPlace(id,i,n){ const s=pst(id),st=plStored(s); if(s.map[i]||!plVis(id,i)||!st[n])return false; s.map[i]=st.splice(n,1)[0]; s.v++; g.pact=(g.pact||0)+1; return true; }
const plUpCost=(id,k,l)=>Math.ceil(BLD[k].b*PSC[id]*1.5*Math.pow(1.9,l));
const plExCost=id=>Math.ceil(300*PSC[id]*Math.pow(4,pst(id).ex||0));
const plSp=id=>{ const s=g.pl&&g.pl[id]; if(!s)return 0; const b=s.map.find(x=>x&&x[0]==='spc'); return b?b[1]:0; };
const plMods=id=>{ const s=g.pl&&g.pl[id]; return s?s.map.reduce((n,x)=>n+(x?x[1]:0),0):0; };

// ---- Recherche (arbre de technologies par colonie) ----
const TBR={ex:['⛏️','Extraction'],en:['⚡','Énergie'],lf:['📦','Logistique'],cm:['💹','Commerce'],sf:['🛡️','Systèmes']};
const TECH=[
  {id:'ex1',b:'ex',n:'Forets à haut débit',d:'+10 % de minerai',c:10,fx:{mine:0.10}},
  {id:'ex2',b:'ex',n:'Foreuses renforcées',d:'+15 % de minerai',c:25,fx:{mine:0.15}},
  {id:'ex3',b:'ex',n:'Découpe laser',d:'+20 % de minerai',c:60,fx:{mine:0.20}},
  {id:'ex4',b:'ex',n:'Extraction quantique',d:'+30 % de minerai',c:140,fx:{mine:0.30}},
  {id:'en1',b:'en',n:'Panneaux haute performance',d:'+15 % d\'énergie produite',c:10,fx:{en:0.15}},
  {id:'en2',b:'en',n:'Batteries de réserve',d:'−10 % d\'énergie consommée',c:25,fx:{dem:0.10}},
  {id:'en3',b:'en',n:'Fusion compacte',d:'+25 % d\'énergie produite',c:60,fx:{en:0.25}},
  {id:'en4',b:'en',n:'Réseau intelligent',d:'−15 % d\'énergie consommée',c:140,fx:{dem:0.15}},
  {id:'lf1',b:'lf',n:'Équipes motivées',d:'+8 % de rendement général',c:10,fx:{eff:0.08}},
  {id:'lf2',b:'lf',n:'Stockage compact',d:'+15 % de stockage',c:25,fx:{cap:0.15}},
  {id:'lf3',b:'lf',n:'Réseau d\'entrepôts',d:'+25 % de stockage',c:60,fx:{cap:0.25}},
  {id:'lf4',b:'lf',n:'Santé et moral',d:'+5 % de rendement général',c:140,fx:{eff:0.05}},
  {id:'cm1',b:'cm',n:'Négociation',d:'+5 % sur les prix de vente',c:10,fx:{price:0.05}},
  {id:'cm2',b:'cm',n:'Contrats premium',d:'+20 % sur la valeur des contrats',c:25,fx:{con:0.20}},
  {id:'cm3',b:'cm',n:'Analyse de marché',d:'Affiche la tendance du marché · marché +15 % plus profond',c:60,fx:{depth:0.15,fcast:1}},
  {id:'cm4',b:'cm',n:'Marchés lointains',d:'+10 % sur les prix de vente',c:140,fx:{price:0.10}},
  {id:'sf1',b:'sf',n:'Machines optimisées',d:'+5 % de rendement général',c:10,fx:{eff:0.05}},
  {id:'sf2',b:'sf',n:'Stockage dense',d:'+25 % de stockage',c:25,fx:{cap:0.25}},
  {id:'sf3',b:'sf',n:'Recherche assistée',d:'+20 % de points de recherche',c:60,fx:{rp:0.20}},
  {id:'sf4',b:'sf',n:'Drones de livraison',d:'Les contrats sont livrés automatiquement',c:140,fx:{auto:1}}
];
const rtAll=id=>{ const s=pst(id),R={mine:0,ref:0,en:0,dem:0,food:0,eat:0,hab:0,eff:0,price:0,con:0,depth:0,fcast:0,cat:0,shd:0,cap:0,rp:0,auto:0}; TECH.forEach(t=>{ if(s.tech&&s.tech[t.id])for(const k in t.fx)R[k]+=t.fx[k]; }); return R; };
const techOpen=(s,t)=>{ const i=TECH.findIndex(x=>x.id===t.id); return i%4===0||!!(s.tech&&s.tech[TECH[i-1].id]); };
function techBuy(id,tid){ const s=pst(id),t=TECH.find(x=>x.id===tid); if(!t||(s.tech&&s.tech[tid])||!techOpen(s,t)||(s.rp||0)<t.c)return false; s.rp-=t.c; s.tech=s.tech||{}; s.tech[tid]=true; s.v++; g.pact=(g.pact||0)+1; return true; }

// ---- Campagne : chapitres avec objectifs, récompenses et déblocages ----
const BU={}; // chapitre à partir duquel un bâtiment est disponible
const bOpen=(s,k)=>BU[k]===undefined||(s.ch||0)>=BU[k];
const mxLv=s=>s.map.reduce((m,x)=>Math.max(m,x?x[1]:0),0),nTech=s=>Object.keys(s.tech||{}).length,nBld=s=>s.map.reduce((n,x)=>n+(x?1:0),0);
function plBuild(id,i,k){ const s=pst(id),d=BLD[k]; if(!d||!bOpen(s,k)||s.map[i]||!plVis(id,i)||(d.only&&pter(id)[i].t!==d.only)||(k==='spc'&&plCnt(s,'spc')))return false;
  const c=plCost(id,k); if(bal(id)<c)return false; spend(id,c); s.map[i]=[k,1]; s.v++; g.pact=(g.pact||0)+1; return true; }
function plUp(id,i){ const s=pst(id),x=s.map[i]; if(!x||x[1]>=10)return false; const c=plUpCost(id,x[0],x[1]); if(bal(id)<c)return false; spend(id,c); x[1]++; s.v++; g.pact=(g.pact||0)+1; return true; }
function plDel(id,i){ const s=pst(id),x=s.map[i]; if(!x)return false; if(s.bad)delete s.bad[i]; if(s.deep)delete s.deep[i]; g.cur[id]=(g.cur[id]||0)+Math.floor(0.4*BLD[x[0]].b*PSC[id]*x[1]); s.map[i]=0; s.v++; return true; }
function plExplore(id){ const s=pst(id); if((s.ex||0)>=4)return false; const c=plExCost(id); if(bal(id)<c)return false; spend(id,c); s.ex++; s.v++; g.pact=(g.pact||0)+1; return true; }
const pEvFx=(s,k)=>(s.ev&&s.t<s.ev.until&&s.ev.fx[k])||1;
const plCare=id=>Math.ceil(120*PSC[id]*(1-0.1*pt('pcare')));
const PCACHE=new WeakMap();
// Europe : forage profond (production ×2, énergie ×3, risque de panne) et découvertes au choix
const DEEP={prod:2,dem:3,panne:240}; // panne : en moyenne une toutes les 240 s par foreuse profonde
const isDeep=(s,i)=>!!(s.deep&&s.deep[i]);
const DISC={ext:['⛏️','Courant porteur','+4 % d\'extraction'],prx:['💰','Cristaux rares','+3 % sur le prix de vente'],cap:['📦','Cavernes de glace','+6 % de stockage'],saf:['🛡️','Alliage anti-pression','−15 % de pannes en profondeur']};
const DPAIRS=[['ext','prx'],['cap','saf'],['ext','saf'],['prx','cap'],['ext','cap'],['prx','saf']]; // ordre fixe : recharger ne change pas l'offre
const dpk=(s,k)=>k==='ext'?(s.dis||0)-['prx','cap','saf'].reduce((a,x)=>a+dpk(s,x),0):((s.pk&&s.pk[k])||0); // les anciennes découvertes comptent en extraction
const deepRisk=s=>Math.pow(0.85,dpk(s,'saf'));
function discPick(id,k){ const s=pst(id); if(!prixFixe(id)||!s.dp||!DPAIRS[(s.dis||0)%DPAIRS.length].includes(k))return false; if(k!=='ext'){ s.pk=s.pk||{}; s.pk[k]=(s.pk[k]||0)+1; } s.dis=(s.dis||0)+1; s.dp=0; s.dt=0; s.v++; return true; }
function deepToggle(id,i){ const s=pst(id),x=s.map[i]; if(!prixFixe(id)||!x||x[0]!=='mine'||(s.bad&&s.bad[i]))return false; s.deep=s.deep||{}; if(s.deep[i])delete s.deep[i]; else s.deep[i]=1; s.v++; return true; }
const plLab=(id,s,i)=>(id!=='lune'&&id!=='proxima')?1:1+0.1*plAdj(i).reduce((a,j)=>a+(s.map[j]&&s.map[j][0]==='lab'?lvM(s.map[j][1]):0),0);
function pbase(id){ // totaux de la carte (recalculés seulement quand elle change)
  const s=pst(id); let c=PCACHE.get(s); if(c&&c.v===s.v)return c; const T=pter(id);
  c={v:s.v,en:0,dem:0,wk:0,mine:0,ref:0,hab:6,food:0,cap:150,pad:0,sto:0,sp:0,nb:0,shd:0,ant:0,rec:0,labs:0};
  const lb=i=>plLab(id,s,i),LS=s.map.reduce((a,x)=>a+(x&&x[0]==='lab'?lvM(x[1]):0),0),jetB=Math.min(1.2,0.5+0.1*LS);
  s.map.forEach((x,i)=>{ if(!x)return; const k=x[0],l=x[1],m=lvM(l)*(s.bad?(s.bad[i]===2?0:s.bad[i]===1?0.5:1):1); c.nb++;
    if(k==='sol')c.en+=4*m*(T[i].t==='sun'?1.5:1); else if(k==='geo')c.en+=14*m;
    else if(k==='mine')c.mine+=0.8*2*m*lb(i)*(id==='venus'&&s.jet===(i%PW)?1+jetB:1)*(isDeep(s,i)?DEEP.prod:1);
    else if(k==='ref'){ const am=plAdj(i).filter(j=>s.map[j]&&s.map[j][0]==='mine').length; c.ref+=1.2*m*(1+0.15*Math.min(4,am))*lb(i); }
    else if(k==='hab')c.hab+=8*m;
    else if(k==='farm'){ const ai=plAdj(i).some(j=>T[j].t==='ice'); c.food+=3*m*(ai?1.5:1)*lb(i); }
    else if(k==='sto'){ c.cap+=120*m; c.sto+=m; }
    else if(k==='pad'){ const as=plAdj(i).some(j=>s.map[j]&&s.map[j][0]==='sto'); c.pad+=0.06*m*(as?2:1); }
    else if(k==='spc')c.sp=l;
    else if(k==='lab')c.labs+=m; else if(k==='shd')c.shd+=m; else if(k==='ant')c.ant+=m; else if(k==='rec'){ c.rec+=m; c.hab+=4*m; }
    c.dem+=(BLD[k].dem||0)*(1+0.3*(l-1))*(isDeep(s,i)?DEEP.dem:1); c.wk+=BLD[k].wk||0; });
  PCACHE.set(s,c); return c;
}
const fuelB=()=>{ const t=g.pl&&g.pl.titan; return t&&t.map?1+0.04*pbase('titan').labs:1; }; // carburant de Titan : bonus sur toutes les colonies
function pstat(id){
  const s=pst(id),b=pbase(id),sp=b.sp,dd=s.d,ter=id==='mars'?1+0.05*b.labs:1,prb=id==='europe'?1+0.04*dpk(s,'ext'):1;
  const R=rtAll(id),supply=(2+b.en*(1+R.en))*pEvFx(s,'gen')*diveFx(id,s).en,demand=b.dem*(1-R.dem),eta=demand>0?Math.min(1,supply/demand):1,w=1,pw=eta*w*(1+0.03*Math.min(5,b.rec)+R.eff);
  return {R,shd:b.shd,shdE:0.12*b.shd+R.shd,ant:b.ant,cper:40/(1+sp)/(1+R.cat),rpR:b.labs*0.04*(1+R.rp)*eta,cap:Math.floor(b.cap*ter*(id==='mars'?terraFx(s).cap:1)*(1+R.cap)*(dd==='res'?1.2:1)*(1+0.06*dpk(s,'cap'))*diveFx(id,s).cap*satFx().cap),supply,demand,eta,w,pw,popCap:b.hab*(1+R.hab),wk:b.wk,sp,nb:b.nb,
    mineR:b.mine*pw*ter*prb*diveFx(id,s).ext*satFx().ext*(id==='mars'?terraFx(s).ext:1)*pEvFx(s,'ext')*(1+R.mine)*(dd==='ind'?1.25:dd==='com'?0.9:1),refR:b.ref*pw*(1+R.ref),ratio:id==='titan'?Math.max(1,2/(1+0.1*sp)):2,
    food:b.food*pw*(1+R.food),eat:0,hasRef:b.ref>0,
    depth:300*PSC[id]*(1+R.depth)*(1+0.15*b.sto)*(dd==='com'?1.3:1),
    unit:2.5*PSC[id]*(id==='mars'?terraFx(s).price:1)*(1+b.pad+R.price)*(1+0.03*dpk(s,'prx'))*diveFx(id,s).price*(id==='proxima'?1+0.03*b.labs:1)*fuelB()*satFx().price*pEvFx(s,'price')*(dd==='ind'?0.9:dd==='com'?1.15:1)};
}
// Vendre : le cours baisse à chaque vente (exp), il remonte ensuite tout seul. Vendre tout d'un coup rapporte donc moins.
function plSell(id,kind,frac,fac,dry,auto){
  const s=pst(id),st=pstat(id),have=kind==='raw'?s.raw:s.rf,amt=have*frac; if(amt<1)return 0;
  const V=amt*(kind==='raw'?1:5)*st.unit,rev=s.mk*V*(fac||1); if(dry)return rev; // plus d'effet de la vente sur le cours : prix = cours × quantité
  if(s.mk>=1.5&&rev>0)g.plPeak=1;
  if(kind==='raw')s.raw-=amt; else s.rf-=amt;
  earnP(id,rev); if(auto){ s.catU=(s.catU||0)+amt; if(kind==='raw')s.catUr=(s.catUr||0)+amt; else s.catUf=(s.catUf||0)+amt; s.catR=(s.catR||0)+rev; } else { s.soldU=(s.soldU||0)+amt; s.soldR=(s.soldR||0)+rev; if(rev>(s.bestSale||0))s.bestSale=rev; }
  g.sells=(g.sells||0)+1; g.pact=(g.pact||0)+1; return rev;
}
// Incidents sur Mars : météorite (case abîmée, réparation payante), panne (case à relancer, gratuit), nappe d'eau (petit bonus)
const incRepair=(id,i)=>{ const s=pst(id),x=s.map[i]; return x&&s.bad&&s.bad[i]===1?Math.ceil(0.15*BLD[x[0]].b*PSC[id]*x[1]):0; };
function marsIncident(id,s,st){
  const idx=[]; s.map.forEach((x,i)=>{ if(x&&!(s.bad&&s.bad[i]))idx.push(i); });
  const nbad=s.bad?Object.keys(s.bad).length:0;
  if(s.map.filter(Boolean).length<3||idx.length<1||nbad>=2){ s.iAt=s.t+60; return; }
  s.iAt=s.t+240+Math.random()*180; const r=Math.random(),stg=terraStage(s);
  if(r<0.2){ const add=Math.min(Math.max(0,st.cap-s.raw),Math.max(15,45*st.mineR)); s.raw+=add; toast({head:'💧',name:'Nappe d\'eau découverte !',desc:'Tes foreuses ont trouvé une poche : +'+Math.round(add)+' 💧 dans le stock.'}); Sound.rank(); return; }
  const i=idx[Math.floor(Math.random()*idx.length)];
  if(r<0.6){
    if(Math.random()<0.2*stg){ toast({head:'☄️',name:'Météorite détruite',desc:'L\'atmosphère a fait son travail : elle s\'est consumée avant l\'impact.'}); return; }
    s.bad=s.bad||{}; s.bad[i]=1; s.v++; toast({head:'☄️',name:'Pluie de météorites !',desc:'Une case est endommagée (production −50 %). Clique-la pour la réparer.'}); Sound.sell(0.3);
  } else { s.bad=s.bad||{}; s.bad[i]=2; s.v++; toast({head:'⚙️',name:'Panne de matériel',desc:'Un bâtiment s\'est arrêté. Clique-le pour le relancer (gratuit).'}); Sound.sell(0.3); }
}
const MKP={d:[0.9,0.02,2,0.01]}; // [amplitude, min, max, rappel]
const prixFixe=id=>id==='europe'; // pas de marché : le prix de vente ne bouge pas (cours bloqué à 1)
const autoCost=id=>2000*PSC[id]; // sur un monde à prix fixe, la vente automatique s'achète une fois (Europe : 128 000)
const autoOk=id=>!prixFixe(id)||!!pst(id).autoOk;
function plTick(id,dt,off){
  const s=pst(id),st=pstat(id);
  s.raw=Math.min(st.cap,s.raw+(st.mineR+0.3)*dt); // +0,3/s : ramassage à la main, jamais bloqué
  const use=Math.min(st.refR*dt,s.raw),out=Math.min(use/st.ratio,Math.max(0,st.cap-s.rf)); s.raw-=out*st.ratio; s.rf+=out;
  s.fd=150;
  if(s.pop<st.popCap)s.pop=Math.min(st.popCap,s.pop+Math.max(0.15,0.04*(st.popCap-s.pop))*dt); else if(s.pop>st.popCap)s.pop=Math.max(st.popCap,s.pop-0.1*dt);
  if(id==='lune'&&st.sp>0){ s.au+=dt; if(s.au>=st.cper){ s.au=0; s.cat=(s.cat||0)+1; plSell(id,'raw',0.4,0.9,false,true); plSell(id,'rf',0.4,0.9,false,true); } } // la catapulte tire aussi hors ligne : revenu passif
  if(id==='titan')satCheck();
  if(satAuto(id))satDeliver(id); // passe avant la vente automatique
  if(!off&&s.auto!==false&&autoOk(id)){ s.as=(s.as||0)+dt; if(s.as>=2){ s.as=0; if(s.raw>=20&&(s.mk>=1.2||s.raw>=st.cap*0.9))plSell(id,'raw',0.6); } }
  if(id==='europe'){ const ls=pbase(id).labs; if(ls>0&&!s.dp&&(s.dis||0)<30){ s.dt=(s.dt||0)+dt*ls; if(s.dt>=120){ s.dp=1; s.v++; if(!off){ toast({head:'🧬',name:'Découverte !',desc:'Le labo a trouvé quelque chose : choisis ton bonus sur Europe.'}); Sound.rank(); } } }
    if(!off){ const idx=Object.keys(s.deep||{}).map(Number).filter(i=>s.map[i]&&!(s.bad&&s.bad[i])); if(idx.length&&Math.random()<idx.length*dt/DEEP.panne*deepRisk(s)){ s.bad=s.bad||{}; s.bad[idx[Math.floor(Math.random()*idx.length)]]=2; s.v++; toast({head:'🌊',name:'Panne en profondeur',desc:'La pression a arrêté une foreuse. Clique-la pour la relancer (gratuit).'}); Sound.sell(0.3); } } }
  if(id==='venus'){ s.jt=(s.jt||0)+dt; if(s.jet==null||s.jt>=45){ s.jt=0; s.jet=Math.floor(Math.random()*PCOLS[s.ex||0]); s.v++; } }
  if(prixFixe(id)){ s.mk=1; s.hist=[]; }
  if(off){ s.mk+=(1-s.mk)*0.1*dt; return; }
  s.t+=dt;
  if(id==='mars'){ if(s.iAt==null)s.iAt=s.t+150+Math.random()*120; else if(s.t>=s.iAt)marsIncident(id,s,st); }
  { const ph=CRV[id]||(CRV[id]={a:0,n:0,d:{}}); ph.a+=dt; if(ph.a>=5){ ph.a=0; ph.n++;
      const inc=((st.mineR+0.3-st.refR)*st.unit+st.refR/st.ratio*5*st.unit)*s.mk,put=(k,v)=>{ (ph.d[k]=ph.d[k]||[]).push(v); if(ph.d[k].length>72)ph.d[k].shift(); };
      put('cred',(g.cur&&g.cur[id])||0); put('inc',inc); put('raw',s.raw); put('rf',s.rf); put('mk',s.mk); put('pop',s.pop); put('fd',s.fd); put('cat',s.catR||0); put('en',st.demand>0?100*st.supply/st.demand:100); } }
  s.ma=(s.ma||0)+dt; // le cours évolue d'un coup toutes les secondes
  while(s.ma>=1){ s.ma-=1; if(prixFixe(id))continue; { const mp=MKP[id]||MKP.d; s.trg=Math.min(mp[2],Math.max(mp[1],(s.trg||1)+(1-(s.trg||1))*mp[3]+(Math.random()-0.5)*mp[0])); } /* tendance lente (haussière / baissière) */ s.mk+=(s.trg-s.mk)*0.2+(Math.random()-0.5)*0.06; s.mk=Math.min(2,Math.max(0.02,s.mk)); { const prev=s.hist.length?s.hist[s.hist.length-1]:1; s.hist.push(Math.round(s.mk*100)/100); if(s.hist.length>40)s.hist.shift(); if(s.mk>(s.bestMk||1))s.bestMk=s.mk; if(s.mk>prev+0.02&&tab===id&&!off)Sound.up(); } }
  s.con=(s.con||[]).filter(c=>s.t<c.until);
  if(s.d&&s.con.length<2&&s.t>=s.conAt){ const rfOk=st.hasRef&&Math.random()<0.5,k=rfOk?'rf':'raw',q=Math.max(k==='rf'?8:15,Math.floor(st.cap*(k==='rf'?0.12+Math.random()*0.15:0.3+Math.random()*0.25))),m=2+Math.random();
    s.con.push({id:++s.cid,k,q,v:Math.round(2.5*q*(k==='rf'?5:1)*PSC[id]*m*(1+0.1*pt('pcon'))*(1+0.08*(st.ant||0)+st.R.con)),until:s.t+170+Math.random()*60}); if(!off){ toast({head:'📜',name:'Nouveau contrat · '+sector(id).name,desc:'Livrer '+q+' '+(k==='rf'?'alliage':pcu(id).low)+' · récompense '+fmtS(id,s.con[s.con.length-1].v)}); Sound.rank(); } s.conAt=s.t+(90+Math.random()*70)*(1-0.08*pt('pcfq'))/(1+0.1*(st.ant||0)); }
  if(st.R.auto>0)(s.con||[]).slice().forEach(c=>{ if((c.k==='raw'?s.raw:s.rf)>=c.q)plDeliver(id,c.id); });
}
function plDeliver(id,cid){ const s=pst(id),c=(s.con||[]).find(x=>x.id===cid); if(!c||s.t>=c.until)return false; if((c.k==='raw'?s.raw:s.rf)<c.q)return false;
  if(c.k==='raw')s.raw-=c.q; else s.rf-=c.q; s.con=s.con.filter(x=>x!==c); s.conN=(s.conN||0)+1; earnP(id,c.v); g.plCon=(g.plCon||0)+1; g.goldens++; g.pact=(g.pact||0)+1; return true; }
const planetGoal=id=>{ const i=PLANETS.findIndex(p=>p.id===id),prev=i>0?PLANETS[i-1]:null; // [gagné, objectif, format, nom de la source]
  return prev?[(g.curTot||{})[prev.id]||0,PNEED[id],n=>fmtS(prev.id,n),prev.name]:[g.lifetime,PNEED[id],n=>fmt(n),'la Terre']; };
SECTORS.forEach(s=>s.starter=['mode','conseil','resto'].includes(s.id));
const PROD=0.08; // vitesse de production globale (plus petit = jeu plus long)
const M=[1,20,300,5000,80000,1.5e6,4e7,1e9,3e10,1e12]; // multiplicateur de revenu selon l'ordre de déblocage
const SM={mode:1,conseil:1,resto:1,tech:5000,immo:8e4,hotel:1.5e6,sante:4e7,energie:1e9,luxe:3e10,espace:1e12,lune:1,mars:1,venus:1,europe:1,titan:1,proxima:1}; // échelle de prix/revenus FIXE par secteur (indépendante de l'ordre d'achat)
const SPRICE={mode:6e4,conseil:6e4,resto:6e4,tech:1e6,immo:1e7,hotel:3e8,sante:3e10,energie:5e12,luxe:4e15,espace:6e18,lune:0,mars:0,venus:0,europe:0,titan:0,proxima:0}; // prix par filiale
const PRICES_OLD=[0,6e4,6e5,6e6,6e7,2e9,1e11,8e12,6e14,5e16]; // prix des filiales (exorbitants à la fin)
const sector=id=>SECTORS.find(s=>s.id===id);

let BUILDINGS=[];
function refreshBuildings(){
  BUILDINGS=g.sectors.filter(sid=>!sector(sid).planet).flatMap(sid=>sector(sid).buildings.map(b=>({...b,base:b.base*SM[sid],cps:b.cps*SM[sid]*PROD,sec:sid})));
}

const UPGRADES = [
  { id:'pc',     name:'🖥️ Meilleur ordinateur', desc:'+1 € par clic',          cost:50,    apply:g=>g.clickBonus+=1 },
  { id:'excel',  name:'📊 Formation Excel',     desc:'Clics ×2',               cost:400,   apply:g=>g.clickMult*=2 },
  { id:'proc',   name:'📋 Procédures écrites',  desc:'Revenu auto +25 %',      cost:1500,  apply:g=>g.cpsMult*=1.25 },
  { id:'crm',    name:'📇 CRM clients',         desc:'Clics ×3',               cost:6000,  apply:g=>g.clickMult*=3 },
  { id:'marque', name:'🏷️ Image de marque',     desc:'Revenu auto +50 %',      cost:25000, apply:g=>g.cpsMult*=1.5 },
];

const feeNow=()=>0.003*(1-0.1*tl('fee1'))*cfx('fee');
const STOCKS=[
  {id:'blm',tick:'BLM',name:'Banque Limousine',  base:80, vol:0.004},
  {id:'pdl',tick:'PDL',name:'Porcelaine de Limoges',base:45, vol:0.008},
  {id:'env',tick:'ENV',name:'Énergie Verte',      base:120,vol:0.012},
  {id:'aut',tick:'AUT',name:'Aurum Tech',         base:200,vol:0.02},
  {id:'mun',tick:'MUN',name:'MoonCoin',           base:12, vol:0.04},
  {id:'lvm',tick:'LVM',name:'La Valise à macaron', base:60, vol:0.010},
  {id:'jda',tick:'JDA',name:"Le Jardin d'Albert",  base:35, vol:0.007},
];
const NEWS=[
  [+1,'annonce des résultats record'],[+1,'signe un contrat majeur'],[+1,'lance un produit très attendu'],
  [-1,'visée par une enquête'],[-1,'révise ses prévisions à la baisse'],[-1,'subit une cyberattaque'],
];
let qtyMode='1';

const owned_n=()=>Object.values(g.owned).reduce((a,b)=>a+b,0)+(exiled()?PLANETS.reduce((a,p)=>a+(g.pl&&g.pl[p.id]?plMods(p.id)*2:0),0):0);
// Équivalents coloniaux : les succès de la Terre continuent de progresser une fois parti
const clkEq=()=>g.clicks+50*(g.pact||0),trd=()=>g.trades+(g.sells||0),rlz=()=>g.realized+(exiled()?plScore()*100:0),pfv=()=>pfValue()+(exiled()?plScore()*0.2:0);
const colN=()=>PLANETS.filter(p=>g.sectors.includes(p.id)).length;
const ctn=()=>g.countries.length+colN()+PLANETS.filter(p=>plSp(p.id)>0).length;
const tmax=()=>Math.max(0,...Object.values(g.tiers),...PLANETS.map(p=>plSp(p.id)));
const tsum=()=>Object.values(g.tiers).reduce((a,b)=>a+b,0)+Math.floor(PLANETS.reduce((a,p)=>a+(g.pl&&g.pl[p.id]?plMods(p.id):0),0)/5);
const pfValue=()=>STOCKS.reduce((s,x)=>s+g.pf[x.id].qty*g.mkt[x.id].price,0);
const ACH=[
  {id:'c1',   icon:'📂',name:'Premier pas',          desc:'Travaille 1 fois',            prog:()=>[clkEq(),1],        reward:{cash:10}},
  {id:'c100', icon:'🗂️',name:'Bête de travail',      desc:'Travaille 100 fois',          prog:()=>[clkEq(),100],      reward:{cash:100}},
  {id:'c1000',icon:'🏋️',name:'Machine infatigable', desc:'Travaille 1 000 fois',        prog:()=>[clkEq(),1000],     reward:{rep:1}},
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
  {id:'s2',  icon:'🏢',name:'Diversification',      desc:'Rachète une 2e activité',     prog:()=>[nBase(),2],reward:{rep:2}},
  {id:'s5',  icon:'🌍',name:'Conglomérat',          desc:'Possède les 5 secteurs',      prog:()=>[nBase(),5],reward:{rep:5}},
  {id:'ev5',  icon:'📞',name:'Gestionnaire de crise',desc:'Résous 5 événements',         prog:()=>[g.evCount,5],       reward:{rep:1}},
  {id:'b1',   icon:'📈',name:'Premier ordre',        desc:'Achète une action en bourse', prog:()=>[trd(),1],        reward:{cash:50}},
  {id:'b10k', icon:'🏦',name:'Portefeuille garni',   desc:'Détiens 10 000 € d\'actions', prog:()=>[pfv(),10000],  reward:{rep:2}},
  {id:'bp',   icon:'🦈',name:'Requin de la bourse',  desc:'Réalise 1 000 € de plus-values',prog:()=>[rlz(),1000], reward:{rep:3}},
  {id:'c10k', icon:'⚙️',name:'Infatigable',          desc:'Travaille 10 000 fois',       prog:()=>[clkEq(),10000],    reward:{rep:3}},
  {id:'e100', icon:'🏰',name:'Empire du personnel',  desc:'Possède 100 employés/outils', prog:()=>[owned_n(),100],     reward:{rep:5}},
  {id:'t10m', icon:'💎',name:'Dix millions',         desc:'Gagne 10 M€ au total',        prog:()=>[g.lifetime,1e7],    reward:{rep:5}},
  {id:'t1b',  icon:'👑',name:'Milliardaire',         desc:'Gagne 1 Md€ au total',        prog:()=>[g.lifetime,1e9],    reward:{rep:10}},
  {id:'r25',  icon:'🌠',name:'Icône du business',    desc:'Atteins 25 de réputation',    prog:()=>[g.rep,25],          reward:{cash:100000}},
  {id:'s3',   icon:'🏬',name:'Groupe en croissance', desc:'Possède 3 secteurs',          prog:()=>[nBase(),3],reward:{rep:3}},
  {id:'ev25', icon:'🧯',name:'Pompier de service',   desc:'Résous 25 événements',        prog:()=>[g.evCount,25],      reward:{rep:3}},
  {id:'b50',  icon:'💹',name:'Trader',               desc:'Passe 50 ordres en bourse',   prog:()=>[trd(),50],       reward:{rep:2}},
  {id:'cr1',  icon:'⛈️',name:'Premier orage',        desc:'Traverse une crise économique',prog:()=>[g.crises,1],       reward:{cash:5000}},
  {id:'cr5',  icon:'🛡️',name:'Increvable',           desc:'Traverse 5 crises économiques',prog:()=>[g.crises,5],       reward:{rep:5}},
  {id:'t1t',  icon:'🏦',name:'Billionnaire',          desc:'Gagne 1 Bn€ au total',          prog:()=>[g.lifetime,1e12],   reward:{rep:3}},
  {id:'t1q',  icon:'🌋',name:'Puissance économique',  desc:'Gagne 1 Brd€ au total',         prog:()=>[g.lifetime,1e15],   reward:{rep:9}},
  {id:'t1x',  icon:'🌌',name:'Maître de l\'univers', desc:'Gagne 1 Tn€ au total',          prog:()=>[g.lifetime,1e18],   reward:{rep:30}},
  {id:'c100k',icon:'🦾',name:'Bras bionique',         desc:'Travaille 25 000 fois',         prog:()=>[clkEq(),25000],    reward:{rep:5}},
  {id:'c1m',  icon:'🤖',name:'Cyborg du travail',    desc:'Travaille 100 000 fois',        prog:()=>[clkEq(),1e5],      reward:{rep:6}},
  {id:'e500', icon:'🏙️',name:'Ville entreprise',      desc:'Possède 500 employés/outils',   prog:()=>[owned_n(),500],     reward:{rep:10}},
  {id:'e2000',icon:'🌆',name:'Mégalopole',            desc:'Possède 2 000 employés/outils', prog:()=>[owned_n(),2000],    reward:{rep:9}},
  {id:'s10',  icon:'🪐',name:'Omniprésent',           desc:'Possède les 10 secteurs',       prog:()=>[nBase(),10],reward:{rep:15}},
  {id:'co3',  icon:'✈️',name:'Premiers pas à l\'étranger',desc:'Implante-toi dans 3 pays', prog:()=>[ctn(),3],reward:{rep:3}},
  {id:'co8',  icon:'🌐',name:'Multinationale',        desc:'Implante-toi dans les 8 pays',  prog:()=>[ctn(),8],reward:{rep:15}},
  {id:'ti10', icon:'🔝',name:'Sommet',                desc:'Atteins le palier 10 d\'une entreprise',prog:()=>[tmax(),10],reward:{rep:5}},
  {id:'ti100',icon:'🗻',name:'Tous les sommets',      desc:'Atteins 100 paliers (10 × 10)', prog:()=>[tsum(),100],reward:{rep:30}},
  {id:'q10',  icon:'📅',name:'Régulier',              desc:'Récupère 10 quêtes',            prog:()=>[g.questsDone,10],   reward:{rep:3}},
  {id:'q100', icon:'🗓️',name:'Assidu',                desc:'Récupère 100 quêtes',           prog:()=>[g.questsDone,100],  reward:{rep:6}},
  {id:'q500', icon:'📆',name:'Pilier de l\'entreprise',desc:'Récupère 500 quêtes',          prog:()=>[g.questsDone,500],  reward:{rep:30}},
  {id:'st30', icon:'🔥',name:'Série de feu',          desc:'Enchaîne 30 jours de quêtes',   prog:()=>[g.streak,30],       reward:{rep:15}},
  {id:'cr25', icon:'🌪️',name:'Vétéran des crises',    desc:'Traverse 25 crises',            prog:()=>[g.crises,25],       reward:{rep:10}},
  {id:'cr100',icon:'🏔️',name:'Inébranlable',          desc:'Traverse 100 crises',           prog:()=>[g.crises,100],      reward:{rep:15}},
  {id:'r100', icon:'👑',name:'Légende vivante',       desc:'Atteins 100 de réputation',     prog:()=>[g.rep,100],         reward:{rep:9}},
  {id:'ev200',icon:'🚒',name:'Cellule de crise',      desc:'Résous 200 événements',         prog:()=>[g.evCount,200],     reward:{rep:10}},
  {id:'b500', icon:'📊',name:'Loup de Wall Street',   desc:'Passe 500 ordres en bourse',    prog:()=>[trd(),500],      reward:{rep:5}},
  {id:'bp1b', icon:'🐋',name:'Baleine de la bourse',  desc:'Réalise 1 Md€ de plus-values',  prog:()=>[rlz(),1e9],    reward:{rep:9}},
  {id:'sk1',  icon:'🌱',name:'Première compétence',   desc:'Achète une compétence',         prog:()=>[tlLevels(),1],      reward:{cash:1000}},
  {id:'sk40', icon:'🌳',name:'Esprit affûté',         desc:'Monte 40 niveaux de compétences',prog:()=>[tlLevels(),40],    reward:{rep:3}},
  {id:'ch1',  icon:'📋',name:'Premier choix',        desc:'Prends une décision de direction',        prog:()=>[g.challenges||0,1],  reward:{cash:500}},
  {id:'ch25', icon:'🧭',name:'Stratège',      desc:'Prends 25 décisions',       prog:()=>[g.challenges||0,25], reward:{rep:3}},
  {id:'ch100',icon:'⚡',name:'Grand décideur',      desc:'Prends 100 décisions',      prog:()=>[g.challenges||0,100],reward:{rep:8}},
  {id:'gold1', icon:'💼',name:'Bonne pioche',          desc:'Attrape un contrat en or',      prog:()=>[g.goldens,1],       reward:{rep:1}},
  {id:'gold50',icon:'🍀',name:'Chasseur de contrats',  desc:'Attrape 50 contrats en or',     prog:()=>[g.goldens,50],      reward:{rep:10}},
  {id:'gold500',icon:'🌈',name:'Main d\'or',           desc:'Attrape 500 contrats en or',    prog:()=>[g.goldens,500],     reward:{rep:15}},
  {id:'pl100',icon:'⌛',name:'Passionné',             desc:'Joue 100 heures',               prog:()=>[g.played/3600,100], reward:{rep:15}},
  {id:'c5k',icon:'🖱️',name:'Doigts agiles',desc:'Travaille 5 000 fois',prog:()=>[clkEq(),5000],reward:{rep:2}},
  {id:'c500k',icon:'🕹️',name:'Main infatigable',desc:'Travaille 50 000 fois',prog:()=>[clkEq(),50000],reward:{rep:6}},
  {id:'e25',icon:'🧑‍🤝‍🧑',name:'Équipe soudée',desc:'Possède 25 employés/outils',prog:()=>[owned_n(),25],reward:{rep:1}},
  {id:'e250',icon:'🏢',name:'Siège social',desc:'Possède 250 employés/outils',prog:()=>[owned_n(),250],reward:{rep:5}},
  {id:'e1000',icon:'🏙️',name:'Cité du travail',desc:'Possède 1 000 employés/outils',prog:()=>[owned_n(),1000],reward:{rep:7}},
  {id:'u3',icon:'🛠️',name:'Bien outillé',desc:'Achète 3 améliorations',prog:()=>[Object.keys(g.bought).length,3],reward:{cash:200}},
  {id:'t10k',icon:'💶',name:'Dix mille',desc:'Gagne 10 000 € au total',prog:()=>[g.lifetime,1e4],reward:{cash:500}},
  {id:'t100m',icon:'💵',name:'Cent millions',desc:'Gagne 100 M€ au total',prog:()=>[g.lifetime,1e8],reward:{rep:5}},
  {id:'t10b',icon:'🏆',name:'Dix milliards',desc:'Gagne 10 Md€ au total',prog:()=>[g.lifetime,1e10],reward:{rep:5}},
  {id:'t100b',icon:'💎',name:'Cent milliards',desc:'Gagne 100 Md€ au total',prog:()=>[g.lifetime,1e11],reward:{rep:6}},
  {id:'t10t',icon:'🏅',name:'Dix Bn',desc:'Gagne 10 Bn€ au total',prog:()=>[g.lifetime,1e13],reward:{rep:7}},
  {id:'t100t',icon:'👑',name:'Cent Bn',desc:'Gagne 100 Bn€ au total',prog:()=>[g.lifetime,1e14],reward:{rep:8}},
  {id:'bw1m',icon:'💰',name:'Fortune naissante',desc:'Atteins 1 M€ de fortune (trésorerie + portefeuille)',prog:()=>[g.best,1e6],reward:{rep:2}},
  {id:'bw1t',icon:'🏰',name:'Fortune colossale',desc:'Atteins 1 Bn€ de fortune',prog:()=>[g.best,1e12],reward:{rep:7}},
  {id:'cp1k',icon:'⚡',name:'Mille par seconde',desc:'Atteins 1 k€ de revenu par seconde',prog:()=>[g.cps(),1e3],reward:{rep:2}},
  {id:'cp1m',icon:'🚄',name:'Million par seconde',desc:'Atteins 1 M€ de revenu par seconde',prog:()=>[g.cps(),1e6],reward:{rep:3}},
  {id:'cp1b',icon:'🚀',name:'Milliard par seconde',desc:'Atteins 1 Md€ de revenu par seconde',prog:()=>[g.cps(),1e9],reward:{rep:4}},
  {id:'cp1t',icon:'🛸',name:'Bn par seconde',desc:'Atteins 1 Bn€ de revenu par seconde',prog:()=>[g.cps(),1e12],reward:{rep:6}},
  {id:'r50',icon:'🌟',name:'Personnalité reconnue',desc:'Atteins 50 de réputation',prog:()=>[g.rep,50],reward:{rep:5}},
  {id:'r200',icon:'🌞',name:'Mythe vivant',desc:'Atteins 200 de réputation',prog:()=>[g.rep,200],reward:{rep:12}},
  {id:'s4',icon:'🏬',name:'Quatre activités',desc:'Possède 4 secteurs',prog:()=>[nBase(),4],reward:{rep:2}},
  {id:'s7',icon:'🏗️',name:'Sept activités',desc:'Possède 7 secteurs',prog:()=>[nBase(),7],reward:{rep:6}},
  {id:'co5',icon:'🧳',name:'Globe-trotteur',desc:'Implante-toi dans 5 pays',prog:()=>[ctn(),5],reward:{rep:5}},
  {id:'ti50',icon:'🧗',name:'Alpiniste',desc:'Atteins 50 paliers au total',prog:()=>[tsum(),50],reward:{rep:10}},
  {id:'q1',icon:'📌',name:'Première quête',desc:'Récupère 1 quête',prog:()=>[g.questsDone,1],reward:{cash:100}},
  {id:'q50',icon:'📋',name:'Employé du mois',desc:'Récupère 50 quêtes',prog:()=>[g.questsDone,50],reward:{rep:4}},
  {id:'q250',icon:'🗒️',name:'Employé exemplaire',desc:'Récupère 250 quêtes',prog:()=>[g.questsDone,250],reward:{rep:12}},
  {id:'st7',icon:'📆',name:'Une semaine de suite',desc:'Enchaîne 7 jours de quêtes',prog:()=>[g.streak,7],reward:{rep:4}},
  {id:'st100',icon:'🔥',name:'Cent jours de feu',desc:'Enchaîne 100 jours de quêtes',prog:()=>[g.streak,100],reward:{rep:25}},
  {id:'ev50',icon:'📞',name:'Standardiste',desc:'Résous 50 événements',prog:()=>[g.evCount,50],reward:{rep:3}},
  {id:'ev500',icon:'🚨',name:'Maître des imprévus',desc:'Résous 500 événements',prog:()=>[g.evCount,500],reward:{rep:12}},
  {id:'b5',icon:'📉',name:'Apprenti trader',desc:'Passe 5 ordres en bourse',prog:()=>[trd(),5],reward:{cash:100}},
  {id:'b100',icon:'📊',name:'Trader aguerri',desc:'Passe 100 ordres en bourse',prog:()=>[trd(),100],reward:{rep:3}},
  {id:'bp100k',icon:'🐬',name:'Dauphin de la bourse',desc:'Réalise 100 k€ de plus-values',prog:()=>[rlz(),1e5],reward:{rep:3}},
  {id:'pf1m',icon:'🏦',name:'Portefeuille en or',desc:'Détiens 1 M€ d\'actions',prog:()=>[pfv(),1e6],reward:{rep:4}},
  {id:'cr10',icon:'🌩️',name:'Habitué des tempêtes',desc:'Traverse 10 crises',prog:()=>[g.crises,10],reward:{rep:6}},
  {id:'sk20',icon:'🌿',name:'Arbre en croissance',desc:'Monte 20 niveaux de compétences',prog:()=>[tlLevels(),20],reward:{rep:3}},
  {id:'ch10',icon:'🧠',name:'Décideur',desc:'Prends 10 décisions',prog:()=>[g.challenges||0,10],reward:{rep:2}},
  {id:'ch250',icon:'🎓',name:'Maître stratège',desc:'Prends 250 décisions',prog:()=>[g.challenges||0,250],reward:{rep:15}},
  {id:'topsecret',icon:'🕵️',name:'Top secret',secret:true,desc:'Un nouveau monde s\'ouvre à toi : cherche l\'onglet 🪐.',prog:()=>[(spOk())?1:0,1],reward:{rep:5}},
  {id:'pcol1',icon:'👣',name:'Un petit pas…',secret:true,desc:'Poser le pied sur un autre monde.',prog:()=>[g.sectors.includes('lune')?1:0,1],reward:{rep:3}},
  {id:'pcol2',icon:'🔴',name:'Planète rouge',secret:true,desc:'Coloniser Mars.',prog:()=>[g.sectors.includes('mars')?1:0,1],reward:{rep:3}},
  {id:'pcol3',icon:'🌫️',name:'Sous les nuages',secret:true,desc:'Coloniser Vénus.',prog:()=>[g.sectors.includes('venus')?1:0,1],reward:{rep:3}},
  {id:'pcol4',icon:'🧊',name:'Sous la glace',secret:true,desc:'Coloniser Europe.',prog:()=>[g.sectors.includes('europe')?1:0,1],reward:{rep:4}},
  {id:'pcol5',icon:'🟠',name:'Lacs de méthane',secret:true,desc:'Coloniser Titan.',prog:()=>[g.sectors.includes('titan')?1:0,1],reward:{rep:4}},
  {id:'pcol6',icon:'🌌',name:'Au-delà du Soleil',secret:true,desc:'Atteindre une autre étoile.',prog:()=>[g.sectors.includes('proxima')?1:0,1],reward:{rep:10}},
  {id:'psell1',icon:'📦',name:'Premier chargement',secret:true,desc:'Vendre ta première cargaison coloniale.',prog:()=>[g.sells||0,1],reward:{rep:2}},
  {id:'ppeak',icon:'📈',name:'Bon flair',secret:true,desc:'Vendre quand le marché colonial est au plus haut.',prog:()=>[g.plPeak||0,1],reward:{rep:3}},
  {id:'pstorm',icon:'🌪️',name:'Sous la tempête',secret:true,desc:'Traverser 5 incidents sur les colonies.',prog:()=>[g.plEv||0,5],reward:{rep:3}},
  {id:'pmod50',icon:'🔧',name:'Ingénieur colonial',secret:true,desc:'Totaliser 50 niveaux d\'installations sur les colonies.',prog:()=>[PLANETS.reduce((a,p)=>a+(g.pl&&g.pl[p.id]?plMods(p.id):0),0),50],reward:{rep:4}},
  {id:'pspec',icon:'🛠️',name:'Spécialiste',secret:true,desc:'Amener un module spécial au niveau 5.',prog:()=>[Math.max(0,...PLANETS.map(p=>plSp(p.id))),5],reward:{rep:4}},
  {id:'pcon',icon:'🤝',name:'Fournisseur officiel',secret:true,desc:'Livrer 10 contrats sur les colonies.',prog:()=>[g.plCon||0,10],reward:{rep:4}},
  {id:'pall',icon:'🪐',name:'Maître des mondes',secret:true,desc:'Contrôler les six colonies.',prog:()=>[PLANETS.filter(p=>g.sectors.includes(p.id)).length,6],reward:{rep:15}},
  {id:'perf', icon:'🎖️',name:'Perfectionniste',      desc:'Débloque tous les autres succès',prog:()=>[Object.keys(g.ach).length,ACH.length-1],reward:{rep:15}},
];
const rewardTxt=r=>exiled()&&r.rep?'bonus de crédits':r.cash?'+'+fmt(r.cash):r.legacy?'+'+r.legacy+' ✦ héritage':'+'+r.rep+' ⭐';
function toast(a){
  const box=$('toasts'),t=document.createElement('div'); t.className='toast';
  t.innerHTML=`<b>${a.head||'🏆'} ${a.name}</b>${a.desc}${a.reward?' · Récompense '+rewardTxt(a.reward):''}`;
  box.appendChild(t); requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('show')));
  while(box.children.length>2)box.firstChild.remove();
  setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=>t.remove(),450); },3200);
}
const PA_IDS=['topsecret','pcol1','pcol2','pcol3','pcol4','pcol5','pcol6','psell1','ppeak','pstorm','pmod50','pspec','pcon','pall'];
ACH.forEach(a=>{ a.type=PA_IDS.includes(a.id)?'p':a.id==='perf'?'g':'t'; });
function checkAch(){
  ACH.forEach(a=>{
    if(g.ach[a.id])return;
    const [c,t]=a.prog();
    if(c>=t){ g.ach[a.id]=true; if(a.reward.cash)g.cash+=a.reward.cash; if(a.reward.rep){ if(exiled())colBonus(a.reward.rep); else g.rep+=a.reward.rep; } if(a.reward.legacy)g.legacy+=a.reward.legacy; Sound.rank(); toast(a); log('🏆 Succès : '+a.name); }
  });
  $('ach-count').textContent=Object.keys(g.ach).length+' / '+ACH.filter(a=>!a.secret||g.ach[a.id]).length;
  const card=a=>{
    const done=g.ach[a.id],[c,t]=a.prog(),pct=Math.min(100,c/t*100);
    if(a.secret&&!done)return `<div class="ach-card"><div class="t">🔒 ???</div><div class="d">Succès secret</div><div class="r">Récompense : ???</div></div>`;
    return `<div class="ach-card ${done?'done':''}"><div class="t">${a.icon} ${a.name} ${done?'✓':''}</div><div class="d">${a.desc}</div>`+
      (done?'':`<div class="bar"><i style="width:${pct}%"></i></div>`)+`<div class="r">Récompense : ${rewardTxt(a.reward)}</div></div>`;
  };
  $('ach').innerHTML=[['t','🌍 Succès de la Terre'],['p','🪐 Succès des colonies'],['g','🎖️ Succès ultime']].map(([ty,lbl])=>{
    const L=ACH.filter(a=>a.type===ty),vis=L.filter(a=>!a.secret||g.ach[a.id]),dn=L.filter(a=>g.ach[a.id]).length;
    if(ty==='p'&&!(spOk())&&!dn)return '';
    return `<div class="ach-sec">${lbl} <span class="live">${dn} / ${vis.length}${L.length>vis.length?' <small>(+ secrets)</small>':''}</span></div>`+L.map(card).join('');
  }).join('');
  const next=ACH.filter(a=>!g.ach[a.id]&&!a.secret).map(a=>{const [c,t]=a.prog();return {a,c,t,r:c/t};}).sort((x,y)=>y.r-x.r).slice(0,3);
  $('goals').innerHTML=next.map(n=>`<div class="goal"><div class="row"><span>${n.a.icon} ${n.a.desc}</span><span>${n.c>=1000?fmt(n.c).replace(' €',''):Math.floor(n.c)} / ${n.t>=1000?fmt(n.t).replace(' €',''):n.t}</span></div><div class="bar"><i style="width:${Math.min(100,n.r*100)}%"></i></div></div>`).join('')||'<p class="hint">Tous les succès sont débloqués, bravo patron !</p>';
}

// ---- Cycles de marché ----
const CYCLES={
  normal:{icon:'⚖️',label:'Marché stable',  effect:'revenus normaux',                   cps:1,   drift:0,       vol:1,   news:'Le marché se stabilise.'},
  boom:  {icon:'🚀',label:'Boom économique',effect:'revenus +25 %, bourse haussière',   cps:1.25,drift:0.0012,  vol:1.2, news:'Boom économique ! Les affaires décollent.'},
  crise: {icon:'📉',label:'Crise économique',effect:'revenus −30 %, bourse en chute',   cps:0.7, drift:-0.0018, vol:1.8, news:'Crise économique : les marchés s\'effondrent.'},
};
function cycleMult(){
  if(!g.regime||g.regime.type==='normal')return 1;
  if(g.regime.type==='boom')return 1.25+0.05*tl('boom1');
  return 1-0.3*cfx('crisis')*(1-0.1*tl('crisis1'));
}
const legacyMult=()=>1+(0.1+0.01*tl('legacy1'))*g.legacy;
const repMult=()=>1+g.rep*(0.01+0.002*tl('rep1'));
function drawCycle(){
  const c=CYCLES[g.regime.type],s=Math.max(0,Math.round((g.regime.until-Date.now())/1000)),el=$('cycle');
  el.className='cycle '+g.regime.type;
  const pct=Math.round(Math.abs(cycleMult()-1)*100),eff=g.regime.type==='boom'?`revenus +${pct} %, bourse haussière`:g.regime.type==='crise'?`revenus −${pct} %, bourse en chute`:c.effect;
  el.innerHTML=`${c.icon} <b>${c.label}</b> · ${eff}${g.regime.type==='normal'?'':' · encore '+s+' s'}`;
}
function tickRegime(){
  if(exiled())return;
  const now=Date.now();
  if(!g.regime){ g.regime={type:'normal',until:now+(60+Math.random()*60)*1000}; }
  else if(now>=g.regime.until){
    const prev=g.regime.type; if(prev==='crise')g.crises++;
    let type='normal',dur=90+Math.random()*60;
    if(prev==='normal'){ type=Math.random()<0.5?'boom':'crise'; dur=60+Math.random()*40; }
    g.regime={type,until:now+dur*1000};
    log(CYCLES[type].icon+' '+CYCLES[type].news); if(type!=='normal')Sound.event();
  }
  drawCycle();
}

// ---- Titres ----
const TITLES=[
  {id:'jeune',  name:'Jeune entrepreneur',   desc:'Titre de départ',                 ok:()=>true},
  {id:'gest',   name:'Gestionnaire',         desc:'Débloque 5 succès',               ok:()=>Object.keys(g.ach).length>=5},
  {id:'chef',   name:'Chef d\'entreprise',   desc:'Gagne 10 000 € au total',         ok:()=>g.lifetime>=1e4},
  {id:'invest', name:'Investisseur avisé',   desc:'Succès « Portefeuille garni »',   ok:()=>!!g.ach.b10k},
  {id:'requin', name:'Requin de la bourse',  desc:'Succès « Requin de la bourse »',  ok:()=>!!g.ach.bp},
  {id:'annee',  name:'Patron de l\'année',   desc:'10 de réputation et 3 secteurs',  ok:()=>g.rep>=10&&nBase()>=3},
  {id:'magnat', name:'Magnat',               desc:'Gagne 10 M€ au total',            ok:()=>g.lifetime>=1e7},
  {id:'crise',  name:'Roi de la crise',      desc:'Traverse 3 crises économiques',   ok:()=>g.crises>=3},
  {id:'monde',  name:'Citoyen du monde',     desc:'Implante-toi dans les 8 pays',    ok:()=>g.countries.length>=8},
  {id:'titan',  name:'Titan',                desc:'Gagne 1 Bn€ au total',            ok:()=>g.lifetime>=1e12},
  {id:'chance', name:'Chasseur de contrats', desc:'Attrape 50 contrats en or',       ok:()=>g.goldens>=50},
  {id:'secret',name:'Top secret',secret:true,desc:'Tu as percé le secret des étoiles',ok:()=>spOk()},
  {id:'pexp',name:'Explorateur',secret:true,desc:'Tu as quitté la Terre',ok:()=>g.sectors.includes('lune')},
  {id:'pcol',name:'Colonisateur',secret:true,desc:'Trois mondes sous ta bannière',ok:()=>PLANETS.filter(p=>g.sectors.includes(p.id)).length>=3},
  {id:'pmaster',name:'Maître des mondes',secret:true,desc:'Les six colonies sont à toi',ok:()=>PLANETS.filter(p=>g.sectors.includes(p.id)).length>=6},
  {id:'stag',  name:'Stagiaire promu',      desc:'Recrute 10 équipes',              ok:()=>g.teamsBought>=10},
  {id:'rh',     name:'Directeur des RH',     desc:'Recrute 250 équipes',             ok:()=>g.teamsBought>=250},
  {id:'recr',   name:'Bâtisseur d\'équipes', desc:'Recrute 1 500 équipes',           ok:()=>g.teamsBought>=1500},
  {id:'clic',   name:'Main de fer',          desc:'Fais 1 000 actions',              ok:()=>g.clicks>=1000},
  {id:'clic2',  name:'Bourreau de travail',  desc:'Fais 10 000 actions',             ok:()=>g.clicks>=1e4},
  {id:'mill',   name:'Millionnaire',         desc:'Gagne 1 M€ au total',             ok:()=>g.lifetime>=1e6},
  {id:'mrd',    name:'Milliardaire',         desc:'Gagne 1 Md€ au total',            ok:()=>g.lifetime>=1e9},
  {id:'bn',     name:'Empereur des affaires',desc:'Gagne 1 000 Bn€ au total',        ok:()=>g.lifetime>=1e15},
  {id:'dieu',   name:'Maître de l\'économie',desc:'Gagne 1 Qi€ au total',            ok:()=>g.lifetime>=1e18},
  {id:'multi',  name:'Entrepreneur en série',desc:'Possède 3 secteurs',              ok:()=>nBase()>=3},
  {id:'holdi',  name:'Patron de groupe',     desc:'Possède 6 secteurs',              ok:()=>nBase()>=6},
  {id:'tout',   name:'Empire total',         desc:'Possède les 10 secteurs',         ok:()=>nBase()>=BASE.length},
  {id:'expat',  name:'Expatrié',             desc:'Implante-toi dans 3 pays',        ok:()=>g.countries.length>=3},
  {id:'rep25',  name:'Figure respectée',     desc:'Atteins 25 de réputation',        ok:()=>g.rep>=25},
  {id:'rep75',  name:'Icône du business',    desc:'Atteins 75 de réputation',        ok:()=>g.rep>=75},
  {id:'rep150', name:'Légende vivante',      desc:'Atteins 150 de réputation',       ok:()=>g.rep>=150},
  {id:'trader', name:'Trader du dimanche',   desc:'Passe 25 ordres de bourse',       ok:()=>g.trades>=25},
  {id:'wolf',   name:'Loup de Wall Street',  desc:'Passe 250 ordres de bourse',      ok:()=>g.trades>=250},
  {id:'plus',   name:'Faiseur de plus-values',desc:'Réalise 1 M€ de plus-values',    ok:()=>g.realized>=1e6},
  {id:'surv',   name:'Survivant des krachs', desc:'Traverse 1 crise économique',     ok:()=>g.crises>=1},
  {id:'phenix', name:'Phénix',               desc:'Traverse 6 crises économiques',   ok:()=>g.crises>=6},
  {id:'or',     name:'Chercheur d\'or',      desc:'Attrape 200 contrats en or',      ok:()=>g.goldens>=200},
  {id:'quete',  name:'Employé modèle',       desc:'Termine 25 quêtes',               ok:()=>g.questsDone>=25},
  {id:'quete2', name:'Pilier maison',        desc:'Termine 150 quêtes',            ok:()=>g.questsDone>=150},
  {id:'decid',  name:'Décideur',             desc:'Prends 10 décisions de direction',ok:()=>(g.challenges||0)>=10},
  {id:'ev',     name:'Gestionnaire de crise',desc:'Résous 25 événements',            ok:()=>g.evCount>=25},
  {id:'succ',   name:'Collectionneur',       desc:'Débloque 25 succès',              ok:()=>Object.keys(g.ach).length>=25},
  {id:'succ2',  name:'Complétiste',          desc:'Débloque 60 succès',              ok:()=>Object.keys(g.ach).length>=60},
  {id:'arbre',  name:'Stratège accompli',    desc:'Dépense 30 points de compétences',ok:()=>tlSpent()>=30},
  {id:'veil',   name:'Insomniaque',          desc:'Joue 10 heures',                  ok:()=>g.played>=36000},
  {id:'vet',    name:'Vétéran',              desc:'Joue 50 heures',                  ok:()=>g.played>=180000},
];
const titleName=()=>(TITLES.find(t=>t.id===g.title)||TITLES[0]).name;
let titlesKey='';
function checkTitles(){
  TITLES.forEach(t=>{ if(!g.titles[t.id]&&t.ok()){ g.titles[t.id]=true; if(t.id!=='jeune'){ Sound.rank(); toast({head:'✦ Nouveau titre',name:t.name,desc:t.desc}); log('✦ Titre débloqué : '+t.name); } } });
  const key=g.title+Object.keys(g.titles).join();
  if(key===titlesKey)return; titlesKey=key;
  $('titles').innerHTML=TITLES.map(t=>g.titles[t.id]?`<button data-ti="${t.id}" class="${g.title===t.id?'on':''}" title="${t.desc}">${t.name}</button>`:`<button disabled title="${t.secret?'Titre secret':t.desc}">🔒 ${t.secret?'???':t.desc}</button>`).join('');
  applyNames();
}

// ---- Confirmation (les confirm() du navigateur sont bloqués) ----
let cfCb=null;
function askConfirm(title,text,ok,cb){ $('cf-title').textContent=title; $('cf-text').textContent=text; $('cf-ok').textContent=ok; cfCb=cb; $('confirm').classList.remove('hidden'); }

// ---- Prestige ----
const prestigeGain=()=>g.total>=1e6?Math.floor(Math.sqrt(g.total/5e5)*(1+0.5*g.shares)):0;
function updatePrestige(){
  $('pr-pts').textContent=g.legacy; $('pr-bonus').textContent='+'+g.legacy*10+' %'; $('pr-gain').textContent='+'+prestigeGain();
  const b=$('prestige-btn'); b.disabled=prestigeGain()<1;
  b.textContent=prestigeGain()<1?'Il faut gagner 1 M€ sur cette partie ('+fmt(g.total)+' / 1.00 M €)':'Revendre l\'entreprise';
}
function onPrestige(){
  const n=prestigeGain(); if(n<1)return;
  askConfirm('Revendre l\'entreprise ?',`Tu gagnes ${n} point(s) d'héritage (+${n*10} % de revenus à vie). Entreprise, filiales, paliers, pays, équipes et trésorerie repartent à zéro. Bourse, talents, succès et titres sont conservés.`,'Revendre',()=>{
    g.legacy+=n; g.prestiges++; resetRun(); startIntro(true);
  });
}

// ---- Classement partagé ----
const APP_VERSION='1.6.4'; // à augmenter à chaque mise à jour
const LB={db:null,id:null,last:'',busy:false,timer:null};
// Adresse du mini-serveur Google Apps Script (voir backend/Code.gs). Vide = pas de classement hors claude.ai.
const BACKEND_URL='https://script.google.com/macros/s/AKfycbwEmgyun-MOF4TbfD2kkmxyeWK536rM7XYvLQZOKXUp9ngbBhrRU6YeHg0e8XWknXzkDA/exec';
function httpDb(url,pid){
  let pollFn=null;
  const post=body=>fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
  return {
    drop:()=>post({action:'delete',id:pid}),
    doc:path=>({set:async d=>{
      const col=path.split('/')[0];
      if(col==='feedback'){ const m=(d.msgs||[])[(d.msgs||[]).length-1]||{}; await post({action:'avis',id:pid,name:d.name,text:m.t,info:m.info}); }
      else { await post({action:'score',board:d.board,id:pid,name:d.name,best:d.best,title:d.title,sus:d.sus,st:d.st}); setTimeout(()=>pollFn&&pollFn(),1500); }
    }}),
    collection:c=>({
      orderBy:()=>({limit:()=>({onSnapshot:(ok,err)=>{
        const poll=async()=>{ try{ const r=await fetch(url,{redirect:'follow'}),j=await r.json(); if(!j.ok)throw 0; LB.remote={}; j.list.forEach(v=>{LB.remote[v.id]=Number(v.best)||0;}); LB.v2=j.v>=2; if(Array.isArray(j.listP))renderBoardP(j.listP); else if($('lbp-status'))$('lbp-status').textContent='Le classement des colonies arrive bientôt.'; try{ checkAnnounce(j.announce); }catch(x){} ok({empty:!j.list.length,docs:j.list.map(v=>({id:v.id,data:()=>v}))}); }catch(e){ err&&err(e); } };
        pollFn=poll; poll(); setInterval(poll,30000);
      }})}),
      get:async()=>{ throw new Error('indisponible'); }
    })
  };
}
let lbMetric='best';
const LBM={best:{f:v=>fmt(Number(v.best)||0),n:v=>Number(v.best)||0,x:v=>v.st?'⭐ '+(Number(v.st.rep)||0):''},
  cps:{f:v=>fmt(Number(v.st&&v.st.cps)||0)+' /s',n:v=>Number(v.st&&v.st.cps)||0,x:v=>'💎 '+fmt(Number(v.best)||0)},
  pl:{f:v=>{ const s=Math.floor(Number(v.st&&v.st.pl)||0),m=Math.floor(s/60); return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'); },n:v=>Number(v.st&&v.st.pl)||0,x:v=>'💎 '+fmt(Number(v.best)||0)},
  ach:{f:v=>(Number(v.st&&v.st.ach)||0)+' / '+ACH.length,n:v=>Number(v.st&&v.st.ach)||0,x:v=>'💎 '+fmt(Number(v.best)||0)}};
function renderBoard(snap){ if(snap)LB.docs=snap.docs; snap=snap||{docs:LB.docs||[],empty:!(LB.docs&&LB.docs.length)};
  clearTimeout(LB.timer);
  const box=$('lb'); box.textContent='';
  $('lb-status').textContent=snap.empty?'Aucun joueur pour le moment : sois le premier !':'';
  const M=LBM[lbMetric]||LBM.best;
  const rows=snap.docs.map(d=>({id:d.id,v:d.data()||{}})).sort((a,b)=>M.n(b.v)-M.n(a.v)).slice(0,30);
  rows.forEach(({id,v},i)=>{
    const row=document.createElement('div'); row.className='lb-row'+(id===LB.id?' me':'');
    [['rk',(['🥇','🥈','🥉'][i]||'#'+(i+1))],['nm',String(v.name||'Anonyme').slice(0,60)],['tt',String(v.title||'')],['fo',M.f(v)],['hr',M.x(v)]].forEach(([c,t])=>{
      const s=document.createElement('span'); s.className=c; s.textContent=t; row.appendChild(s); });
    row.title='Voir les statistiques'; row.style.cursor='pointer'; row.onclick=()=>showProfile(v,id===LB.id); box.appendChild(row);
  });
}
const plScore=()=>Math.round(PLANETS.reduce((a,p)=>a+((g.curTot||{})[p.id]||0)/PSC[p.id],0));
const ptsFmt=n=>fmt(n).replace(' €','')+' pts';
// Classement des colonies : « Général » (points) ou un monde en particulier (argent gagné / temps joué sur ce monde)
let lbPl='all',lbPm='money';
const ownsPl=id=>g.sectors.includes(id)||(g.colSec||[]).includes(id);
const hm=s=>{ const m=Math.floor((Number(s)||0)/60); return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'); };
function plStats(){ const o={}; PLANETS.forEach(p=>{ const s=g.pl&&g.pl[p.id]; if(s&&ownsPl(p.id))o[p.id]=[Math.round((g.curTot||{})[p.id]||0),Math.round(s.t||0)]; }); return o; }
function renderBoardP(list){
  if(list)LB.listP=list; list=LB.listP||[];
  const box=$('lbp'); if(!box)return; box.textContent='';
  const chips=$('lbp-pl'),pm=$('lbp-pm');
  if(lbPl!=='all'&&!ownsPl(lbPl))lbPl='all';
  const html=[['all','🏆 Général']].concat(PLANETS.filter(p=>ownsPl(p.id)).map(p=>[p.id,p.icon+' '+p.name.split(' · ')[0]])).map(([id,l])=>`<button type="button" data-lbp="${id}" class="${lbPl===id?'on':''}">${l}</button>`).join('');
  if(chips&&chips.dataset.k!==html){ chips.dataset.k=html; chips.innerHTML=html; chips.querySelectorAll('[data-lbp]').forEach(b=>b.onclick=()=>{ lbPl=b.dataset.lbp; renderBoardP(); }); }
  if(pm){ pm.classList.toggle('hidden',lbPl==='all'); pm.querySelectorAll('[data-lbpm]').forEach(b=>{ b.classList.toggle('on',b.dataset.lbpm===lbPm); b.onclick=()=>{ lbPm=b.dataset.lbpm; renderBoardP(); }; }); }
  const one=lbPl!=='all',get=v=>v.st&&v.st.p&&Array.isArray(v.st.p[lbPl])?v.st.p[lbPl]:null,k=lbPm==='money'?0:1;
  const rows=one?list.filter(get).sort((a,b)=>(Number(get(b)[k])||0)-(Number(get(a)[k])||0)):list;
  $('lbp-status').textContent=rows.length?'':one?'Personne n\'est encore classé sur ce monde.':'Aucune colonie classée pour le moment : pars à la conquête !';
  rows.forEach((v,i)=>{ const row=document.createElement('div'); row.className='lb-row'+(v.id===LB.id?' me':'');
    let main,side; if(one){ const d=get(v),money='💰 '+fmtS(lbPl,Number(d[0])||0),time='⏱️ '+hm(d[1]); main=k?time:money; side=k?money:time; } else { main=ptsFmt(Number(v.best)||0); side=v.st?'🪐 '+(Number(v.st.nc)||0)+'/6':''; }
    [['rk',(['🥇','🥈','🥉'][i]||'#'+(i+1))],['nm',String(v.name||'Anonyme').slice(0,60)],['tt',String(v.title||'')],['fo',main],['hr',side]].forEach(([c,t])=>{ const e=document.createElement('span'); e.className=c; e.textContent=t; row.appendChild(e); });
    box.appendChild(row); });
}
let lbView='f';
function setLbView(v){ lbView=v; if(v==='p')renderBoardP(); $('lb-f').classList.toggle('hidden',v!=='f'); $('lb-p').classList.toggle('hidden',v!=='p'); $('lb-hint').classList.toggle('hidden',v!=='f'); document.querySelectorAll('[data-lbv]').forEach(b=>b.classList.toggle('on',b.dataset.lbv===v)); }
function updateLbTabs(){ const un=spOk(),b=document.querySelector('[data-lbv="p"]'); if(b){ setTx(b,un?'🪐 Colonies':'🔒 ???'); b.disabled=!un; if(!un&&lbView==='p')setLbView('f'); } }
async function pushBoardP(){
  if(!LB.db||!LB.v2||!g.company||!exiled()||LB.busyP)return;
  const st={nc:PLANETS.filter(p=>g.sectors.includes(p.id)).length,rep:g.rep,pl:Math.round(g.played),ach:Object.keys(g.ach).length,p:plStats()},doc={board:'pl',name:g.company+' · '+g.boss,best:plScore(),title:titleName(),st},key=JSON.stringify(doc);
  if(key===LB.lastP)return; LB.busyP=true;
  try{ await LB.db.doc('leaderboard/'+LB.id).set(doc); LB.lastP=key; }catch(e){}
  LB.busyP=false;
}
const T_play=()=>{ const m=Math.floor(g.played/60); return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min'; };
function showProfile(v,me){
  const n=x=>fmt(Number(x)||0), cnt=x=>Math.floor(Number(x)||0).toLocaleString('fr-FR'), st=v.st, box=$('prof-body'); box.textContent='';
  $('prof-name').textContent=String(v.name||'Anonyme').slice(0,60)+(me?' (toi)':'');
  $('prof-title').textContent=v.title?'✦ '+String(v.title).slice(0,40)+' ✦':'';
  if(!st){ box.textContent='Ce joueur n\'a pas encore partagé ses statistiques (ancienne version du jeu).'; }
  else{
    const secs=(Array.isArray(st.sec)?st.sec:[]).map(sector).filter(Boolean).map(x=>x.icon+' '+x.name).join(', ')||'—';
    const cos=(Array.isArray(st.co)?st.co:[]).map(id=>COUNTRIES.find(c=>c.id===id)).filter(Boolean).map(c=>c.flag).join(' ')||'—';
    const T=s=>{ s=Math.floor(Number(s)||0); return Math.floor(s/3600)+' h '+String(Math.floor(s%3600/60)).padStart(2,'0')+' min'; };
    [['💎','Record de fortune',n(v.best)],['💶','Argent gagné au total',n(st.life)],['📈','Revenu / seconde',n(st.cps)],['⭐','Réputation',cnt(st.rep)],
     ['⏱️','Temps de jeu',T(st.pl)],['👥','Équipes possédées',cnt(st.own)],['🏆','Succès débloqués',cnt(st.ach)+' / '+ACH.length],['🎖️','Titres',cnt(st.tt)],
     ['🖱️','Actions effectuées',cnt(st.cl)],['📊','Ordres de bourse',cnt(st.tr)],['💰','Plus-values réalisées',fmtSigned(Number(st.rz)||0)],['📋','Décisions prises',cnt(st.dc)],['🌈','Contrats en or',cnt(st.gd)],['📉','Crises traversées',cnt(st.cr)]]
    .forEach(([i,l,val])=>{ const d=document.createElement('div'); d.className='stat'; const a=document.createElement('span'); a.textContent=i+' '+l; const b=document.createElement('b'); b.textContent=val; d.append(a,b); box.appendChild(d); });
    [['🏢 Secteurs',secs],['🌍 Pays',cos]].forEach(([l,val])=>{ const d=document.createElement('div'); d.className='stat wide2'; const a=document.createElement('span'); a.textContent=l; const b=document.createElement('b'); b.textContent=val; d.append(a,b); box.appendChild(d); });
  }
  $('prof').classList.remove('hidden');
}
async function loadInbox(){
  const box=$('inbox'); if(!box||!LB.db)return;
  try{
    const snap=await LB.db.collection('feedback').get(); const sec=$('inbox-sec'); box.textContent='';
    const rows=[]; snap.docs.forEach(d=>{ const v=d.data()||{}; (Array.isArray(v.msgs)?v.msgs:[]).forEach(m=>rows.push({n:String(v.name||'Anonyme').slice(0,60),m})); });
    rows.sort((a,b)=>String(b.m.ts).localeCompare(String(a.m.ts)));
    sec.classList.remove('hidden'); $('inbox-n').textContent=rows.length;
    if(!rows.length){ box.textContent='Aucun avis pour le moment.'; return; }
    rows.forEach(r=>{ const d=document.createElement('div'); d.className='inbox-msg'; const h=document.createElement('b'); h.textContent=r.n+' · '+String(r.m.ts||''); const p=document.createElement('p'); p.textContent=String(r.m.t||''); const i=document.createElement('small'); i.textContent=String(r.m.info||''); d.append(h,p,i); box.appendChild(d); });
  }catch(e){ /* pas propriétaire : section cachée */ }
}
async function pushBoard(){
  if(!LB.db||!g.company||LB.busy)return;
  const st={dc:g.challenges||0,sec:g.sectors.slice(),co:g.countries.slice(),pl:Math.round(g.played),rep:g.rep,ach:Object.keys(g.ach).length,cl:g.clicks,tr:g.trades,rz:Math.round(g.realized),cps:Math.round(exiled()?((g.earth&&g.earth.rate)||0):g.cps()),gd:g.goldens,cr:g.crises,life:Math.round(g.lifetime),own:owned_n(),tt:Object.keys(g.titles).length};
  const doc={name:g.company+' · '+g.boss,best:Math.round(g.best),legacy:0,title:titleName(),sus:susScore(),st},key=JSON.stringify(doc);
  if(key===LB.last)return;
  if(LB.remote&&(LB.remote[LB.id]||0)>doc.best)return; // un autre appareil a déjà un meilleur score
  LB.busy=true;
  try{ await LB.db.doc('leaderboard/'+LB.id).set(doc); LB.last=key; }
  catch(e){ $('lb-status').textContent='Accès en lecture seule : demande une invitation Contributeur pour apparaître dans le classement.'; }
  LB.busy=false;
}
function startHttpBoard(){
  const st=$('lb-status');
  if(!g.pid){ g.pid=localStorage.getItem(SAVE_KEY+'-pid')||('p'+Math.random().toString(36).slice(2,12)+Date.now().toString(36)); }
  save(); LB.db=httpDb(BACKEND_URL,g.pid); LB.id=g.pid;
  LB.timer=setTimeout(()=>{ st.textContent='Le classement met du temps à répondre…'; },10000);
  LB.db.collection('leaderboard').orderBy('best').limit(30).onSnapshot(renderBoard,()=>{ clearTimeout(LB.timer); st.textContent='Classement momentanément injoignable.'; });
  pushBoard(); setInterval(pushBoard,20000); setInterval(pushBoardP,20000);
}
async function initBoard(){
  const st=$('lb-status'), hasClaude=typeof claude!=='undefined'&&!!claude.use;
  // Classement commun (Google Sheets) : même liste sur le lien public et sur claude.ai
  if(BACKEND_URL){
    try{ const r=await Promise.race([fetch(BACKEND_URL,{redirect:'follow'}),new Promise((_,rej)=>setTimeout(()=>rej(0),7000))]); const j=await r.json(); if(j&&j.ok){ startHttpBoard(); return; } }catch(e){}
  }
  if(!hasClaude){ st.textContent=BACKEND_URL?'Classement momentanément injoignable.':'Le classement n\'est pas disponible dans cette version du jeu.'; return; }
  LB.timer=setTimeout(()=>{ st.textContent='Le classement met du temps à répondre…'; },10000);
  try{
    const db=await claude.use('db'),user=await claude.use('user'),id=user&&await user.id();
    if(!db||!id){ clearTimeout(LB.timer); st.textContent='Classement indisponible : connecte-toi à claude.ai pour participer.'; return; }
    LB.db=db; LB.id=id;
    db.collection('leaderboard').orderBy('best','desc').limit(30).onSnapshot(renderBoard,()=>{ clearTimeout(LB.timer); st.textContent='Classement momentanément injoignable.'; });
    pushBoard(); setInterval(pushBoard,20000);
  }catch(e){ clearTimeout(LB.timer); st.textContent='Classement indisponible.'; }
}

// ---- Talents (dépensent les points d'héritage) ----
const TALENTS=[
  {br:'💼 Productivité',items:[
    {id:'prod1',   icon:'📊',name:'Rigueur',                 desc:'+5 % de revenus automatiques par niveau',        max:10,c0:1,c1:1},
    {id:'click1',  icon:'🖱️',name:'Main de fer',             desc:'+10 % de gains par clic par niveau',             max:10,c0:1,c1:1},
    {id:'cost1',   icon:'🤝',name:'Négociation fournisseurs',desc:'−2 % sur le prix des équipes par niveau',        max:10,c0:1,c1:1},
    {id:'synergy1',icon:'🔗',name:'Synergies',               desc:'+1 % de revenus par secteur possédé, par niveau',max:5, c0:3,c1:3}]},
  {br:'📈 Finance',items:[
    {id:'fee1',    icon:'🧾',name:'Courtier privé',          desc:'−10 % de frais de courtage par niveau',          max:3, c0:2,c1:2},
    {id:'mkt1',    icon:'🔮',name:'Flair',                   desc:'Les cours évoluent légèrement en ta faveur',     max:5, c0:3,c1:2},
    {id:'crisis1', icon:'🪂',name:'Parachute doré',          desc:'−10 % de pertes pendant les crises par niveau',  max:5, c0:2,c1:2},
    {id:'boom1',   icon:'🏄',name:'Surfeur de boom',         desc:'+5 % de revenus pendant les booms par niveau',   max:5, c0:2,c1:2}]},
  {br:'🌍 Expansion',items:[
    {id:'sec1',    icon:'🏢',name:'Rachats facilités',       desc:'−5 % sur le prix des filiales par niveau',       max:10,c0:2,c1:2},
    {id:'ctry1',   icon:'🛂',name:'Diplomatie',              desc:'−5 % sur le prix des implantations par niveau',  max:10,c0:2,c1:2},
    {id:'tier1',   icon:'🛠️',name:'Ingénierie',              desc:'−3 % sur le prix des paliers par niveau',        max:10,c0:2,c1:1},
    {id:'rep1',    icon:'🌟',name:'Charisme',                desc:'Chaque ⭐ rapporte +0,2 % de plus par niveau',   max:5, c0:3,c1:3}]},
  {br:'🎮 Gestion & défis',items:[
    {id:'off1',    icon:'⏳',name:'Direction déléguée',      desc:'Gains hors-ligne : +10 points de rendement par niveau (45 min max)',    max:5, c0:2,c1:2},
    {id:'quest1',  icon:'📅',name:'Planning optimisé',       desc:'+20 % de récompenses de quêtes par niveau',      max:5, c0:2,c1:2},
    {id:'chal1',   icon:'📋',name:'Sens des affaires',         desc:'+15 % de durée sur les effets positifs des décisions par niveau',   max:5, c0:2,c1:2},
    {id:'gold1',   icon:'💼',name:'Flair commercial',        desc:'Contrats en or +10 % plus fréquents par niveau', max:5, c0:2,c1:2},
    {id:'lev1',    icon:'🛟',name:'Assurance levier',        desc:'Récupère 10 % de ta mise si tu es liquidé, par niveau',max:5,c0:2,c1:2}]},
];
const TL_ALL=TALENTS.flatMap(b=>b.items);
const tlRaw=id=>(g.talents&&g.talents[id])||0;
const tl=id=>exiled()?0:tlRaw(id); // en exil, les compétences de la Terre sont oubliées
const tlBranch=t=>TALENTS.find(b=>b.items.some(x=>x.id===t.id));
const branchLevels=t=>tlBranch(t).items.reduce((n,x)=>n+tlRaw(x.id),0);
// le prix monte avec le niveau de la compétence ET avec le nombre de niveaux déjà achetés dans la même section
const tlCost=t=>Math.ceil((t.c0+t.c1*tlRaw(t.id))*(1+0.1*branchLevels(t)));
const tlSpent=()=>{ if(g.tlPaid==null)g.tlPaid=TL_ALL.reduce((s,t)=>{let x=0;for(let i=0;i<tlRaw(t.id);i++)x+=t.c0+t.c1*i;return s+x;},0); return g.tlPaid; };
const tlFree=()=>Math.max(0,(g.repMax||0)-tlSpent());
const tlLevels=()=>TL_ALL.reduce((s,t)=>s+tlRaw(t.id),0)+(typeof PT_ALL!=='undefined'?PT_ALL.reduce((a,t)=>a+pt(t.id),0):0);
const tlMax=()=>TL_ALL.reduce((s,t)=>s+t.max,0);
const startBonus=()=>tlRaw('start1')?10000*(Math.pow(3,tlRaw('start1'))-1)/2:0;
function renderTalents(){
  { const h=document.querySelector('[data-tab="talents"] .hint'),t=document.querySelector('[data-tab="talents"] h2'); if(h)h.textContent=exiled()?'Sur les colonies, les compétences de la Terre sont oubliées : voici l\'arbre colonial. Chaque ⭐ gagné (quêtes, colonies, succès) est un point à dépenser.':'Chaque ⭐ de réputation gagnée est un point à dépenser dans des bonus permanents. Le coût augmente à chaque niveau, et avec le nombre de niveaux déjà pris dans la même section.'; if(t&&t.firstChild&&t.firstChild.nodeType===3)t.firstChild.textContent=exiled()?'Compétences coloniales ':'Arbre de compétences '; }
  if(exiled()){
    $('tl-pts').textContent=ptFree()+' ⭐ à dépenser';
    $('talents').innerHTML=PTALENTS.map(b=>`<div><div class="sec-h">${b.br}</div>`+b.items.map(t=>{
      const l=pt(t.id),maxed=l>=t.max;
      return `<div class="tl-item ${maxed?'max':''}" data-tl="${t.id}"><div class="info"><div class="name">${t.icon} ${t.name} <span class="owned">${l}/${t.max}</span></div><div class="desc">${t.desc}</div></div>`+
        (maxed?'<span class="hint">MAX</span>':`<button ${ptFree()>=ptCost(t)?'':'disabled'}>${ptCost(t)} ⭐</button>`)+`</div>`;
    }).join('')+`</div>`).join('');
    return;
  }
  $('tl-pts').textContent=tlFree()+' ⭐ à dépenser';
  $('talents').innerHTML=TALENTS.map(b=>`<div><div class="sec-h">${b.br}</div>`+b.items.map(t=>{
    const l=tlRaw(t.id),maxed=l>=t.max;
    return `<div class="tl-item ${maxed?'max':''}" data-tl="${t.id}"><div class="info"><div class="name">${t.icon} ${t.name} <span class="owned">${l}/${t.max}</span></div><div class="desc">${t.desc}</div></div>`+
      (maxed?'<span class="hint">MAX</span>':`<button ${tlFree()>=tlCost(t)?'':'disabled'}>${tlCost(t)} ⭐</button>`)+`</div>`;
  }).join('')+`</div>`).join('');
}
function buyTalent(id){
  if(exiled()){ const t=PT_ALL.find(x=>x.id===id); if(!t||pt(id)>=t.max||ptFree()<ptCost(t))return; const c=ptCost(t); g.ptlPaid=(g.ptlPaid||0)+c; g.ptal=g.ptal||{}; g.ptal[id]=pt(id)+1; Sound.buy(); log(`🌳 Compétence coloniale : ${t.name} niveau ${pt(id)}`); renderTalents(); render(); return; }
  const t=TL_ALL.find(x=>x.id===id); if(!t||tl(id)>=t.max||tlFree()<tlCost(t))return;
  const c=tlCost(t); tlSpent(); g.tlPaid+=c; g.talents[id]=tl(id)+1; Sound.buy(); log(`🌳 Talent : ${t.name} niveau ${tl(id)}`); renderTalents(); render();
}


// ---- Compétences coloniales (remplacent celles de la Terre une fois parti) ----
const PTALENTS=[
  {br:'⛏️ Logistique',items:[
    {id:'pext',icon:'⛏️',name:'Forages optimisés',desc:'+6 % d\'extraction par niveau',max:10,c0:1,c1:1},
    {id:'pgen',icon:'🔋',name:'Rendement énergétique',desc:'+5 % d\'énergie produite par niveau',max:10,c0:1,c1:1},
    {id:'pref',icon:'🏭',name:'Raffinage avancé',desc:'+5 % de vitesse de raffinage par niveau',max:8,c0:1,c1:1},
    {id:'psto',icon:'📦',name:'Entrepôts renforcés',desc:'+8 % de capacité de stockage par niveau',max:8,c0:1,c1:1}]},
  {br:'💹 Commerce',items:[
    {id:'pprc',icon:'💰',name:'Négociateur',desc:'+3 % sur les prix de vente par niveau',max:10,c0:1,c1:1},
    {id:'pdep',icon:'🤝',name:'Carnet de clients',desc:'Marché 8 % plus profond par niveau',max:8,c0:1,c1:1},
    {id:'pcon',icon:'📜',name:'Réseau de contrats',desc:'+10 % de récompense sur les contrats par niveau',max:8,c0:1,c1:2},
    {id:'pcfq',icon:'📬',name:'Offres fréquentes',desc:'Les contrats arrivent 8 % plus vite par niveau',max:5,c0:2,c1:2}]},
  {br:'🛡️ Résilience',items:[
    {id:'pevd',icon:'🧯',name:'Prévention des risques',desc:'Incidents 8 % plus courts par niveau',max:5,c0:2,c1:2},
    {id:'pcare',icon:'🚑',name:'Équipes d\'urgence',desc:'Intervention d\'urgence 10 % moins chère par niveau',max:5,c0:2,c1:2},
    {id:'pluck',icon:'🍀',name:'Prospection chanceuse',desc:'Bonnes surprises 6 % plus fréquentes par niveau',max:5,c0:2,c1:2},
    {id:'poff',icon:'⏳',name:'Gestion à distance',desc:'Production hors-ligne : +10 points de rendement par niveau (45 min max)',max:5,c0:2,c1:2}]},
  {br:'🚀 Expansion',items:[
    {id:'pcost',icon:'🧰',name:'Fournisseurs locaux',desc:'Installations 2 % moins chères par niveau',max:10,c0:1,c1:1},
    {id:'pspc',icon:'🛠️',name:'Ingénierie spéciale',desc:'Module spécial 5 % moins cher par niveau',max:5,c0:2,c1:2},
    {id:'pstart',icon:'💼',name:'Capital de départ',desc:'+50 % de capital de départ sur les prochaines colonies par niveau',max:5,c0:2,c1:2}]},
];
const PT_ALL=PTALENTS.flatMap(b=>b.items);
const pt=id=>0; // plus de compétences en colonie (le système est retiré)
const ptBr=t=>PTALENTS.find(b=>b.items.some(x=>x.id===t.id));
const ptCost=t=>Math.ceil((t.c0+t.c1*pt(t.id))*(1+0.1*ptBr(t).items.reduce((n,x)=>n+pt(x.id),0)));
const ptFree=()=>Math.max(0,(g.repMax||0)-(g.ptlPaid||0));

// ---- Pays (implantations) ----
const COUNTRIES=[
  {id:'fr',flag:'🇫🇷',name:'France',             desc:'Clics +50 %',                  fx:{click:1.5}},
  {id:'de',flag:'🇩🇪',name:'Allemagne',          desc:'Équipes −10 % de coût',        fx:{teamCost:0.9}},
  {id:'us',flag:'🇺🇸',name:'États-Unis',         desc:'Revenus automatiques +12 %',   fx:{cps:1.12}},
  {id:'ch',flag:'🇨🇭',name:'Suisse',             desc:'Zéro frais de courtage',       fx:{fee:0}},
  {id:'jp',flag:'🇯🇵',name:'Japon',              desc:'Améliorations et paliers −15 %',fx:{upCost:0.85}},
  {id:'ae',flag:'🇦🇪',name:'Émirats arabes unis',desc:'Filiales −20 % de prix',       fx:{secPrice:0.8}},
  {id:'br',flag:'🇧🇷',name:'Brésil',             desc:'Gains hors-ligne ×2',          fx:{offline:2}},
  {id:'in',flag:'🇮🇳',name:'Inde',               desc:'Crises 2 fois moins dures',    fx:{crisis:0.5}},
];
const CPRICES=[0,2e5,5e6,2e8,1e10,5e11,3e13,2e15];
const cfx=k=>(g.countries||[]).reduce((p,id)=>{const c=COUNTRIES.find(x=>x.id===id);return p*(c&&c.fx[k]!==undefined?c.fx[k]:1);},1);
const countryPrice=()=>Math.ceil(CPRICES[g.countries.length]*Math.pow(0.95,tl('ctry1')));
function renderCountries(){
  $('countries').innerHTML=COUNTRIES.map(c=>{
    const own=g.countries.includes(c.id);
    return `<div class="sec-card ${own?'own':''}" data-co="${c.id}"><div class="t">${c.flag} ${c.name} ${own?'✓':''}</div><div class="d">${c.desc}</div>`+
      (own?'<div class="hint">Implanté</div>':(g.countries.length>=COUNTRIES.length?'':'<button></button>'))+`</div>`;
  }).join('');
  render();
}
function buyCountry(id){
  const p=countryPrice(); if(g.countries.includes(id)||g.cash<p)return;
  g.cash-=p; g.countries.push(id); g.rep+=1; Sound.rank();
  const c=COUNTRIES.find(x=>x.id===id); log(`🌍 Implantation : ${c.flag} ${c.name} (${c.desc}, +1 ⭐)`); renderCountries(); applyNames();
}

// ---- Paliers (10 par entreprise) ----
const TIER_MULT=1.5;
const TIER_NAMES=['Processus optimisés','Formation continue','Outils numériques','Marketing ciblé','Partenariats stratégiques','Certification qualité','Automatisation','Marque forte','Expansion internationale','Excellence mondiale'];
const tierCost=(sec,k)=>Math.ceil(1000*(SM[sec]||1)*Math.pow(5,k)*cfx('upCost')*Math.pow(0.97,tl('tier1')));
function buildTiers(){
  const el=$('tiers'); if(!isSector(tab)){ el.innerHTML=''; return; }
  const lv=g.tiers[tab]||0;
  let html=`<div class="tier-sum">Paliers atteints : <b>${lv} / 10</b> · revenus de l'entreprise ×${Math.pow(TIER_MULT,lv).toFixed(2)}</div>`;
  for(let k=lv;k<Math.min(10,lv+1);k++) html+=`<div class="item ${k>lv?'locked':''}" data-tier="${k}"><div class="info"><div class="name">Palier ${k+1} · ${TIER_NAMES[k]}</div><div class="desc">${k>lv?'Débloque d\'abord le palier précédent':'Revenus de l\'entreprise ×'+TIER_MULT}</div></div><button></button></div>`;
  if(lv>=10) html+='<p class="hint">🔝 Tous les paliers sont atteints pour cette entreprise.</p>';
  el.innerHTML=html;
}
function buyTier(k){
  const lv=g.tiers[tab]||0,c=tierCost(tab,k); if(k!==lv||bal(tab)<c)return;
  spend(tab,c); g.tiers[tab]=lv+1; Sound.buy(); log(`🔝 ${sector(tab).name} : palier ${lv+1} (${TIER_NAMES[lv]})`); buildTiers(); render();
}

// ---- Quêtes quotidiennes ----
const QDEFS=[
  {id:'clicks',txt:n=>`Travailler ${n} fois`,               cnt:()=>g.clicks,     tgt:t=>30*t},
  {id:'earn',  txt:n=>`Gagner ${fmt(n)}`,                    cnt:()=>g.lifetime,   tgt:t=>Math.max(1000,g.cps()*600,g.total*0.03)},
  {id:'teams', txt:n=>`Recruter ${n} employés ou outils`,    cnt:()=>g.teamsBought,tgt:t=>2+t},
  {id:'trades',txt:n=>`Passer ${n} ordres en bourse`,        cnt:()=>g.trades,     tgt:t=>2+t},
  {id:'events',txt:n=>`Résoudre ${n} événement(s)`,          cnt:()=>g.evCount,    tgt:t=>1+Math.ceil(t/3)},
];
const PQDEFS=[
  {id:'psell',txt:n=>`Vendre ${n} cargaisons`,cnt:()=>g.sells||0,tgt:()=>10},
  {id:'pcon',txt:n=>`Livrer ${n} contrats`,cnt:()=>g.plCon||0,tgt:()=>2},
  {id:'pmods',txt:n=>`Construire ${n} installations`,cnt:()=>PLANETS.reduce((a,p)=>a+(g.pl&&g.pl[p.id]?plMods(p.id):0),0),tgt:()=>8},
  {id:'pev',txt:n=>`Traverser ${n} incident(s)`,cnt:()=>g.plEv||0,tgt:()=>1},
];
const qSet=()=>exiled()?PQDEFS:QDEFS;
const qDef=id=>QDEFS.concat(PQDEFS).find(d=>d.id===id);
const today=()=>new Date().toLocaleDateString('sv-SE');
const yesterday=()=>new Date(Date.now()-864e5).toLocaleDateString('sv-SE');
const qTier=()=>Math.max(1,Math.floor(Math.log10(Math.max(10,g.lifetime)))-1);
const qReward=()=>Math.round(Math.max(100,g.total*0.006)*(1+0.2*tl('quest1'))); // 1 % de l'argent gagné sur la partie en cours
const streakNow=()=>(g.lastWin===today()||g.lastWin===yesterday())?g.streak:0;
function genQuests(){
  const t=qTier(),pool=[...qSet()].sort(()=>Math.random()-0.5).slice(0,5);
  g.q={day:today(),won:false,list:pool.map(d=>({id:d.id,target:Math.ceil(d.tgt(t)),start:d.cnt(),done:false,claimed:false}))};
}
function renderQuests(){
  if(!g.q){ $('quests').innerHTML='<p class="hint">Les quêtes apparaissent dès que ton entreprise est créée.</p>'; return; }
  $('quests').innerHTML=g.q.list.map((q,i)=>`<div class="item" data-q="${i}"><div class="info"><div class="name">${qDef(q.id).txt(q.target)}</div><div class="bar"><i></i></div><div class="desc"></div></div><button></button></div>`).join('');
  updateQuests();
}
function updateQuests(){
  $('q-streak').textContent='🔥 Série : '+streakNow()+' jour(s)';
  if(!g.q)return;
  document.querySelectorAll('#quests [data-q]').forEach(el=>{
    const q=g.q.list[+el.dataset.q]; if(!q)return;
    const v=Math.min(q.target,qDef(q.id).cnt()-q.start),b=el.querySelector('button');
    el.querySelector('.bar i').style.width=Math.min(100,v/q.target*100)+'%';
    el.querySelector('.desc').textContent=(q.id==='earn'?fmt(v)+' / '+fmt(q.target):Math.floor(v)+' / '+q.target);
    b.disabled=!q.done||q.claimed; b.textContent=q.claimed?'Récupérée ✓':q.done?'Récupérer · '+(exiled()?'bonus de crédits':'+'+fmt(qReward())):'En cours';
  });
}
function claimQuest(i){
  const q=g.q&&g.q.list[i]; if(!q||!q.done||q.claimed)return;
  const r=qReward(); if(exiled()){ const b=colBonus(3); log('📅 Quête récupérée : +'+b); } else { g.cash+=r; log(`📅 Quête récupérée : +${fmt(r)}`); } q.claimed=true; g.questsDone++; Sound.buy();
  if(!g.q.won&&g.q.list.every(x=>x.claimed)){
    g.q.won=true; g.streak=(g.lastWin===yesterday())?g.streak+1:1; g.lastWin=today(); g.rep+=1;
    log(`🔥 Les 5 quêtes du jour sont terminées ! +1 ⭐ · série de ${g.streak} jour(s)`);
    if(g.streak%7===0){ g.rep+=1; toast({head:'🔥 Série',name:g.streak+' jours d\'affilée !',desc:'+1 ⭐ de réputation'}); }
  }
  updateQuests(); render();
}
function checkQuests(){
  if(!g.company)return;
  if(!g.q||g.q.day!==today()){ genQuests(); if(tab==='quetes')renderQuests(); }
  if(g.q.list.some(q=>!qSet().some(d=>d.id===q.id))){ genQuests(); if(tab==='quetes')renderQuests(); }
  if(g.q.list.length<qSet().length){ const t=qTier(); qSet().filter(d=>!g.q.list.some(q=>q.id===d.id)).forEach(d=>g.q.list.push({id:d.id,target:Math.ceil(d.tgt(t)),start:d.cnt(),done:false,claimed:false})); if(tab==='quetes')renderQuests(); }
  g.q.list.forEach(q=>{ const d=qDef(q.id); if(!q.done&&d.cnt()-q.start>=q.target){ q.done=true; Sound.rank(); toast({head:'📅',name:'Quête accomplie',desc:d.txt(q.target)+' : récompense à récupérer'}); } });
  if(tab==='quetes')updateQuests();
}

// ---- Multiplicateur global ----
function globalMult(){ return g.cpsMult*repMult()*legacyMult()*cycleMult()*cfx('cps')*(1+0.05*tl('prod1'))*(1+0.01*tl('synergy1')*nBase())*holdMult()*boostMult(); }
const unitProd=b=>b.cps*Math.pow(TIER_MULT,g.tiers[b.sec]||0)*globalMult()*secFx(b.sec);
let bqty='1';
function bulk(b){
  const c0=cost(b); let n;
  if(bqty==='max') n=Math.max(1,Math.floor(Math.log(bal(b.sec)*0.15/c0+1)/Math.log(1.15)));
  else n=+bqty;
  return {n,c:Math.ceil(c0*(Math.pow(1.15,n)-1)/0.15)};
}
function resetRun(){
  g.total=0; if(!(g.colSec&&g.colSec.length)){ g.cur={}; g.curTot={}; g.pl={}; g.sells=0; g.plPeak=0; g.plEv=0; g.plCon=0; g.pact=0; g.earth=null; } g.rep=0; g.clickBonus=1; g.clickMult=1; g.cpsMult=1; g.owned={}; g.bought={}; g.sectors=[]; g.tiers={}; g.countries=[];
  g.cash=startCash(); refreshBuildings(); buildSectors(); save(); Sound.rank();
}
function startCash(){ let c=100*g.legacy+startBonus(); if(g.perks.capital)c=Math.max(c*1000,1e6); return c; }

// ---- Contrats en or ----
let boost=null,goldTO=null;
const boostOn=()=>boost&&boost.until>Date.now();
const boostMult=()=>boostOn()?boost.cps:1;
const clickBoost=()=>boostOn()?boost.click:1;
function scheduleGolden(){ setTimeout(spawnGolden,(90+Math.random()*90)*1000/((g.perks.golden?2:1)*(1+0.1*tl('gold1')))); }
function spawnGolden(){
  const el=$('golden');
  if(!g.company||exiled()||document.querySelector('.modal:not(.hidden)')){ scheduleGolden(); return; }
  el.style.left=(6+Math.random()*82)+'vw'; el.style.top=(28+Math.random()*58)+'vh';
  el.classList.remove('hidden'); Sound.tone(1200,0.15,'sine',0.06);
  clearTimeout(goldTO); goldTO=setTimeout(()=>{ el.classList.add('hidden'); scheduleGolden(); },12000);
}
function clickGolden(){
  $('golden').classList.add('hidden'); clearTimeout(goldTO); g.goldens++; Sound.rank();
  const r=Math.random(); let m;
  if(r<0.55){ const x=Math.max(50,(g.cps()/boostMult())*15,g.click()*15); gain(x); m=['Contrat en or','+'+fmt(x)+' encaissés']; }
  else if(r<0.85){ boost={cps:3,click:1,until:Date.now()+20000,label:'Frénésie commerciale : revenus ×3'}; m=['Frénésie commerciale','Revenus ×3 pendant 20 s']; }
  else { boost={cps:1,click:10,until:Date.now()+10000,label:'Frénésie de clics : clics ×10'}; m=['Frénésie de clics','Clics ×10 pendant 10 s']; }
  toast({head:'💼',name:m[0],desc:m[1]}); log('💼 '+m[0]+' : '+m[1]); scheduleGolden(); render();
}

// ---- Décisions de direction : de vrais choix, aux compromis réels, sur un secteur ----
// opt.cost = secondes de revenus ; opt.out = liste de résultats possibles {p, fx:[{m,d,from?}], star, txt}
// m = multiplicateur de production du secteur, d = durée (s), from = délai avant début (s)
const DECS=[
 {t:'Campagne de communication',q:'Un publicitaire te propose de booster {S}. Quel budget engages-tu ?',o:[
   {l:'Grosse campagne nationale',c:90,out:[{p:1,fx:[{m:1.6,d:65}],txt:'Les clients affluent : production ×1,6 pendant 1 min 05.'}]},
   {l:'Campagne locale ciblée',c:30,out:[{p:1,fx:[{m:1.22,d:100}],txt:'Un petit coup de pouce : ×1,22 pendant 1 min 40.'}]},
   {l:'Aucun budget',c:0,out:[{p:1,fx:[],txt:'Rien ne change.'}]}]},
 {t:'Tension sociale',q:'Les équipes de {S} réclament une prime. Que décides-tu ?',o:[
   {l:'Verser la prime',c:60,out:[{p:1,fx:[{m:1.3,d:95}],txt:'Équipes motivées : ×1,3 pendant 1 min 35.'}]},
   {l:'Négocier un compromis',c:25,out:[{p:1,fx:[{m:1.1,d:110}],txt:'Compromis accepté : ×1,1 pendant 1 min 50.'}]},
   {l:'Refuser net',c:0,out:[{p:.5,fx:[{m:.5,d:75}],txt:'Grève ! Production ×0,5 pendant 1 min 15.'},{p:.5,fx:[],txt:'Les équipes encaissent, rien ne change.'}]}]},
 {t:'Investissement risqué',q:'Une innovation pourrait transformer {S}, mais rien n’est garanti.',o:[
   {l:'Tout miser sur l’innovation',c:120,out:[{p:.6,fx:[{m:2,d:30}],txt:'Succès ! Production ×2 pendant 30 s.'},{p:.4,fx:[{m:.8,d:100}],txt:'Échec : production ×0,8 pendant 1 min 40.'}]},
   {l:'Version prudente',c:40,out:[{p:1,fx:[{m:1.25,d:100}],txt:'Amélioration sûre : ×1,25 pendant 1 min 40.'}]},
   {l:'Décliner',c:0,out:[{p:1,fx:[],txt:'Tu gardes tes économies.'}]}]},
 {t:'Politique de prix',q:'Faut-il ajuster les prix de {S} ?',o:[
   {l:'Augmenter les prix',c:0,out:[{p:1,fx:[{m:1.5,d:75},{m:.8,d:100,from:75}],txt:'Marges en hausse (×1,5 pendant 1 min 15), puis des clients partent (×0,8 pendant 1 min 40).'}]},
   {l:'Promotion de lancement',c:50,out:[{p:1,fx:[{m:.85,d:105},{m:1.5,d:75,from:105}],txt:'Ça démarre doucement (×0,85 pendant 1 min 45), puis fidélisation (×1,5 pendant 1 min 15).'}]},
   {l:'Garder les prix',c:0,out:[{p:1,fx:[],txt:'Statu quo.'}]}]},
 {t:'Contrôle qualité',q:'Des défauts sont signalés chez {S}. Comment réagis-tu ?',o:[
   {l:'Audit qualité complet',c:50,out:[{p:1,fx:[{m:1.3,d:95}],txt:'Image renforcée : ×1,3 pendant 1 min 35.'}]},
   {l:'Ignorer le problème',c:0,out:[{p:.3,fx:[{m:.55,d:80}],txt:'Scandale ! Production ×0,55 pendant 1 min 20.'},{p:.7,fx:[],txt:'Personne n’a rien remarqué.'}]}]},
 {t:'Offre de partenariat',q:'Un grand groupe propose de s’associer à {S}.',o:[
   {l:'Accepter le partenariat',c:0,out:[{p:1,fx:[{m:1.45,d:80},{m:.9,d:110,from:80}],txt:'Gros volumes (×1,45 pendant 1 min 20) mais dépendance ensuite (×0,9 pendant 1 min 50).'}]},
   {l:'Rester indépendant',c:0,out:[{p:1,fx:[],star:1,txt:'Ta réputation d’indépendance grandit : +1 ⭐.'}]}]},
 {t:'Recrutement',q:'Il manque du monde chez {S}. Tu fais quoi ?',o:[
   {l:'Recruter des experts',c:100,out:[{p:1,fx:[{m:1.5,d:75}],txt:'Équipe renforcée : ×1,5 pendant 1 min 15.'}]},
   {l:'Former les équipes en place',c:35,out:[{p:1,fx:[{m:1.15,d:105}],txt:'Montée en compétences : ×1,15 pendant 1 min 45.'}]},
   {l:'Faire des heures sup',c:0,out:[{p:1,fx:[{m:1.4,d:85},{m:.7,d:95,from:85}],txt:'Coup de collier (×1,4 pendant 1 min 25), puis épuisement (×0,7 pendant 1 min 35).'}]}]},
];
let decOffer=false,decTO=null;
const secFx=sec=>{ const n=Date.now(); return (g.dec||[]).reduce((p,e)=>e.sec===sec&&n>=e.from&&n<e.until?p*e.m:p,1); };
const decCost=(c,sec)=>!c?0:(isPl(sec)?0:Math.ceil(Math.max(50,g.cps()/boostMult()*c,g.click()*c/3)));
function scheduleChallenge(){ setTimeout(spawnChallenge,(180+Math.random()*120)*1000); }
function spawnChallenge(){
  const el=$('chal-offer');
  if(!el||!g.company||exiled()||decOffer||document.querySelector('.modal:not(.hidden),#tuto:not(.hidden)')){ scheduleChallenge(); return; }
  decOffer=true; el.textContent='📋'; el.style.left=(6+Math.random()*82)+'vw'; el.style.top=(28+Math.random()*58)+'vh';
  el.title='Décision de direction'; el.classList.remove('hidden'); Sound.tone(900,0.15,'triangle',0.06);
  clearTimeout(decTO); decTO=setTimeout(()=>{ el.classList.add('hidden'); decOffer=false; scheduleChallenge(); },90000);
}
function startChallenge(){
  if(!decOffer)return; $('chal-offer').classList.add('hidden'); clearTimeout(decTO); decOffer=false;
  const ter=g.sectors.filter(x=>!isPl(x)),sec=ter[Math.floor(Math.random()*ter.length)],S=sector(sec),d=DECS[Math.floor(Math.random()*DECS.length)];
  $('ev-title').textContent='📋 '+d.t+' · '+S.icon+' '+S.name; $('ev-text').textContent=d.q.replace('{S}',S.name);
  const box=$('ev-choices'); box.innerHTML='';
  d.o.forEach(o=>{
    const cost=decCost(o.c,sec),btn=document.createElement('button');
    btn.innerHTML=o.l+(cost?' <small>· coûte '+fmtS(sec,cost)+'</small>':'');
    if(bal(sec)<cost){ btn.disabled=true; btn.title='Pas assez de trésorerie'; }
    btn.onclick=()=>{
      if(bal(sec)<cost)return; spend(sec,cost);
      let r=Math.random(),res=o.out.find(x=>(r-=x.p)<=0)||o.out[o.out.length-1];
      const k=res.fx.every(f=>f.m>=1)||false, n=Date.now(); g.dec=(g.dec||[]).filter(e=>e.until>n);
      res.fx.forEach(f=>{ const bonus=f.m>1?1+0.15*tl('chal1'):1; g.dec.push({sec,m:f.m,from:n+(f.from||0)*1000,until:n+((f.from||0)+Math.min(120,f.d*bonus))*1000,lbl:d.t}); });
      if(res.star)g.rep+=res.star;
      g.challenges=(g.challenges||0)+1; Sound.rank();
      toast({head:'📋',name:d.t+' · '+S.name,desc:res.txt}); log('📋 '+S.name+' – '+d.t+' : '+o.l+'. '+res.txt);
      $('modal').classList.add('hidden'); render(); scheduleChallenge();
    };
    box.appendChild(btn);
  });
  $('modal').classList.remove('hidden'); Sound.event();
}
function drawChallenge(){
  const el=$('chal'); if(!el)return; const n=Date.now();
  if(g.dec&&g.dec.some(e=>e.until<=n))g.dec=g.dec.filter(e=>e.until>n);
  const act=(g.dec||[]).filter(e=>n>=e.from);
  if(!act.length){ el.classList.add('hidden'); return; }
  const key=act.map(e=>e.sec+e.m+e.lbl).join('|'),fm=m=>'×'+m.toFixed(2).replace('.',',').replace(/,?0+$/,'');
  if(el.dataset.k!==key){ el.dataset.k=key;
    el.innerHTML=act.slice(0,4).map((e,i)=>{ const s=sector(e.sec); return `<span class="fx ${e.m>=1?'up':'down'}"><b>${s.icon} ${s.name}</b> <em>${e.lbl||'Décision'}</em> <strong>${e.m>=1?'▲':'▼'} Production ${fm(e.m)}</strong> <span class="t" data-i="${i}"></span></span>`; }).join(''); }
  el.classList.remove('hidden');
  act.slice(0,4).forEach((e,i)=>{ const t=Math.max(0,Math.ceil((e.until-n)/1000)),node=el.querySelector('.t[data-i="'+i+'"]'); if(node){ const v='⏱ '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'); if(node.textContent!==v)node.textContent=v; } });
}
function drawBoost(){
  const el=$('boost');
  if(boostOn()){ el.classList.remove('hidden'); el.textContent='⚡ '+boost.label+' · encore '+Math.ceil((boost.until-Date.now())/1000)+' s'; }
  else el.classList.add('hidden');
}

// ---- Holding (deuxième niveau de prestige) ----
const HOLD_TARGET=1e18;
const holdGain=()=>(g.total>=HOLD_TARGET&&nBase()>=BASE.length)?Math.floor(Math.cbrt(g.total/HOLD_TARGET)):0;
const holdMult=()=>1+g.shares;
const PERKS=[
  {id:'autoclick',icon:'🖱️',name:'Clics automatiques',     desc:'10 clics par seconde, en permanence',               cost:1,toggle:true},
  {id:'autobuy',  icon:'🤖',name:'Recrutement automatique',desc:'Achète tout seul les équipes les plus rentables',   cost:1,toggle:true},
  {id:'autotier', icon:'🔝',name:'Paliers automatiques',   desc:'Achète tout seul les paliers dès que possible',     cost:2,toggle:true},
  {id:'quest4',   icon:'📅',name:'Quatrième quête',        desc:'Une quête quotidienne de plus',                    cost:1},
  {id:'capital',  icon:'💰',name:'Capital de holding',     desc:'Trésorerie de départ ×1000 (1 M€ minimum)',        cost:2},
  {id:'offline',  icon:'🌙',name:'Gestion de nuit',        desc:'Gains hors-ligne à 100 % (45 min max)',         cost:2},
  {id:'golden',   icon:'💼',name:'Flair commercial',       desc:'Les contrats en or apparaissent 2 fois plus souvent',cost:2},
  {id:'keepsec',  icon:'🏢',name:'Filiale offerte',        desc:'Chaque chapitre commence avec une 2e entreprise',  cost:3},
];
const perkSpent=()=>PERKS.reduce((s,p)=>s+(g.perks[p.id]?p.cost:0),0);
const sharesFree=()=>g.shares-perkSpent();
const perkOn=id=>!!g.perks[id]&&g.auto[id]!==false;
function renderHolding(){
  $('h-free').textContent=sharesFree()+' ◆ disponible(s)';
  $('perks').innerHTML=PERKS.map(p=>{
    const own=g.perks[p.id];
    let btn=own?(p.toggle?`<button class="${perkOn(p.id)?'toggle-on':''}">${perkOn(p.id)?'● Activé':'○ Désactivé'}</button>`:'<div class="hint">Acquis</div>')
               :`<button ${sharesFree()>=p.cost?'':'disabled'}>Acheter · ${p.cost} ◆</button>`;
    return `<div class="sec-card ${own?'own':''}" data-pk="${p.id}"><div class="t">${p.icon} ${p.name} ${own?'✓':''}</div><div class="d">${p.desc}</div>${btn}</div>`;
  }).join('');
  updateHolding();
}
function updateHolding(){
  $('h-sh').textContent='◆ '+g.shares; $('h-bonus').textContent='×'+holdMult(); $('h-gain').textContent='+'+holdGain();
  const r1=Math.min(1,g.total/HOLD_TARGET),r2=nBase()/BASE.length;
  $('h-req').innerHTML=`<div class="req ${r1>=1?'ok':''}"><div class="row"><span>Gagner 1 Tn€ sur la partie en cours</span><span>${fmt(g.total)} / ${fmt(HOLD_TARGET)}</span></div><div class="bar"><i style="width:${r1*100}%"></i></div></div>`+
    `<div class="req ${r2>=1?'ok':''}"><div class="row"><span>Posséder les 10 secteurs</span><span>${nBase()} / ${BASE.length}</span></div><div class="bar"><i style="width:${r2*100}%"></i></div></div>`;
  const b=$('holding-btn'); b.disabled=holdGain()<1; b.textContent=holdGain()<1?'Conditions non remplies':'Fonder la holding (+'+holdGain()+' ◆)';
}
function perkAction(id){
  const p=PERKS.find(x=>x.id===id); if(!p)return;
  if(g.perks[id]){ if(p.toggle){ g.auto[id]=!perkOn(id); renderHolding(); } return; }
  if(sharesFree()<p.cost)return;
  g.perks[id]=true; Sound.rank(); log('🏛️ Privilège acquis : '+p.name); toast({head:'🏛️',name:p.name,desc:p.desc}); renderHolding();
}
function onHolding(){
  const n=holdGain(); if(n<1)return;
  askConfirm('Fonder la holding ?',`Tu gagnes ${n} part(s) de holding ◆ (revenus ×${1+g.shares+n} pour toujours). TOUT repart à zéro : entreprises, pays, trésorerie, actions, points d'héritage et talents. Succès, titres, statistiques et privilèges sont conservés.`,'Fonder la holding',()=>{
    g.shares+=n; g.holdings++; g.legacy=0; g.talents={}; STOCKS.forEach(s=>{ g.pf[s.id]={qty:0,avg:0}; });
    resetRun(); log(`🏛️ Holding fondée ! +${n} ◆`); toast({head:'🏛️',name:'Holding fondée',desc:`+${n} part(s) ◆ · revenus ×${holdMult()}`}); startIntro(true);
  });
}
function autoRun(){
  if(!g.company)return;
  let bought=false;
  if(perkOn('autobuy')) for(let i=0;i<25;i++){
    let best=null,bv=0;
    BUILDINGS.forEach(b=>{ if(isPl(b.sec))return; const c=cost(b); if(c<=g.cash){ const v=b.cps*Math.pow(TIER_MULT,g.tiers[b.sec]||0)/c; if(v>bv){bv=v;best=b;} } });
    if(!best)break; g.cash-=cost(best); g.owned[best.id]=(g.owned[best.id]||0)+1; g.teamsBought++; bought=true;
  }
  if(perkOn('autotier')) g.sectors.forEach(sec=>{ if(isPl(sec))return; const lv=g.tiers[sec]||0; if(lv<10){ const c=tierCost(sec,lv); if(g.cash>=c){ g.cash-=c; g.tiers[sec]=lv+1; if(sec===tab)buildTiers(); } } });
  if(bought)drawScene();
}

// ---- Pastilles sur les onglets ----
let tabsVis='';
function updateBadges(){
  const vis=(g.legacy>0||tlLevels()>0)+'|'+(g.prestiges>0||g.shares>0)+'|'+g.sectors.length; if(vis!==tabsVis){ tabsVis=vis; renderTabs(); }
  const c=g.cash,cond={
    filiales:()=>BASE.some(x=>!g.sectors.includes(x.id)&&c>=sectorPrice(x.id)),
    pays:()=>g.countries.length<COUNTRIES.length&&c>=countryPrice(),
    planetes:()=>{ const p=nextPlanet(); if(!p||PSOON.includes(p.id))return false; const q=planetGoal(p.id); return q[0]>=q[1]; },
    quetes:()=>!!g.q&&g.q.list.some(q=>q.done&&!q.claimed),
    talents:()=>exiled()?PT_ALL.some(t=>pt(t.id)<t.max&&ptFree()>=ptCost(t)):TL_ALL.some(t=>tl(t.id)<t.max&&tlFree()>=tlCost(t)),
    prestige:()=>prestigeGain()>=1,
    holding:()=>holdGain()>=1||PERKS.some(p=>!g.perks[p.id]&&sharesFree()>=p.cost),
  };
  document.querySelectorAll('#tabs button').forEach(b=>{
    const t=b.dataset.t; let on=false; const hasCon=x=>!!(g.pl&&g.pl[x]&&(g.pl[x].con||[]).some(c=>g.pl[x].t<c.until));
    if(b.dataset.go==='col')on=(g.colSec||[]).some(hasCon); else if(isPl(t))on=hasCon(t); else if(cond[t])on=cond[t](); else if(isSector(t)){ const lv=g.tiers[t]||0; on=lv<10&&c>=tierCost(t,lv); }
    b.classList.toggle('dot',on&&t!==tab);
  });
}

// ---- Statistiques ----
function renderStats(){
  const T=s=>{ s=Math.floor(s); return Math.floor(s/3600)+' h '+String(Math.floor(s%3600/60)).padStart(2,'0')+' min'; },N=n=>Math.floor(n).toLocaleString('fr-FR');
  const rows=[['⏱️','Temps de jeu',T(g.played)],['📂','Actions effectuées',N(g.clicks)],['💶','Argent gagné au total',fmt(g.lifetime)],['🏆','Record de fortune',fmt(g.best)],
    ['👥','Équipes recrutées',N(g.teamsBought)],['✦','Points d\'héritage',N(g.legacy)],
    ['📉','Crises traversées',g.crises],['📞','Événements résolus',g.evCount],['📈','Ordres de bourse',N(g.trades)],
    ['💰','Plus-values réalisées',fmt(Math.max(0,g.realized))],['💼','Contrats en or',g.goldens],['📅','Quêtes récupérées',g.questsDone],['🔥','Série de quêtes',streakNow()+' j']];
  const cs=g.sectors.filter(isPl).concat(g.colSec||[]);
  const prow=cs.length?[['🪐','Colonies fondées',cs.length],['🖱️','Actions en colonie',N(g.pact||0)],['💱','Ventes sur les marchés',N(g.sells||0)],['🏁','Meilleur score colonial',N(plScore())],['📜','Contrats livrés',N(g.plCon||0)],['🌪️','Incidents traversés',N(g.plEv||0)],['⚡','Pic de production',fmt(g.plPeak||0)]]:[];
  const H=t=>`<div class="stat-h" style="grid-column:1/-1;font-weight:600;color:var(--gold2);margin-top:6px">${t}</div>`,R=r=>`<div class="stat"><span>${r[0]}</span><div><div class="label">${r[1]}</div><b>${r[2]}</b></div></div>`;
  $('stats').innerHTML=(cs.length?H('🌍 Terre'):'')+rows.map(R).join('')+(cs.length?H('🪐 Colonies')+prow.map(R).join(''):'');
}

// ---- Bulles d'information ----
const INFO={
  p_doc:['Doctrine','Un choix définitif par colonie. Industrielle : +25 % d\'extraction mais prix −10 %. Commerciale : prix +15 %, mais extraction −10 %. Résiliente : +20 % de stockage, incidents moins fréquents et 40 % plus courts.'],
  p_en:['Énergie','Les bâtiments consomment de l\'énergie, les centrales 🔋 en produisent (une petite quantité est toujours disponible). Si la production est inférieure à la consommation, tout tourne au ralenti : construis des centrales solaires.'],
  p_raw:['Minerai','Extrait par tes mines, sur n\'importe quelle case. Quand le stock est plein, la production s\'arrête : vends, ou construis un 📦 entrepôt. Un petit ramassage de base (+0,3/s) ne s\'arrête jamais.'],
  p_terra:['Terraformation','Investis une partie de ton eau pour transformer Mars. Chaque palier atteint donne un bonus permanent (extraction, stockage, prix de vente) et la planète verdit. Vendre ou investir : à toi de choisir ! L\'atelier de terraformation rend chaque goutte investie plus efficace.'],
  p_sat:['Station Saturne','Un chantier commun à tout ton empire. À chaque étape, livre depuis le stock de la Lune, de Mars, de Vénus et d\'Europe la quantité demandée. Tu peux livrer en plusieurs fois, ou activer la livraison automatique colonie par colonie : tant qu\'elle est active, le stock part vers la Station au lieu d\'être vendu. Chaque étape terminée donne un bonus permanent à toutes tes colonies.'],
  p_mk:['Cours du marché','Le prix du minerai varie de 1 à 100 ☾ chaque seconde. Vendre ne le fait jamais baisser : tu peux tout vendre d\'un coup sans perdre de valeur. La vente automatique vend quand le cours dépasse 60 ou que le stock est plein.'],
  p_fixe:['Prix de vente','Ici il n\'y a pas de marché : le prix ne bouge pas. Vends quand tu veux. La vente automatique se débloque contre des crédits, puis vend quand le stock est presque plein.'],
  p_dive:['Plongée sous la banquise','Investis la moitié de ta glace pour forer toujours plus profond. Chaque palier atteint donne un bonus permanent. Vendre ou plonger : à toi de choisir ! Tes laboratoires rendent chaque bloc investi plus efficace (+10 %).'],
  p_map:['Carte de la colonie','Des cases grises : tu construis où tu veux. Le placement compte un peu : un 🔬 laboratoire donne +10 % aux mines collées. Explore pour agrandir la carte.'],
  p_side:['Case sélectionnée','Construis ou améliore ici. Chaque nouveau bâtiment d\'un même type coûte un peu plus cher. Les niveaux vont jusqu\'à 10 : chaque niveau augmente l\'effet du bâtiment. Démolir rend 40 % de la valeur.'],
  p_mkt:['Marché','Vends ton minerai contre des crédits de la colonie. Le bouton affiche le gain estimé. Les crédits servent à construire, et tout ce que tu gagnes compte pour l\'objectif de la colonisation suivante.'],
  p_con:['Contrats','Des clients demandent une quantité précise avant une date limite. Ils paient 2 à 3 fois le prix du marché, quel que soit le cours. Garde donc une réserve de stock pour les honorer.'],
  p_exp:['Exploration','Au début, seules 3 colonnes de la carte sont visibles. Chaque exploration en révèle une de plus (jusqu\'à 7), pour un prix qui augmente. '],
  cash:['Trésorerie','L\'argent dont tu disposes. Tu l\'utilises pour recruter des équipes, acheter des paliers, racheter des filiales, t\'implanter à l\'étranger ou investir en bourse.'],
  cps:['Revenu par seconde','Ce que ton entreprise gagne toute seule, même quand tu ne cliques pas. Il augmente avec tes équipes, tes paliers, ta réputation, ton héritage et les bonus des pays.'],
  pf:['Portefeuille','La valeur de toutes tes actions au cours actuel. Elle monte et descend en temps réel : c\'est un investissement, pas de l\'argent disponible.'],
  rep:['Réputation ⭐','Chaque point ajoute +1 % à tous tes revenus. Tu en gagnes en résolvant des événements, en rachetant des filiales, en t\'implantant à l\'étranger et en débloquant des succès. Elle repart à zéro quand tu revends ton entreprise.'],
  leg:['Héritage ✦ et parts ◆','✦ : les points d\'héritage (gagnés en revendant ton entreprise) donnent +10 % de revenus chacun et se dépensent dans l\'arbre de talents. ◆ : les parts de holding (deuxième niveau de prestige) donnent +100 % de revenus chacune.'],
  goals:['Prochains objectifs','Les 3 succès les plus proches de ton niveau. Chaque succès débloqué te donne une récompense : de l\'argent, de la réputation ou des points d\'héritage.'],
  team:['Équipe & outils','Chaque recrue rapporte de l\'argent automatiquement. Le prix augmente de 15 % à chaque exemplaire acheté. Utilise ×10, ×100 ou Max pour acheter en lot. La barre sous chaque fiche montre combien d\'argent tu as par rapport au prix.'],
  tiers:['Paliers & améliorations','Les 10 paliers multiplient les revenus de cette entreprise par 1,5 chacun (à acheter dans l\'ordre, chacun coûte 5 fois plus que le précédent). Les améliorations générales boostent tes clics et tes revenus partout.'],
  sectors:['Filiales','Rachète d\'autres entreprises : chacune ajoute un onglet, ses propres équipes et un multiplicateur de revenus bien plus fort. Le prix explose à chaque rachat, jusqu\'à des sommes astronomiques.'],
  bourse:['Bourse','Les cours sont simulés et changent chaque seconde. Achète bas, vends haut ! Chaque ordre coûte des frais de courtage (0,3 %). Les crises font chuter les cours, les booms les font monter. Attention : tu peux perdre de l\'argent. De temps en temps, une offre d\'effet de levier (×10 à ×100) apparaît : gains énormes possibles, mais une petite variation contre toi efface ta mise. De temps en temps, une offre d\'effet de levier (×10 à ×100) apparaît : gains énormes possibles, mais une petite variation contre toi efface ta mise.'],
  titles:['Titres','Un titre s\'affiche sous le nom de ton entreprise. Chacun se débloque avec un objectif précis ; clique sur un titre débloqué pour l\'afficher.'],
  ach:['Succès','Des défis de plus en plus longs, des quelques minutes jusqu\'à plusieurs semaines de jeu. Les plus difficiles rapportent des points d\'héritage.'],
  pays:['Implantations','Chaque pays donne un bonus permanent (clics, coûts, revenus, bourse…). Les bonus se cumulent. Le prix de chaque nouvelle implantation est bien plus élevé que celui de la précédente.'],
  talents:['Arbre de compétences','Chaque ⭐ de réputation que tu gagnes est un point à dépenser dans des bonus permanents. Dépenser des points ne fait pas baisser ta réputation : tes ⭐ continuent de booster tes revenus. Le coût augmente à chaque niveau et à chaque achat dans la même section, et tu peux tout réinitialiser pour être remboursé.'],
  quetes:['Quêtes du jour','5 nouvelles quêtes chaque jour. Chaque récompense vaut 0,6 % de l\'argent gagné sur ta partie en cours : plus tu es avancé, plus elle est grosse. Enchaîne les jours pour faire grandir ta série : 7 jours d\'affilée = 1 point d\'héritage.'],
  prestige:['Prestige','Quand tu as gagné au moins 1 M€ sur la partie en cours, tu peux revendre ton entreprise : tu repars de zéro mais tu gagnes des points d\'héritage (+10 % de revenus chacun, pour toujours).'],
  holding:['Holding','Le niveau ultime, presque inaccessible : 1 Tn€ gagné et les 10 secteurs possédés. Elle efface tout (même l\'héritage) mais donne des parts ◆ (+100 % de revenus chacune) et des privilèges comme les clics automatiques.'],
  perks:['Privilèges','Achetés avec tes parts ◆ de holding, ils sont conservés pour toujours. Les privilèges automatiques peuvent être activés ou désactivés d\'un clic.'],
  classement:['Classement','Compare ton record de fortune à celui des autres joueurs. Pour apparaître, la page doit être ouverte connecté, avec un accès Contributeur.'],
};
let tipPinned=null;
function showTip(btn){
  const d=INFO[btn.dataset.i==='p_mk'&&prixFixe(tab)?'p_fixe':btn.dataset.i]; if(!d)return;
  $('tip-t').textContent=pT(d[0]); $('tip-x').textContent=pT(d[1]);
  const tp=$('tip'); tp.classList.remove('hidden');
  const r=btn.getBoundingClientRect(),w=tp.offsetWidth,hh=tp.offsetHeight;
  let x=Math.min(Math.max(10,r.left+r.width/2-w/2),window.innerWidth-w-10);
  let y=r.bottom+10; if(y+hh>window.innerHeight-10)y=Math.max(10,r.top-hh-10);
  tp.style.left=x+'px'; tp.style.top=y+'px';
  document.querySelectorAll('.i.on').forEach(b=>b.classList.remove('on')); btn.classList.add('on');
}
function hideTip(){ $('tip').classList.add('hidden'); document.querySelectorAll('.i.on').forEach(b=>b.classList.remove('on')); tipPinned=null; }
function bindTips(){
  document.addEventListener('mouseover',e=>{ const b=e.target.closest('.i'); if(b&&!tipPinned)showTip(b); });
  document.addEventListener('mouseout',e=>{ const b=e.target.closest('.i'); if(b&&!tipPinned)hideTip(); });
  document.addEventListener('focusin',e=>{ const b=e.target.closest&&e.target.closest('.i'); if(b&&!tipPinned)showTip(b); });
  document.addEventListener('focusout',e=>{ if(e.target.closest&&e.target.closest('.i')&&!tipPinned)hideTip(); });
  document.addEventListener('click',e=>{
    const b=e.target.closest('.i');
    if(b){ e.preventDefault(); e.stopPropagation(); if(tipPinned===b)hideTip(); else { tipPinned=b; showTip(b); } }
    else if(tipPinned)hideTip();
  },true);
  document.addEventListener('keydown',e=>{ if(e.key==='Escape')hideTip(); });
  window.addEventListener('scroll',()=>{ if(tipPinned)hideTip(); },{passive:true});
}

// ---- Tutoriel ----
const TUTO=[
  {t:'Bienvenue, patron !',x:'Tu diriges une entreprise et ton but est de devenir <b>immensément riche</b>. Ce mini-tuto de 7 étapes te montre l\'essentiel. Tu pourras le rejouer à tout moment avec le bouton <b>❓ Aide</b> en bas de page.'},
  {t:'Gagne tes premiers euros',x:'Clique sur ce gros bouton (ou appuie sur la touche <b>Espace</b>) pour travailler et gagner de l\'argent. Au début, c\'est ta seule source de revenus.',el:'#work'},
  {t:'Tes indicateurs',x:'En haut : ta <b>trésorerie</b>, ton <b>revenu par seconde</b>, ton <b>portefeuille</b> d\'actions, ta <b>réputation</b> ⭐. Passe la souris (ou touche) les petits <b>ⓘ</b> pour comprendre chaque chose.',el:'.stats'},
  {t:'Recrute une équipe',x:'Dès que tu as assez d\'argent, <b>recrute</b> : chaque employé ou outil gagne de l\'argent <b>tout seul</b>, même quand tu ne cliques pas. Le prix monte à chaque achat. Utilise ×10 ou Max pour acheter en lot.',el:'#buildings'},
  {t:'Paliers et améliorations',x:'Les <b>paliers</b> multiplient les revenus de ton entreprise, les <b>améliorations</b> boostent tes clics et tes gains. À acheter régulièrement pour ne pas stagner.',el:'#upgrades'},
  {t:'Les onglets',x:'Au-dessus : un onglet par entreprise, puis <b>Filiales</b> (racheter d\'autres secteurs), <b>Pays</b>, <b>Bourse</b>, <b>Quêtes</b> du jour, <b>Succès</b>… Une <b>pastille verte</b> signale qu\'une action est possible.',el:'#tabs'},
  {t:'Et ensuite ?',x:'Rachète des <b>filiales</b>, implante-toi dans de nouveaux <b>pays</b> et investis en <b>bourse</b> pour grimper jusqu\'à la conquête spatiale. Surveille aussi les <b>contrats en or</b> 💼 qui apparaissent : clique vite dessus ! Bonne chance !'},
];
const TUTO_P=[
  {t:'Bienvenue sur ta colonie !',x:'Tu as quitté la Terre : tout repart de zéro, avec <b>sa propre monnaie</b> et ses propres règles. Ici, plus de clics : tu <b>gères une colonie</b> comme dans un jeu de stratégie. Ton but : gagner assez pour <b>coloniser les 6 mondes</b>. Ce tuto de 9 étapes explique tout (rejouable avec <b>❓ Tuto</b>).'},
  {t:'Choisis ta doctrine',x:'Au premier contact avec chaque colonie, tu choisis une <b>doctrine définitive</b> : <b>Industrielle</b> (extraction +25 %), <b>Commerciale</b> (meilleurs prix) ou <b>Résiliente</b> (stockage +20 %). Chaque monde peut avoir la sienne.',el:'#pl-doc'},
  {t:'Tes indicateurs',x:'⚡ <b>Énergie</b> : produite / consommée, sinon tout ralentit. ⛏️ <b>Minerai</b> en stock et 💹 <b>cours</b> du marché (de 1 à 100). Un cadre <b>rouge</b> signale un problème, un conseil s\'affiche juste dessous.',el:'.pl-hud',xf:'⚡ <b>Énergie</b> : produite / consommée, sinon tout ralentit. ⛏️ <b>Minerai</b> en stock. Un cadre <b>rouge</b> signale un problème, un conseil s\'affiche juste dessous.'},
  {t:'La carte de la colonie',x:'Des cases grises, toutes constructibles. Les cases « ? » sont inconnues : <b>explore</b> pour les découvrir. Clique une case pour la sélectionner.',el:'#pl-map'},
  {t:'Construire et améliorer',x:'Le panneau de droite te propose 4 bâtiments : 🔋 <b>centrale</b> (énergie), ⛏️ <b>mine</b> (minerai), 📦 <b>entrepôt</b> (stockage) et 🔬 <b>laboratoire</b> (+10 % aux mines voisines). Tu peux <b>améliorer</b> chaque bâtiment jusqu\'au niveau 10.',el:'#pl-side'},
  {t:'Vendre au bon moment',x:'Le <b>cours</b> varie de 1 à 100 chaque seconde. <b>Vendre ne le fait pas baisser</b>. Vends quand il est haut ↗, attends quand il est bas ↘, ou active la <b>vente automatique</b>.',el:'#pl-mkt',tf:'Vendre ta production',xf:'Le <b>prix est fixe</b> : vends quand tu veux, ou débloque contre des crédits la <b>vente automatique</b>, qui vend quand le stock est presque plein.'},
  {t:'Contrats et laboratoire',x:'Les <b>contrats</b> sont payés bien plus cher que le marché, quel que soit le cours : garde du stock en réserve ! Un <b>laboratoire</b> collé à tes mines les rend plus productives (+10 %).',el:'#pl-con'},
  {t:'Explorer plus loin',x:'Au départ tu ne vois que 3 colonnes. <b>Explorer</b> coûte des crédits et révèle de nouvelles cases pour construire.',el:'#pl-explore'},
  {t:'Et pour coloniser la suite ?',x:'Ta monnaie est en haut à droite. Dans l\'onglet <b>Planètes</b>, une barre te montre combien tu dois <b>gagner au total</b> sur cette colonie pour fonder la suivante (rien n\'est dépensé). Les monnaies ne se mélangent jamais. Bonne conquête !',el:'.stats'}
];
let TUT=TUTO;
let tutoI=0,tutoEl=null;
function tutoShow2(){ }
function tutoShow(){
  const s=TUT[tutoI];
  document.querySelectorAll('.tuto-hl').forEach(e=>e.classList.remove('tuto-hl'));
  $('tuto-n').textContent='Étape '+(tutoI+1)+' sur '+TUT.length; $('tuto-t').textContent=prixFixe(tab)&&s.tf||s.t; $('tuto-x').innerHTML=isPl(tab)?pT(prixFixe(tab)&&s.xf||s.x):s.x;
  $('tuto-d').innerHTML=TUT.map((_,i)=>`<i class="${i<=tutoI?'on':''}"></i>`).join('');
  $('tuto-prev').disabled=tutoI===0; $('tuto-next').textContent=tutoI===TUT.length-1?'C\'est parti !':'Suivant';
  $('tuto-skip').style.visibility=tutoI===TUT.length-1?'hidden':'visible';
  if(s.el){ const el=document.querySelector(s.el); if(el&&!el.offsetParent&&!/stats/.test(s.el))return tutoShow2(); const t=el&&(s.el==='#buildings'||s.el==='#upgrades'?el.closest('.panel'):el); if(t){ t.classList.add('tuto-hl'); tutoEl=t; if(s.el!=='.stats'&&s.el!=='#tabs')t.scrollIntoView({block:'center',behavior:'smooth'}); } }
}
function startTuto(){ TUT=exiled()?TUTO_P:TUTO; if(exiled()){ if(!isPl(tab)||!isSector(tab))setTab(g.sectors.find(isPl)); } else if(!g.sectors.length||!isSector(tab))setTab(g.sectors[0]||'filiales'); tutoI=0; window.scrollTo({top:0}); $('tuto').classList.remove('hidden'); tutoShow(); }
function endTuto(){ $('tuto').classList.add('hidden'); document.querySelectorAll('.tuto-hl').forEach(e=>e.classList.remove('tuto-hl')); if(exiled()){ if(!g.ptuto){ g.ptuto=true; save(); } } else if(!g.tuto){ g.tuto=true; save(); } window.scrollTo({top:0,behavior:'smooth'}); }
function bindTuto(){
  $('tuto-next').onclick=()=>{ if(tutoI>=TUTO.length-1)endTuto(); else { tutoI++; tutoShow(); } };
  $('tuto-prev').onclick=()=>{ if(tutoI>0){ tutoI--; tutoShow(); } };
  $('tuto-skip').onclick=endTuto;
  $('help').onclick=startTuto;
  document.addEventListener('keydown',e=>{ if($('tuto').classList.contains('hidden'))return; if(e.key==='Escape')endTuto(); });
}

const RANKS = [
  [0,'Auto-entrepreneur'],[500,'TPE'],[5000,'PME'],[50000,'Grosse PME'],[500000,'ETI'],[5000000,'Grand groupe']
];

const evS=n=>Math.max(50,g.cps()*n);                       // n secondes de revenus
const evPay=x=>{ const c=Math.min(g.cash,x); g.cash-=c; return c; };
const evGain=x=>{ g.cash+=x; g.total+=x; };
const evRep=n=>{ g.rep=Math.max(0,g.rep+n); };
const evFx=(m,d,lbl)=>{ const bs=g.sectors.filter(id=>!isPl(id)),sec=bs[Math.floor(Math.random()*bs.length)],n=Date.now(); g.dec=(g.dec||[]).filter(e=>e.until>n); g.dec.push({sec,m,from:n,until:n+d*1000,lbl}); return sector(sec).name; };
const EVENTS = [
  { title:'📞 Client mécontent', text:'Un gros client se plaint d\'un retard de livraison et menace de partir.',
    choices:[
      { label:'Le rembourser en totalité (coûte ~30 s de revenus, +2 ⭐)', run:g=>{ evPay(evS(30)); evRep(2); return 'Client rassuré : tu as payé, mais ta réputation grimpe (+2 ⭐).'; } },
      { label:'Geste commercial (~10 s de revenus, 50 % de chances de +1 ⭐)', run:g=>{ evPay(evS(10)); if(Math.random()<.5){ evRep(1); return 'Le client apprécie le geste : +1 ⭐.'; } return 'Le client reste mitigé, rien de plus.'; } },
      { label:'Ignorer (gratuit, 40 % de risque de -1 ⭐)', run:g=>{ if(Math.random()<.4){ evRep(-1); return 'Mauvais avis en ligne : -1 ⭐.'; } return 'Il a fini par se calmer tout seul.'; } } ] },
  { title:'🧾 Contrôle administratif', text:'Un contrôle sur ta comptabilité est annoncé.',
    choices:[
      { label:'Faire appel à un expert-comptable (~40 s de revenus, sans risque)', run:g=>{ evPay(evS(40)); return 'L\'expert a tout validé.'; } },
      { label:'Gérer toi-même (gratuit, 35 % de risque de pénalité ~150 s)', run:g=>{ if(Math.random()<.35){ const c=evPay(evS(150)); return 'Erreurs détectées : pénalité de '+fmt(c)+'.'; } return 'Tout est en règle, économie réalisée !'; } } ] },
  { title:'🎁 Gros contrat', text:'Une entreprise te propose un contrat exceptionnel.',
    choices:[
      { label:'Accepter tel quel (+45 s de revenus, sûr)', run:g=>{ const x=evS(45); evGain(x); return `+${fmt(x)} encaissés !`; } },
      { label:'Négocier (50 % : +90 s de revenus, 50 % : rien)', run:g=>{ if(Math.random()<.5){ const x=evS(90); evGain(x); return `Négociation réussie : +${fmt(x)} !`; } return 'Le client a refusé… rien gagné.'; } } ] },
  { title:'💡 Idée d\'équipe', text:'Ton équipe propose un atelier d\'amélioration d\'une demi-journée : tout s\'arrête pendant ce temps.',
    choices:[
      { label:'Organiser l\'atelier (~30 s de revenus perdus, +1 ⭐)', run:g=>{ evPay(evS(30)); evRep(1); return 'Bonne ambiance et bonnes idées : +1 ⭐.'; } },
      { label:'Refuser, la production d\'abord (gratuit)', run:g=>'Tu continues à bosser, l\'équipe est un peu déçue.' } ] },
  { title:'🏭 Rachat d\'un concurrent', text:'Un petit concurrent en difficulté te propose de racheter son activité.',
    choices:[
      { label:'Racheter (~150 s de revenus, ×1,4 sur un secteur pendant 1 min 25)', run:g=>{ evPay(evS(150)); const n=evFx(1.4,85,'Rachat'); return 'Intégration réussie : '+n+' ×1,4 pendant 1 min 25.'; } },
      { label:'Refuser et garder ta trésorerie', run:g=>'Tu gardes tes économies, le concurrent ira voir ailleurs.' } ] },
  { title:'📦 Fournisseur', text:'Ton fournisseur habituel augmente ses prix. Un concurrent propose moins cher.',
    choices:[
      { label:'Rester chez le fournisseur premium (~60 s, ×1,25 sur un secteur pendant 1 min 40)', run:g=>{ evPay(evS(60)); const n=evFx(1.25,100,'Fournisseur premium'); return 'Qualité maintenue : '+n+' ×1,25 pendant 1 min 40.'; } },
      { label:'Prendre le moins cher (+30 s de revenus, mais ×0,85 sur un secteur pendant 1 min 45)', run:g=>{ evGain(evS(30)); const n=evFx(.85,105,'Fournisseur low-cost'); return 'Économies faites, mais qualité en baisse : '+n+' ×0,85 pendant 1 min 45.'; } } ] },
  { title:'📱 Bad buzz', text:'Un commentaire négatif sur ton entreprise est en train de devenir viral.',
    choices:[
      { label:'Campagne avec influenceurs (~80 s de revenus, +1 ⭐ et ×1,2 sur un secteur pendant 1 min 40)', run:g=>{ evPay(evS(80)); evRep(1); const n=evFx(1.2,100,'Campagne influenceurs'); return 'Retournement de situation : +1 ⭐, '+n+' ×1,2 pendant 1 min 40.'; } },
      { label:'Répondre publiquement (~20 s de revenus, 30 % de risque de -1 ⭐)', run:g=>{ evPay(evS(20)); if(Math.random()<.3){ evRep(-1); return 'La réponse passe mal : -1 ⭐.'; } return 'La polémique s\'éteint.'; } },
      { label:'Laisser passer (gratuit, 60 % de risque de ×0,8 pendant 1 min 40)', run:g=>{ if(Math.random()<.6){ const n=evFx(.8,100,'Bad buzz'); return 'Des clients boudent : '+n+' ×0,8 pendant 1 min 40.'; } return 'Personne n\'en parle plus le lendemain.'; } } ] },
  { title:'🎤 Interview', text:'Un journaliste économique veut t\'interviewer sur ton entreprise.',
    choices:[
      { label:'Accepter (60 % : +2 ⭐ / 40 % : -1 ⭐ si ça tourne mal)', run:g=>{ if(Math.random()<.6){ evRep(2); return 'Superbe article : +2 ⭐.'; } evRep(-1); return 'Une phrase mal comprise fait polémique : -1 ⭐.'; } },
      { label:'Décliner poliment', run:g=>'Pas de risque, pas de visibilité.' } ] },
  { title:'💼 Investisseur', text:'Un investisseur te propose un chèque immédiat contre une part de tes bénéfices futurs.',
    choices:[
      { label:'Accepter (+120 s de revenus tout de suite, mais ×0,9 sur un secteur pendant 1 min 50)', run:g=>{ evGain(evS(120)); const n=evFx(.9,110,'Investisseur'); return 'Trésorerie renforcée, mais '+n+' ×0,9 pendant 1 min 50.'; } },
      { label:'Refuser et rester indépendant', run:g=>'Tu gardes la main sur tes bénéfices.' } ] },
  { title:'🔧 Panne informatique', text:'Tes outils informatiques tombent en panne en pleine journée.',
    choices:[
      { label:'Dépanneur en urgence (~70 s de revenus)', run:g=>{ evPay(evS(70)); return 'Réparé en une heure, la production repart.'; } },
      { label:'Attendre le technicien habituel (gratuit, mais ×0,7 sur un secteur pendant 1 min 35)', run:g=>{ const n=evFx(.7,95,'Panne informatique'); return 'Arrêt prolongé : '+n+' ×0,7 pendant 1 min 35.'; } } ] },
];

const g = {
  company:'', boss:'', sectors:[], ach:{}, clicks:0, trades:0, realized:0, evCount:0,
  pid:'', cur:{}, curTot:{}, pl:{}, sells:0, plPeak:0, plEv:0, plCon:0, pact:0, ptal:{}, ptlPaid:0, susReg:0, susOver:0, dec:[], tlPaid:null, repMax:0, challenges:0, legacy:0, lifetime:0, best:0, prestiges:0, crises:0, titles:{}, title:'jeune', regime:null,
  talents:{}, tiers:{}, countries:[], q:null, teamsBought:0, questsDone:0, streak:0, lastWin:'',
  shares:0, holdings:0, perks:{}, auto:{}, goldens:0, played:0, tuto:false, ptuto:false, earth:null, colSec:null, gift3:false, gift90:false, bonusE:0,
  cash:0, total:0, rep:0, clickBonus:1, clickMult:1, cpsMult:1,
  owned:{}, bought:{}, mkt:{}, pf:{}, last:Date.now(),
  cps(){ return BUILDINGS.reduce((s,b)=>isPl(b.sec)?s:s+b.cps*(this.owned[b.id]||0)*Math.pow(TIER_MULT,this.tiers[b.sec]||0)*secFx(b.sec),0)*globalMult(); },
  click(){ return this.clickBonus*this.clickMult*repMult()*legacyMult()*cfx('click')*(1+0.1*tl('click1'))*holdMult()*clickBoost(); },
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
  sweep(f0,f1,d=0.6,vol=0.06,type='sine',delay=0){
    if(!this.on)return;
    try{ this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)(); const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),gn=this.ctx.createGain();
      o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+d); gn.gain.setValueAtTime(0.0001,t); gn.gain.exponentialRampToValueAtTime(vol,t+d*0.25); gn.gain.exponentialRampToValueAtTime(0.0001,t+d);
      o.connect(gn).connect(this.ctx.destination); o.start(t); o.stop(t+d+0.05); }catch(e){}
  },
  pad(freqs,vol=0.035,att=0.9){ // nappe d'ambiance : renvoie une fonction d'arrêt en fondu
    if(!this.on)return ()=>{};
    try{ this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)(); const t=this.ctx.currentTime,gn=this.ctx.createGain(),os=[];
      gn.gain.setValueAtTime(0.0001,t); gn.gain.exponentialRampToValueAtTime(vol,t+att); gn.connect(this.ctx.destination);
      freqs.forEach((f,i)=>{ [0,4].forEach(dt=>{ const o=this.ctx.createOscillator(); o.type=i%2?'triangle':'sine'; o.frequency.value=f; o.detune.value=dt*(i+1); o.connect(gn); o.start(t); os.push(o); }); });
      return ()=>{ try{ const n=this.ctx.currentTime; gn.gain.cancelScheduledValues(n); gn.gain.setValueAtTime(Math.max(gn.gain.value,0.0001),n); gn.gain.exponentialRampToValueAtTime(0.0001,n+1.1); os.forEach(o=>o.stop(n+1.2)); }catch(e){} };
    }catch(e){ return ()=>{}; }
  },
  click(){this.tone(500+Math.random()*200,0.06,'triangle')},
  buy(){this.tone(523,0.1,'square',0.05);this.tone(784,0.15,'square',0.05,0.08)},
  event(){this.tone(660,0.12,'sine',0.1);this.tone(880,0.2,'sine',0.1,0.12)},
  sell(p=1){ const b=520*Math.min(1.6,Math.max(0.7,p)); this.tone(b,0.07,'square',0.04); this.tone(b*1.5,0.12,'square',0.04,0.07); this.tone(b*2,0.2,'triangle',0.05,0.14); },
  up(){ this.tone(880,0.05,'sine',0.02); },
  rank(){[523,659,784,1047].forEach((f,i)=>this.tone(f,0.25,'triangle',0.1,i*0.12))},
};

const $ = id => document.getElementById(id);
function fmt(n){
  if(n<1000) return (n<10?n.toFixed(1):Math.floor(n))+' €';
  const u=['k','M','Md','Bn','Brd','Tn','Qd','Qt','Sx','Sp','Oc']; let i=-1; while(n>=1000&&i<u.length-1){n/=1000;i++;}
  return n.toFixed(2)+' '+u[i]+' €';
}
const cost = b => Math.ceil(b.base*Math.pow(1.15,g.owned[b.id]||0)*cfx('teamCost')*Math.pow(0.98,tl('cost1')));
const ucost = u => Math.ceil(u.cost*cfx('upCost'));
function log(msg){ const p=document.createElement('p'); p.textContent=msg; $('log').prepend(p); while($('log').children.length>30)$('log').lastChild.remove(); }
function floatText(txt,x,y){const e=document.createElement('div');e.className='float';e.textContent=txt;e.style.left=x+'px';e.style.top=y+'px';document.body.appendChild(e);setTimeout(()=>e.remove(),1000);}
function drawScene(){ $('scene').innerHTML=BUILDINGS.filter(b=>b.sec===tab&&g.owned[b.id]).map((b,i)=>`<span class="sc" style="animation-delay:${i*.25}s">${b.icon}<sup>${g.owned[b.id]}</sup></span>`).join(''); }
let lastRank='';
function gain(x){ g.cash+=x; g.total+=x; g.lifetime+=x; }

let tab='';
const isSector=t=>g.sectors.includes(t),isTer=t=>isSector(t)&&!isPl(t);
function renderTabs(){
  const fixed=[['filiales','🏢 Filiales'],['pays','🌍 Pays'],['bourse','📈 Bourse'],['quetes','📅 Quêtes'],['talents','🌳 Compétences'],['classement','🏅 Classement'],['succes','🏆 Succès'],['params','⚙️ Paramètres']];
  if(exiled()){ [ 'filiales','pays','bourse','talents' ].forEach(k=>{ const i=fixed.findIndex(x=>x[0]===k); if(i>=0)fixed.splice(i,1); }); }
  const btn=(id,l,t)=>`<button data-t="${id}" class="${tab===id?'on':''}" title="${t||''}">${l}</button>`,
    secBtn=id=>btn(id,sector(id).icon+' '+sector(id).name,sector(id).name),
    ter=g.sectors.filter(x=>!isPl(x)).sort((a,b)=>(SPRICE[a]||0)-(SPRICE[b]||0)), pls=g.sectors.filter(isPl);
  const row1=exiled()?'<button data-go="earth" title="Retourner sur Terre">🌍 Terre</button>':ter.map(secBtn).join('');
  const away=!exiled()&&g.colSec&&g.colSec.length;
  const row2=btn('planetes',spOk()?'🗺️ Mondes':'🔒 ???','Carte de tes conquêtes')+(away?'<button data-go="col" title="Retourner dans les colonies">🪐 Colonies</button>':'')+pls.map(secBtn).join('');
  $('tabs').innerHTML='<div class="tabrow"><span class="tabcap">Mes entreprises</span><div class="tabset">'+row1+'</div></div>'+
    '<div class="tabrow"><span class="tabcap">Mes conquêtes</span><div class="tabset">'+row2+'</div></div>'+
    '<div class="tabrow menu"><span class="tabcap">Gestion</span><div class="tabset">'+fixed.map(([id,l])=>btn(id,l)).join('')+'</div></div>';
}
const THEME_KEY='mon-entreprise-theme';
function applyTheme(t){ document.body.classList.toggle('light',t==='light'); const b=document.getElementById('theme-btn'); if(b){ b.textContent=t==='light'?'☀️':'🌙'; b.title=t==='light'?'Passer en thème sombre':'Passer en thème clair'; } }
(function(){ let t=null; try{ t=localStorage.getItem(THEME_KEY); }catch(e){} if(!t)t='dark'; applyTheme(t);
  const b=document.getElementById('theme-btn'); if(b)b.addEventListener('click',()=>{ const n=document.body.classList.contains('light')?'dark':'light'; try{ localStorage.setItem(THEME_KEY,n); }catch(e){} applyTheme(n); }); })();
function setTab(t){
  tab=t; renderTabs();
  document.querySelectorAll('[data-tab]').forEach(el=>el.classList.toggle('off',!(el.dataset.tab==='sector'?isTer(tab):el.dataset.tab==='planet'?isPl(tab)&&isSector(tab):el.dataset.tab===tab)));
  if(!isTer(tab)){ $('buildings').innerHTML=''; $('scene').innerHTML=''; }
  if(isPl(tab)&&isSector(tab))buildPlanetTab();
  if(tab==='params'){ $('set-name').value=g.company; loadInbox(); }
  if(tab==='holding')renderHolding(); if(tab==='succes')renderStats();
  if(tab==='talents')renderTalents(); if(tab==='pays')renderCountries(); if(tab==='quetes')renderQuests(); if(tab==='planetes')buildPlanets();
  if(isTer(tab)){ build(); buildTiers(); drawScene(); $('worklbl').textContent=sector(tab).icon+' '+sector(tab).work; }
  render();
}
function sectorPrice(id){ return Math.ceil((SPRICE[id]||6e4)*cfx('secPrice')*Math.pow(0.95,tl('sec1'))); }

const nextPlanet=()=>(spOk())?PLANETS.find(p=>!g.sectors.includes(p.id)&&!(g.colSec||[]).includes(p.id)):null;
const sparkSvg=h=>{ if(h.length<2)return ''; const w=110,hh=22,pts=h.map((v,i)=>(i/(h.length-1)*w).toFixed(1)+','+(hh-Math.max(0,Math.min(1,(v-0.02)/1.98))*hh).toFixed(1)).join(' '); return `<svg class="spk" width="${w}" height="${hh}" viewBox="0 0 ${w} ${hh}"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`; };
let plSel=-1,plLastId=null;
const TIC={plain:'',ore:'⛏️',ice:'🧊',geo:'🌋',sun:'☀️'},TNAME={plain:'Terrain plat',ore:'Gisement de minerai',ice:'Champ de glace',geo:'Faille géothermique',sun:'Dune ensoleillée'};
function buildPlanetTab(){
  const id=tab,P=sector(id); if(!P||!P.planet)return; const s=pst(id); plSel=-1;
  $('pl-title').textContent=P.icon+' '+P.name; $('pl-desc').textContent=P.desc+' · monnaie : '+P.cur.name+' ('+P.cur.sym+') · rien ne vient de la Terre ni des autres mondes';
  $('pl-help').onclick=startTuto; { const pi=$('pl-intro'); if(pi){ pi.style.display=PV_LIVE.includes(id)?'':'none'; pi.onclick=()=>playPlanetIntro(id); } } $('pl-docb').textContent=s.d?PDOC[s.d].i+' Doctrine '+PDOC[s.d].n.toLowerCase():'';
  $('pl-doc').classList.toggle('hidden',!!s.d); $('pl-main').classList.toggle('hidden',!s.d);
  $('pl-doc').innerHTML='<div class="label">Choisis la doctrine de cette colonie (définitif) <button class="i" data-i="p_doc" aria-label="Plus d\'infos">i</button></div><div class="pl-docs">'+Object.keys(PDOC).map(k=>`<div class="item" data-doc="${k}"><div class="ic">${PDOC[k].i}</div><div class="info"><div class="name">${PDOC[k].n}</div><div class="desc">${PDOC[k].d}</div></div><button>Choisir</button></div>`).join('')+'</div>';
  $('pl-map').innerHTML=Array.from({length:PN},(_,i)=>`<button class="tile" data-i="${i}"><span class="tt"></span><span class="tb"></span><span class="tl"></span></button>`).join('');
  $('pl-side').dataset.k=''; $('pl-con').innerHTML=''; delete $('pl-con').dataset.ids; $('pl-spk').dataset.k='';
}

// ---- Graphismes de la carte : tuiles illustrées (SVG) ----
const SV=(inner,cls)=>`<svg viewBox="0 0 64 64" class="${cls||''}" aria-hidden="true">${inner}</svg>`;
function terrArt(T,i,planet){ // sol de la case : décor discret propre à chaque monde (la case reste grise)
  const r=n=>{ const x=Math.sin(i*97.13+n*31.7)*43758.5453; return x-Math.floor(x); };
  let h=''; const f1=n=>n.toFixed(1);
  if(planet==='mars'){ for(let n=0;n<3;n++){ const y=14+n*17+r(n)*6,x=r(n+4)*14; h+=`<path d="M${f1(x)} ${f1(y)} Q${f1(x+16)} ${f1(y-9)} ${f1(x+32)} ${f1(y)} T${f1(x+60)} ${f1(y-2)}" fill="none" stroke="#e0824c" stroke-opacity=".28" stroke-width="2.2" stroke-linecap="round"/>`; } for(let n=0;n<3;n++)h+=`<circle cx="${f1(6+r(n+9)*52)}" cy="${f1(6+r(n+13)*52)}" r="${f1(1+r(n+3)*1.6)}" fill="#00000040"/>`; }
  else if(planet==='venus'){ for(let n=0;n<3;n++)h+=`<ellipse cx="${f1(8+r(n)*48)}" cy="${f1(8+r(n+9)*48)}" rx="${f1(10+r(n+3)*10)}" ry="${f1(3+r(n+5)*3)}" fill="#ffe9a0" fill-opacity=".16"/>`; h+=`<path d="M6 ${f1(20+r(2)*20)} Q32 ${f1(10+r(3)*20)} 58 ${f1(26+r(4)*16)}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2.4" stroke-linecap="round"/>`; }
  else if(planet==='europe'){ for(let n=0;n<2;n++){ const x=6+r(n)*30,y=6+r(n+7)*30; h+=`<path d="M${f1(x)} ${f1(y)} L${f1(x+10+r(n+2)*8)} ${f1(y+8)} L${f1(x+6)} ${f1(y+20)} L${f1(x+22)} ${f1(y+26)}" fill="none" stroke="#d6f0ff" stroke-opacity=".38" stroke-width="1.3" stroke-linejoin="round"/>`; } h+=`<circle cx="${f1(10+r(5)*44)}" cy="${f1(10+r(6)*44)}" r="2.2" fill="#ffffff" fill-opacity=".18"/>`; }
  else if(planet==='titan'){ for(let n=0;n<3;n++){ const y=14+n*16+r(n)*5; h+=`<path d="M4 ${f1(y)} q9 -5 18 0 t18 0 t18 0" fill="none" stroke="#ffb35c" stroke-opacity=".26" stroke-width="1.6" stroke-linecap="round"/>`; } h+=`<ellipse cx="${f1(14+r(8)*36)}" cy="${f1(14+r(9)*36)}" rx="${f1(5+r(3)*4)}" ry="${f1(2.4+r(4)*2)}" fill="#1a0e04" fill-opacity=".35"/>`; }
  else if(planet==='proxima'){ for(let n=0;n<3;n++){ const x=8+r(n)*48,y=8+r(n+9)*48,k=2+r(n+3)*3; h+=`<path d="M${f1(x)} ${f1(y-k*1.6)} L${f1(x+k)} ${f1(y)} L${f1(x)} ${f1(y+k*1.6)} L${f1(x-k)} ${f1(y)}Z" fill="#c9a4ff" fill-opacity=".34" stroke="#e8d8ff" stroke-opacity=".4" stroke-width=".8"/>`; } }
  else { for(let n=0;n<3;n++){ const cx=6+r(n)*52,cy=6+r(n+9)*52,rr=2.5+r(n+3)*5; h+=`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(rr*0.6).toFixed(1)}" fill="#00000030" stroke="#ffffff12"/>`; } }
  return SV(h,'terr');
}
const BART={
  sol:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="30" y="40" width="4" height="15" fill="#8a96ac" stroke="#4b5568"/><polygon points="6,40 58,40 50,14 14,14" fill="#1a3f82" stroke="#8cb8ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 27 H53 M9 33.5 H56 M24 14 L20 40 M32 14 V40 M40 14 L44 40" stroke="#8cb8ff" stroke-opacity=".6"/><polygon points="14,14 28,14 22,40 6,40" fill="#fff" opacity=".16"/><circle cx="52" cy="10" r="4" fill="#ffd54a"/>',
  geo:()=>'<rect x="22" y="30" width="20" height="26" rx="3" fill="#5b6679" stroke="#8d99b0" stroke-width="1.5"/><rect x="26" y="22" width="12" height="9" fill="#7a8599"/><path d="M28 20 Q24 12 29 8 M36 20 Q40 12 35 8" stroke="#ffd0b0" stroke-width="2.5" fill="none" stroke-linecap="round" class="steam"/><circle cx="32" cy="43" r="6" fill="#ff7a45" class="glow"/>',
  mine:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><path d="M8 54 L14 28 H50 L56 54 Z" fill="#6b5236" stroke="#3a2b19" stroke-width="1.6" stroke-linejoin="round"/><path d="M22 54 V40 Q22 32 32 32 Q42 32 42 40 V54 Z" fill="#171109" stroke="#3a2b19"/><path d="M14 28 L22 14 H42 L50 28" fill="#8a6a42" stroke="#3a2b19" stroke-width="1.6" stroke-linejoin="round"/><path d="M26 22 L38 22" stroke="#ffd488" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="22" r="0" /><g transform="translate(46 12) rotate(35)"><rect x="-1.5" y="0" width="3" height="18" rx="1.5" fill="#b9c3d6"/><path d="M-9 0 Q0 -9 9 0 Q0 -4 -9 0Z" fill="#e7edf7" stroke="#6a7488"/></g>',
  ref:()=>'<rect x="8" y="30" width="48" height="26" rx="2.5" fill="#56617a" stroke="#8d99b0" stroke-width="1.5"/><rect x="14" y="14" width="8" height="18" fill="#6c7892"/><rect x="28" y="20" width="8" height="12" fill="#6c7892"/><circle cx="18" cy="11" r="4" fill="#cfd6e4" opacity=".7" class="smoke"/><circle cx="32" cy="17" r="3.2" fill="#cfd6e4" opacity=".7" class="smoke s2"/><rect x="14" y="40" width="9" height="7" rx="1" fill="#ffd36e" opacity=".9"/><rect x="28" y="40" width="9" height="7" rx="1" fill="#ffd36e" opacity=".9"/><rect x="42" y="40" width="9" height="16" rx="1" fill="#2e3547"/>',
  hab:()=>'<path d="M7 52 A25 25 0 0 1 57 52 Z" fill="#8fd0ff" fill-opacity=".22" stroke="#cfeeff" stroke-width="2"/><rect x="7" y="52" width="50" height="5" rx="2" fill="#5b6679"/><rect x="20" y="40" width="9" height="12" fill="#e7edf7"/><rect x="33" y="34" width="11" height="18" fill="#cdd7e8"/><rect x="22" y="43" width="4" height="4" fill="#ffd36e"/><rect x="36" y="38" width="4" height="4" fill="#ffd36e"/><rect x="36" y="45" width="4" height="4" fill="#ffd36e"/>',
  farm:()=>'<path d="M7 52 A25 25 0 0 1 57 52 Z" fill="#4ade80" fill-opacity=".2" stroke="#7cf0a6" stroke-width="2"/><rect x="7" y="52" width="50" height="5" rx="2" fill="#5b6679"/><g stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M18 52 V42 M18 46 L13 42 M18 45 L23 41"/><path d="M32 52 V36 M32 43 L26 38 M32 41 L38 36"/><path d="M46 52 V43 M46 47 L41 43 M46 46 L51 42"/></g>',
  sto:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="8" y="30" width="20" height="24" rx="4" fill="#7886a2" stroke="#3b455a" stroke-width="1.6"/><rect x="32" y="22" width="24" height="32" rx="4" fill="#5d6a86" stroke="#3b455a" stroke-width="1.6"/><path d="M8 38 H28 M8 46 H28 M32 31 H56 M32 40 H56 M32 48 H56" stroke="#3b455a" stroke-opacity=".7"/><rect x="11" y="24" width="14" height="6" rx="2" fill="#97a5c2" stroke="#3b455a"/><rect x="36" y="16" width="16" height="6" rx="2" fill="#97a5c2" stroke="#3b455a"/><circle cx="18" cy="42" r="2" fill="#ffd36e"/>',
  pad:()=>'<rect x="10" y="30" width="44" height="26" rx="2" fill="#4c566e" stroke="#8d99b0" stroke-width="1.4"/><polygon points="6,30 58,30 54,18 10,18" fill="#e2564f"/><path d="M18 18 L16 30 M28 18 L28 30 M38 18 L40 30 M48 18 L52 30" stroke="#fff" stroke-opacity=".8" stroke-width="3"/><rect x="26" y="38" width="12" height="18" fill="#2a3144"/><circle cx="46" cy="41" r="3.2" fill="#ffd36e"/>',
  lab:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="10" y="32" width="44" height="23" rx="3" fill="#56617c" stroke="#2f374a" stroke-width="1.5"/><path d="M14 32 A18 18 0 0 1 50 32 Z" fill="#a8d4ff" fill-opacity=".35" stroke="#cfeeff" stroke-width="1.6"/><g fill="none" stroke="#6fd0ff" stroke-width="1.8"><ellipse cx="32" cy="24" rx="10" ry="4"/><ellipse cx="32" cy="24" rx="10" ry="4" transform="rotate(60 32 24)"/><ellipse cx="32" cy="24" rx="10" ry="4" transform="rotate(120 32 24)"/></g><circle cx="32" cy="24" r="2.2" fill="#fff"/><rect x="26" y="42" width="12" height="13" fill="#232a3c"/>',
  shd:()=>'<path d="M6 54 A26 26 0 0 1 58 54" fill="none" stroke="#6fd0ff" stroke-width="3" class="pulse"/><path d="M13 54 A19 19 0 0 1 51 54" fill="none" stroke="#6fd0ff" stroke-opacity=".55" stroke-width="2"/><rect x="28" y="34" width="8" height="22" rx="2" fill="#6f7c96" stroke="#9aa7c0"/><circle cx="32" cy="30" r="5" fill="#6fd0ff" class="pulse"/><rect x="14" y="48" width="6" height="8" fill="#59667f"/><rect x="44" y="48" width="6" height="8" fill="#59667f"/>',
  ant:()=>'<rect x="29" y="34" width="6" height="22" fill="#7a8599"/><rect x="20" y="54" width="24" height="3" rx="1.5" fill="#5b6679"/><path d="M12 26 Q32 52 52 26 Z" fill="#e7edf7" stroke="#9aa7c0" stroke-width="1.6"/><circle cx="32" cy="30" r="2.6" fill="#ff5a5a" class="pulse"/><path d="M42 16 Q50 20 50 28 M46 10 Q58 16 58 28" fill="none" stroke="#7cc4ff" stroke-width="1.8" stroke-linecap="round" class="waves"/>',
  rec:()=>'<circle cx="32" cy="28" r="20" fill="none" stroke="#f7c948" stroke-width="2.6" class="spin"/><g class="spin" stroke="#f7c948" stroke-width="1.4"><path d="M32 8V48M12 28H52M18 14L46 42M46 14L18 42"/></g><g fill="#ff6b8a"><circle cx="32" cy="8" r="2.6"/><circle cx="52" cy="28" r="2.6"/><circle cx="32" cy="48" r="2.6"/><circle cx="12" cy="28" r="2.6"/></g><path d="M22 58 L32 28 L42 58" fill="none" stroke="#9aa7c0" stroke-width="2.4"/>',
  spcL:()=>'<path d="M6 56 H58" stroke="#5b6679" stroke-width="4"/><path d="M8 52 L54 16" stroke="#9aa7c0" stroke-width="5" stroke-linecap="round"/><path d="M8 52 L54 16" stroke="#e7edf7" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 4" class="rail"/><path d="M20 56 V44 M34 56 V33 M46 56 V24" stroke="#7a8599" stroke-width="3.5"/><circle r="3.4" fill="#ffd36e" class="shot"><animateMotion dur="1.6s" repeatCount="indefinite" path="M10 50 L52 17"/></circle>',
  spcG:()=>'<rect x="28" y="22" width="8" height="34" fill="#7a8599" stroke="#9aa7c0"/><polygon points="26,22 38,22 32,8" fill="#cfd6e4"/><rect x="18" y="52" width="28" height="5" rx="2" fill="#5b6679"/><circle cx="32" cy="30" r="3" fill="#ffd36e" class="pulse"/><path d="M20 36 Q32 28 44 36" fill="none" stroke="#7cc4ff" stroke-width="1.8" class="waves"/>'
};
const PART={ // illustrations propres à chaque monde (extraction + laboratoire) ; centrale et entrepôt sont teintés en CSS
  mars:{
    mine:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="26" y="20" width="12" height="36" rx="2" fill="#8d99b0" stroke="#4b5568" stroke-width="1.4"/><path d="M26 30 H38 M26 40 H38" stroke="#4b5568"/><rect x="30" y="8" width="4" height="14" fill="#c7d0e0"/><path d="M38 28 H52 V44" fill="none" stroke="#9fb0cc" stroke-width="3" stroke-linecap="round"/><path d="M52 50 C48 44 46 41 52 36 C58 41 56 44 52 50Z" fill="#5ec8ff" stroke="#bdeaff" class="pulse"/><circle cx="32" cy="14" r="3" fill="#ffd36e" class="pulse"/>',
    lab:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="8" y="34" width="48" height="21" rx="3" fill="#6c4f48" stroke="#3c2a26" stroke-width="1.5"/><path d="M12 34 A20 20 0 0 1 52 34 Z" fill="#7fe39a" fill-opacity=".35" stroke="#c9f7d5" stroke-width="1.6"/><path d="M32 34 V20 M32 26 Q24 24 22 18 M32 22 Q40 20 42 14" fill="none" stroke="#49c76a" stroke-width="2.4" stroke-linecap="round"/><circle cx="22" cy="18" r="2.6" fill="#8ff0a8"/><circle cx="42" cy="14" r="2.6" fill="#8ff0a8"/><rect x="26" y="42" width="12" height="13" fill="#2b1d1a"/>'
  },
  venus:{
    mine:()=>'<path d="M32 4 C48 4 52 22 40 30 H24 C12 22 16 4 32 4Z" fill="#f2c94c" stroke="#8a6a12" stroke-width="1.6"/><path d="M20 12 Q32 18 44 12" stroke="#fff" stroke-opacity=".5" fill="none"/><path d="M26 30 L29 40 H35 L38 30" fill="#6a7488" stroke="#3b455a"/><path d="M32 40 V50" stroke="#9ad45a" stroke-width="3"/><path d="M32 56 C28 50 28 48 32 44 C36 48 36 50 32 56Z" fill="#b6e34a" stroke="#6a8a1a" class="pulse"/>',
    lab:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="29" y="22" width="6" height="34" fill="#8d99b0" stroke="#4b5568"/><g class="spin" transform-origin="32 18"><circle cx="32" cy="18" r="3" fill="#e7edf7"/><path d="M32 18 L14 18 M32 18 L50 18 M32 18 L32 4" stroke="#c7d0e0" stroke-width="2.4"/><circle cx="14" cy="18" r="4.4" fill="#ff9a4a"/><circle cx="50" cy="18" r="4.4" fill="#ff9a4a"/><circle cx="32" cy="4" r="4.4" fill="#ff9a4a"/></g><path d="M8 50 Q16 44 24 50 M40 52 Q48 46 56 52" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" fill="none" class="waves"/>'
  },
  europe:{
    mine:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><path d="M6 54 L16 36 L26 54Z" fill="#cfeaff" stroke="#6fb4e0" stroke-width="1.4"/><path d="M34 54 L46 30 L58 54Z" fill="#b6dcf5" stroke="#6fb4e0" stroke-width="1.4"/><rect x="22" y="14" width="20" height="8" rx="2" fill="#8d99b0" stroke="#4b5568"/><path d="M26 22 L20 54 M38 22 L44 54" stroke="#7a8599" stroke-width="2.6"/><path d="M32 22 V50" stroke="#e7edf7" stroke-width="3.4" stroke-dasharray="3 3" class="rail"/><path d="M29 50 H35 L32 57Z" fill="#6fd0ff"/>',
    lab:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="8" y="34" width="48" height="21" rx="3" fill="#4a6b86" stroke="#26394a" stroke-width="1.5"/><path d="M12 34 A20 20 0 0 1 52 34 Z" fill="#a8e4ff" fill-opacity=".4" stroke="#d8f3ff" stroke-width="1.6"/><path d="M24 30 Q28 24 32 30 T40 30" fill="none" stroke="#5ee6c6" stroke-width="2.4" stroke-linecap="round" class="waves"/><path d="M26 22 L30 26 L26 30 M38 22 L34 26 L38 30" stroke="#ff9ad0" stroke-width="2" fill="none"/><circle cx="32" cy="42" r="4" fill="#5ee6c6" class="pulse"/>'
  },
  titan:{
    mine:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="8" y="48" width="48" height="6" rx="2" fill="#5b4a3a"/><path d="M30 48 L26 24 H38 L34 48Z" fill="#7a8599" stroke="#3b455a" stroke-width="1.4"/><g class="rock" transform-origin="32 24"><rect x="10" y="20" width="38" height="5" rx="2" fill="#e08a3c" stroke="#7a4310"/><path d="M12 22 V38" stroke="#c7d0e0" stroke-width="2.4"/><circle cx="12" cy="40" r="3.4" fill="#2c1d12"/></g><circle cx="48" cy="52" r="3.4" fill="#2c1d12" class="pulse"/>',
    lab:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="24" y="14" width="16" height="40" rx="6" fill="#9aa7c0" stroke="#4b5568" stroke-width="1.5"/><path d="M24 26 H40 M24 38 H40" stroke="#4b5568"/><ellipse cx="32" cy="34" rx="26" ry="6" fill="none" stroke="#e08a3c" stroke-width="3" transform="rotate(-12 32 34)"/><path d="M32 14 C28 8 30 4 32 2 C34 4 36 8 32 14Z" fill="#ff9a2a" class="pulse"/>'
  },
  proxima:{
    mine:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><path d="M32 56 V32" stroke="#8d99b0" stroke-width="4"/><path d="M10 14 Q32 50 54 14 Z" fill="#dfe6f5" stroke="#8d99b0" stroke-width="1.6"/><circle cx="32" cy="28" r="3" fill="#5ee6ff" class="pulse"/><path d="M44 12 Q54 14 56 24 M48 4 Q62 8 64 24" fill="none" stroke="#c28bff" stroke-width="2" stroke-linecap="round" class="waves"/>',
    lab:()=>'<ellipse cx="32" cy="57" rx="19" ry="4" fill="#000" opacity=".35"/><rect x="8" y="36" width="48" height="19" rx="3" fill="#4d4a7a" stroke="#26244a" stroke-width="1.5"/><path d="M12 36 A20 20 0 0 1 52 36 Z" fill="#c9b8ff" fill-opacity=".35" stroke="#e5dcff" stroke-width="1.6"/><g transform="rotate(-35 32 30)"><rect x="29" y="12" width="6" height="22" rx="2" fill="#dfe6f5" stroke="#8d99b0"/></g><circle cx="48" cy="16" r="2.4" fill="#fff" class="pulse"/><circle cx="14" cy="14" r="1.6" fill="#ffe9a8" class="pulse"/>'
  }
};
const bArt=(k,id)=>{ const alt=PART[id]&&PART[id][k]; return SV((k==='spc'?(id==='lune'?BART.spcL():BART.spcG()):(alt||BART[k])()),'bld b-'+k+' pa-'+id); };
function bStat(id,i){ // ce que produit un bâtiment, en clair
  const s=pst(id),x=s.map[i]; if(!x)return ''; const k=x[0],m=lvM(x[1]),T=pter(id)[i],b=pbase(id),st=pstat(id),r1=n=>Math.round(n*10)/10; let t='';
  if(k==='sol')t='⚡ +'+r1(4*m*(T.t==='sun'?1.5:1)*pEvFx(s,'gen'))+' énergie'; else if(k==='geo')t='⚡ +'+r1(14*m*pEvFx(s,'gen'))+' énergie';
  else if(k==='mine'&&b.mine){ const lbv=plLab(id,s,i),jt=id==='venus'&&s.jet===(i%PW); t=pcu(id).ic+' +'+r1(0.8*2*m*lbv*(jt?1+Math.min(1.2,0.5+0.1*b.labs):1)*(isDeep(s,i)?DEEP.prod:1)/b.mine*st.mineR)+' '+pcu(id).low+'/s'+(isDeep(s,i)?' · 🌊 forage profond':'')+(lbv>1?' (labo voisin +'+Math.round((lbv-1)*100)+' %)':'')+(jt?' · 🌀 jet-stream +'+Math.round(Math.min(1.2,0.5+0.1*b.labs)*100)+' %':''); }
  else if(k==='ref'){ const am=plAdj(i).filter(j=>s.map[j]&&s.map[j][0]==='mine').length; t='💠 +'+r1(b.ref?1.2*m*(1+0.15*Math.min(4,am))/b.ref*st.refR/st.ratio:0)+' alliage/s · '+am+' mine(s) voisine(s)'; }
  else if(k==='hab')t='👥 loge '+Math.round(8*m)+' colons'; else if(k==='farm')t='🌱 ancienne serre (démolis-la pour être remboursé)';
  else if(k==='sto')t='📦 +'+Math.round(120*m)+' stockage'; else if(k==='pad'){ const as=plAdj(i).some(j=>s.map[j]&&s.map[j][0]==='sto'); t='🏪 +'+Math.round(6*m*(as?2:1))+' % sur les prix'+(as?' (entrepôt voisin)':''); }
  else if(k==='lab')t=id==='mars'?'🌱 +'+Math.round(5*m)+' % d\'eau et de stockage (toute la colonie)':id==='venus'?'🌀 jet-stream : +'+Math.round(Math.min(1.2,0.5+0.1*b.labs)*100)+' % sur la colonne balayée':id==='europe'?'🧪 '+(s.dis||0)+' découverte(s) sur 30':id==='titan'?'⛽ +'+Math.round(4*m)+' % de prix de vente (toutes colonies)':id==='proxima'?'🔭 +'+Math.round(10*m)+' % aux voisines · +'+Math.round(3*m)+' % de prix':'🔬 +'+Math.round(10*m)+' % aux mines voisines'; else if(k==='shd')t='🛡️ incidents −'+Math.round((1-1/(1+0.12*m))*100)+' % de durée'; else if(k==='ant')t='📡 contrats +'+Math.round(8*m)+' % de valeur, +'+Math.round(10*m)+' % de fréquence'; else if(k==='rec')t='🎡 loge '+Math.round(4*m)+' colons · +'+Math.round(3*m)+' % de rendement'; else if(k==='spc')t='Niveau '+x[1]+' : effet qui grandit à chaque niveau';
  if(BLD[k].wk&&st.pw<0.999)t+='<br>⚠️ tourne à '+Math.round(st.pw*100)+' % ('+(st.eta<0.999?'manque d\'énergie':'manque de colons')+')';
  return t;
}
function renderSide(id,s){
  const box=$('pl-side'),r1=n=>Math.round(n*10)/10;
  if(plSel<0){ box.innerHTML='<p class="hint">👆 Clique une case de la carte pour construire ou améliorer.</p>'; return; }
  const T=pter(id)[plSel],x=s.map[plSel],c=plSel%PW,r=Math.floor(plSel/PW);
  let h=`<div class="sd-h"><span class="sd-i">${TIC[T.t]||'▫️'}</span><div><b>${TNAME[T.t]}</b>${T.t==='ore'?' · richesse '+'●'.repeat(T.r)+'○'.repeat(3-T.r):''}<div class="hint">Case ${c+1}-${r+1}</div></div></div>`;
  if(!x){ const stv=plStored(s); if(stv.length)h+='<div class="label">📦 Bâtiments rangés · à reposer gratuitement</div>'+stv.map((y,n)=>{ const d=bdef(id,y[0]); return `<div class="bcard"><div class="ic">${bArt(y[0],id)}</div><div class="info"><div class="name">${d.n} <span class="lvl">niv. ${y[1]} / 10</span></div><div class="desc">${d.d}</div></div><button data-act="put:${n}">Poser</button></div>`; }).join('')+'<p class="hint">Ils gardent leur niveau : repose-les là où leur bonus sert le plus.</p>'; h+='<div class="label">Construire</div>'+BORDER.filter(k=>!(BLD[k].only&&T.t!==BLD[k].only)&&!(k==='spc'&&plCnt(s,'spc'))).map(k=>{ const d=bdef(id,k); if(!bOpen(s,k))return `<div class="bcard locked"><div class="ic">🔒</div><div class="info"><div class="name">${d.n}</div><div class="desc">Se débloque au chapitre ${BU[k]+1} de la campagne</div></div></div>`; return `<div class="bcard"><div class="ic">${bArt(k,id)}</div><div class="info"><div class="name">${d.n}</div><div class="desc">${d.d}</div></div><button data-act="b:${k}"><span class="cc"></span></button></div>`; }).join(''); }
  else{ const d=bdef(id,x[0]); h+=`<div class="bcard cur"><div class="ic">${bArt(x[0],id)}</div><div class="info"><div class="name">${d.n} <span class="lvl">niv. ${x[1]} / 10</span></div><div class="desc">${d.d}</div><div class="sd-stat"></div></div></div>`+
    (s.bad&&s.bad[plSel]===1?'<p class="hint">☄️ Endommagé par une météorite : production −50 %.</p><button class="sd-btn" data-act="fix">🔧 Réparer · <span class="cc"></span></button>':'')+(s.bad&&s.bad[plSel]===2?'<p class="hint">⚙️ En panne : ce bâtiment ne produit plus.</p><button class="sd-btn" data-act="fix">🔧 Relancer (gratuit)</button>':'')+
    (prixFixe(id)&&x[0]==='mine'&&!(s.bad&&s.bad[plSel])?(isDeep(s,plSel)?'<button class="sd-btn" data-act="deep">🧊 Remonter en surface</button>':`<button class="sd-btn" data-act="deep">🌊 Forer en profondeur</button><p class="hint">Production ×${DEEP.prod}, mais énergie ×${DEEP.dem} et risque de panne.</p>`):'')+
    (x[1]<10?`<button class="sd-btn" data-act="up">Améliorer → niv. ${x[1]+1} · <span class="cc"></span></button>`:'<p class="hint">Niveau maximum atteint.</p>')+(s.bad&&s.bad[plSel]?'':`<button class="sd-btn" data-act="store">📦 Ranger pour le déplacer (gratuit)</button>`)+`<button class="sd-btn ghost" data-act="del">Démolir (rend 40 %)</button>`; }
  box.innerHTML=h;
}
function updatePlanet(){
  pvAuto(tab);
  { const top=document.querySelector('.top'); if(top)document.documentElement.style.setProperty('--toph',(getComputedStyle(top).position==='sticky'?top.offsetHeight+8:8)+'px'); } // les colonnes restent sous la barre du haut
  const id=tab,s=pst(id),st=pstat(id),r1=n=>Math.round(n*10)/10;
  if(!s.d)return;
  { const pc=$('pl-cat'); if(pc){ const on=id==='lune'&&st.sp>0,pill=pc.closest('.pill'); pill.style.display=on?'':'none';
      if(on){ const per=st.cper,shot=plSell(id,'raw',0.4,0.9,true)+plSell(id,'rf',0.4,0.9,true); setTx(pc,'dans '+Math.max(0,Math.ceil(per-(s.au||0)))+' s · +'+fmtS(id,shot)); setTx($('pl-cat2'),'envoie ⛏️ '+Math.floor(s.raw*0.4)+''); } } }
  { const cv=$('pl-curves'),ph=CRV[id]; if(cv){ const key=id+':'+(ph?ph.n:0)+':'+(id==='lune'&&st.sp>0?1:0);
      if(cv.dataset.k!==key){ cv.dataset.k=key; const cat=id==='lune'&&st.sp>0,
        defs=CRV_DEFS(id,cat).filter(d=>!(prixFixe(id)&&d[0]==='mk'));
        cv.innerHTML=defs.map(([k,t,f])=>{ const a=(ph&&ph.d[k])||[],last=a.length?a[a.length-1]:0;
          let pts='',area=''; if(a.length>1){ const mn=Math.min(...a),mx=Math.max(...a),rg=mx-mn||1,W=150,H=36; const P=a.map((v,i)=>[(i/(a.length-1)*W).toFixed(1),(H-2-(v-mn)/rg*(H-6)).toFixed(1)]); pts=P.map(p=>p.join(',')).join(' '); area=pts+' '+W+','+H+' 0,'+H; }
          return `<div class="crv" data-k="${k}" title="Cliquer pour agrandir"><div class="crv-h"><span>${t}</span><b>${a.length?f(last):'—'}</b></div><svg viewBox="0 0 150 36" preserveAspectRatio="none"><polygon points="${area}" fill="currentColor" opacity=".12"/><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg></div>`; }).join(''); } } }
  { const el=$('pl-stats'); if(el){ const F=n=>fmtS(id,n),row=(a,b)=>`<div class="srow"><span>${a}</span><b>${b}</b></div>`,u=n=>Math.floor(n).toLocaleString('fr-FR');
      const inc=((st.mineR+0.3-st.refR)*st.unit+st.refR/st.ratio*5*st.unit)*s.mk,cat=id==='lune'&&st.sp>0,per=40/(1+st.sp);
      const shot=cat?plSell(id,'raw',0.4,0.9,true)+plSell(id,'rf',0.4,0.9,true):0;
      const html='<div class="sgrp">Rendement</div>'+row('💰 Valeur produite / s','≈ '+F(inc))+row('📦 Stock '+pcu(id).de,Math.round(100*s.raw/Math.max(1,st.cap))+' %')+row('⚙️ Efficacité (énergie)',Math.round(100*st.pw)+' %')+(prixFixe(id)?'':row('💹 Cours · record',Math.max(1,Math.round(s.mk*50))+' · record '+Math.max(1,Math.round((s.bestMk||1)*50))))+
        '<div class="sgrp">Ventes à la main</div>'+row('Unités vendues',u(s.soldU||0))+row('Crédits encaissés',F(s.soldR||0))+row('Meilleure vente',F(s.bestSale||0))+
        '';
      if(el.dataset.k!==html){ el.dataset.k=html; el.innerHTML=html; } } }
  setTx($('pl-en'),r1(st.supply)+' / '+r1(st.demand)); $('pl-en').closest('.pill').classList.toggle('bad',st.eta<0.999);
  setTx($('pl-pop'),Math.floor(s.pop)+' / '+Math.floor(st.popCap+1e-9)+(s.pop<st.popCap-0.5?' ↗':'')+(st.w<0.999?' · besoin '+Math.ceil(st.wk-1e-9):'')); $('pl-pop').closest('.pill').classList.toggle('bad',st.w<0.999);
  const net=st.food-st.eat; setTx($('pl-fd'),Math.floor(s.fd)+' · '+(net>=0?'+':'')+r1(net)+'/s'); $('pl-fd').closest('.pill').classList.toggle('bad',net<0&&s.fd<40);
  { const c=pcu(id),pil=$('pl-raw').closest('.pill'),ic=pil.querySelector('span'),sm=pil.querySelector('small'); if(ic.textContent!==c.ic)ic.textContent=c.ic; if(sm.firstChild.textContent!==c.cap+' ')sm.firstChild.textContent=c.cap+' '; pil.title=c.cap+' en stock / capacité'; }
  setTx($('pl-raw'),Math.floor(s.raw)+' / '+st.cap+' · +'+r1(st.mineR+0.3)+'/s'); setTx($('pl-rf'),Math.floor(s.rf)+' / '+st.cap+(st.refR?' · +'+r1(st.refR/st.ratio)+'/s':''));
  const tr=s.hist.length>1?(s.mk>s.hist[s.hist.length-2]+0.005?'↗':s.mk<s.hist[s.hist.length-2]-0.005?'↘':'→'):'→';
  { const fx=prixFixe(id),box=$('pl-mkt'); if(fx)s.mk=1; setTx(box.querySelector('.label').firstChild,fx?'🏷️ Prix de vente ':'💹 Cours du marché '); setTx(box.querySelector('.hint'),fx?'Prix fixe : vends quand tu veux.':'Vendre ne fait pas baisser le cours : vends quand il est haut.'); $('pl-spk').style.display=fx?'none':''; }
  setTx($('pl-mk'),Math.max(1,Math.round(s.mk*50))+' '+sector(id).cur.sym+(prixFixe(id)?' · fixe':' '+tr)); $('pl-mk').style.color=tr==='↗'?'#4ade80':tr==='↘'?'#f87171':''; { const sp=$('pl-spk'),k=s.hist.length+':'+s.hist[s.hist.length-1]+':'+Math.floor(s.t); if(sp.dataset.k!==k){ sp.dataset.k=k; sp.innerHTML=sparkSvg(s.hist); } }
  { const tc=$('pl-terra'); if(tc){ const on=id==='mars'; tc.style.display=on?'':'none'; if(on){ const k=terraStage(s),nx=TERRA[k+1],v=s.terra||0,prev=TERRA[k].at,pc=nx?Math.min(100,100*(v-prev)/(nx.at-prev)):100,fr=Math.min(1,[0,.35,.6,.82,1][k]+(nx?pc/100*.15:0));
      const html=`<div class="tr-top"><div class="tr-ball"><i class="r"></i><i class="gr" style="opacity:${fr.toFixed(3)}"></i></div><div class="tr-info"><b>${TERRA[k].ic} ${TERRA[k].n}</b><small>${nx?'Prochain palier : '+nx.ic+' '+nx.n+' · '+Math.floor(v).toLocaleString('fr-FR')+' / '+nx.at.toLocaleString('fr-FR')+' 💧':'Terraformation terminée !'}</small><div class="tr-bar"><i style="width:${pc.toFixed(1)}%"></i></div></div></div><ul class="tr-list">${TERRA.slice(1).map((t,i)=>`<li class="${k>i?'ok':''}">${k>i?'✅':'⬜'} <b>${t.ic} ${t.n}</b> · ${t.fx}</li>`).join('')}</ul>`;
      if(tc.dataset.k!==html){ tc.dataset.k=html; $('pl-terra-body').innerHTML=html; }
      const bt=$('pl-terra-go'),inv=Math.floor(s.raw*0.5); bt.disabled=inv<10||!nx; setTx(bt,nx?'🌱 Investir '+inv.toLocaleString('fr-FR')+' 💧'+(pbase('mars').labs?' → compte '+Math.floor(inv*(1+0.1*pbase('mars').labs)).toLocaleString('fr-FR')+' (ateliers +'+Math.round(10*pbase('mars').labs)+' %)':''):'🌍 Planète terraformée'); } } }
  { const dc=$('pl-disc'); if(dc){ const on=prixFixe(id); dc.style.display=on?'':'none'; if(on){ const n=s.dis||0,got=Object.keys(DISC).filter(k=>dpk(s,k)>0).map(k=>DISC[k][0]+' ×'+dpk(s,k)).join(' · ');
      const html=(s.dp?'<p class="hint">Choisis un bonus, il est permanent :</p>'+DPAIRS[n%DPAIRS.length].map(k=>`<button class="pl-auto" type="button" data-disc="${k}">${DISC[k][0]} <b>${DISC[k][1]}</b> · ${DISC[k][2]}</button>`).join('')
        :`<p class="hint">${n>=30?'Toutes les découvertes sont faites.':pbase(id).labs?'Le labo cherche… '+Math.min(99,Math.floor(100*(s.dt||0)/120))+' %':'Construis un laboratoire pour faire des découvertes.'}</p>`)+(got?`<p class="hint">Acquis : ${got}</p>`:'');
      if(dc.dataset.k!==html){ dc.dataset.k=html; $('pl-disc-body').innerHTML=html; } } } }
  { const dv=$('pl-dive'); if(dv){ const on=id==='europe'; dv.style.display=on?'':'none'; if(on){ const k=diveStage(s),nx=DIVE[k+1],v=s.dive||0,prev=DIVE[k].at,pc=nx?Math.min(100,100*(v-prev)/(nx.at-prev)):100,depth=(k+pc/100*(nx?1:0))/4;
      const html=`<div class="dv-sea"><i class="dv-ice"></i><i class="dv-sub" style="top:${(8+depth*76).toFixed(1)}%">🤿</i>${DIVE.slice(1).map((x,i)=>`<span class="dv-mark${k>i?' ok':''}" style="top:${8+(i+1)*19}%">${x.ic}</span>`).join('')}</div><div class="tr-info"><b>${DIVE[k].ic} ${DIVE[k].n}</b><small>${nx?'Prochain palier : '+nx.ic+' '+nx.n+' · '+Math.floor(v).toLocaleString('fr-FR')+' / '+nx.at.toLocaleString('fr-FR')+' 🧊':'Tu as atteint le fond de l\'océan !'}</small><div class="tr-bar"><i style="width:${pc.toFixed(1)}%"></i></div><ul class="tr-list">${DIVE.slice(1).map((x,i)=>`<li class="${k>i?'ok':''}">${k>i?'✅':'⬜'} <b>${k>=i?x.n:'???'}</b> · ${x.fx}</li>`).join('')}</ul></div>`;
      if(dv.dataset.k!==html){ dv.dataset.k=html; $('pl-dive-body').innerHTML=html; }
      const bt=$('pl-dive-go'),inv=Math.floor(s.raw*0.5); bt.disabled=inv<10||!nx; setTx(bt,nx?'🤿 Plonger : investir '+inv.toLocaleString('fr-FR')+' 🧊'+(pbase(id).labs?' → compte '+Math.floor(inv*(1+0.1*pbase(id).labs)).toLocaleString('fr-FR')+' (labos +'+Math.round(10*pbase(id).labs)+' %)':''):'🪼 Océan entièrement exploré'); } } }
  { const sc=$('pl-sat'); if(sc){ const on=id==='titan'; sc.style.display=on?'':'none'; if(on){ const k=satStage(),nx=SAT[k+1],pc=nx?100*SAT_FROM.reduce((a,f)=>a+Math.min(1,satGot(f)/SAT_NEED[f]),0)/SAT_FROM.length:100,num=v=>Math.floor(v).toLocaleString('fr-FR');
      const html=`<div class="tr-info"><b>${SAT[k].ic} ${SAT[k].n}</b><small>${nx?'Prochaine étape : '+nx.ic+' '+nx.n:'La Station Saturne est terminée !'}</small><div class="tr-bar"><i style="width:${pc.toFixed(1)}%"></i></div></div><ul class="tr-list">${SAT.slice(1).map((x,i)=>`<li class="${k>i?'ok':''}">${k>i?'✅':'⬜'} <b>${x.ic} ${x.n}</b> · ${x.fx}</li>`).join('')}</ul>`;
      if(sc.dataset.k!==html){ sc.dataset.k=html; $('pl-sat-body').innerHTML=html; }
      SAT_FROM.forEach(f=>{ const bt=$('pl-sat-'+f),c=pcu(f),have=g.pl[f]?Math.floor(g.pl[f].raw):0,left=nx?SAT_NEED[f]-satGot(f):0,n=Math.min(have,left); bt.style.display=nx?'':'none'; bt.disabled=n<1; if(nx)setTx(bt,c.ic+' '+sector(f).name.split(' · ')[0]+' : '+num(satGot(f))+' / '+num(SAT_NEED[f])+(left<=0?' ✅':' · livrer '+num(n)+' (stock '+num(have)+')'));
        const au=$('pl-satauto-'+f),on2=satAuto(f); au.style.display=nx?'':'none'; au.classList.toggle('on',on2); setTx(au,(on2?'✅':'⬜')+' Livraison automatique'); }); } } }
  // conseil du moment
  { const nm=plCnt(s,'mine'); let tip;
    if(st.eta<0.999)tip='⚡ <b>Manque d\'énergie</b> : construis une <b>'+pcu(id).a.sol[0]+'</b> ('+pcu(id).a.sol[1]+').';
    else if(!nm)tip=pcu(id).ic+' Construis ton premier bâtiment d\'extraction (<b>'+pcu(id).a.mine[0]+'</b>) sur une case de la carte.';
    else if(s.raw>=st.cap*0.9)tip='📦 Stock presque plein : <b>vends</b>, ou construis un <b>'+pcu(id).a.sto[0]+'</b>.';
    else if(s.mk>1.15)tip='💹 Le cours est <b>haut</b> : bon moment pour vendre.';
    else if(s.mk<0.75)tip='💹 Le cours est <b>bas</b> : laisse le stock monter un peu.';
    else tip='🎯 Améliore tes meilleures cases, vise les contrats, et explore pour agrandir ta carte.';
    setHt($('pl-tip'),tip); }
  // carte
  const warn=st.pw<0.999;
  document.querySelectorAll('#pl-map .tile').forEach(el=>{ const i=+el.dataset.i,T=pter(id)[i],x=s.map[i],vis=plVis(id,i),jt=id==='venus'&&s.jet===(i%PW),k=(vis?1:0)+'|'+(x?x[0]+x[1]:'')+'|'+(plSel===i?1:0)+'|'+(x&&warn&&BLD[x[0]].wk?1:0)+'|'+(jt?1:0)+'|'+(s.bad&&s.bad[i]||0)+'|'+(isDeep(s,i)?1:0);
    if(el.dataset.k===k)return; el.dataset.k=k;
    el.className='tile '+(vis?'t-'+T.t:'fog')+(plSel===i?' sel':'')+(x&&warn&&BLD[x[0]].wk?' warn':'')+(jt&&vis?' jet':'')+(x&&s.bad&&s.bad[i]===1?' dmg':'')+(x&&s.bad&&s.bad[i]===2?' brk':'')+(x&&isDeep(s,i)?' deep':'');
    el.querySelector('.tt').innerHTML=vis?terrArt(T,i,id):'<span class="q">?</span>'; el.querySelector('.tb').innerHTML=x?bArt(x[0],id):''; el.querySelector('.tl').textContent=x?x[1]:(vis&&T.t==='ore'?'●'.repeat(T.r):''); el.disabled=!vis; });
  const ex=$('pl-explore'); if(ex){ if((s.ex||0)>=4)ex.classList.add('hidden'); else { ex.classList.remove('hidden'); setTx(ex,'🧭 Explorer plus loin · '+fmtS(id,plExCost(id))); ex.disabled=bal(id)<plExCost(id); } }
  // panneau de la case
  { const key=plSel+':'+s.v+':'+(plSel>=0&&s.map[plSel]?1:0),sd=$('pl-side'); if(sd.dataset.k!==key){ sd.dataset.k=key; renderSide(id,s); }
    sd.querySelectorAll('[data-act]').forEach(b=>{ const a=b.dataset.act,cc=b.querySelector('.cc'); let c=0; if(a.startsWith('b:'))c=plCost(id,a.slice(2)); else if(a==='up'){ const x=s.map[plSel]; c=x?plUpCost(id,x[0],x[1]):0; } else if(a==='fix')c=incRepair(id,plSel); if(cc){ setTx(cc,fmtS(id,c)); b.disabled=bal(id)<c; } });
    const ss=sd.querySelector('.sd-stat'); if(ss&&plSel>=0)setHt(ss,bStat(id,plSel)); }
  // incident
  document.querySelectorAll('[data-sell]').forEach(b=>{ const [k2,f]=b.dataset.sell.split(':'),q=plSell(id,k2,+f,1,true); setTx(b,'Vendre la moitié'+(q?' · +'+fmtS(id,q):'')); b.disabled=!q; });
  { const au=$('pl-auto'); if(au){ const ok=autoOk(id),on=ok&&s.auto!==false; au.classList.toggle('on',on); au.disabled=!ok&&bal(id)<autoCost(id); setTx(au,!ok?'🔒 Débloquer la vente automatique · '+fmtS(id,autoCost(id)):on?'🤖 Vente automatique : activée ('+(prixFixe(id)?'stock plein':'cours > 60 ou stock plein')+')':'🤖 Vente automatique : désactivée'); } }
  { const ab=document.querySelector('[data-sell="all"]'); if(ab){ const q=plSell(id,'raw',1,1,true)+plSell(id,'rf',1,1,true); setTx(ab,'💰 Vendre tout'+(q?' · +'+fmtS(id,q):'')); ab.disabled=!q; } }
  const box=$('pl-con'),ids=(s.con||[]).map(c=>c.id).join();
  if(box.dataset.ids!==ids){ box.dataset.ids=ids; box.innerHTML=(s.con||[]).length?(s.con).map(c=>`<div class="item" data-cid="${c.id}"><div class="ic">📜</div><div class="info"><div class="name">Livrer ${c.q} ${c.k==='raw'?pcu(id).low:'alliage'} <span class="owned"></span></div><div class="desc">Récompense : ${fmtS(id,c.v)}</div></div><button>Livrer</button></div>`).join(''):'<p class="hint">Aucun contrat pour l\'instant : les clients reviennent régulièrement.</p>'; }
  (s.con||[]).forEach(c=>{ const el=box.querySelector('[data-cid="'+c.id+'"]'); if(!el)return; setTx(el.querySelector('.owned'),'· '+Math.max(0,Math.ceil(c.until-s.t))+' s'); el.querySelector('button').disabled=(c.k==='raw'?s.raw:s.rf)<c.q; });
}
// En colonie, plus de réputation : les récompenses sont des crédits ajoutés à chaque colonie (sans compter dans l'objectif)
function colBonus(n){ g.cur=g.cur||{}; PLANETS.forEach(p=>{ if(g.sectors.includes(p.id)||(g.colSec||[]).includes(p.id))g.cur[p.id]=(g.cur[p.id]||0)+n*60*PSC[p.id]; }); return n*60+' crédits (×échelle de chaque colonie)'; }
function wipeEarth(){
  g.cash=0; g.owned={}; g.dec=[]; // on garde paliers, améliorations et pays en archive (succès) g.lev=null; g.regime=null;
  STOCKS.forEach(x=>{ g.pf[x.id]={qty:0,avg:0}; });
  g.sectors=g.sectors.filter(isPl); refreshBuildings();
}
function leaveEarth(){ g.earth={rate:g.cps(),c0:g.cash,cash:g.cash,owned:g.owned,dec:g.dec,lev:g.lev,regime:g.regime,pf:g.pf,q:g.q,sec:g.sectors.filter(x=>!isPl(x))}; g.colSec=null; }
// Travail en arrière-plan : la Terre rapporte pendant qu'on est en colonie, et les colonies produisent pendant qu'on est sur Terre
const BGF=0.5;
// fortune restée sur Terre (trésorerie + actions) pendant qu'on est dans les colonies
const earthWorth=()=>{ const e=exiled()&&g.earth; return e?(e.cash||0)+STOCKS.reduce((a,x)=>a+((e.pf&&e.pf[x.id]&&e.pf[x.id].qty)||0)*((g.mkt[x.id]&&g.mkt[x.id].price)||0),0):0; };
function bgTick(dt){
  (g.colSec||[]).forEach(sc=>plTick(sc,dt)); // écosystème complet (marché, événements, contrats) ; la catapulte tire aussi
  if(g.earth&&g.earth.rate>0){ const x=g.earth.rate*dt*BGF; g.earth.cash+=x; g.total+=x; g.lifetime+=x; }
}
function goColonies(){
  const col=g.colSec||[]; if(!col.length)return; leaveEarth(); g.sectors=[...col]; g.colSec=null; g.q=null; wipeEarth(); g.lev=null; g.regime=null;
  const pid=plLastId&&g.sectors.includes(plLastId)?plLastId:g.sectors[0]; refreshBuildings(); renderTabs(); setTab(pid); Sound.rank(); log('🪐 Retour dans les colonies'); render(); save();
}
function goEarth(){
  if(!exiled())return; const e=g.earth,col=g.sectors.filter(isPl),gained=e&&e.c0!=null?e.cash-e.c0:0;
  let sec,e0=e;
  if(!e0){ // joueur déjà parti avant cette mise à jour : on reconstruit sa Terre depuis ses archives (paliers, pays)
    sec=BASE.filter(b=>(g.tiers&&g.tiers[b.id]>0)||(g.bought&&g.bought[b.id])).map(b=>b.id); if(!sec.includes('conseil'))sec.unshift('conseil'); if(!sec.includes('espace'))sec.push('espace');
    e0={cash:Math.max(startCash(),g.lifetime*0.05),owned:{},dec:[],lev:null,regime:null,pf:null,q:null,sec};
  }
  g.colSec=col; g.sectors=(e0.sec&&e0.sec.length?e0.sec:['conseil']).filter(x=>sector(x)&&!isPl(x)); g.cash=e0.cash||0; g.owned=e0.owned||{}; g.dec=e0.dec||[]; g.lev=e0.lev||null; g.regime=e0.regime||null;
  if(e0.pf)g.pf=e0.pf; g.q=e0.q||null; g.earth=null; if(g.bonusE>0){ g.cash+=g.bonusE; g.bonusE=0; } initMarket(); refreshBuildings(); buildSectors(); buildStocks(); renderTabs(); setTab(g.sectors[0]); Sound.rank(); log('🌍 Retour sur Terre'); if(gained>0){ log('💶 Pendant ton absence, ta Terre a rapporté '+fmt(gained)); toast({head:'🌍',name:'Retour sur Terre',desc:'+'+fmt(gained)+' gagnés pendant ton absence'}); } render(); save();
}
function colonize(p){
  if(PSOON.includes(p.id))return;
  g.sectors.push(p.id); g.cur=g.cur||{}; g.cur[p.id]=(g.cur[p.id]||0)+160*PSC[p.id]; // capital de départ // petit capital de départ
  if(p.id==='lune'){ g.sectors=g.sectors.filter(x=>x!=='lune'); leaveEarth(); g.sectors.push('lune'); wipeEarth(); g.q=null; }
  refreshBuildings(); buildPlanets(); setTab(p.id); Sound.rank();
  { const after=()=>{ if(p.id==='lune'&&!g.ptuto)setTimeout(startTuto,700); }; if(PV_LIVE.includes(p.id)&&!pvSeen(p.id)){ pvAfter=after; setTimeout(()=>playPlanetIntro(p.id),450); } else after(); }
  log(`🪐 Nouvelle colonie : ${p.name}`); toast({head:'🪐',name:'Nouvelle colonie',desc:p.name}); render();
}
function buildPlanets(){
  const box=$('planets'); if(!box)return; const nx=nextPlanet(),hasSp=spOk()||!!(g.colSec&&g.colSec.length);
  const ttl=document.querySelector('[data-tab="planetes"] h2'),note=document.querySelector('[data-tab="planetes"] .hint');
  if(!hasSp){
    if(ttl)ttl.innerHTML='🔒 <span class="live" style="color:var(--gold)">???</span>';
    box.innerHTML='<div class="sec-card"><div class="t">🔒 ???</div><div class="d">Quelque chose se cache ici…</div><div class="hint">Seuls les plus grands bâtisseurs en connaîtront le secret.</div></div>';
    if(note)note.textContent=''; box.onclick=null; return;
  }
  const has=id=>g.sectors.includes(id)||(g.colSec||[]).includes(id),away=!exiled()&&!!(g.colSec&&g.colSec.length);
  if(ttl)ttl.innerHTML='🏴 <span class="live" style="color:var(--gold)">Mes conquêtes</span>';
  if(note)note.textContent=away?'Tes colonies sont en pause : rien n\'est perdu. Les autres mondes restent à découvrir…':'Chaque monde conquis a ses propres règles. Les autres restent à découvrir…';
  box.innerHTML=PLANETS.map(p=>{
    const own=has(p.id),open=nx&&nx.id===p.id;
    if(own)return `<div class="sec-card own"><div class="t">${p.icon} ${p.name} ✓</div><div class="d">${p.desc}</div><div class="hint" data-live="${p.id}"></div><button data-pgo="${p.id}" style="margin-top:8px">${away||!(tab===p.id)?'Y aller':'Tu es ici'}</button></div>`;
    if(open&&PSOON.includes(p.id))return `<div class="sec-card"><div class="t">${p.icon} ${p.name}</div><div class="d">${p.desc}</div><div class="hint">🚧 <b>Bientôt disponible</b> : ce monde arrive dans une prochaine mise à jour.</div><button disabled style="margin-top:8px">Bientôt disponible</button></div>`;
    if(open&&(p.id==='lune'||true))return `<div class="sec-card" data-sec="${p.id}"><div class="t">${p.id==='lune'?p.icon+' '+p.name:'❓ ???'}</div><div class="d">${p.id==='lune'?p.desc:'Un monde inconnu, plus loin encore…'}</div><div class="hint" data-goal="${p.id}"></div><div class="bar"><i data-gb="${p.id}"></i></div>`+(away?'<div class="hint">Retourne dans tes colonies pour partir plus loin.</div>':'<button data-lbl="Coloniser" style="margin-top:8px"></button>')+'</div>';
    return `<div class="sec-card"><div class="t">❓ ???</div><div class="d">Un monde inconnu…</div></div>`;
  }).join('');
  box.onclick=e=>{
    const b=e.target.closest('button'); if(!b)return;
    if(b.dataset.pgo){ const id=b.dataset.pgo; if(!exiled())goColonies(); setTab(id); return; }
    const el=e.target.closest('[data-sec]'); if(!el||!exiled()&&!g.sectors.includes('espace'))return;
    const p=nextPlanet(); if(!p||p.id!==el.dataset.sec)return; { const q=planetGoal(p.id); if(q[0]<q[1])return; }
    if(p.id==='lune')askConfirm('Zone inconnue','Vous vous apprêtez à aller en zone inconnue. Votre empire sur Terre sera mis en pause : vous pourrez y retourner à tout moment. Voulez-vous continuer ?','Partir',()=>colonize(p));
    else colonize(p);
  };
}
function buildSectors(){
  $('sectors').innerHTML=BASE.map(s=>{
    const own=g.sectors.includes(s.id);
    return `<div class="sec-card ${own?'own':''}" data-sec="${s.id}"><div class="t">${s.icon} ${s.name} ${own?'✓':''}</div><div class="d">${s.desc}</div>`+
      (own?'<div class="hint">Filiale active</div>':(nBase()>=BASE.length?'':`<button></button>`))+`</div>`;
  }).join('');
  $('sectors').onclick=e=>{
    const b=e.target.closest('button'),el=e.target.closest('[data-sec]'); if(!b||!el)return;
    const p=sectorPrice(el.dataset.sec); if(g.cash<p)return;
    g.cash-=p; g.sectors.push(el.dataset.sec); g.rep+=1; refreshBuildings(); buildSectors(); setTab(el.dataset.sec); Sound.rank();
    log(`🏢 Nouvelle filiale : ${sector(el.dataset.sec).name} (+1 ⭐)`); render();
  };
}
function applyNames(){
  $('company').textContent=g.company||'Mon Entreprise';
  $('boss').textContent=g.boss?'Dirigée par '+g.boss+(g.countries.length?' · '+g.countries.map(id=>COUNTRIES.find(c=>c.id===id).flag).join(' '):''):'';
  $('title').textContent=g.company?'✦ '+titleName()+' ✦':'';
  document.title=(g.company||'Mon Entreprise')+' – Jeu de gestion';
}
function initMarket(){
  STOCKS.forEach(s=>{ if(!g.mkt[s.id]) g.mkt[s.id]={price:s.base,hist:Array(60).fill(s.base)}; if(!g.pf[s.id]) g.pf[s.id]={qty:0,avg:0}; });
}
function tickMarket(){
  if(exiled())return;
  tickRegime();
  STOCKS.forEach(s=>{
    const m=g.mkt[s.id];
    const z=(Math.random()+Math.random()+Math.random()-1.5)*2;
    const cy=CYCLES[g.regime.type],r=z*s.vol*cy.vol+cy.drift+0.0001*tl('mkt1')+(s.base-m.price)/s.base*0.003;
    m.price=Math.max(1,m.price*Math.exp(r));
    m.hist.push(m.price); if(m.hist.length>60)m.hist.shift();
  });
  updateStocks(true);
}
function marketNews(){
  if(exiled())return;
  const s=STOCKS[Math.floor(Math.random()*STOCKS.length)], n=NEWS[Math.floor(Math.random()*NEWS.length)];
  const m=g.mkt[s.id], k=1+n[0]*(0.05+Math.random()*0.1)*(1+s.vol*10);
  m.price=Math.max(1,m.price*k);
  log(`${n[0]>0?'📈':'📉'} ${s.name} ${n[1]} : ${n[0]>0?'+':'-'}${Math.abs((k-1)*100).toFixed(1)} %`);
}
function qtyFor(s,side){
  const m=g.mkt[s.id],own=g.pf[s.id].qty;
  if(side==='sell') return qtyMode==='max'?own:Math.min(+qtyMode,own);
  const max=Math.floor(g.cash/(m.price*(1+feeNow())));
  return qtyMode==='max'?max:(+qtyMode<=max?+qtyMode:0);
}
function trade(id,side){
  const s=STOCKS.find(x=>x.id===id), m=g.mkt[id], p=g.pf[id], q=qtyFor(s,side);
  if(q<=0)return;
  if(side==='buy'){
    const c=m.price*q*(1+feeNow()); g.cash-=c; p.avg=(p.avg*p.qty+m.price*q)/(p.qty+q); p.qty+=q; g.trades++; Sound.buy();
  } else {
    const p0=p.avg,v=m.price*q*(1-feeNow()); g.cash+=v; p.qty-=q; if(!p.qty)p.avg=0; Sound.click();
    const pl=(m.price-p0)*q; g.realized+=pl; log(`Vente ${q} × ${s.tick} : ${pl>=0?'plus-value':'moins-value'} de ${fmtSigned(pl)}`);
  }
  updateStocks(false); render();
}

// ---- Effet de levier (opportunités ponctuelles) ----
let levStake=0.1;
const levEns=()=>{ if(!g.lev)g.lev={offer:null,pos:null,next:Date.now()+90000}; return g.lev; };
const levValue=()=>{ const l=levEns(); if(!l.pos)return 0; const p=l.pos,m=g.mkt[p.id]; return Math.max(0,p.stake*(1+p.L*p.dir*(m.price/p.p0-1))); };
function levTick(){
  if(exiled()){ if(g.lev)g.lev=null; return; }
  if(!g.company)return; const l=levEns(), now=Date.now();
  if(l.pos&&levValue()<=0){ log(`💥 Liquidation ! Ta position ×${l.pos.L} sur ${STOCKS.find(x=>x.id===l.pos.id).tick} est perdue (${fmt(l.pos.stake)}).`); { const back=Math.floor(l.pos.stake*0.1*tl('lev1')); if(back>0){ g.cash+=back; log('🛟 Assurance levier : '+fmt(back)+' récupérés.'); } toast({head:'💥',name:'Liquidation',desc:back>0?'Mise perdue, '+fmt(back)+' récupérés par ton assurance.':'Ta mise a été entièrement perdue.'}); } l.pos=null; l.next=now+(180+Math.random()*180)*1000; }
  if(!l.pos&&l.offer&&now>l.offer.until){ l.offer=null; l.next=now+(120+Math.random()*120)*1000; }
  if(!l.pos&&!l.offer&&now>=l.next){
    const L=[10,10,20,20,50,100][Math.floor(Math.random()*6)], s=STOCKS[Math.floor(Math.random()*STOCKS.length)];
    l.offer={id:s.id,L,until:now+60000}; Sound.rank(); toast({head:'⚡',name:'Effet de levier ×'+L,desc:s.name+' · offre valable 60 s (onglet Bourse)'}); log(`⚡ Offre d'effet de levier ×${L} sur ${s.name} pendant 60 s.`);
  }
  levRender();
}
function levRender(){
  const box=$('lev'); if(!box)return; const l=levEns(), now=Date.now(); let h='';
  if(l.pos){
    const p=l.pos,s=STOCKS.find(x=>x.id===p.id),v=levValue(),pl=v-p.stake;
    h=`<div class="lev-t">⚡ Position ×${p.L} ${p.dir>0?'📈 Long':'📉 Short'} sur <b>${s.name}</b></div><div class="lev-b">Mise ${fmt(p.stake)} · Valeur <b>${fmt(v)}</b> · <span class="${pl>=0?'up':'down'}">${fmtSigned(pl)} (${(pl/p.stake*100).toFixed(0)} %)</span></div><div class="lev-a"><button class="gold" data-lv="close">Clôturer et encaisser</button></div>`;
  } else if(l.offer){
    const o=l.offer,s=STOCKS.find(x=>x.id===o.id),left=Math.max(0,Math.ceil((o.until-now)/1000));
    h=`<div class="lev-t">⚡ Offre d'effet de levier <b>×${o.L}</b> sur <b>${s.name}</b> · ${left} s</div><div class="lev-b">Les gains ET les pertes sont multipliés par ${o.L}. Une variation de ${(100/o.L).toFixed(1)} % contre toi efface toute ta mise.</div>
    <div class="lev-a">Mise : ${[0.1,0.5,1].map(x=>`<button data-lv="st" data-v="${x}" class="${levStake===x?'on':''}">${x*100} %</button>`).join('')} de ta trésorerie <span class="sp"></span><button class="buy" data-lv="open" data-d="1">📈 Long</button><button class="sell" data-lv="open" data-d="-1">📉 Short</button></div>`;
  }
  if(box.dataset.h!==h){ box.dataset.h=h; box.innerHTML=h; } box.classList.toggle('hidden',!h);
}
function levBind(){
  $('lev').onclick=e=>{
    const b=e.target.closest('button'); if(!b)return; const l=levEns(), a=b.dataset.lv;
    if(a==='st'){ levStake=+b.dataset.v; levRender(); }
    else if(a==='open'&&l.offer&&!l.pos){ const stake=Math.floor(g.cash*levStake); if(stake<1)return; g.cash-=stake; l.pos={id:l.offer.id,L:l.offer.L,dir:+b.dataset.d,stake,p0:g.mkt[l.offer.id].price}; l.offer=null; Sound.buy(); levRender(); render(); }
    else if(a==='close'&&l.pos){ const v=levValue(); g.cash+=v; g.realized+=v-l.pos.stake; log(`⚡ Position clôturée : ${fmtSigned(v-l.pos.stake)}`); l.pos=null; l.next=Date.now()+(180+Math.random()*180)*1000; Sound.click(); levRender(); render(); }
  };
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
  levBind();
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
  $('pf').textContent=fmt(pv+levValue());
}
const setTx=(el,v)=>{ if(el.textContent!==v)el.textContent=v; };
const setHt=(el,v)=>{ if(el.dataset.h!==v){ el.dataset.h=v; el.innerHTML=v; } };
function render(){
  drawBoost();  if(tab==='holding')updateHolding(); document.body.classList.toggle('exiled',exiled()); document.body.classList.toggle('on-planet',isPl(tab)); if(isPl(tab)){ document.body.dataset.pl=tab; if(tab==='europe'&&g.pl&&g.pl.europe)document.body.dataset.dive=diveStage(g.pl.europe); else delete document.body.dataset.dive; if(tab==='mars'&&g.pl&&g.pl.mars)document.body.dataset.terra=terraStage(g.pl.mars); else delete document.body.dataset.terra; } else { delete document.body.dataset.pl; delete document.body.dataset.terra; } updateLbTabs();
  document.querySelectorAll('[data-co] button').forEach(b=>{ setTx(b,'S\'implanter · '+fmt(countryPrice())); b.disabled=g.cash<countryPrice(); });
  document.querySelectorAll('[data-tier]').forEach(el=>{ const k=+el.dataset.tier,lv=g.tiers[tab]||0,c=tierCost(tab,k),b=el.querySelector('button'); setTx(b,fmtS(tab,c)); b.disabled=k!==lv||bal(tab)<c; });
  if(tab==='prestige')updatePrestige();
  document.querySelectorAll('[data-sec] button').forEach(b=>{ const id=b.closest('[data-sec]').dataset.sec; if(isPl(id)){ setTx(b,'Coloniser'); const q=planetGoal(id); b.disabled=q[0]<q[1]; return; } const p=sectorPrice(id); setTx(b,'Débloquer · '+fmt(p)); b.disabled=g.cash<p; });
  document.querySelectorAll('[data-live]').forEach(el=>{ const id=el.dataset.live; if(!g.pl||!g.pl[id])return; const s=pst(id),st=pstat(id); setTx(el,'💰 '+fmtS(id,bal(id))+' · ⛏️ '+Math.floor(s.raw)+' · 💠 '+Math.floor(s.rf)+' · cours ×'+s.mk.toFixed(2)+(exiled()?'':' · en activité')); });
  { const bc2=$('bgc'); if(bc2){
      if(exiled()&&g.earth){ bc2.classList.remove('hidden'); bc2.dataset.go='earth'; setTx($('bgc-l'),'🌍 Terre'); setTx($('bgc-v'),fmt(g.earth.cash)+(g.earth.rate>0?' ↗':'')); }
      else if(!exiled()&&g.colSec&&g.colSec.length){ const id=g.colSec[g.colSec.length-1],s2=pst(id); bc2.classList.remove('hidden'); bc2.dataset.go='col'; setTx($('bgc-l'),'🪐 Colonies'); setTx($('bgc-v'),sector(id).icon+' '+fmtS(id,bal(id))+' · ⛏️ '+Math.floor(s2.raw)+' · 💠 '+Math.floor(s2.rf)); }
      else bc2.classList.add('hidden'); } }
  document.querySelectorAll('[data-goal]').forEach(el=>{ const id=el.dataset.goal,q=planetGoal(id),t='Objectif : gagner '+q[2](q[1])+' au total ('+q[3]+') · '+q[2](Math.min(q[0],q[1]))+' / '+q[2](q[1]); setTx(el,t); const i=document.querySelector('[data-gb="'+id+'"]'); if(i)i.style.width=Math.min(100,q[0]/q[1]*100)+'%'; });
  { const pb=$('pcur'); if(pb){ if(false){ const sc=sector(tab); pb.classList.remove('hidden'); const v=sc.icon+' '+sc.cur.name+' : '+fmtS(tab,bal(tab)); if(pb.textContent!==v)pb.textContent=v; } else pb.classList.add('hidden'); } }
  if(exiled()){
    const pid=isPl(tab)&&isSector(tab)?tab:(plLastId&&g.sectors.includes(plLastId)?plLastId:g.sectors.find(isPl)),sc=sector(pid),st=pstat(pid),lb=document.querySelectorAll('.stats .label');
    plLastId=pid;
    const t1=sc.cur.name,t2='Production / seconde',n1=lb[0].firstChild,n2=lb[1].firstChild; if(n1&&n1.nodeType===3&&n1.textContent!==t1+' ')n1.textContent=t1+' '; if(n2&&n2.nodeType===3&&n2.textContent!==t2+' ')n2.textContent=t2+' ';
    setTx($('cash'),sc.icon+' '+fmtS(pid,bal(pid)));
    setTx($('cps'),fmtS(pid,(st.mineR+0.3-st.refR)*st.unit+st.refR/st.ratio*5*st.unit));
  } else { const lb=document.querySelectorAll('.stats .label'),n1=lb[0]&&lb[0].firstChild,n2=lb[1]&&lb[1].firstChild;
    if(n1&&n1.nodeType===3&&n1.textContent!=='Trésorerie ')n1.textContent='Trésorerie '; if(n2&&n2.nodeType===3&&n2.textContent!=='Revenu / seconde ')n2.textContent='Revenu / seconde ';
    $('cash').textContent=fmt(g.cash); $('cps').textContent=fmt(g.cps()); }
  if(typeof updateStocks==='function'&&document.querySelector('[data-s]'))updateStocks(false);
  $('rep').textContent='⭐ '+g.rep;
  if(isPl(tab)&&isSector(tab))updatePlanet(); else $('clickval').textContent='+'+fmt(g.click());
  const rk=[...RANKS].reverse().find(r=>g.total>=r[0])[1];
  if(rk!==lastRank){ if(lastRank)Sound.rank(); lastRank=rk; $('rank').textContent=rk; $('rank').classList.remove('rankup'); void $('rank').offsetWidth; $('rank').classList.add('rankup'); }
  document.querySelectorAll('[data-b]').forEach(el=>{
    const b=BUILDINGS.find(x=>x.id===el.dataset.b); if(!b)return;
    const {n,c}=bulk(b),btn=el.querySelector('button'),own=g.owned[b.id]||0,u=unitProd(b);
    btn.disabled=bal(b.sec)<c; setHt(btn,`<small>Recruter ×${n}</small>${fmtS(b.sec,c)}`);
    setTx(el.querySelector('.owned'),'×'+own);
    setTx(el.querySelector('.prod'),`+${fmtS(b.sec,u)}/s chacun`+(own?` · ${fmtS(b.sec,u*own)}/s au total`:''));
    el.querySelector('.bar i').style.width=Math.min(100,bal(b.sec)/c*100)+'%';
  });
  document.querySelectorAll('[data-u]').forEach(el=>{
    const u=UPGRADES.find(x=>x.id===el.dataset.u);
    el.style.display=g.bought[u.id]?'none':'flex';
    el.querySelector('button').disabled=g.cash<ucost(u); setTx(el.querySelector('button'),fmt(ucost(u)));
  });
}

function build(){
  $('buildings').innerHTML=BUILDINGS.filter(b=>b.sec===tab).map(b=>`<div class="item team" data-b="${b.id}"><div class="ic">${b.icon}</div><div class="info"><div class="name">${b.name.slice(b.icon.length+1)} <span class="owned"></span></div><div class="desc">${b.desc}</div><div class="prod"></div><div class="bar"><i></i></div></div><button></button></div>`).join('');
  { const pl=isPl(tab),lab=$('upgrades').previousElementSibling; if(lab)lab.style.display=pl?'none':''; $('upgrades').style.display=pl?'none':''; }
  $('upgrades').innerHTML=UPGRADES.map(u=>`<div class="item" data-u="${u.id}"><div class="info"><div class="name">${u.name}</div><div class="desc">${u.desc}</div></div><button>${fmt(ucost(u))}</button></div>`).join('');
  $('buildings').onclick=e=>{
    const el=e.target.closest('[data-b]'); if(!el||!e.target.closest('button'))return;
    const b=BUILDINGS.find(x=>x.id===el.dataset.b), {n,c}=bulk(b);
    if(bal(b.sec)>=c){spend(b.sec,c);g.owned[b.id]=(g.owned[b.id]||0)+n;g.teamsBought+=n;Sound.buy();el.classList.add('pop');setTimeout(()=>el.classList.remove('pop'),300);drawScene();render();}
  };
  $('upgrades').onclick=e=>{
    const el=e.target.closest('[data-u]'); if(!el||!e.target.closest('button'))return;
    const u=UPGRADES.find(x=>x.id===el.dataset.u);
    if(g.cash>=ucost(u)&&!g.bought[u.id]){g.cash-=ucost(u);g.bought[u.id]=true;u.apply(g);Sound.buy();log('Amélioration : '+u.name);render();}
  };
}

function save(){
  const {gift90,gift3,bonusE,earth,colSec,ptuto,pl,sells,plPeak,plEv,plCon,pact,ptal,ptlPaid,pid,cur,curTot,susReg,susOver,dec,tlPaid,repMax,challenges,tuto,shares,holdings,perks,auto,goldens,played,talents,tiers,countries,q,teamsBought,questsDone,streak,lastWin,legacy,lifetime,best,prestiges,crises,titles,title,sectors,ach,clicks,trades,realized,evCount,mkt,pf,company,boss,cash,total,rep,clickBonus,clickMult,cpsMult,owned,bought,lev}=g;
  localStorage.setItem(SAVE_KEY,JSON.stringify({gift90,gift3,bonusE,earth,colSec,ptuto,pl,sells,plPeak,plEv,plCon,pact,ptal,ptlPaid,pid,cur,curTot,susReg,susOver,dec,tlPaid,repMax,challenges,tuto,shares,holdings,perks,auto,goldens,played,talents,tiers,countries,q,teamsBought,questsDone,streak,lastWin,legacy,lifetime,best,prestiges,crises,titles,title,sectors,ach,clicks,trades,realized,evCount,mkt,pf,company,boss,cash,total,rep,clickBonus,clickMult,cpsMult,owned,bought,lev,last:Date.now()}));
}
function sanitizeSave(s){
  if(!s||typeof s!=='object'||Array.isArray(s))return null;
  delete s.__proto__; delete s.constructor; delete s.prototype;
  const isObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
  Object.keys(s).forEach(k=>{
    if(typeof g[k]==='function'){ delete s[k]; return; }
    const d=g[k],v=s[k];
    if(typeof d==='number'){ if(typeof v!=='number'||!isFinite(v)||v<0)delete s[k]; }
    else if(typeof d==='string'){ if(typeof v!=='string')delete s[k]; else s[k]=v.slice(0,60); }
    else if(Array.isArray(d)){ if(!Array.isArray(v))delete s[k]; }
    else if(isObj(d)){ if(!isObj(v))delete s[k]; }
  });
  if(Array.isArray(s.sectors))s.sectors=[...new Set(s.sectors)].filter(id=>sector(id));
  if(Array.isArray(s.countries))s.countries=[...new Set(s.countries)].filter(id=>COUNTRIES.some(c=>c.id===id));
  if(Array.isArray(s.dec))s.dec=s.dec.filter(e=>e&&sector(e.sec)&&isFinite(e.m)&&e.m>0&&e.m<=10&&isFinite(e.from)&&isFinite(e.until)).slice(0,20); else delete s.dec;
  ['owned','tiers','talents'].forEach(k=>{ if(isObj(s[k]))Object.keys(s[k]).forEach(i=>{ const n=s[k][i]; if(typeof n!=='number'||!isFinite(n)||n<0)delete s[k][i]; else s[k][i]=Math.floor(n); }); });
  if(isObj(s.tiers))Object.keys(s.tiers).forEach(i=>{ s.tiers[i]=Math.min(10,s.tiers[i]); });
  if(isObj(s.ptal)){ Object.keys(s.ptal).forEach(i=>{ const t=PT_ALL.find(x=>x.id===i),n=s.ptal[i]; if(!t||typeof n!=='number'||!isFinite(n)||n<0)delete s.ptal[i]; else s.ptal[i]=Math.min(t.max,Math.floor(n)); }); } else delete s.ptal;
  if(typeof s.ptuto!=='boolean')delete s.ptuto;
  if(typeof s.ptlPaid!=='number'||!isFinite(s.ptlPaid)||s.ptlPaid<0)delete s.ptlPaid;
  ['sells','plPeak','plEv','plCon','pact'].forEach(k=>{ if(typeof s[k]!=='number'||!isFinite(s[k])||s[k]<0)delete s[k]; else s[k]=Math.floor(s[k]); });
  if(isObj(s.pl)){ const ok=(n,lo,hi)=>typeof n==='number'&&isFinite(n)&&n>=lo&&n<=hi, out={};
    Object.keys(s.pl).forEach(i=>{ const p=s.pl[i]; if(!isPl(i)||!isObj(p))return; const T=pter(i); let spc=0;
      const map=Array.from({length:PN},(_,j)=>{ const x=Array.isArray(p.map)?p.map[j]:0; if(!Array.isArray(x)||!BLD[x[0]])return 0; const k=x[0],l=Math.min(10,Math.max(1,Math.floor(Number(x[1])||1)));
        if(BLD[k].only&&T[j].t!==BLD[k].only)return 0; if(k==='spc'){ if(spc)return 0; spc=1; } return [k,l]; });
      const t=ok(p.t,0,1e9)?p.t:0;
      out[i]={map,ex:ok(p.ex,0,4)?Math.floor(p.ex):0,v:0,pop:ok(p.pop,0,1e6)?p.pop:6,fd:ok(p.fd,0,150)?p.fd:60,raw:ok(p.raw,0,1e9)?p.raw:0,rf:ok(p.rf,0,1e9)?p.rf:0,mk:ok(p.mk,0.02,2.2)?p.mk:1,t,ev:null,evAt:t+90,au:0,d:['ind','com','res'].includes(p.d)?p.d:null,con:[],conAt:t+60,cid:0,cat:ok(p.cat,0,1e9)?Math.floor(p.cat):0,autoOk:p.autoOk?1:0,catU:ok(p.catU,0,1e18)?p.catU:0,catUr:ok(p.catUr,0,1e18)?p.catUr:0,catUf:ok(p.catUf,0,1e18)?p.catUf:0,catR:ok(p.catR,0,1e30)?p.catR:0,soldU:ok(p.soldU,0,1e18)?p.soldU:0,soldR:ok(p.soldR,0,1e30)?p.soldR:0,bestMk:ok(p.bestMk,0.02,2.2)?p.bestMk:1,bestSale:ok(p.bestSale,0,1e30)?p.bestSale:0,auto:p.auto===false?false:true,ch:ok(p.ch,0,40)?Math.floor(p.ch):0,rp:ok(p.rp,0,1e9)?p.rp:0,tech:(()=>{ const o={}; if(p.tech&&typeof p.tech==='object')TECH.forEach(t=>{ if(p.tech[t.id]===true)o[t.id]=true; }); return o; })(),sat:(()=>{ const q=p.sat; if(!q||typeof q!=='object')return undefined; const d={}; SAT_FROM.forEach(f=>{ const n=q.d&&q.d[f]; if(ok(n,0,1e12))d[f]=Math.min(SAT_NEED[f],Math.floor(n)); }); return {k:ok(q.k,0,SAT.length-1)?Math.floor(q.k):0,d}; })(),satAuto:(()=>{ const o={}; SAT_FROM.forEach(f=>{ if(p.satAuto&&p.satAuto[f]===true)o[f]=true; }); return o; })(),terra:ok(p.terra,0,1e12)?p.terra:0,dive:ok(p.dive,0,1e12)?p.dive:0,iAt:ok(p.iAt,0,1e9)?p.iAt:undefined,bad:(()=>{ const o={}; if(p.bad&&typeof p.bad==='object')Object.keys(p.bad).forEach(k=>{ const n=+k; if(Number.isInteger(n)&&n>=0&&n<PN&&(p.bad[k]===1||p.bad[k]===2)&&map[n])o[n]=p.bad[k]; }); return Object.keys(o).length?o:undefined; })(),store:Array.isArray(p.store)?p.store.filter(x=>Array.isArray(x)&&BORDER.includes(x[0])&&isFinite(x[1])).slice(0,60).map(x=>[x[0],Math.min(10,Math.max(1,Math.floor(x[1])))]):[],dis:ok(p.dis,0,30)?Math.floor(p.dis):0,dp:p.dp?1:0,pk:(()=>{ const o={}; let left=ok(p.dis,0,30)?Math.floor(p.dis):0; ['prx','cap','saf'].forEach(k=>{ const n=p.pk&&p.pk[k]; if(ok(n,1,30)){ o[k]=Math.min(left,Math.floor(n)); left-=o[k]; } }); return o; })(),deep:(()=>{ const o={}; Object.keys(p.deep&&typeof p.deep==='object'?p.deep:{}).forEach(k=>{ const n=+k; if(Number.isInteger(n)&&n>=0&&n<PN&&map[n]&&map[n][0]==='mine')o[n]=1; }); return o; })(),dt:ok(p.dt,0,1e6)?p.dt:0,evN:ok(p.evN,0,1e6)?Math.floor(p.evN):0,conN:ok(p.conN,0,1e6)?Math.floor(p.conN):0,hist:Array.isArray(p.hist)?p.hist.filter(v=>ok(v,0.02,2.2)).slice(-30):[]}; });
    s.pl=out; } else delete s.pl;
  ['cur','curTot'].forEach(k=>{ if(isObj(s[k]))Object.keys(s[k]).forEach(i=>{ const n=s[k][i]; if(!isPl(i)||typeof n!=='number'||!isFinite(n)||n<0)delete s[k][i]; }); });
  if(isObj(s.talents)&&typeof TL_ALL!=='undefined')Object.keys(s.talents).forEach(i=>{ const t=TL_ALL.find(x=>x.id===i); if(!t)delete s.talents[i]; else s.talents[i]=Math.min(t.max,s.talents[i]); });
  if(typeof s.gift3!=='boolean')delete s.gift3;
  if(typeof s.gift90!=='boolean')delete s.gift90;
  if(Array.isArray(s.colSec))s.colSec=[...new Set(s.colSec)].filter(isPl); else s.colSec=null;
  if(s.colSec&&!s.colSec.length)s.colSec=null;
  if(isObj(s.earth)){ const e=s.earth,n=v=>typeof v==='number'&&isFinite(v)&&v>=0?v:0;
    s.earth={rate:n(e.rate),c0:n(e.c0),cash:n(e.cash),owned:isObj(e.owned)?Object.fromEntries(Object.entries(e.owned).filter(([k,v])=>typeof v==='number'&&isFinite(v)&&v>=0).map(([k,v])=>[k,Math.floor(v)])):{},dec:Array.isArray(e.dec)?e.dec.filter(x=>x&&sector(x.sec)&&isFinite(x.m)&&x.m>0&&x.m<=10&&isFinite(x.from)&&isFinite(x.until)).slice(0,20):[],lev:null,regime:null,
      pf:isObj(e.pf)?Object.fromEntries(Object.entries(e.pf).filter(([k,m])=>STOCKS.some(x=>x.id===k)&&isObj(m)&&isFinite(m.qty)&&m.qty>=0&&isFinite(m.avg))):null,q:(isObj(e.q)&&Array.isArray(e.q.list))?e.q:null,
      sec:Array.isArray(e.sec)?[...new Set(e.sec)].filter(x=>sector(x)&&!isPl(x)):['conseil']}; } else s.earth=null;
  if(s.q&&!(isObj(s.q)&&Array.isArray(s.q.list)))s.q=null;
  if(typeof s.last!=='number'||!isFinite(s.last)||s.last>Date.now())s.last=Date.now();
  ['mkt','pf'].forEach(k=>{ if(isObj(s[k]))Object.keys(s[k]).forEach(i=>{ if(!STOCKS.some(x=>x.id===i))delete s[k][i]; }); });
  if(isObj(s.mkt))Object.keys(s.mkt).forEach(i=>{ const m=s.mkt[i]; if(!isObj(m)||!isFinite(m.price)||m.price<=0||!Array.isArray(m.hist))delete s.mkt[i]; });
  if(isObj(s.pf))Object.keys(s.pf).forEach(i=>{ const m=s.pf[i]; if(!isObj(m)||!isFinite(m.qty)||m.qty<0||!isFinite(m.avg))delete s.pf[i]; });
  return s;
}
function load(){
  try{
    const s=sanitizeSave(JSON.parse(localStorage.getItem(SAVE_KEY))); if(!s)return;
    if(s.pl)for(const pid in s.pl){ const P=s.pl[pid]; if(!P||!P.map||!PSC[pid])continue; let back=0;
      P.map=P.map.map(x=>{ if(x&&['farm','hab','ref','rec','geo','pad','shd','ant','spc'].includes(x[0])){ const b=BLD[x[0]].b*PSC[pid]; back+=b; for(let l=1;l<x[1];l++)back+=Math.ceil(b*1.5*Math.pow(1.9,l)); return 0; } return x; });
      { const sp=Object.keys(P.tech||{}).reduce((a,k)=>{ const t=TECH.find(x=>x.id===k); return a+(t?t.c:0); },0)+(P.rp>0?Math.floor(P.rp):0); if(sp>0){ back+=sp*100*PSC[pid]; } P.tech={}; P.rp=0; }
      if(P.rf>0){ back+=P.rf*5*PSC[pid]; P.rf=0; }
      if(back>0){ s.cur=s.cur||{}; s.cur[pid]=(s.cur[pid]||0)+Math.floor(back); s.curTot=s.curTot||{}; REFUND.push([pid,Math.floor(back)]); } }
    Object.assign(g,s);
    if(g.company&&!(g.sectors&&g.sectors.length))g.sectors=['conseil'];
    if(g.company&&!(g.countries&&g.countries.length))g.countries=['fr'];
    { const have=new Set([...g.sectors,...(g.colSec||[])]),lost=PLANETS.map(p=>p.id).filter(id=>g.pl&&g.pl[id]&&!have.has(id)); // colonies orphelines (ancienne version ouverte dans un autre onglet) : on les retrouve
      if(lost.length)g.colSec=[...(g.colSec||[]),...lost]; }
    if(g.company&&!g.gift3){ g.gift3=true; g.bonusE=(g.bonusE||0)+3e21; } // cadeau : 3 Qd € à tous les joueurs (une seule fois)
    if(g.company&&!g.gift90){ g.gift90=true; g.bonusE=(g.bonusE||0)+9e22; } // 2e cadeau : 90 Qd €
    if(exiled()&&!g.earth&&g.company){ // joueur parti avant la sauvegarde de la Terre : on lui reconstitue un empire qui travaille en arrière-plan
      const sec=BASE.filter(b=>(g.tiers&&g.tiers[b.id]>0)||(g.bought&&g.bought[b.id])).map(b=>b.id); if(!sec.includes('conseil'))sec.unshift('conseil'); if(!sec.includes('espace'))sec.push('espace');
      g.earth={rate:Math.max(0,g.lifetime/Math.max(g.played,36000)),c0:Math.max(startCash(),g.lifetime*0.05),cash:Math.max(startCash(),g.lifetime*0.05),owned:{},dec:[],lev:null,regime:null,pf:null,q:null,sec}; }
    if(exiled())wipeEarth(); else refreshBuildings();
    if(!exiled()&&g.bonusE>0){ g.cash+=g.bonusE; g.bonusE=0; }
    const away=Math.min((Date.now()-s.last)/1000,2700),fac=exiled()?0.5+0.1*pt('poff'):(g.perks.offline?Math.max(1,(0.5+0.1*tl('off1'))*cfx('offline')):Math.min(1.5,(0.5+0.1*tl('off1'))*cfx('offline')));
    if(away>10)[...g.sectors,...(g.colSec||[])].forEach(sc=>{ if(isPl(sc))for(let i=0,n=Math.floor(away*fac);i<n;i++)plTick(sc,1,true); });
    if(away>10&&g.earth&&g.earth.rate>0){ const x=g.earth.rate*away*fac*BGF; g.earth.cash+=x; g.total+=x; g.lifetime+=x; }
    if(away>10&&g.cps()>0){ const x=g.cps()*away*fac; gain(x); log(`Pendant ton absence (${Math.round(away/60)} min), l'entreprise a rapporté ${fmt(x)}.`);}
  }catch(e){}
}

function showEvent(){
  if(exiled()){ scheduleEvent(); return; }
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

const clk=[]; let clkIv=[],clkLast=0;
const susScore=()=>Math.min(999,(g.susReg||0)*5+Math.floor((g.susOver||0)/50));
function allowClick(){ // limite de 12 actions/s + repérage des rythmes trop réguliers (auto-clic)
  const n=performance.now(); while(clk.length&&n-clk[0]>1000)clk.shift();
  if(clk.length>=12){ g.susOver=(g.susOver||0)+1; return false; }
  clk.push(n);
  if(clkLast&&n-clkLast<600)clkIv.push(n-clkLast); else clkIv=[]; clkLast=n;
  if(clkIv.length>=40){ const mean=clkIv.reduce((a,b)=>a+b,0)/clkIv.length,sd=Math.sqrt(clkIv.reduce((a,b)=>a+(b-mean)*(b-mean),0)/clkIv.length); if(mean<300&&sd/mean<0.1)g.susReg=(g.susReg||0)+1; clkIv=[]; }
  return true;
}
function doWork(x,y){ if(!allowClick())return; g.clicks++; if(isPl(tab))return; const v=g.click(); gain(v); Sound.click(); floatText('+'+fmt(v),x-10,y-20); render(); }
$('work').onclick=e=>doWork(e.clientX,e.clientY);
document.addEventListener('keydown',e=>{
  if(e.code!=='Space'||e.repeat||!isSector(tab))return;
  if(isPl(tab))return;
  if(document.querySelector('.modal:not(.hidden)'))return;
  const a=document.activeElement; if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;
  e.preventDefault(); if(a&&a.tagName==='BUTTON')a.blur();
  const r=$('work').getBoundingClientRect(); doWork(r.left+r.width/2,r.top+r.height/3);
  $('work').classList.add('kpress'); setTimeout(()=>$('work').classList.remove('kpress'),90);
});
$('mute').onclick=()=>{ Sound.on=!Sound.on; $('mute').textContent=Sound.on?'🔊 Son activé':'🔇 Son coupé'; localStorage.setItem(SAVE_KEY+'-mute',Sound.on?'1':'0'); };
if(localStorage.getItem(SAVE_KEY+'-mute')==='0'){Sound.on=false;$('mute').textContent='🔇 Son coupé';}
$('save').onclick=()=>{ save(); log('Partie sauvegardée.'); toast({head:'💾',name:'Sauvegardé',desc:'Ta partie est enregistrée.'}); };
$('reset').onclick=()=>askConfirm('Tout effacer ?','Ta partie, ton héritage et tes titres seront supprimés définitivement.','Tout effacer',async()=>{ try{ if(LB.db&&LB.db.drop)await Promise.race([LB.db.drop(),new Promise(r=>setTimeout(r,2500))]); else if(LB.db&&LB.id)await Promise.race([LB.db.doc('leaderboard/'+LB.id).delete(),new Promise(r=>setTimeout(r,2500))]); }catch(e){} localStorage.removeItem(SAVE_KEY); g.company=''; location.reload(); });

initMarket(); load(); initMarket(); refreshBuildings(); build(); buildSectors(); buildStocks(); updateStocks(true); render(); applyNames(); $('bgc').onclick=()=>{ if($('bgc').dataset.go==='earth')goEarth(); else goColonies(); }; $('tabs').onclick=e=>{const b=e.target.closest('button'); if(!b)return; if(b.dataset.go==='earth'){ goEarth(); return; } if(b.dataset.go==='col'){ goColonies(); return; } setTab(b.dataset.t);}; setTab(g.sectors[0]||'filiales');
function bindExtras(){
  if($('chal-offer'))$('chal-offer').onclick=startChallenge;
  $('ver').textContent='Mon Entreprise · version v'+APP_VERSION;
  const say=(id,t)=>{ $(id).textContent=t; };
  const copy=async(txt,ta)=>{ try{ await navigator.clipboard.writeText(txt); return true; }catch(e){ if(ta){ ta.focus(); ta.select(); try{ return document.execCommand('copy'); }catch(_){} } return false; } };
  $('exp-btn').onclick=async()=>{ save(); const code=btoa(unescape(encodeURIComponent(localStorage.getItem(SAVE_KEY)||''))); $('save-code').value=code; const ok=await copy(code,$('save-code')); say('save-msg',ok?'✅ Code copié ! Garde-le dans un endroit sûr.':'Code généré : sélectionne-le et copie-le à la main.'); };
  $('imp-btn').onclick=()=>{ const code=$('save-code').value.trim(); if(!code){ say('save-msg','Colle d\'abord un code dans la zone ci-dessus.'); return; }
    let txt; try{ txt=decodeURIComponent(escape(atob(code))); const o=JSON.parse(txt); if(!o||typeof o!=='object'||!o.company||typeof o.cash!=='number')throw 0; }catch(e){ say('save-msg','❌ Code invalide.'); return; }
    askConfirm('Remplacer ta partie ?','La partie actuelle sera remplacée par celle du code. Cette action est définitive.','Charger',()=>{ localStorage.setItem(SAVE_KEY,txt); location.reload(); }); };
  $('fb-btn').onclick=async()=>{ const t=$('fb-text').value.trim(); if(!t){ say('fb-msg','Écris d\'abord ton message 🙂'); return; }
    const info=`${T_play()} de jeu, fortune max ${fmt(g.best)}, ${g.sectors.length} secteur(s), onglet ${tab}`, ta=$('fb-text');
    if(LB.db&&LB.id){
      let list=[]; try{ list=JSON.parse(localStorage.getItem(SAVE_KEY+'-fb')||'[]'); }catch(e){}
      list.push({t:t.slice(0,1500),info,ts:new Date().toISOString().slice(0,16).replace('T',' ')}); list=list.slice(-20);
      try{ await LB.db.doc('feedback/'+LB.id).set({name:g.company+' · '+g.boss,msgs:list}); localStorage.setItem(SAVE_KEY+'-fb',JSON.stringify(list)); ta.value=''; say('fb-msg','✅ Merci ! Ton avis a bien été envoyé à Matéo.'); return; }
      catch(e){ say('fb-msg','Envoi impossible (accès en lecture seule ?). Message copié à la place, envoie-le à Matéo.'); }
    }
    const ok=await copy(t+'\n\n— ['+g.company+' · '+g.boss+'] '+info,ta); if(!LB.db)say('fb-msg',ok?'Envoi automatique indisponible ici : message copié, colle-le dans un message à Matéo.':'Sélectionne le texte et copie-le à la main.'); };
  $('pl-curves')&&$('pl-curves').addEventListener('click',e=>{ const c=e.target.closest('.crv'); if(!c)return; crvOpen={id:tab,k:c.dataset.k,n:-1}; $('crv-modal').classList.remove('hidden'); drawCrvBig(); });
  $('crv-close').onclick=()=>{ crvOpen=null; $('crv-modal').classList.add('hidden'); }; $('crv-modal').onclick=e=>{ if(e.target===$('crv-modal')){ crvOpen=null; $('crv-modal').classList.add('hidden'); } };
  setInterval(()=>{ if(crvOpen)drawCrvBig(); },2500);
  $('prof-close').onclick=()=>$('prof').classList.add('hidden'); $('prof').onclick=e=>{ if(e.target===$('prof'))$('prof').classList.add('hidden'); };
  $('set-name').value=g.company;
  $('set-save').onclick=()=>{ const v=$('set-name').value.trim().slice(0,40); if(!v){toast({head:'⚙️',name:'Nom invalide',desc:'Le nom ne peut pas être vide.'});return;} g.company=v; applyNames(); save(); toast({head:'⚙️',name:'Société renommée',desc:v}); };
  $('titles').onclick=e=>{ const b=e.target.closest('[data-ti]'); if(!b)return; g.title=b.dataset.ti; titlesKey=''; checkTitles(); };
  $('cf-no').onclick=()=>$('confirm').classList.add('hidden');
  $('cf-ok').onclick=()=>{ $('confirm').classList.add('hidden'); const f=cfCb; cfCb=null; if(f)f(); };
  $('prestige-btn').onclick=onPrestige;
  $('holding-btn').onclick=onHolding;
  bindTips(); bindTuto();
  $('perks').onclick=e=>{ const b=e.target.closest('button'),el=e.target.closest('[data-pk]'); if(b&&el)perkAction(el.dataset.pk); };
  $('bqty').onclick=e=>{ const b=e.target.closest('button'); if(!b)return; bqty=b.dataset.bq; $('bqty').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); render(); };
  $('golden').onclick=clickGolden;
  document.querySelectorAll('[data-lbm]').forEach(b=>b.onclick=()=>{ lbMetric=b.dataset.lbm; document.querySelectorAll('[data-lbm]').forEach(x=>x.classList.toggle('on',x===b)); renderBoard(); });
  document.querySelectorAll('[data-lbv]').forEach(b=>b.onclick=()=>{ if(!b.disabled)setLbView(b.dataset.lbv); });
  $('talents').onclick=e=>{ const b=e.target.closest('button'),el=e.target.closest('[data-tl]'); if(b&&el)buyTalent(el.dataset.tl); };
  $('tl-reset').onclick=()=>askConfirm('Réinitialiser l\'arbre ?','Tous les points dépensés te sont remboursés.','Réinitialiser',()=>{ if(exiled()){ g.ptal={}; g.ptlPaid=0; } else { g.talents={}; g.tlPaid=0; } renderTalents(); render(); });
  $('countries').onclick=e=>{ const b=e.target.closest('button'),el=e.target.closest('[data-co]'); if(b&&el)buyCountry(el.dataset.co); };
  $('tiers').onclick=e=>{ const b=e.target.closest('button'),el=e.target.closest('[data-tier]'); if(b&&el)buyTier(+el.dataset.tier); };
  $('quests').onclick=e=>{ const b=e.target.closest('button'),el=e.target.closest('[data-q]'); if(b&&el)claimQuest(+el.dataset.q); };
}
bindExtras(); tickRegime();
function startIntro(chapter){
  $('country-pick').innerHTML=COUNTRIES.map((c,i)=>`<label><input type="radio" name="country" value="${c.id}" ${i?'':'checked'}><span class="opt"><b>${c.flag}</b>${c.name}<small>${c.desc}</small></span></label>`).join('');
  $('sector-pick').innerHTML=SECTORS.filter(s=>s.starter).map((s,i)=>`<label><input type="radio" name="sector" value="${s.id}" ${i?'':'checked'}><span class="opt"><b>${s.icon}</b>${s.name}<small>${s.desc}</small></span></label>`).join('');
  $('intro-h').textContent=chapter?'Nouveau chapitre':'Fondez votre empire';
  if(chapter){ $('in-company').value=g.company; $('in-boss').value=g.boss; }
  setTab('filiales');
  $('intro').classList.remove('hidden');
  $('intro-form').onsubmit=e=>{
    e.preventDefault();
    g.company=$('in-company').value.trim(); g.boss=$('in-boss').value.trim();
    g.sectors=[document.querySelector('input[name=sector]:checked').value]; g.countries=[document.querySelector('input[name=country]:checked').value]; g.tiers={};
    if(g.perks.keepsec){ const o=SECTORS.filter(s=>s.starter&&s.id!==g.sectors[0]); g.sectors.push(o[Math.floor(Math.random()*o.length)].id); }
    refreshBuildings(); buildSectors(); setTab(g.sectors[0]);
    $('intro').classList.add('hidden'); Sound.rank(); applyNames(); save(); pushBoard();
    if(!chapter&&!g.tuto)setTimeout(startTuto,500);
    log(chapter?`Nouveau chapitre pour ${g.company} ! Bonus d'héritage : +${g.legacy*10} % de revenus.`:`Bienvenue ${g.boss} ! ${g.company} ouvre ses portes. Cliquez sur le gros bouton pour lancer l'activité.`);
  };
}
if(!g.company)startIntro(false); else log(`Content de vous revoir, ${g.boss} !`);
// ---- Fenêtre « Quoi de neuf ? » : affiche les nouveautés depuis la dernière visite ----
// À chaque mise à jour : augmenter APP_VERSION et ajouter une entrée EN HAUT de cette liste.
// ---- Détection d'une nouvelle version : avertit les joueurs dont la page est restée ouverte ----
let updShown=false;
// ---- Annonces du propriétaire (onglet « Annonce » du tableur) ----
let annOpen=false;
function checkAnnounce(a){
  if(annOpen||!a||!a.id||!a.text||!g.company)return;
  const key=SAVE_KEY+'-ann'; if(localStorage.getItem(key)===a.id)return;
  if(document.querySelector('#news:not(.hidden),#intro:not(.hidden),#tuto:not(.hidden)'))return; // on réessaiera au prochain relevé
  annOpen=true;
  const ov=document.createElement('div'); ov.className='modal'; ov.style.zIndex=90;
  const card=document.createElement('div'); card.className='card news';
  const h=document.createElement('h3'); h.textContent='📢 Annonce';
  const p=document.createElement('p'); p.textContent=String(a.text).slice(0,600); p.style.whiteSpace='pre-wrap';
  const ok=document.createElement('button'); ok.className='gold'; ok.textContent='J\'ai compris';
  ok.onclick=()=>{ localStorage.setItem(key,a.id); ov.remove(); annOpen=false; };
  card.append(h,p,ok); ov.appendChild(card); document.body.appendChild(ov); Sound.rank();
}

const UPD_URL='https://rabichoufleur87.github.io/Capitalist/game.js'; // source de vérité des versions (marche aussi depuis claude.ai)
async function checkUpdate(){
  if(updShown||!navigator.onLine)return;
  try{
    const r=await fetch(UPD_URL+'?c='+Date.now(),{cache:'no-store'}); if(!r.ok)return;
    const txt=await r.text(),m=txt.match(/APP_VERSION='([\d.]+)'/); if(!m||vNum(m[1])<=vNum(APP_VERSION))return;
    updShown=true; let items=[];
    try{ const e=txt.match(/const CHANGELOG=\[\s*(\{v:'[\d.]+',items:\[[\s\S]*?\]\}),/); if(e){ const o=new Function('return '+e[1])(); if(Array.isArray(o.items))items=o.items.map(String); } }catch(x){}
    save();
    const reload=()=>{ save(); if(/github\.io$/.test(location.hostname))location.href=location.pathname+'?r='+Date.now(); else location.reload(); };
    const ov=document.createElement('div'); ov.className='modal'; ov.style.zIndex=100;
    const card=document.createElement('div'); card.className='card news';
    const h=document.createElement('h3'); h.textContent='🆕 Mise à jour disponible !';
    const sub=document.createElement('p'); sub.textContent='La version '+m[1]+' vient de sortir'+(items.length?' :':'.');
    const ul=document.createElement('ul'); items.forEach(t=>{ const li=document.createElement('li'); li.textContent=t; ul.appendChild(li); });
    const ok=document.createElement('button'); ok.className='gold'; ok.textContent='Recharger maintenant'; ok.onclick=reload;
    const later=document.createElement('button'); later.textContent='Plus tard'; later.style.marginTop='8px';
    later.onclick=()=>{ ov.remove(); const bar=document.createElement('div'); bar.className='upd';
      const t=document.createElement('span'); t.textContent='🆕 Mise à jour v'+m[1]+' disponible';
      const b2=document.createElement('button'); b2.textContent='Recharger'; b2.onclick=reload; bar.append(t,b2); document.body.appendChild(bar); };
    card.append(h,sub,ul,ok,later); ov.appendChild(card); document.body.appendChild(ov); Sound.rank();
  }catch(e){}
}
setTimeout(checkUpdate,10000); setInterval(checkUpdate,30000);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden)checkUpdate(); });

const CHANGELOG=[
  {v:'1.6.4',items:['⏩ Station Saturne : les quantités demandées sont divisées par deux.','🛠️ Station Saturne : la progression et la livraison automatique sont enfin conservées après une mise à jour.','💎 Record de fortune : il continue de monter quand tu es dans les colonies.','🖥️ Colonies sur grand écran : bâtiments à gauche, carte au milieu, le reste à droite.']},
  {v:'1.6.3',items:['🪐 Titan : construis la Station Saturne avec les ressources de la Lune, de Mars, de Vénus et d\'Europe.','🎁 Quatre étapes, avec des bonus permanents sur toutes tes colonies.','🚀 Livraison automatique à activer colonie par colonie.']},
  {v:'1.6.0',items:['🧊 Europe, la lune de Jupiter, est ouverte !','🤿 Plonge sous la banquise : investis ta glace pour débloquer des bonus permanents.','🌊 Forage profond : production doublée, mais plus gourmand en énergie et risque de panne.','🧬 Découvertes : choisis toi-même tes bonus.','🏷️ Sur Europe le prix de vente est fixe, et la vente automatique se débloque.','🌱 Mars : la planète verdit mieux et le bonus des ateliers est affiché.']},
  {v:'1.5.0',items:['🌱 Mars : investis ton eau pour terraformer la planète. Bonus permanents et décor qui change.','☄️ Mars : pluies de météorites, pannes de matériel et nappes d\'eau à découvrir.','📜 Colonies : une notification à chaque nouveau contrat.','🎬 Nouveaux mondes avec leurs thèmes et leur vidéo d\'intro.','📦 Tu peux ranger tes bâtiments pour les reposer ailleurs.','💹 Vendre ne fait plus baisser le cours.','🧊 Europe arrive bientôt !']},
  {v:'0.4.3',items:['💹 Colonie lunaire : le cours du minerai varie maintenant vraiment de 1 à 100, avec de vrais pics et de vraies chutes.']},
  {v:'0.4.2',items:['🎨 Thèmes : une seule police partout, textes et boutons plus lisibles en thème clair.','🐛 Classement : correction de l\'affichage cassé en thème clair (lignes superposées).']},
  {v:'0.4.1',items:['🔬 L\'arbre de recherche est retiré : le laboratoire donne désormais +10 % de minerai aux mines collées à lui.','💸 Les technologies déjà étudiées et tes points de recherche sont convertis en crédits automatiquement.']},
  {v:'0.4.0',items:['🎬 La grande mise à jour des colonies : une animation te présente tout (Paramètres → revoir l\'animation).','🌑 Colonies simplifiées : cases grises, 4 bâtiments (centrale, mine, entrepôt, laboratoire) et 2 ressources (énergie, minerai). Plus de colons, vivres, alliage ni incidents.','💹 Cours du minerai de 1 à 100, qui change chaque seconde, avec vente automatique.','🔬 Nouvel arbre de recherche : 20 technologies, alimentées par tes laboratoires.','🌗 Thèmes clair et sombre (bouton rond en haut à droite) et nouveaux décors pour la Terre et la Lune.','💸 Les bâtiments supprimés (habitats, raffineries, serres, comptoirs, boucliers, antennes, catapulte) et ton alliage sont remboursés automatiquement.']},
  {v:'0.3.34',items:['🏅 Classement : 4 palmarès sur Terre — Fortune, Revenu / seconde, Temps de jeu et Succès débloqués.']},
  {v:'0.3.33',items:['💹 Colonies : le cours du marché évolue maintenant toutes les secondes.']},
  {v:'0.3.32',items:['💹 Colonies : le marché (cours + boutons de vente) est maintenant à côté de la carte, pour regarder le cours et vendre en même temps.']},
  {v:'0.3.31',items:['🐛 Colonies : le nombre de colons s\'affiche proprement (63 / 63 au lieu de 63.5999…).']},
  {v:'0.3.30',items:['⚙️ Travail en arrière-plan : ta Terre continue de rapporter (à moitié vitesse) pendant que tu es en colonie, et tes colonies continuent de produire pendant que tu es sur Terre.','✨ Nouveau style plus sobre : une seule police, moins de bordures, un seul accent doré.','Notifications plus discrètes, bloc « Progression » plus compact.']},
  {v:'0.3.29',items:['✨ Interface plus sobre : onglets alignés par rangée, panneaux épurés, journal plus compact.','🐛 Correction : l\'en-tête affichait encore « Crédits lunaires » après un retour sur Terre.']},
  {v:'0.3.28',items:['🧭 Onglets mieux rangés : « Mes entreprises » (de la moins chère à la plus chère), « Mes conquêtes » (Mondes, Colonies, Colonie lunaire) et « Gestion ».']},
  {v:'0.3.27',items:['🏴 Nouvel onglet « Mes conquêtes » : tes mondes conquis (la Lune…) et des ??? pour ceux qui restent à découvrir. Tu peux t\'y rendre directement depuis la Terre.']},
  {v:'0.3.26',items:['🎁 Nouveau cadeau : 90 Qd € offerts à chaque joueur, sur ta Terre (ils t\'attendent si tu es en colonie).']},
  {v:'0.3.25',items:['🎁 Cadeau : 3 Qd € offerts à chaque joueur, à récupérer sur ta Terre (ils t\'attendent si tu es en colonie).']},
  {v:'0.3.24',items:['🪐 Sur Terre, l\'onglet Planètes et le classement des colonies restent débloqués si tu as déjà colonisé.']},
  {v:'0.3.23',items:['🌍 Passer de la Terre aux colonies (et inversement) est instantané, sans confirmation.','Les joueurs déjà partis sur la Lune retrouvent une Terre avec un capital de départ pour tout racheter.','Les colonies perdues à cause d\'un autre onglet sont retrouvées automatiquement.']},
  {v:'0.3.22',items:['🌍 Retour sur Terre : depuis les colonies, le bouton « Terre » te ramène sur ton empire (rien n\'est perdu) et « Colonies » te remet en orbite.','Nouvelles stats : l\'onglet Succès sépare maintenant la Terre et les colonies.','Colonies : carte stratégique, tutoriel et bulles d\'aide, classement des colonies.']},
  {v:'0.3.21',items:['Succès de clics rééquilibrés : avec la limite de 12 actions par seconde, les objectifs de 100 000 / 500 000 / 1 000 000 de clics étaient trop longs. Ils passent à 25 000 / 50 000 / 100 000 (les succès déjà obtenus sont conservés).']},
  {v:'0.3.20',items:['Les actions (clics et barre d\'espace) sont limitées à 12 par seconde, pour garder un classement équitable.']},
  {v:'0.3.19',items:['Nouveau : les annonces ! Le créateur du jeu peut afficher un message au milieu de l\'écran de tous les joueurs (maintenance, événement, nouveauté).']},
  {v:'0.3.18',items:['La fenêtre de mise à jour fonctionne maintenant aussi depuis la version claude.ai : elle s\'affiche pendant que tu joues dès qu\'une nouvelle version est publiée.']},
  {v:'0.3.17',items:['Gains hors-ligne limités à 45 minutes maximum (la compétence « Direction déléguée » améliore seulement le rendement, plus la durée).','39 nouveaux succès : il y en a maintenant 100 au total (revenu par seconde, fortune, quêtes, bourse, crises, pays, décisions…).']},
  {v:'0.3.16',items:['Dès qu\'une mise à jour sort, une fenêtre s\'affiche au milieu de l\'écran avec ce qui change et un bouton « Recharger maintenant » (vérification toutes les 30 secondes).']},
  {v:'0.3.15',items:['Nouveau : quand une mise à jour sort pendant que tu joues, un bandeau 🆕 en haut de l\'écran te propose de recharger (ta partie est sauvegardée automatiquement).','Classement : les joueurs au nom invalide sont refusés, et le propriétaire peut bloquer un joueur.']},
  {v:'0.3.14',items:['Sécurité et fiabilité : une sauvegarde abîmée ou modifiée à la main ne peut plus bloquer le jeu (valeurs invalides, secteurs ou pays inconnus, etc.) : elle est nettoyée au chargement.']},
  {v:'0.3.13',items:['Les prix et les revenus des équipes dépendent maintenant du secteur, plus de l\'ordre dans lequel tu l\'achètes : la Boutique de mode, le Cabinet de conseil et le Restaurant ont les mêmes prix de départ, même si tu les rachètes en dernier.','Les secteurs avancés (Agence web, Immobilier, Hôtellerie, Santé, Énergie, Luxe, Espace) gardent des prix croissants et cohérents.']},
  {v:'0.3.12',items:['Correction : la fiche de statistiques d\'un joueur s\'ouvre de nouveau quand on clique sur sa ligne du classement.','Correction : les noms longs ne sont plus coupés d\'une lettre dans le classement.']},
  {v:'0.3.11',items:['Les effets des décisions et événements sont beaucoup plus courts : 2 minutes maximum pour un petit effet, jusqu\'à 30 secondes pour un effet très fort (×2 ou ×0,5). Moins d\'effets empilés en même temps.']},
  {v:'0.3.10',items:['Les effets en cours (décisions et événements) ont leur propre bandeau lisible sous l\'en-tête, sans masquer tes chiffres : secteur, cause, bonus ▲ en vert ou malus ▼ en rouge, et temps restant.']},
  {v:'0.3.9',items:['Les événements aléatoires sont maintenant de vrais dilemmes : chaque choix a un coût, un risque ou un contrecoup (plus de choix « gratuit et évident »).','10 situations : client mécontent, contrôle, gros contrat, atelier d\'équipe, rachat d\'un concurrent, fournisseur, bad buzz, interview, investisseur, panne informatique.','Certains choix donnent un bonus ou un malus de production sur un secteur pendant quelques minutes (affiché en haut de l\'écran).']},
  {v:'0.3.8',items:['31 nouveaux titres à débloquer (Millionnaire, Loup de Wall Street, Phénix, Empire total, Légende vivante, Vétéran…) : équipes, actions, fortune, secteurs, pays, réputation, bourse, crises, quêtes, décisions, temps de jeu.','Choisis ton titre dans l\'onglet Succès : il s\'affiche dans le classement.']},
  {v:'0.3.7',items:['Correction : quand tu recommences une partie, ton ancienne ligne disparaît du classement (avant, elle restait en « fantôme »).']},
  {v:'0.3.6',items:['Le jeu dure environ 50 % plus longtemps : les équipes produisent moins vite (-33 %).','Récompenses rééquilibrées pour suivre : quêtes à 0,6 % de l\'argent gagné (au lieu de 1 %), contrats en or à 15 s de revenus, gros contrat à 45 s / 90 s.']},
  {v:'0.3.5',items:['Correction : des clics (recruter, améliorations, pays…) pouvaient être « avalés » car les boutons étaient redessinés 10 fois par seconde. Ils ne sont plus modifiés que quand leur contenu change vraiment.','Meilleure réactivité des boutons sur téléphone (plus de zoom au double-tap).']},
  {v:'0.3.4',items:['Les défis éclair « X clics en Y secondes » sont remplacés par de vraies décisions de direction 📋 : une icône apparaît de temps en temps, avec un choix à faire pour l\'un de tes secteurs (marketing, grève, investissement risqué, prix, qualité, partenariat…).','Chaque option a un coût et des conséquences réelles : un bonus ou un malus de production sur CE secteur pendant plusieurs minutes, parfois avec du hasard ou un contrecoup. Les effets en cours s\'affichent en haut de l\'écran.','La compétence « Réflexes » devient « Sens des affaires » : +15 % de durée sur les effets positifs par niveau.']},
  {v:'0.3.3',items:['Équilibrage : les filiales de fin de partie (Laboratoire de santé, Énergie, Maison de luxe et surtout Conquête spatiale) coûtent beaucoup plus cher, pour compenser la force de l\'arbre de compétences.']},
  {v:'0.3.2',items:['Dans l\'arbre de compétences, le prix augmente aussi à chaque achat dans la même section : plus tu investis dans une branche, plus ses compétences coûtent cher.']},
  {v:'0.3.1',items:['Nouveau : l\'arbre de compétences 🌳 ! Chaque ⭐ de réputation gagnée est un point à dépenser dans des bonus permanents (revenus, clics, prix réduits, bourse, défis…).','Dépenser des points ne baisse pas ta réputation : tes ⭐ boostent toujours tes revenus.','Plusieurs compétences liées aux défis éclair, aux contrats en or et à l\'effet de levier.','2 nouveaux succès.']},
  {v:'0.3.0',items:['Nouveau : les défis éclair ! De temps en temps, une icône 🎯 apparaît : clique dessus puis fais le nombre de clics demandé avant la fin du chrono.','Trois niveaux de difficulté, avec des récompenses en argent (et une étoile pour le plus dur).','3 nouveaux succès liés aux défis.']},
  {v:'0.2.3',items:['Les repères de « prix réels » ont été retirés : c\'est un jeu, pas un simulateur.','Correctif : cette fenêtre « Quoi de neuf ? » s\'affiche maintenant de façon fiable après chaque mise à jour.']},
  {v:'0.2.2',items:['Cette fenêtre « Quoi de neuf ? » t\'explique ce que chaque mise à jour a changé.']},
  {v:'0.2.1',items:['Le numéro de version est affiché tout en bas de la page.']},
  {v:'0.2.0',items:['Classement commun à tous les joueurs : clique sur un joueur pour voir ses statistiques.','Bouton « Envoyer mon avis » dans ⚙️ Paramètres pour remonter bugs et idées.','5 quêtes par jour, sauvegarde par code, effet de levier en bourse.']}
];
const vNum=v=>v.split('.').reduce((a,n)=>a*1000+(+n||0),0);

// ---- Animation de présentation de la grande mise à jour (une fois par joueur, rejouable dans Paramètres) ----
const VID_KEY='mon-entreprise-vid-0.4';
const VID=(()=>{
  const ic=k=>bArt(k,'lune');
  const tiles=(on)=>Array.from({length:35},(_,i)=>{ const b=on[i]; return `<div class="vt${b?' on':''}" style="--d:${b?(.4+on.order.indexOf(i)*.55).toFixed(2):0}s">${b?ic(b):''}</div>`; }).join('');
  const on={3:'sol',11:'mine',17:'sto',24:'lab',order:[3,11,17,24]};
  const lbl=['Centrale solaire','Mine','Entrepôt','Laboratoire'];
  return [
   {d:4600,h:()=>`<div class="v-earth"></div><div class="v-title"><small>Mon Entreprise</small><h1>La grande<br>mise à jour</h1><span>version 0.4</span></div>`},
   {d:6200,h:()=>`<div class="v-head"><small>Colonies</small><h2>Une base simple, <em>enfin</em> lisible</h2></div><div class="v-map">${tiles(on)}</div><div class="v-legend">${lbl.map((l,i)=>`<span style="--d:${(.6+i*.55).toFixed(2)}s">${l}</span>`).join('')}</div><div class="v-pills"><b>⚡ Énergie</b><b>⛏️ Minerai</b></div><p class="v-note">Cases grises, 4 bâtiments, 2 ressources. Plus de colons, de vivres, d'alliage ni d'incidents.</p>`},
   {d:6800,h:()=>`<div class="v-head"><small>Marché</small><h2>Le cours du minerai, <em>de 1 à 100</em></h2></div><div class="v-chart"><svg viewBox="0 0 600 220" preserveAspectRatio="none"><line x1="0" x2="600" y1="110" y2="110" stroke="#ffffff22" stroke-dasharray="6"/><polyline class="v-line" fill="none" stroke="#e3bf5a" stroke-width="4" stroke-linejoin="round" points="0,150 50,120 100,160 150,90 200,110 250,60 300,100 350,170 400,130 450,70 500,95 550,40 600,60"/></svg><div class="v-price" id="v-price">50 ☾</div><div class="v-hi">Vends haut !</div></div><div class="v-btns"><span>Vendre la moitié</span><span>Vendre tout</span><span class="g">🤖 Vente automatique</span></div>`},
   {d:6000,h:()=>`<div class="v-head"><small>Laboratoire</small><h2>Colle-le à tes mines : <em>+10 %</em></h2></div><div class="v-labmap">${[ 'mine','mine','mine','mine','lab','mine','mine','mine','mine'].map((k,n)=>`<div class="${k==='lab'?'vlb c':'vlb'}" style="--d:${(.4+(n===4?0:(n<4?n:n-1))*.3).toFixed(2)}s">${ic(k)}</div>`).join('')}</div><p class="v-note">Un laboratoire donne +10 % de minerai aux mines collées à lui.</p>`},
   {d:5600,h:()=>`<div class="v-head"><small>Ambiance</small><h2>Un thème <em>sombre</em> ou <em>clair</em></h2></div><div class="v-themes"><div class="vth dark"><div class="sun">🌙</div><div class="sky"></div><b>Sombre</b></div><div class="vth light"><div class="sun">☀️</div><div class="sky"></div><b>Clair</b></div></div><p class="v-note">Et un nouveau décor pour la Terre comme pour la Lune. Le bouton rond en haut à droite change le thème.</p>`},
   {d:5600,h:()=>`<div class="v-head"><small>Pour toi</small><h2>Rien n'est perdu : <em>tout est remboursé</em></h2></div><div class="v-coins">${Array.from({length:14},(_,i)=>`<i style="--x:${(i*7+6)%92}%;--d:${(i*.23).toFixed(2)}s">🪙</i>`).join('')}</div><p class="v-note xl">Les bâtiments supprimés (habitats, raffineries, serres, comptoir, catapulte…) et ton alliage sont convertis en crédits automatiquement.</p>`},
   {d:0,h:()=>`<div class="v-title end"><h1>Bon jeu !</h1><button class="v-go" id="v-go">C'est parti 🚀</button></div>`}
  ];
})();
let vidI=0,vidT=null,vidP=null,vidPad=null,vidFx=[];
const VID_CH=[[110,164.8,220,329.6],[87.3,130.8,174.6,261.6],[130.8,196,261.6,392],[98,146.8,196,293.7],[87.3,130.8,174.6,349.2],[130.8,196,261.6,329.6],[130.8,196,261.6,392,523.3]];
function vidSfx(i){ vidFx.forEach(clearTimeout); vidFx=[]; const S=Sound,at=(ms,f)=>vidFx.push(setTimeout(f,ms));
  if(vidPad)vidPad(); vidPad=S.pad(VID_CH[i]||VID_CH[0],i===6?0.05:0.035);
  if(i===0){ S.sweep(120,900,1.4,0.07,'sawtooth',0.1); at(1300,()=>{ S.tone(60,1.2,'sine',0.16); [784,1175,1568].forEach((f,k)=>S.tone(f,0.9,'triangle',0.07,k*0.09)); }); }
  if(i===1){ [0,1,2,3].forEach(k=>at(400+k*550+330,()=>{ S.tone(150,0.16,'sine',0.14); S.tone(900,0.04,'square',0.04); [523,659,784,1047][k]&&S.tone([523,659,784,1047][k],0.5,'triangle',0.08,0.05); })); at(450,()=>S.tone(880,0.1,'sine',0.05)); at(550,()=>S.tone(1100,0.1,'sine',0.05)); }
  if(i===2){ at(1200,()=>S.tone(700,0.08,'square',0.04)); at(2000,()=>{ S.tone(700,0.08,'square',0.04); S.tone(1050,0.1,'square',0.04,0.08); }); at(3600,()=>[784,988,1319].forEach((f,k)=>S.tone(f,0.5,'triangle',0.08,k*0.1))); }
  if(i===3){ const sc=[523,587,659,784,880,1047,1175,1319]; const ev=[]; for(let c=0;c<5;c++)for(let r=0;r<4;r++)ev.push(500+c*250+r*350); ev.sort((a,b)=>a-b).forEach((ms,k)=>at(ms,()=>S.tone(sc[k%8]*(k>=8?(k>=16?2:1.5):1),0.35,'triangle',0.06))); }
  if(i===4){ at(100,()=>[392,523,659].forEach((f,k)=>S.tone(f,0.8,'sine',0.06,k*0.08))); at(650,()=>{ S.sweep(500,2200,0.7,0.05,'triangle'); [784,1047,1319,1568].forEach((f,k)=>S.tone(f,0.7,'triangle',0.06,0.15+k*0.08)); }); }
  if(i===5){ for(let k=0;k<16;k++)at(k*230,()=>{ const f=1700+Math.random()*900; S.tone(f,0.09,'triangle',0.035); S.tone(f*1.5,0.06,'sine',0.02,0.03); }); }
  if(i===6){ [523,659,784,1047,1319].forEach((f,k)=>S.tone(f,0.7,'triangle',0.09,0.15+k*0.11)); at(800,()=>{ [1047,1319,1568,2093].forEach((f,k)=>S.tone(f,1.0,'sine',0.05,k*0.07)); S.tone(65,1.4,'sine',0.1); }); } }
function vidClose(){ clearTimeout(vidT); clearInterval(vidP); vidFx.forEach(clearTimeout); vidFx=[]; if(vidPad){ vidPad(); vidPad=null; } const e=$('vid'); if(e)e.remove(); document.removeEventListener('keydown',vidKey); try{ localStorage.setItem(VID_KEY,'1'); }catch(e){} if(window.__newsLater)window.__newsLater(); }
function vidKey(e){ if(e.key==='Escape')vidClose(); else if(e.key==='ArrowRight'||e.key===' ')vidGo(vidI+1); else if(e.key==='ArrowLeft')vidGo(vidI-1); }
function vidGo(i){ i=Math.max(0,Math.min(VID.length-1,i)); vidI=i; clearTimeout(vidT); clearInterval(vidP); const sc=VID[i],st=$('vid-scene'); if(!st)return;
  vidSfx(i); st.className='vid-scene s'+i; st.innerHTML=sc.h(); document.querySelectorAll('.vid-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));
  const pb=$('vid-bar'); pb.style.transition='none'; pb.style.width='0'; void pb.offsetWidth; if(sc.d){ pb.style.transition='width '+sc.d+'ms linear'; pb.style.width='100%'; }
  if(i===2){ let p=50,t=0; const el=$('v-price'); vidP=setInterval(()=>{ t++; p=Math.max(4,Math.min(96,50+40*Math.sin(t/3.4)+10*Math.sin(t/1.3))); if(el)el.textContent=Math.round(p)+' ☾'; if(t%2===0)Sound.tone(320+p*9,0.04,'triangle',0.025); if(el)el.style.color=p>60?'#4ade80':p<35?'#f87171':'#e3bf5a'; },200); }
  const go=$('v-go'); if(go)go.onclick=vidClose;
  if(sc.d)vidT=setTimeout(()=>vidGo(i+1),sc.d); }
function playVid(direct){ if($('vid'))return; const e=document.createElement('div'); e.id='vid'; e.className='vid';
  e.innerHTML=`<div class="vid-sky"></div><div class="vid-stage" id="vid-stage"><div class="vid-scene" id="vid-scene"></div></div><div class="vid-ui"><div class="vid-prog"><div id="vid-bar"></div></div><div class="vid-dots">${VID.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div><button id="vid-skip" class="vid-skip" type="button">Passer ⏭</button></div>`;
  document.body.appendChild(e); document.addEventListener('keydown',vidKey);
  const fit=()=>{ const s=Math.min(innerWidth/960,(innerHeight-90)/540); const st=$('vid-stage'); if(st)st.style.transform='scale('+Math.max(.35,s)+')'; }; fit(); addEventListener('resize',fit);
  e.querySelector('.vid-dots').onclick=ev=>{ const i=ev.target.dataset&&ev.target.dataset.i; if(i!==undefined)vidGo(+i); };
  $('vid-skip').onclick=vidClose;
  if(direct){ vidGo(0); return; }
  const cv=document.createElement('div'); cv.id='vid-cover'; cv.className='vid-cover'; cv.innerHTML='<div class="v-earth"></div><small>Mon Entreprise</small><h1>La grande mise à jour</h1><p>Une petite animation pour découvrir les nouveautés.</p><button id="vid-play" class="v-go" type="button">▶ Lancer · avec le son 🔊</button>'; $('vid-stage').appendChild(cv);
  $('vid-play').onclick=()=>{ try{ Sound.ctx=Sound.ctx||new (window.AudioContext||window.webkitAudioContext)(); Sound.ctx.resume&&Sound.ctx.resume(); }catch(e){} cv.remove(); vidGo(0); }; }


// ===== Vidéo d'introduction : se lance la première fois qu'on arrive sur un monde (rejouable depuis la colonie) =====
const PINTRO={
  lune:{tag:'Le premier pas hors de la Terre',root:130.8,sc:[0,2,4,7,9,12],ball:'moon',perk:{ic:'🔬',t:'Le laboratoire',d:'Colle-le à tes mines : chaque mine voisine produit +10 % de minerai.'},demo:'lune'},
  mars:{tag:'La planète rouge devient ton chantier',root:110,sc:[0,3,5,7,10,12],ball:'mars',perk:{ic:'🌱',t:'La terraformation',d:'L\'atelier fait verdir la planète : +5 % d\'eau et de stockage sur TOUTE la colonie, à chaque niveau.'},demo:'mars'},
  venus:{tag:'Des villes flottantes dans les nuages',root:123.5,sc:[0,2,4,6,7,11],ball:'venus',perk:{ic:'🌀',t:'Le jet-stream',d:'Un vent puissant balaie une colonne de la carte toutes les 45 s : +50 % de production sur son passage. La station météo l\'amplifie.'},demo:'venus'},
  europe:{tag:'Un océan caché sous la glace',root:196,sc:[0,2,4,7,9,14],ball:'europe',perk:{ic:'🧬',t:'Les découvertes',d:'Toutes les 2 minutes, ton labo trouve quelque chose : à toi de choisir le bonus, il est permanent.'},demo:'europe'},
  titan:{tag:'Des lacs de méthane à perte de vue',root:82.4,sc:[0,3,5,7,10,12],ball:'titan',perk:{ic:'⛽',t:'Le carburant',d:'La raffinerie orbitale alimente tout ton empire : +4 % de prix de vente dans TOUTES tes colonies, à chaque niveau.'},demo:'titan'},
  proxima:{tag:'Le premier monde d\'une autre étoile',root:146.8,sc:[0,4,7,11,14,16],ball:'proxima',perk:{ic:'🔭',t:'L\'observatoire',d:'Il booste ses voisines de +10 % et fait grimper de +3 % le prix de vente de toute la colonie, à chaque niveau.'},demo:'proxima'}
};
const PV_KEY='mon-entreprise-pintro';
const pvSeen=id=>{ try{ return JSON.parse(localStorage.getItem(PV_KEY)||'[]').includes(id); }catch(e){ return false; } };
const pvMark=id=>{ try{ const a=JSON.parse(localStorage.getItem(PV_KEY)||'[]'); if(!a.includes(id)){ a.push(id); localStorage.setItem(PV_KEY,JSON.stringify(a)); } }catch(e){} };
let pvI=0,pvT=null,pvP=null,pvPad=null,pvFx=[],pvId=null,pvSc=[],pvAfter=null;
function pvScenes(id){
  const P=PINTRO[id],sec=sector(id),c=pcu(id),a=c.a,sy=sec.cur.sym;
  const cell=(k,d)=>`<div class="vt tile"><span class="tb" style="--d:${d}s">${k?bArt(k,id):''}</span></div>`;
  const map=(cells)=>cells.map((k,i)=>cell(k,(.5+i*.16).toFixed(2))).join('');
  const demo={
    lune:`<div class="pvd-grid g3">${['mine','mine','mine','mine','lab','mine','mine','mine','mine'].map((k,i)=>`<div class="vt tile"><span class="tb">${bArt(k,id)}</span>${k==='mine'?`<b class="pvd-plus" style="--d:${1+i*.12}s">+10 %</b>`:''}</div>`).join('')}</div>`,
    mars:`<div class="pvd-terra"><div class="pv-ball b-mars"></div><div class="pv-ball b-marsgreen"></div></div><div class="pvd-bars"><i style="--w:70%">💧 +5 %</i><i style="--w:55%">📦 +5 %</i><i style="--w:90%">🌱 Terraformation</i></div>`,
    venus:`<div class="pvd-grid g7">${Array.from({length:21},(_,i)=>`<div class="vt tile">${i%7===1?`<span class="tb">${bArt('mine',id)}</span>`:''}</div>`).join('')}<div class="pvd-jet"></div></div>`,
    europe:`<div class="pvd-dis">${Object.values(DISC).map((x,n)=>`<div style="--d:${.6+n*.9}s"><span>${x[0]}</span><small>${x[1]}</small><b>${x[2]}</b></div>`).join('')}</div>`,
    titan:`<div class="pvd-fuel"><div class="pvd-src"><span>⛽</span><small>Titan</small></div>${[['🌕','Lune'],['🔴','Mars'],['🟡','Vénus']].map((x,i)=>`<div class="pvd-dst" style="--d:${.8+i*.6}s"><i>➜</i><span>${x[0]}</span><b>+4 %</b></div>`).join('')}</div>`,
    proxima:`<div class="pvd-grid g3">${['mine','mine','mine','mine','lab','mine','mine','mine','mine'].map((k,i)=>`<div class="vt tile"><span class="tb">${bArt(k,id)}</span>${k==='mine'?`<b class="pvd-plus" style="--d:${1+i*.12}s">+10 %</b>`:''}</div>`).join('')}</div><div class="pvd-stars">${Array.from({length:14},(_,i)=>`<i style="--x:${(i*71)%100}%;--d:${(i*.37).toFixed(2)}s">✦</i>`).join('')}</div><div class="pvd-price">+3 % prix de vente</div>`
  }[P.demo];
  const terraScene={k:'terra',d:8200,h:()=>`<div class="v-head"><small>Le grand projet</small><h2>Vends ton eau… ou <em>transforme Mars</em></h2></div><div class="pvr">${TERRA.slice(1).map((t,i)=>`<div class="pvr-c st${i+1}" style="--d:${.7+i*1.5}s"><div class="pvr-land"><i class="sun"></i><i class="gnd"></i></div><b>${t.ic} ${t.n}</b><small>${t.fx}</small></div>`).join('')}</div><div class="pvr-note" style="--d:${.7+4*1.5}s">💧 ➜ 🌱 Chaque goutte investie compte : les bonus sont <b>permanents</b>.</div>`};
  const deepScene={k:'deep',d:6800,h:()=>`<div class="v-head"><small>À toi de décider</small><h2>Le forage <em>profond</em></h2></div><div class="pvf"><div class="pvf-c" style="--d:.6s"><span class="tb">${bArt('mine',id)}</span><b>En surface</b><small>Tranquille et sûr</small></div><i style="--d:1.4s">➜</i><div class="pvf-c deep" style="--d:2s"><span class="tb">${bArt('mine',id)}</span><b>🌊 En profondeur</b><small>Production <em class="up">×${DEEP.prod}</em><br>Énergie <em class="dn">×${DEEP.dem}</em> · risque de panne</small></div></div><p class="v-note xl pvf-n" style="--d:3.4s">Clique une foreuse pour choisir. Une panne se relance gratuitement.</p>`};
  const diveScene={k:'dive',d:8200,h:()=>`<div class="v-head"><small>Le grand projet</small><h2>Vends ta glace… ou <em>plonge</em></h2></div><div class="pvr">${DIVE.slice(1).map((t,i)=>`<div class="pvr-c dv${i+1}" style="--d:${.7+i*1.5}s"><div class="pvr-sea"><i class="ice"></i><i class="sub" style="top:${30+i*18}%">🤿</i><i class="ic">${i?'❓':t.ic}</i></div><b>${i?'???':t.n}</b><small>${t.fx}</small></div>`).join('')}</div><div class="pvr-note" style="--d:${.7+4*1.5}s">🧊 ➜ 🤿 Chaque bloc investi compte : les bonus sont <b>permanents</b>.</div>`};
  const arr=[
    {k:'arr',d:5600,h:()=>`<div class="pv-space"></div><div class="pv-ball b-${P.ball}"></div>${P.ball==='moon'?'<div class="pv-earth"></div>':''}${P.ball==='europe'?'<div class="pv-jup"></div>':''}${P.ball==='titan'?'<div class="pv-ring"></div>':''}${P.ball==='proxima'?'<div class="pv-star"></div>':''}<div class="pv-title"><small>Ta colonie</small><h1>${sec.name}</h1><span>${P.tag}</span></div><p class="v-note">Monnaie locale : <b>${sec.cur.name} ${sy}</b></p>`},
    {k:'map',d:6600,h:()=>`<div class="v-head"><small>Ici, c'est simple</small><h2>Deux ressources, <em>quatre bâtiments</em></h2></div><div class="v-pills pv-pills"><b>⚡ Énergie</b><b>${c.ic} ${c.cap}</b></div><div class="v-map pv-map">${map(['sol','mine','mine','sto','mine','mine','lab','mine','sto','mine','sol','mine','lab','mine'])}</div><div class="v-legend">${['sol','mine','sto','lab'].map((k,i)=>`<span style="--d:${1.4+i*.35}s">${a[k][1]} ${a[k][0]}</span>`).join('')}</div>`},
    {k:'tut',d:7600,h:()=>`<div class="v-head"><small>Mini tutoriel</small><h2>Démarrer en <em>4 gestes</em></h2></div><div class="pvt">${[[bArt('sol',id),'1','Produis de l\'énergie','Construis « '+a.sol[0]+' » : sans énergie, rien ne tourne.'],[bArt('mine',id),'2','Extrais '+c.le,'Place « '+a.mine[0]+' » sur n\'importe quelle case grise.'],['<span class="pvt-ic">💰</span>','3',...(prixFixe(id)?['Vends ta production','La vente automatique se débloque plus tard.']:['Vends quand le cours est haut','Ou active la vente automatique.'])],['<span class="pvt-ic">🔬</span>','4','Améliore et explore','« '+a.lab[0]+' » booste ta colonie.']].map((x,i)=>`<div class="pvt-c" style="--d:${.6+i*1.4}s"><div class="pvt-n">${x[1]}</div><div class="pvt-a">${x[0]}</div><b>${x[2]}</b><small>${x[3]}</small></div>`).join('')}</div><p class="v-note">Clique une case, puis choisis un bâtiment dans le panneau de droite.</p>`},
    {k:'perk',d:6800,h:()=>`<div class="v-head"><small>La particularité</small><h2>${P.perk.ic} <em>${P.perk.t}</em></h2></div><div class="pvd pvd-${P.demo}">${demo}</div><p class="v-note xl pv-perk">${P.perk.d}</p>`},
    {k:'mkt',d:5600,h:()=>`<div class="v-head"><small>Le marché</small><h2>Le cours ${c.du}, <em>de 1 à 100</em></h2></div><div class="v-chart"><svg viewBox="0 0 600 220" preserveAspectRatio="none"><line x1="0" x2="600" y1="110" y2="110" stroke="#ffffff14"/><polyline class="v-line" fill="none" stroke="#e3bf5a" stroke-width="3" stroke-linejoin="round" points="0,150 30,120 60,170 90,90 120,130 150,60 180,110 210,40 240,120 270,170 300,100 330,150 360,70 390,20 420,80 450,140 480,110 510,50 540,30 570,60 600,35"/></svg><div class="v-price" id="pv-price">50 ${sy}</div><div class="v-hi">▲ Vends quand il est haut !</div></div><div class="v-btns"><span>Vendre la moitié</span><span class="ok">💰 Vendre tout</span><span>🤖 Vente automatique</span></div><p class="v-note">Vendre ne fait <b>jamais baisser</b> le cours.</p>`},
    {k:'end',d:0,h:()=>`<div class="pv-space"></div><div class="pv-ball b-${P.ball} small"></div><div class="pv-title end"><small>${sec.name}</small><h1>Bonne colonisation !</h1><button id="pv-go" class="v-go" type="button">🚀 Commencer</button></div>`}
  ];
  if(prixFixe(id))arr.splice(arr.findIndex(x=>x.k==='mkt'),1);
  if(id==='mars'){ const j=arr.findIndex(x=>x.k==='perk'); arr.splice(j+1,0,terraScene); }
  if(id==='europe'){ const j=arr.findIndex(x=>x.k==='perk'); arr.splice(j+1,0,deepScene,diveScene); }
  return arr;
}
function pvSfx(idx){ const kd=(pvSc[idx]||{}).k,i={arr:0,map:1,tut:2,perk:3,mkt:4,end:5,terra:6,dive:6,deep:3}[kd]; pvFx.forEach(clearTimeout); pvFx=[]; const P=PINTRO[pvId],S=Sound,at=(ms,f)=>pvFx.push(setTimeout(f,ms)),r=P.root,n=k=>r*2*Math.pow(2,P.sc[k%P.sc.length]/12)*(k>=P.sc.length?2:1);
  if(pvPad)pvPad(); pvPad=S.pad([r,r*Math.pow(2,P.sc[2]/12),r*2,r*2*Math.pow(2,P.sc[3]/12)],i===5?0.05:0.035);
  if(i===6){ [0,1,2,3].forEach(k=>at(700+k*1500,()=>{ S.sweep(n(k)*1.5,n(k)*3,0.5,0.05,'triangle'); [0,2,4].forEach((q,j)=>S.tone(n(k+q)*2,0.7,'triangle',0.07,0.35+j*0.09)); })); at(7000,()=>S.tone(r/2,1.2,'sine',0.12)); }
  if(i===0){ S.sweep(r,r*8,2.2,0.07,'sawtooth',0.1); at(2100,()=>{ S.tone(r/2,1.6,'sine',0.18); [0,2,4].forEach((k,j)=>S.tone(n(k)*2,1.0,'triangle',0.07,j*0.1)); }); }
  if(i===1){ for(let k=0;k<14;k++)at(500+k*160+330,()=>{ S.tone(150,0.12,'sine',0.1); S.tone(n(k%6),0.4,'triangle',0.06,0.04); }); [0,1,2,3].forEach(k=>at(1500+k*350,()=>S.tone(n(k+2)*2,0.5,'sine',0.05))); }
  if(i===2){ [0,1,2,3].forEach(k=>at(600+k*1400+200,()=>{ S.tone(150,0.14,'sine',0.12); S.tone(n(k+1)*2,0.6,'triangle',0.08,0.04); S.tone(n(k+3)*2,0.4,'sine',0.04,0.12); })); }
  if(i===3){ for(let k=0;k<12;k++)at(800+k*420,()=>{ S.tone(n(k)*2,0.5,'triangle',0.05); S.tone(n(k)*3,0.3,'sine',0.025,0.04); }); }
  if(i===4){ let t=0; const el=()=>$('pv-price'); const iv=setInterval(()=>{ t++; const v=Math.max(2,Math.min(98,50+42*Math.sin(t/3.3)+12*Math.sin(t/1.4))); const e=el(); if(e){ e.textContent=Math.round(v)+' '+sector(pvId).cur.sym; e.style.color=v>60?'#4ade80':v<35?'#f87171':'#e3bf5a'; } if(t%2===0)S.tone(300+v*9,0.04,'triangle',0.025); },200); pvFx.push({iv}); at(3600,()=>[0,2,4].forEach((k,j)=>S.tone(n(k+2)*2,0.5,'triangle',0.08,j*0.1))); }
  if(i===5){ [0,1,2,3,4].forEach(k=>S.tone(n(k)*2,0.7,'triangle',0.09,0.15+k*0.11)); at(800,()=>{ [0,2,4,5].forEach((k,j)=>S.tone(n(k)*4,1.0,'sine',0.05,j*0.07)); S.tone(r/2,1.4,'sine',0.1); }); } }
function pvClear(){ clearTimeout(pvT); pvFx.forEach(x=>{ if(x&&x.iv)clearInterval(x.iv); else clearTimeout(x); }); pvFx=[]; if(pvPad){ pvPad(); pvPad=null; } }
function pvEnd(){ pvClear(); const e=$('pvid'); if(e)e.remove(); document.removeEventListener('keydown',pvKey); if(pvId)pvMark(pvId); pvId=null; const f=pvAfter; pvAfter=null; if(f)f(); }
function pvKey(e){ if(e.key==='Escape')pvEnd(); else if(e.key==='ArrowRight'||e.key===' '){ e.preventDefault(); pvGo(pvI+1); } else if(e.key==='ArrowLeft')pvGo(pvI-1); }
function pvGo(i){ i=Math.max(0,Math.min(pvSc.length-1,i)); pvI=i; pvClear(); const sc=pvSc[i],st=$('pv-scene'); if(!st)return; pvSfx(i); st.className='vid-scene pvs s'+i; st.innerHTML=sc.h();
  document.querySelectorAll('#pvid .vid-dots i').forEach((d,k)=>d.classList.toggle('on',k===i)); const pb=$('pv-bar'); pb.style.transition='none'; pb.style.width='0'; void pb.offsetWidth; if(sc.d){ pb.style.transition='width '+sc.d+'ms linear'; pb.style.width='100%'; } else pb.style.width='100%';
  const go=$('pv-go'); if(go)go.onclick=pvEnd; if(sc.d)pvT=setTimeout(()=>pvGo(i+1),sc.d); }

// ===== Animation de changement de palier de terraformation (Mars) =====
let tcT=null,tcPad=null;
function diveCine(k){ if($('tcine')){ clearTimeout(tcT); $('tcine').remove(); } const x=DIVE[k],last=k>=4;
  const e=document.createElement('div'); e.id='tcine'; e.className='tcine dive'+(last?' last':'');
  e.innerHTML=`<div class="dv-big">${x.ic}</div><small>Plongée · palier ${k} sur 4</small><h2>${x.n}</h2><p>${x.fx} · <b>définitif</b></p><div class="dv-bubbles">${Array.from({length:22},(_,i)=>`<i style="--x:${(i*47)%100}%;--d:${(i%9)*0.3}s;--s:${0.5+(i%4)*0.3}"></i>`).join('')}</div>`;
  document.body.appendChild(e);
  const close=()=>{ clearTimeout(tcT); e.classList.add('out'); setTimeout(()=>e.remove(),500); };
  e.onclick=close; tcT=setTimeout(close,last?6000:4200);
  Sound.sweep(600,80,1.6,0.07,'sine',0.05); [0,1,2,3].forEach(j=>setTimeout(()=>Sound.tone(220*Math.pow(2,[0,4,7,12][j]/12)*(1+k*0.1),0.8,'triangle',0.07),1300+j*150));
}
function terraCine(k){ if($('tcine')){ clearTimeout(tcT); $('tcine').remove(); } const t=TERRA[k],last=k>=4,p0=(k-1)/4,p1=k/4,S=Sound,at=(ms,f)=>setTimeout(f,ms),sc=[0,3,5,7,10,12],n=j=>110*2*Math.pow(2,sc[j%6]/12)*(j>=6?2:1);
  const e=document.createElement('div'); e.id='tcine'; e.className='tcine'+(last?' last':'');
  e.innerHTML=`<div class="tc-rays"></div><div class="tc-ballw"><div class="pv-ball b-mars"></div><div class="pv-ball b-marsgreen" style="animation:none;opacity:${p0};transition:opacity 2.4s ease-in-out .5s"></div></div><small>Terraformation · palier ${k} sur 4</small><h2>${t.ic} ${t.n}</h2><p>${t.fx} · <b>définitif</b></p><div class="tc-parts">${Array.from({length:last?26:14},(_,i)=>`<i style="--x:${(i*53)%100}%;--d:${(i*.17).toFixed(2)}s;--s:${(1+(i%4)*.35).toFixed(2)}">${last?['✨','🌳','🌿','💧'][i%4]:['🌱','✨','🍃'][i%3]}</i>`).join('')}</div><button type="button" class="tc-skip">Continuer</button>`;
  document.body.appendChild(e); void e.offsetWidth; e.querySelector('.b-marsgreen').style.opacity=p1;
  const close=()=>{ clearTimeout(tcT); if(tcPad){ tcPad(); tcPad=null; } e.classList.add('out'); setTimeout(()=>e.remove(),500); };
  e.onclick=close; tcT=setTimeout(close,last?6200:4600);
  try{ Sound.ctx=Sound.ctx||new (window.AudioContext||window.webkitAudioContext)(); Sound.ctx.resume&&Sound.ctx.resume(); }catch(x){}
  tcPad=S.pad([110,110*1.5,220,220*Math.pow(2,sc[2]/12)],0.04);
  S.sweep(150,1200,1.4,0.07,'sawtooth',0.05); at(1300,()=>{ S.tone(55,1.4,'sine',0.18); [0,2,4].forEach((q,j)=>S.tone(n(k+q)*2,1.0,'triangle',0.08,j*0.1)); });
  for(let j=0;j<(last?10:6);j++)at(1700+j*260,()=>S.tone(n(j+k)*(last?4:2),0.4,'triangle',0.045));
  if(last)at(3600,()=>[0,1,2,3,4].forEach((q,j)=>S.tone(n(q)*4,0.9,'sine',0.06,j*0.09)));
}
function pvAuto(id){ try{ const t=window.__pvTried=window.__pvTried||{}; if(t[id])return; if(!PV_LIVE.includes(id)||pvSeen(id)||$('pvid')||!g.company)return; const tu=$('tuto'); if(tu&&!tu.classList.contains('hidden'))return; t[id]=1; setTimeout(()=>{ if(tab===id)playPlanetIntro(id); },600); }catch(e){} } // colonie déjà possédée sans avoir vu la vidéo : elle se lance une fois, à la première visite
function playPlanetIntro(id){ if($('pvid')||!PV_LIVE.includes(id)||!PINTRO[id]||!sector(id))return; pvId=id; pvSc=pvScenes(id); try{ Sound.ctx=Sound.ctx||new (window.AudioContext||window.webkitAudioContext)(); Sound.ctx.resume&&Sound.ctx.resume(); }catch(e){}
  const e=document.createElement('div'); e.id='pvid'; e.className='vid pv pv-'+id; e.innerHTML=`<div class="vid-sky"></div><div class="vid-stage" id="pv-stage"><div class="vid-scene" id="pv-scene"></div></div><div class="vid-ui"><div class="vid-prog"><div id="pv-bar"></div></div><div class="vid-dots">${pvSc.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div><button id="pv-skip" class="vid-skip" type="button">Passer ⏭</button></div>`;
  document.body.appendChild(e); document.addEventListener('keydown',pvKey);
  const fit=()=>{ const s=Math.min(innerWidth/960,(innerHeight-90)/540),st=$('pv-stage'); if(st)st.style.transform='scale('+Math.max(.35,s)+')'; }; fit(); addEventListener('resize',fit);
  e.querySelector('.vid-dots').onclick=ev=>{ const i=ev.target.dataset&&ev.target.dataset.i; if(i!==undefined)pvGo(+i); };
  $('pv-skip').onclick=pvEnd; pvGo(0); }

function vidAuto(){ let seen=null; try{ seen=localStorage.getItem(VID_KEY); }catch(e){} if(!seen&&g.company&&g.tuto)playVid(); }
function showNews(){
  const seenKey=SAVE_KEY+'-seen',seen=localStorage.getItem(seenKey);
  if(!g.company){ localStorage.setItem(seenKey,APP_VERSION); return; } // nouveau joueur : rien à annoncer
  if(seen===APP_VERSION)return;
  const list=CHANGELOG.filter(c=>!seen||vNum(c.v)>vNum(seen)).slice(0,4);
  if(!list.length){ localStorage.setItem(seenKey,APP_VERSION); return; }
  const modal=$('news'),box=$('news-body'),ok=$('news-ok');
  if(!modal||!box||!ok)return; // page incomplète (cache) : on réessaiera au prochain chargement
  box.textContent='';
  list.forEach(c=>{ const h=document.createElement('b'); h.textContent='Version '+c.v; const ul=document.createElement('ul'); c.items.forEach(t=>{ const li=document.createElement('li'); li.textContent=t; ul.appendChild(li); }); box.append(h,ul); });
  ok.onclick=()=>{ modal.classList.add('hidden'); localStorage.setItem(seenKey,APP_VERSION); };
  const open=()=>setTimeout(()=>modal.classList.remove('hidden'),700);
  if($('vid'))window.__newsLater=()=>{ window.__newsLater=null; open(); }; else open();
}
vidAuto();showNews();
if(REFUND.length)setTimeout(()=>{ REFUND.forEach(([pid,n])=>{ toast({head:'💸',name:'Remboursement',desc:'Colonie '+sector(pid).name+' : +'+fmtS(pid,n)+' (bâtiments supprimés, recherche et alliage)'}); log('💸 Remboursement '+sector(pid).name+' : +'+fmtS(pid,n)); }); },1500);
let t=Date.now();
setInterval(()=>{ const n=Date.now(),dt=(n-t)/1000; t=n; gain(g.cps()*dt); g.sectors.forEach(sc=>{ if(isPl(sc))plTick(sc,Math.min(dt,5)); }); bgTick(Math.min(dt,5)); g.played+=dt; if(perkOn('autoclick')&&g.company)gain(g.click()*10*dt); render(); },100);

{ const rv=$('replay-vid'); if(rv)rv.onclick=()=>playVid(true); }
document.querySelector('[data-tab="planet"]').addEventListener('click',e=>{
  const id=tab,b=e.target.closest('button'); if(!b||!isPl(id)||!isSector(id))return; const s=pst(id);
  const dc=b.closest('[data-doc]'); if(dc&&!s.d){ s.d=dc.dataset.doc; g.pact=(g.pact||0)+1; Sound.rank(); buildPlanetTab(); render(); return; }
  if(b.classList.contains('tile')){ plSel=(plSel===+b.dataset.i)?-1:+b.dataset.i; $('pl-map').querySelectorAll('.tile').forEach(t=>t.dataset.k=''); render(); return; }
  if(b.id==='pl-explore'){ if(plExplore(id)){ Sound.rank(); render(); } return; }
  if(b.id==='pl-terra-go'){ if(id==='mars'){ const k0=terraStage(s),inv=Math.floor(s.raw*0.5); if(inv>=10&&k0<4){ s.raw-=inv; s.terra=(s.terra||0)+inv*(1+0.1*pbase('mars').labs); s.v++; const k1=terraStage(s),q=b.getBoundingClientRect(); Sound.buy(); floatText('🌱 +'+Math.floor(inv*(1+0.1*pbase('mars').labs)).toLocaleString('fr-FR')+' 💧',q.left+q.width/2-40,q.top); if(k1>k0){ Sound.rank(); terraCine(k1); log('🌱 Mars passe au palier « '+TERRA[k1].n+' » ('+TERRA[k1].fx+')'); } render(); } } return; }
  if(b.dataset.disc){ if(discPick(id,b.dataset.disc)){ Sound.rank(); render(); } return; }
  if(b.id==='pl-dive-go'){ if(id==='europe'){ const k0=diveStage(s),inv=Math.floor(s.raw*0.5); if(inv>=10&&k0<4){ s.raw-=inv; s.dive=(s.dive||0)+inv*(1+0.1*pbase(id).labs); s.v++; const k1=diveStage(s),q=b.getBoundingClientRect(); Sound.buy(); floatText('🤿 +'+Math.floor(inv*(1+0.1*pbase(id).labs)).toLocaleString('fr-FR')+' 🧊',q.left+q.width/2-40,q.top); if(k1>k0){ Sound.rank(); diveCine(k1); log('🤿 Europe : palier « '+DIVE[k1].n+' » atteint ('+DIVE[k1].fx+')'); } render(); } } return; }
  if(b.dataset.sat){ if(id==='titan'){ const q=b.getBoundingClientRect(),f=b.dataset.sat,n=satDeliver(f); if(n){ Sound.buy(); floatText('🚀 +'+n.toLocaleString('fr-FR')+' '+pcu(f).ic,q.left+q.width/2-40,q.top); render(); } } return; }
  if(b.dataset.satauto){ if(id==='titan'){ const t=pst(id),f=b.dataset.satauto; t.satAuto=t.satAuto||{}; t.satAuto[f]=!t.satAuto[f]; Sound.buy(); render(); } return; }
  if(b.id==='pl-auto'){ if(!autoOk(id)){ const c=autoCost(id); if(bal(id)<c)return; spend(id,c); s.autoOk=1; s.auto=true; } else s.auto=s.auto===false; Sound.rank(); render(); return; }
  if(b.dataset.sell==='all'){ const mk0=s.mk,r=plSell(id,'rf',1)+plSell(id,'raw',1); if(r){ Sound.sell(mk0); const q=b.getBoundingClientRect(); floatText('+'+fmtS(id,r),q.left+q.width/2-30,q.top); render(); } return; }
  if(b.dataset.sell){ const [k,f]=b.dataset.sell.split(':'); { const mk0=pst(id).mk; const r=plSell(id,k,+f); if(r){ Sound.sell(mk0); const q=b.getBoundingClientRect(); floatText('+'+fmtS(id,r),q.left+q.width/2-30,q.top); render(); } } return; }
  const ce=b.closest('[data-cid]'); if(ce){ if(plDeliver(id,+ce.dataset.cid)){ Sound.rank(); render(); } return; }
  const a=b.dataset.act; if(!a||plSel<0)return;
  if(a.startsWith('b:')){ if(plBuild(id,plSel,a.slice(2))){ Sound.buy(); const q=b.getBoundingClientRect(); floatText('🏗️ Construit !',q.left+q.width/2-40,q.top); render(); } }
  else if(a==='up'){ if(plUp(id,plSel)){ Sound.buy(); const q=b.getBoundingClientRect(); floatText('⬆️ Niveau '+pst(id).map[plSel][1],q.left+q.width/2-40,q.top); render(); } }
  else if(a==='fix'){ const bd=pst(id).bad&&pst(id).bad[plSel],c=incRepair(id,plSel); if(bd&&bal(id)>=c){ if(c)spend(id,c); delete pst(id).bad[plSel]; pst(id).v++; Sound.buy(); floatText('🔧 Réparé !',innerWidth/2-30,innerHeight/2); render(); } }
  else if(a==='deep'){ if(deepToggle(id,plSel)){ Sound.buy(); render(); } }
  else if(a==='store'){ if(plStore(id,plSel)){ Sound.buy(); floatText('📦 Rangé',innerWidth/2-30,innerHeight/2); render(); } }
  else if(a.startsWith('put:')){ if(plPlace(id,plSel,+a.slice(4))){ Sound.buy(); const q=b.getBoundingClientRect(); floatText('📍 Posé !',q.left+q.width/2-30,q.top); render(); } }
  else if(a==='del'){ askConfirm('Démolir ce bâtiment ?','Tu récupères 40 % de sa valeur.','Démolir',()=>{ if(plDel(id,plSel)){ render(); } }); }
});
setInterval(save,15000);
scheduleEvent(); scheduleGolden(); scheduleChallenge(); setInterval(drawChallenge,150);
setInterval(tickMarket,1000);
const slow=()=>{ autoRun(); checkAch(); checkTitles(); checkQuests(); updateBadges(); if(tab==='succes')renderStats(); levTick(); if(g.rep>(g.repMax||0))g.repMax=g.rep; const nw=g.cash+pfValue()+levValue()+earthWorth(); if(nw>g.best)g.best=nw; };
slow(); setInterval(slow,700); initBoard();
(function news(){ setTimeout(()=>{ marketNews(); news(); },(20+Math.random()*25)*1000); })();
