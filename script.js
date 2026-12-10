/* =====================================================
   ✏️ ZONE À PERSONNALISER
   ===================================================== */

// 📸 1) TA PHOTO : mets ton fichier dans le MÊME dossier que ce fichier HTML
//    et écris son nom ici (ex : "classe.jpg"). Sans photo, un cadre vide s'affiche.
const PHOTO = "photo.jpg";
const LEGENDE_PHOTO = "Petite photo de noël";

// 🎵 2) MUSIQUE : par défaut une boîte à musique « Douce nuit » est jouée par le navigateur.
//    Si tu veux un vrai fichier mp3 de Noël, mets-le dans le dossier et écris son nom ici
//    (ex : "noel.mp3"). Laisse "" pour garder la boîte à musique.
const MUSIQUE_MP3 = "";

// ✍️ 3) TON PRÉNOM pour la signature
const MON_NOM = "Ton camarade";

// 📜 4) LE MESSAGE — {nom} sera remplacé par le nom saisi. Une ligne = un paragraphe.
const MESSAGES = {

  // 🌱 Message pour une FILLEULE / un FILLEUL (écrit par son parrain/sa marraine)
  filleule: [
    "Salutations à toi, {nom}, mon cher et précieux filleul(e) !",
    "En cette saison où le givre pare le royaume de ses plus beaux atours, je prends la plume avec le cœur tout chaud pour m'adresser à toi, celui ou celle que j'ai eu l'honneur de guider sur les chemins de cette grande aventure.",
    "Les anciens racontent qu'un bon parrain veille sur son filleul comme un chevalier sur son jeune écuyer : il montre la route, il éclaire les passages sombres, il relève quand on trébuche. J'espère avoir été à la hauteur de cette noble mission.",
    "Mais sache, {nom}, que tu m'as autant appris que je t'ai appris. Ta curiosité, ta bonne humeur et ta façon d'avancer m'ont souvent rappelé pourquoi tout cela vaut la peine. Je suis fier(e) de toi, plus que ces quelques lignes ne sauraient le dire.",
    "Si jamais un dragon se dresse devant toi (un examen, un doute, un lundi matin particulièrement féroce), souviens-toi que ton parrain n'est jamais bien loin, et que ma porte, comme celle du château, reste toujours ouverte pour toi.",
    "Pour ce Noël, je te souhaite un grand festin, des rires autour du feu, des cadeaux qui font briller les yeux, et surtout beaucoup de repos : tu as travaillé dur et tu as tout mérité.",
    "Que la nouvelle année t'apporte des réussites, de belles rencontres et le courage de croire en tes rêves, même les plus fous.",
    "Joyeux Noël, {nom} ! Ton parrain pense bien fort à toi, aujourd'hui et chaque jour de l'année."
  ],

  // 🛡️ Message pour un PARRAIN / une MARRAINE (écrit par son filleul/sa filleule)
  parrain: [
    "Salutations à toi, {nom}, noble parrain (ou digne marraine) de mon cœur !",
    "Dans les temps anciens, tout apprenti avait son maître, tout écuyer son chevalier. Moi, j'ai eu la chance de t'avoir, et je tenais, en cette douce saison de Noël, à te le dire par un parchemin en bonne et due forme.",
    "Merci d'avoir été là dès les premiers jours, quand tout me paraissait immense et compliqué. Tes conseils, tes encouragements et ta patience (parfois mise à rude épreuve, je l'avoue) ont été ma lanterne dans bien des couloirs obscurs.",
    "Tu m'as montré que l'on peut être sérieux(se) sans jamais perdre le sourire, et que demander de l'aide n'est pas une faiblesse mais la marque des plus braves. Cette leçon-là, je la garderai toute ma vie.",
    "Pour toute ta générosité, ta bienveillance et le temps que tu m'as consacré, je te décerne officiellement le titre de Meilleur(e) Parrain/Marraine du Royaume, avec sceau de cire à l'appui.",
    "Je te souhaite un Noël resplendissant : une table remplie de mets exquis, un feu qui ronfle dans l'âtre, des éclats de rire à n'en plus finir et tout ce dont ton cœur rêve en secret.",
    "Que la nouvelle année te comble de réussites et de belles surprises, et qu'elle te rende au centuple tout ce que tu donnes aux autres.",
    "Joyeux Noël, {nom} ! Ton filleul(e) t'est infiniment reconnaissant(e), aujourd'hui et pour longtemps."
  ],

  // 📚 Message pour un(e) CONDISCIPLE (écrit par un camarade de classe)
  condisciple: [
    "Salutations à toi, {nom}, vaillant condisciple et compagnon de nos journées d'étude !",
    "En ces jours où le givre dessine des dentelles d'argent sur les fenêtres du royaume, où les chandelles s'allument dans chaque demeure et où l'air sent la cannelle, l'orange et le pain d'épices, je prends la plume pour t'adresser mes vœux les plus sincères.",
    "Ouï dire que, dans les temps anciens, les chevaliers déposaient leurs armes à la Noël et que la paix descendait sur les routes enneigées. Alors, en cette sainte saison, déposons nous aussi nos cahiers, nos devoirs et nos soucis, et faisons place à la joie.",
    "Cette année, nous avons ri aux éclats, râlé devant les contrôles, partagé nos goûters, copié (un tout petit peu) sur le voisin, et nous nous sommes serré les coudes dans les moments difficiles. Tu as été un maillon précieux de cette belle aventure, {nom}, et cela, aucun parchemin ne saurait assez le dire.",
    "Je te souhaite un Noël pareil à un conte de ménestrel : une table généreuse, un grand feu qui crépite, des rires qui résonnent jusque sous les poutres, et des cadeaux qui feront briller tes yeux comme mille étoiles.",
    "Dors tard, mange bien, joue, lis, ou ne fais strictement rien : un bon chevalier sait quand ranger son épée, et tu l'as bien mérité.",
    "Que la nouvelle année t'apporte santé, réussite, belles surprises et amitiés fidèles, de celles qui résistent aux dragons comme aux lundis matin.",
    "Joyeux Noël, {nom} ! Que la joie soit avec toi, aujourd'hui, demain et jusqu'à la rentrée !"
  ]
};

