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
const SERVICES_AR=[
{t:"الحراسة وأعوان الأمن",alt:"عون أمن بالزي الرسمي في موقع عمله — صورة توضيحية",
 d:"أعوان مؤهلون لحماية الممتلكات والأشخاص، مع حلول ثابتة ومتنقلة وتقنية تتكيف مع كل موقع.",
 b:["مراقبة الولوج","مراقبة المواقع","حضور وقائي"]},
{t:"الأمن بالكلاب المدربة",alt:"فريق مدرب وكلب أمن في دورية — صورة توضيحية",
 d:"فرق من المدربين والكلاب المدربة لمهام المراقبة والدوريات والتحكم.",
 b:["دوريات بالكلاب المدربة","مراقبة المحيط","حضور رادع"]},
{t:"أمن الفعاليات",alt:"أعوان أمن خلال فعالية — صورة توضيحية",
 d:"أعوان مخصصون للحفلات والمهرجانات وفعاليات كبار الشخصيات والمؤتمرات والتظاهرات الرياضية والمناسبات الخاصة.",
 b:["الاستقبال ومراقبة الولوج","مراقبة الفضاءات","مواكبة المنظمين"]},
{t:"الحماية المقربة",alt:"عون حماية مقربة ببدلة رسمية — صورة توضيحية",
 d:"حماية شخصية وسرية لكبار الشخصيات والأشخاص المعرضين لمخاطر خاصة.",
 b:["تحليل الاحتياجات","مواكبة سرية","حماية شخصية"]},
{t:"المراقبة عن بُعد",alt:"مركز مراقبة بالفيديو — صورة توضيحية",
 d:"حلول مراقبة بالكاميرات داخل المباني وخارجها، على مدار الساعة وطوال أيام الأسبوع.",
 b:["المراقبة بالفيديو","مراقبة الفضاءات","تتبع التنبيهات"]},
{t:"الاستقبال المهني",alt:"موظفة استقبال مهنية في مكتب استقبال — صورة توضيحية",
 d:"موظفات استقبال مؤهلات لاستقبال زواركم وتوجيههم في المكاتب وقاعات الاستقبال والفعاليات.",
 b:["استقبال الزوار","التوجيه والإرشاد","حضور مهني"]}];
