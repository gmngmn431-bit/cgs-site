const SERVICES=[
{t:"Gardiennage & agents de sécurité",img:"assets/service-gardiennage.webp",alt:"Agent de sécurité en uniforme en poste — illustration",
 d:"Des agents formés pour la protection des biens et des personnes. Des solutions statiques, mobiles et technologiques adaptées à chaque site.",
 b:["Contrôle des accès","Surveillance des sites","Présence préventive"]},
{t:"Sécurité cynophile",img:"assets/service-cynophile.webp",alt:"Équipe maître-chien en patrouille — illustration",
 d:"Des équipes maître-chien pour les missions de surveillance, de patrouille et de contrôle.",
 b:["Patrouilles cynophiles","Surveillance des périmètres","Présence dissuasive"]},
{t:"Sécurité événementielle",img:"assets/service-evenementiel.webp",alt:"Agents de sécurité lors d'un événement — illustration",
 d:"Des agents dédiés aux concerts, festivals, événements VIP, conférences, manifestations sportives et événements privés.",
 b:["Accueil et contrôle des accès","Surveillance des espaces","Accompagnement des organisateurs"]},
{t:"Protection rapprochée",img:"assets/service-protection.webp",alt:"Agent de protection rapprochée en costume — illustration",
 d:"Une protection personnalisée et discrète pour les personnalités VIP et les personnes exposées à des risques spécifiques.",
 b:["Analyse des besoins","Accompagnement discret","Protection personnalisée"]},
{t:"Télésurveillance",img:"assets/service-telesurveillance.webp",alt:"Centre de télésurveillance vidéo — illustration",
 d:"Des solutions de surveillance par caméra, à l'intérieur et à l'extérieur des bâtiments, 24h/24 et 7j/7.",
 b:["Surveillance vidéo","Observation des espaces","Suivi des alertes"]},
{t:"Accueil professionnel",img:"assets/service-accueil.webp",alt:"Hôtesse d'accueil professionnelle à une réception — illustration",
 d:"Des hôtesses qualifiées pour accueillir et orienter vos visiteurs dans vos bureaux, réceptions et événements.",
 b:["Accueil des visiteurs","Orientation et information","Présentation professionnelle"]}];