/* =====================================================
   Fin de la zone à personnaliser
   ===================================================== */

/* ---------- étoiles ---------- */
const et = document.getElementById('etoiles');
for(let i=0;i<110;i++){const s=document.createElement('i');
  s.style.left=Math.random()*100+'%';s.style.top=Math.random()*80+'%';
  s.style.animationDelay=Math.random()*3+'s';s.style.animationDuration=(2+Math.random()*3)+'s';et.appendChild(s);}

/* ---------- neige ---------- */
const cv=document.getElementById('neige'),cx=cv.getContext('2d');let W,H,flocons=[];
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight}
addEventListener('resize',resize);resize();
for(let i=0;i<150;i++)flocons.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*3+1,v:Math.random()*1+.5,d:Math.random()*Math.PI*2});
(function neige(){
  cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.9)';
  flocons.forEach(f=>{f.y+=f.v;f.d+=.01;f.x+=Math.sin(f.d)*.6;
    if(f.y>H){f.y=-5;f.x=Math.random()*W}
    cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill();});
  requestAnimationFrame(neige);
})();

/* ---------- boules 3D qui se balancent ---------- */
const couleurs=['#d1303b','#e8c15a','#2f8f5b','#4a7bd6','#c75bd6'];
for(let i=0;i<7;i++){const b=document.createElement('div');b.className='boule';
  b.style.setProperty('--c',couleurs[i%5]);b.style.setProperty('--t',(3+Math.random()*3)+'s');
  b.style.top=(Math.random()*30+4)+'%';b.style.left=(i<4? Math.random()*8+1 : Math.random()*8+88)+'%';
  b.style.animationDelay=(-Math.random()*4)+'s';document.body.appendChild(b);}

/* ---------- musique : boîte à musique « Douce nuit » (domaine public) ---------- */
let ctxAudio=null,musiqueOn=false,timer=null;
const N={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392.0,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99};
const mel=[['G4',3],['A4',1],['G4',2],['E4',6],['G4',3],['A4',1],['G4',2],['E4',6],
 ['D5',4],['D5',2],['B4',6],['C5',4],['C5',2],['G4',6],
 ['A4',4],['A4',2],['C5',3],['B4',1],['A4',2],['G4',3],['A4',1],['G4',2],['E4',6],
 ['A4',4],['A4',2],['C5',3],['B4',1],['A4',2],['G4',3],['A4',1],['G4',2],['E4',6],
 ['D5',4],['D5',2],['F5',3],['D5',1],['B4',2],['C5',6],['E5',6],
 ['C5',3],['G4',1],['E4',2],['G4',3],['F4',1],['D4',2],['C4',9]];