const SECTORS=[
["Entreprises & bureaux","Contrôle des accès et accueil des visiteurs."],
["Résidences","Présence et surveillance des espaces communs."],
["Sites industriels","Solutions de gardiennage adaptées aux contraintes du site."],
["Commerces","Prévention et surveillance des espaces commerciaux."],
["Hôtellerie","Accueil et sécurité des établissements."],
["Événements","Gestion des accès et présence de sécurité."]];
const SECTORS_AR=[
["الشركات والمكاتب","مراقبة الولوج واستقبال الزوار."],
["الإقامات السكنية","حضور ومراقبة للفضاءات المشتركة."],
["المواقع الصناعية","حلول حراسة تتكيف مع متطلبات كل موقع."],
["المحلات التجارية","وقاية ومراقبة للفضاءات التجارية."],
["الفنادق","استقبال وأمن المؤسسات الفندقية."],
["الفعاليات","تدبير الولوج وحضور أمني."]];
const TEXT_AR={
"Aller au contenu":"الانتقال إلى المحتوى",
"Quartier Missimi, Hay Hassani – Casablanca":"حي المسيمي، الحي الحسني – الدار البيضاء",
"Accueil":"الرئيسية","Nos services":"خدماتنا","Qui sommes-nous":"من نحن","Secteurs":"القطاعات","Carrières":"الوظائف","Contact":"اتصل بنا",
"Demander un devis":"اطلب عرض سعر",
"Chafik Groups Service · Casablanca":"Chafik Groups Service · الدار البيضاء",
"Votre sécurité,":"أمنكم،","notre priorité.":"أولويتنا.",
"Solutions de sécurité, de surveillance et de gardiennage adaptées à vos besoins — une présence professionnelle, discrète et fiable.":"حلول أمن ومراقبة وحراسة مصممة حسب احتياجاتكم — حضور مهني، سري وموثوق.",
"Découvrir nos services":"اكتشف خدماتنا",
"Disponibilité 24h/24 et 7j/7":"متوفرون 24 ساعة / 7 أيام",
"Solutions personnalisées":"حلول مخصصة","Fiabilité & discrétion":"موثوقية وسرية",
"Sécurité cynophile":"الأمن بالكلاب المدربة","Une présence":"حضور","qui rassure.":"يبث الطمأنينة.",
"Des solutions cynophiles adaptées à la surveillance de vos sites, de jour comme de nuit.":"حلول بالكلاب المدربة لمراقبة مواقعكم ليلاً ونهاراً.",
"La sécurité cynophile":"الأمن بالكلاب المدربة","Télésurveillance":"المراقبة عن بُعد",
"Votre protection,":"حمايتكم،","24h/24 et 7j/7.":"24 ساعة / 7 أيام.",
"Des solutions de télésurveillance adaptées à vos besoins, à l'intérieur comme à l'extérieur de vos bâtiments.":"حلول مراقبة عن بُعد تناسب احتياجاتكم داخل مبانيكم وخارجها.",
"La télésurveillance":"المراقبة عن بُعد",
"Des solutions complètes de sécurité":"حلول أمنية متكاملة",
"Six domaines d'expertise, une même exigence : protéger vos biens et vos personnes avec professionnalisme.":"ستة مجالات خبرة، وهدف واحد: حماية ممتلكاتكم وأشخاصكم باحترافية.",
"Casablanca · Maroc":"الدار البيضاء · المغرب","Qui sommes-nous ?":"من نحن؟",
"Un partenaire de confiance.":"شريك تثقون به.",
"propose des solutions personnalisées de sécurité physique, de gardiennage et de surveillance, adaptées aux besoins de chaque client.":"تقدم حلولاً مخصصة للأمن المادي والحراسة والمراقبة، مصممة حسب احتياجات كل زبون.",
"Notre approche commence par l'écoute : comprendre votre environnement et vos priorités, définir une prestation adaptée à votre demande, puis privilégier le dialogue tout au long de la prestation.":"تبدأ مقاربتنا بالإصغاء: فهم محيطكم وأولوياتكم، وتحديد خدمة تناسب طلبكم، ثم الحفاظ على الحوار طوال مدة الخدمة.",
"Expérience et expertise":"خبرة وكفاءة","Disponibilité 24/7":"توفر 24/7","Fiabilité et discrétion":"موثوقية وسرية",
"Parler de votre sécurité":"تحدثوا عن أمنكم",
"Nos secteurs d'activité":"قطاعات نشاطنا",
"Des solutions adaptées à votre environnement.":"حلول تتكيف مع محيطكم.",
"Étudions ensemble les besoins de sécurité de votre site.":"لندرس معاً احتياجات موقعكم الأمنية.",
"Notre approche":"مقاربتنا","La sécurité commence par l'écoute.":"الأمن يبدأ بالإصغاء.",
"Analyse des besoins":"تحليل الاحتياجات","Comprendre votre environnement et vos priorités.":"فهم محيطكم وأولوياتكم.",
"Solution personnalisée":"حل مخصص","Définir une prestation adaptée à votre demande.":"تحديد خدمة تناسب طلبكم.",
"Suivi & communication":"المتابعة والتواصل","Privilégier le dialogue tout au long de la prestation.":"الحفاظ على الحوار طوال مدة الخدمة.",
"Professionnalisme":"احترافية","Fiabilité":"موثوقية","Discrétion":"سرية","Disponibilité":"توفر","Suivi & accompagnement":"متابعة ومواكبة",
"Rejoignez notre équipe.":"انضموا إلى فريقنا.",
"Vous souhaitez proposer votre candidature ? Présentez votre profil et joignez votre CV dans votre application de messagerie.":"هل ترغبون في الترشح؟ قدموا ملفكم وأرفقوا سيرتكم الذاتية في تطبيق البريد الخاص بكم.",
"Envoyer une candidature par e-mail":"إرسال الترشيح عبر البريد الإلكتروني",
"Contactez-nous":"اتصلوا بنا","Parlons de votre sécurité.":"لنتحدث عن أمنكم.",
"Adresse":"العنوان","Quartier Missimi Lot N61 (E1), City Office, Hay Hassani, Casablanca":"حي المسيمي، القطعة N61 (E1)، سيتي أوفيس، الحي الحسني، الدار البيضاء",
"Voir le quartier sur Google Maps ↗":"عرض الحي على خرائط Google ↗",
"Téléphone":"الهاتف","E-mail":"البريد الإلكتروني","Discuter sur WhatsApp ↗":"المحادثة عبر WhatsApp ↗",
"Demande de devis":"طلب عرض سعر","Nom et prénom *":"الاسم الكامل *","Entreprise":"الشركة",
"E-mail *":"البريد الإلكتروني *","Téléphone *":"الهاتف *","Service souhaité *":"الخدمة المطلوبة *",
"Choisir un service…":"اختر خدمة…","Ville":"المدينة","Nombre d'agents (si connu)":"عدد الأعوان (إن كان معروفاً)",
"Durée souhaitée":"المدة المطلوبة","Votre besoin *":"احتياجكم *",
"Votre demande sera préparée dans votre application e-mail ou WhatsApp — aucun envoi automatique à ce stade. Vérifiez le message avant de l'envoyer.":"سيتم تجهيز طلبكم في تطبيق البريد الإلكتروني أو WhatsApp — لا يوجد إرسال تلقائي في هذه المرحلة. تحققوا من الرسالة قبل إرسالها.",
"Envoyer par e-mail":"الإرسال عبر البريد الإلكتروني","Envoyer par WhatsApp":"الإرسال عبر WhatsApp",
"Sécurité, gardiennage et télésurveillance à Casablanca.":"الأمن والحراسة والمراقبة عن بُعد في الدار البيضاء.",
"Services":"الخدمات",
"C.G.S — Chafik Groups Service · Casablanca, Maroc":"C.G.S — Chafik Groups Service · الدار البيضاء، المغرب",
"Visuels publicitaires illustratifs, certains générés par IA.":"صور إعلانية توضيحية، بعضها مولّد بالذكاء الاصطناعي.",
"Appeler":"اتصال"};
const ATTR_AR={
"Navigation principale":"التنقل الرئيسي","Pied de page":"تذييل الصفحة","Actions rapides":"إجراءات سريعة",
"C.G.S — accueil":"C.G.S — الرئيسية","Présentation C.G.S":"تقديم C.G.S","Choisir une présentation":"اختيار عرض",
"Contacter C.G.S sur WhatsApp":"التواصل مع C.G.S عبر WhatsApp",
"C.G.S Chafik Groups Service Gardiennage":"C.G.S Chafik Groups Service للحراسة",
"Agent de sécurité en uniforme devant un bâtiment d'entreprise — visuel illustratif":"عون أمن بالزي الرسمي أمام مبنى شركة — صورة توضيحية",
"Équipe cynophile maître-chien en patrouille — visuel illustratif":"فريق مدرب وكلب أمن في دورية — صورة توضيحية",
"Centre de télésurveillance avec écrans de contrôle — visuel illustratif":"مركز مراقبة عن بُعد بشاشات تحكم — صورة توضيحية",
"Équipe d'agents de sécurité en uniforme — visuel publicitaire illustratif":"فريق أعوان أمن بالزي الرسمي — صورة إعلانية توضيحية",
"Agent de sécurité en poste — visuel illustratif":"عون أمن في موقع عمله — صورة توضيحية",
"Votre nom":"اسمكم","Votre entreprise":"شركتكم","vous@exemple.ma":"you@example.ma","06 XX XX XX XX":"06 XX XX XX XX",
"Casablanca":"الدار البيضاء","Ex. 12 mois":"مثال: 12 شهراً",
"Décrivez votre site et votre besoin de sécurité…":"صفوا موقعكم واحتياجكم الأمني…"};
const UI={
fr:{discover:"Découvrir",expertise:"Nos domaines d'expertise",solutions:"Nos solutions",quote:"Demander un devis",
 pause:"❚❚ Pause",play:"▶ Lire",pauseLabel:"Mettre le diaporama en pause",playLabel:"Lire le diaporama",
 slide:i=>"Présentation "+i,openMenu:"Ouvrir le menu",closeMenu:"Fermer le menu",
 required:"Ce champ est requis.",badEmail:"Adresse e-mail invalide.",badTel:"Numéro de téléphone invalide.",
 fix:"Veuillez corriger les champs indiqués.",
 mailStatus:"Votre application e-mail va s'ouvrir avec la demande préparée — vérifiez puis envoyez.",
 waStatus:"WhatsApp va s'ouvrir avec la demande préparée — vérifiez puis envoyez.",
 subject:"Demande de devis — C.G.S",
 title:"C.G.S — Chafik Groups Service | Sécurité & gardiennage à Casablanca",
 desc:"C.G.S — Chafik Groups Service : gardiennage, sécurité cynophile, événementielle, protection rapprochée, télésurveillance et accueil professionnel à Casablanca, Maroc. Demandez un devis.",
 labels:["Nom et prénom","Entreprise","E-mail","Téléphone","Service souhaité","Ville","Nombre d'agents","Durée souhaitée","Votre besoin"]},
ar:{discover:"اكتشف",expertise:"مجالات خبرتنا",solutions:"حلولنا",quote:"اطلب عرض سعر",
 pause:"❚❚ إيقاف مؤقت",play:"▶ تشغيل",pauseLabel:"إيقاف العرض مؤقتاً",playLabel:"تشغيل العرض",
 slide:i=>"العرض "+i,openMenu:"فتح القائمة",closeMenu:"إغلاق القائمة",
 required:"هذا الحقل مطلوب.",badEmail:"عنوان بريد إلكتروني غير صالح.",badTel:"رقم هاتف غير صالح.",
 fix:"يرجى تصحيح الحقول المشار إليها.",
 mailStatus:"سيفتح تطبيق البريد الإلكتروني مع الطلب الجاهز — تحققوا ثم أرسلوا.",
 waStatus:"سيفتح WhatsApp مع الطلب الجاهز — تحققوا ثم أرسلوا.",
 subject:"طلب عرض سعر — C.G.S",
 title:"C.G.S — Chafik Groups Service | الأمن والحراسة في الدار البيضاء",
 desc:"C.G.S — Chafik Groups Service: الحراسة، الأمن بالكلاب المدربة، أمن الفعاليات، الحماية المقربة، المراقبة عن بُعد والاستقبال المهني في الدار البيضاء، المغرب. اطلبوا عرض سعر.",
 labels:["الاسم الكامل","الشركة","البريد الإلكتروني","الهاتف","الخدمة المطلوبة","المدينة","عدد الأعوان","المدة المطلوبة","احتياجكم"]}};