const SECTORS=[
["Entreprises & bureaux","Contrôle des accès et accueil des visiteurs."],
["Résidences","Présence et surveillance des espaces communs."],
["Sites industriels","Solutions de gardiennage adaptées aux contraintes du site."],
["Commerces","Prévention et surveillance des espaces commerciaux."],
["Hôtellerie","Accueil et sécurité des établissements."],
["Événements","Gestion des accès et présence de sécurité."]];
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>';
document.getElementById('servicesGrid').innerHTML=SERVICES.map((s,i)=>`
<a class="card reveal" href="#activite-${i}"><img src="${s.img}" alt="${s.alt}" loading="lazy">
<div class="card-body"><span class="num">${String(i+1).padStart(2,'0')} / 06</span><h3>${s.t}</h3><p>${s.b.join(' · ')}</p>
<span class="more">Découvrir <b>→</b></span></div></a>`).join('');
document.getElementById('serviceDetails').innerHTML=SERVICES.map((s,i)=>`
<section class="detail ${i%2?'alt':''}" id="activite-${i}"><div class="wrap split">
${i%2?`<div class="reveal">${detailText(s,i)}</div><div class="detail-media reveal"><img src="${s.img}" alt="${s.alt}" loading="lazy"></div>`
:`<div class="detail-media reveal"><img src="${s.img}" alt="${s.alt}" loading="lazy"></div><div class="reveal">${detailText(s,i)}</div>`}
</div></section>`).join('');
function detailText(s,i){return `<p class="eyebrow">Nos domaines d'expertise · ${String(i+1).padStart(2,'0')} / 06</p><h2>${s.t}</h2><p>${s.d}</p>
<h3>Nos solutions</h3><ul class="benefits">${s.b.map(x=>`<li>${x}</li>`).join('')}</ul>
<a class="btn btn-dark" href="#contact" data-service="${s.t}">Demander un devis</a>`}
document.getElementById('sectorsGrid').innerHTML=SECTORS.map(s=>`
<article class="sector reveal"><div class="ic">${icon}</div><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('');
const sel=document.querySelector('select[name=service]');
SERVICES.forEach(s=>{const o=document.createElement('option');o.textContent=s.t;sel.appendChild(o)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-service]');if(a)sel.value=a.dataset.service});
/* header + mobile menu */
const header=document.getElementById('header'),burger=document.getElementById('burger'),links=document.getElementById('navLinks');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>10),{passive:true});
burger.onclick=()=>{const open=links.classList.toggle('open');burger.setAttribute('aria-expanded',open)};
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
/* active nav */
const obs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){
document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
['home','services','about','secteurs','recrutement','contact'].forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el)});
/* reveal */
const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');ro.unobserve(en.target)}}),{threshold:.04,rootMargin:'0px 0px 60px 0px'});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));
/* hero slider */
const slides=[...document.querySelectorAll('.slide')],dotsBox=document.querySelector('.dots');
let cur=0,timer=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Présentation '+(i+1));
b.onclick=()=>{show(i);restart()};dotsBox.appendChild(b)});
const dots=[...dotsBox.children];
function show(i){cur=i;slides.forEach((s,j)=>s.classList.toggle('active',j===i));dots.forEach((d,j)=>d.classList.toggle('on',j===i))}
function restart(){clearInterval(timer);if(!paused)timer=setInterval(()=>show((cur+1)%slides.length),6000)}
const pauseBtn=document.getElementById('pauseBtn');
function syncPause(){pauseBtn.textContent=paused?'▶ Lire':'❚❚ Pause';pauseBtn.setAttribute('aria-label',paused?'Lire le diaporama':'Mettre le diaporama en pause')}
pauseBtn.onclick=()=>{paused=!paused;syncPause();restart()};
show(0);syncPause();restart();
/* form: honest mailto / WhatsApp preparation, no fake send */
const form=document.getElementById('quoteForm'),status=document.getElementById('formStatus');
function validate(){let ok=true;
form.querySelectorAll('[required]').forEach(f=>{const err=f.parentElement.querySelector('.err');let msg='';
if(!f.value.trim())msg='Ce champ est requis.';
else if(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value))msg='Adresse e-mail invalide.';
else if(f.name==='tel'&&f.value.replace(/\D/g,'').length<9)msg='Numéro de téléphone invalide.';
if(err)err.textContent=msg;if(msg)ok=false});
return ok}
function message(){const d=new FormData(form);const g=k=>(d.get(k)||'').toString().trim()||'—';
return `Demande de devis — C.G.S\n\nNom et prénom : ${g('nom')}\nEntreprise : ${g('entreprise')}\nE-mail : ${g('email')}\nTéléphone : ${g('tel')}\nService souhaité : ${g('service')}\nVille : ${g('ville')}\nNombre d'agents : ${g('agents')}\nDurée souhaitée : ${g('duree')}\n\nVotre besoin :\n${g('besoin')}`}
form.addEventListener('submit',e=>{e.preventDefault();if(!validate()){status.textContent='Veuillez corriger les champs indiqués.';return}
location.href='mailto:c.g.service05@gmail.com?subject='+encodeURIComponent('Demande de devis — C.G.S')+'&body='+encodeURIComponent(message());
status.textContent='Votre application e-mail va s\'ouvrir avec la demande préparée — vérifiez puis envoyez.'});
document.getElementById('waSend').onclick=()=>{if(!validate()){status.textContent='Veuillez corriger les champs indiqués.';return}
open('https://wa.me/212661342263?text='+encodeURIComponent(message()),'_blank','noopener');
status.textContent='WhatsApp va s\'ouvrir avec la demande préparée — vérifiez puis envoyez.'};
document.getElementById('year').textContent=new Date().getFullYear();