function note(f,t,d){
  const o=ctxAudio.createOscillator(),o2=ctxAudio.createOscillator(),g=ctxAudio.createGain();
  o.type='triangle';o.frequency.value=f;o2.type='sine';o2.frequency.value=f*3;
  const g2=ctxAudio.createGain();g2.gain.value=.12;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.015);
  g.gain.exponentialRampToValueAtTime(.001,t+Math.max(d,.9)+.6);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(ctxAudio.destination);
  o.start(t);o2.start(t);o.stop(t+d+1.6);o2.stop(t+d+1.6);
}
function jouerBoucle(){
  if(!musiqueOn)return;
  const u=.27;let t=ctxAudio.currentTime+.1;
  mel.forEach(([n,l])=>{note(N[n],t,l*u);if(n==='C4'||n==='G4'&&false){} t+=l*u;});
  // clochettes de traîneau discrètes
  timer=setTimeout(jouerBoucle,(t-ctxAudio.currentTime)*1000+800);
}
const mp3=document.getElementById('mp3'),btn=document.getElementById('btnSon');
function demarrerMusique(){
  if(musiqueOn)return;musiqueOn=true;btn.textContent='🔔';
  if(MUSIQUE_MP3){mp3.src=MUSIQUE_MP3;mp3.volume=.6;mp3.play().catch(()=>{});}
  else{ctxAudio=ctxAudio||new (window.AudioContext||window.webkitAudioContext)();ctxAudio.resume();jouerBoucle();}
}
function couperMusique(){
  musiqueOn=false;btn.textContent='🔕';clearTimeout(timer);
  if(MUSIQUE_MP3)mp3.pause();else if(ctxAudio)ctxAudio.suspend();
}
btn.onclick=()=>{ if(musiqueOn){couperMusique()}else{ if(ctxAudio)ctxAudio.resume(); musiqueOn=false; demarrerMusique(); if(ctxAudio&&!MUSIQUE_MP3){jouerBoucle()} } };

/* ---------- navigation ---------- */
const p1=document.getElementById('page1'),p2=document.getElementById('page2');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

document.getElementById('formNom').addEventListener('submit',e=>{
  e.preventDefault();
  const nom=document.getElementById('nom').value.trim();
  if(nom.length<2){document.getElementById('erreur').textContent="Un nom d'au moins deux lettres, je t'en prie !";return}
  const role=document.getElementById('role').value;
  if(!role){document.getElementById('erreur').textContent="Choisis ton rang dans la liste, noble voyageur !";return}
  document.getElementById('erreur').textContent='';
  demarrerMusique();
  construire(esc(nom),role);
  p1.classList.remove('active');p2.classList.add('active');scrollTo(0,0);
});

function construire(nom,role){
  const MESSAGE=MESSAGES[role];
  const c=document.getElementById('contenu');c.innerHTML='';
  let delai=3.2;
  const salut=document.createElement('p');salut.className='salut';
  salut.innerHTML='<span>À</span> toi, '+nom+' !';salut.style.animationDelay=delai+'s';c.appendChild(salut);delai+=.8;

  MESSAGE.forEach((txt,i)=>{
    const p=document.createElement('p');p.innerHTML=txt.replace(/\{nom\}/g,'<b>'+nom+'</b>');
    p.style.animationDelay=delai+'s';delai+=1.1;c.appendChild(p);
    if(i===Math.min(3,MESSAGE.length-2)){ // la photo au milieu du texte
      const f=document.createElement('div');f.className='cadre-photo';f.style.animationDelay=delai+'s';delai+=1.1;
      const im=new Image();im.alt='Photo souvenir';im.src=PHOTO;
      im.onerror=()=>{im.src="data:image/svg+xml;utf8,"+encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#d9c18a"/><text x="50%" y="46%" text-anchor="middle" font-size="22" fill="#5a3710" font-family="serif">📸 Ajoute ta photo</text><text x="50%" y="54%" text-anchor="middle" font-size="16" fill="#5a3710" font-family="serif">const PHOTO = "photo.jpg"</text></svg>')};
      f.appendChild(im);
      const l=document.createElement('div');l.className='legende';l.textContent=LEGENDE_PHOTO;f.appendChild(l);
      c.appendChild(f);
    }
  });
  const s=document.createElement('div');s.className='signature';
  s.innerHTML='Avec toute mon amitié,<br>— '+esc(MON_NOM);s.style.animationDelay=delai+'s';c.appendChild(s);delai+=.9;
  const sc=document.createElement('div');sc.className='sceau';sc.textContent='🎄';sc.style.animationDelay=delai+'s';c.appendChild(sc);
}

document.getElementById('btnRejouer').onclick=()=>{p2.classList.remove('active');p1.classList.add('active');scrollTo(0,0)};

/* ---------- parchemin 3D qui suit la souris ---------- */
const rl=document.getElementById('rouleau');
addEventListener('mousemove',e=>{
  if(!p2.classList.contains('active'))return;
  const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
  rl.style.transform=`rotateY(${x*8}deg) rotateX(${-y*4}deg)`;
});