let lang='fr';
try{const s=localStorage.getItem('cgs-lang');if(s==='ar'||s==='fr')lang=s}catch(e){}
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>';
const sel=document.querySelector('select[name=service]');
function localizedServices(){return SERVICES.map((s,i)=>lang==='ar'?{...s,...SERVICES_AR[i]}:s)}
function detailText(s,i){return `<p class="eyebrow">${UI[lang].expertise} · ${String(i+1).padStart(2,'0')} / 06</p><h2>${s.t}</h2><p>${s.d}</p>
<h3>${UI[lang].solutions}</h3><ul class="benefits">${s.b.map(x=>`<li>${x}</li>`).join('')}</ul>
<a class="btn btn-dark" href="#contact" data-service="${SERVICES[i].t}">${UI[lang].quote}</a>`}
function renderDynamic(){
 const list=localizedServices(),selected=sel.selectedIndex;
 document.getElementById('servicesGrid').innerHTML=list.map((s,i)=>`
<a class="card reveal" href="#activite-${i}"><img src="${s.img}" alt="${s.alt}" loading="lazy">
<div class="card-body"><span class="num">${String(i+1).padStart(2,'0')} / 06</span><h3>${s.t}</h3><p>${s.b.join(' · ')}</p>
<span class="more">${UI[lang].discover} <b>${lang==='ar'?'←':'→'}</b></span></div></a>`).join('');
 document.getElementById('serviceDetails').innerHTML=list.map((s,i)=>`
<section class="detail ${i%2?'alt':''}" id="activite-${i}"><div class="wrap split">
${i%2?`<div class="reveal">${detailText(s,i)}</div><div class="detail-media reveal"><img src="${s.img}" alt="${s.alt}" loading="lazy"></div>`
:`<div class="detail-media reveal"><img src="${s.img}" alt="${s.alt}" loading="lazy"></div><div class="reveal">${detailText(s,i)}</div>`}
</div></section>`).join('');
 document.getElementById('sectorsGrid').innerHTML=(lang==='ar'?SECTORS_AR:SECTORS).map(s=>`
<article class="sector reveal"><div class="ic">${icon}</div><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('');
 const placeholder=sel.options[0];placeholder.textContent=lang==='ar'?'اختر خدمة…':'Choisir un service…';
 sel.innerHTML='';sel.appendChild(placeholder);
 list.forEach((s,i)=>{const o=document.createElement('option');o.value=SERVICES[i].t;o.textContent=s.t;sel.appendChild(o)});
 sel.selectedIndex=selected>=0?selected:0;
 observeReveals();
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-service]');if(a)sel.value=a.dataset.service});
/* static text + attributes translation */
const DYNAMIC=['servicesGrid','serviceDetails','sectorsGrid'];
const textNodes=[];
(function collect(node){
 node.childNodes.forEach(n=>{
  if(n.nodeType===3&&n.nodeValue.trim())textNodes.push({n,fr:n.nodeValue});
  else if(n.nodeType===1&&!['SCRIPT','STYLE','SELECT'].includes(n.tagName)&&!DYNAMIC.includes(n.id)&&n.id!=='pauseBtn'&&n.id!=='year')collect(n);
 });
})(document.body);
const attrNodes=[];
document.querySelectorAll('[placeholder],[aria-label],[alt]').forEach(el=>{
 if(DYNAMIC.some(id=>el.closest('#'+id)))return;
 ['placeholder','aria-label','alt'].forEach(a=>{if(el.hasAttribute(a))attrNodes.push({el,a,fr:el.getAttribute(a)})});
});
/* header + mobile menu */
const header=document.getElementById('header'),burger=document.getElementById('burger'),links=document.getElementById('navLinks');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>10),{passive:true});
function syncBurger(){burger.setAttribute('aria-label',links.classList.contains('open')?UI[lang].closeMenu:UI[lang].openMenu)}
burger.onclick=()=>{const open=links.classList.toggle('open');burger.setAttribute('aria-expanded',open);syncBurger()};
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');burger.setAttribute('aria-expanded','false');syncBurger()}});
/* active nav */
const obs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){
document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
['home','services','about','secteurs','recrutement','contact'].forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el)});
/* reveal */
const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');ro.unobserve(en.target)}}),{threshold:.04,rootMargin:'0px 0px 60px 0px'});
function observeReveals(){document.querySelectorAll('.reveal:not(.in)').forEach(el=>ro.observe(el))}
/* hero slider: autoplay by default; only the pause button stops it.
   Touching/scrolling/tapping the hero (or a dot) must never pause it
   permanently — on phones any scroll starting on the hero used to kill
   the slideshow for the rest of the visit. */
const slides=[...document.querySelectorAll('.slide')],dotsBox=document.querySelector('.dots');
let cur=0,timer=null,paused=false;
slides.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.onclick=()=>{show(i);restart()};dotsBox.appendChild(b)});
const dots=[...dotsBox.children];
function show(i){cur=i;slides.forEach((s,j)=>s.classList.toggle('active',j===i));dots.forEach((d,j)=>d.classList.toggle('on',j===i))}
function restart(){clearTimeout(timer);timer=null;
 if(paused||slides.length<2)return;
 timer=setTimeout(()=>{show((cur+1)%slides.length);restart()},4000)}
const pauseBtn=document.getElementById('pauseBtn');
function syncPause(){pauseBtn.textContent=paused?UI[lang].play:UI[lang].pause;pauseBtn.setAttribute('aria-label',paused?UI[lang].playLabel:UI[lang].pauseLabel)}
pauseBtn.onclick=()=>{paused=!paused;syncPause();restart()};
/* Mobile browsers throttle/suspend timers in background tabs and on
   bfcache restore; re-arm the 4s timer when the page becomes visible
   again so the slideshow never stays frozen after returning. */
document.addEventListener('visibilitychange',()=>{if(!document.hidden)restart()});
addEventListener('pageshow',restart);
/* language */
function applyLang(next){
 lang=next==='ar'?'ar':'fr';
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 try{localStorage.setItem('cgs-lang',lang)}catch(e){}
 document.title=UI[lang].title;
 const meta=document.querySelector('meta[name=description]');if(meta)meta.setAttribute('content',UI[lang].desc);
 textNodes.forEach(({n,fr})=>{
  const key=fr.trim();
  n.nodeValue=lang==='ar'&&TEXT_AR[key]?fr.replace(key,TEXT_AR[key]):fr;
 });
 attrNodes.forEach(({el,a,fr})=>el.setAttribute(a,lang==='ar'&&ATTR_AR[fr]?ATTR_AR[fr]:fr));
 document.querySelectorAll('.lang-switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 dots.forEach((d,i)=>d.setAttribute('aria-label',UI[lang].slide(i+1)));
 renderDynamic();syncPause();syncBurger();observeReveals();
 const recruit=document.querySelector('a[href^="mailto:c.g.service05@gmail.com?subject="]');
 if(recruit)recruit.href='mailto:c.g.service05@gmail.com?subject='+encodeURIComponent(lang==='ar'?'ترشيح CGS':'Candidature CGS');
}
document.querySelectorAll('.lang-switch button').forEach(b=>b.onclick=()=>applyLang(b.dataset.lang));
/* form: honest mailto / WhatsApp preparation, no fake send */
const form=document.getElementById('quoteForm'),status=document.getElementById('formStatus');
function validate(){let ok=true;
form.querySelectorAll('[required]').forEach(f=>{const err=f.parentElement.querySelector('.err');let msg='';
if(!f.value.trim())msg=UI[lang].required;
else if(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value))msg=UI[lang].badEmail;
else if(f.name==='tel'&&f.value.replace(/\D/g,'').length<9)msg=UI[lang].badTel;
if(err)err.textContent=msg;if(msg)ok=false});
return ok}
function message(){const d=new FormData(form);const g=k=>(d.get(k)||'').toString().trim()||'—';
 const svc=sel.selectedIndex>0?localizedServices()[sel.selectedIndex-1].t:'—',L=UI[lang].labels;
 return `${UI[lang].subject}\n\n${L[0]} : ${g('nom')}\n${L[1]} : ${g('entreprise')}\n${L[2]} : ${g('email')}\n${L[3]} : ${g('tel')}\n${L[4]} : ${svc}\n${L[5]} : ${g('ville')}\n${L[6]} : ${g('agents')}\n${L[7]} : ${g('duree')}\n\n${L[8]} :\n${g('besoin')}`}
form.addEventListener('submit',e=>{e.preventDefault();if(!validate()){status.textContent=UI[lang].fix;return}
location.href='mailto:c.g.service05@gmail.com?subject='+encodeURIComponent(UI[lang].subject)+'&body='+encodeURIComponent(message());
status.textContent=UI[lang].mailStatus});
document.getElementById('waSend').onclick=()=>{if(!validate()){status.textContent=UI[lang].fix;return}
open('https://wa.me/212661342263?text='+encodeURIComponent(message()),'_blank','noopener');
status.textContent=UI[lang].waStatus};
document.getElementById('year').textContent=new Date().getFullYear();
applyLang(lang);show(0);restart();

const fabTop=document.querySelector('.fab-top');addEventListener('scroll',()=>fabTop.classList.toggle('show',scrollY>500),{passive:true});fabTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});
