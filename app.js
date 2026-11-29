(() => {
'use strict';
const C = window.CONFIG, $ = id => document.getElementById(id), B = document.body, H = document.documentElement;
const T = {
fr: { ouvTexte:'Une invitation vous attend', ouvrir:'Touchez le sceau pour ouvrir',
 heroIntro:"Les familles Ouaki et Chiche remercient Hachem d’avoir la joie de vous inviter au mariage de leurs petits-enfants et enfants", date:'Mardi 19 janvier 2027', date2:'11 Chevat 5787', jours:'jours', heures:'heures', minutes:'minutes', secondes:'secondes', voirCarte:'Voir la carte',
 carteTitre:'Avec joie et émotion', altFr:'Carte d’invitation en français : mariage d’Eli et Haya, mardi 11 Chevat 5787, 19 janvier 2027, Kabalat Panim à 17h00, ‘Houpa à 18h00 suivie de la réception, Salons Factory 58, 12 rue Gutenberg, Bobigny. Agrandir', altHe:'Carte d’invitation en hébreu. Agrandir',
 progTitre:'Le programme', t1:'17h00', h1:'Kabalat Panim', h1b:'Accueil des mariés', t2:'18h00', h2:'‘Houpa', h2b:'La cérémonie', lieu:'Salons Factory 58', agenda:'Agenda', waze:'Itinéraire Waze', calendrier:'Ajouter au calendrier',
 rsvpTitre:'Confirmez votre présence', prenom:'Prénom *', nom:'Nom *', famille:'Famille *', presence:'Serez-vous présent(e) ? *', oui:'Oui, avec joie !', non:'Non, malheureusement', nombre:'Nombre de personnes *', hommes:'Hommes', femmes:'Femmes', enfants:'Enfants', total:'Total :', phPrenom:'Votre prénom *', phNom:'Votre nom *', phMessage:'Un mot pour les mariés (facultatif)', message:'Un mot pour les mariés (facultatif)', envoyer:'Envoyer ma réponse', envoi:'Envoi en cours…',
 errPrenom:'Indiquez votre prénom.', errNom:'Indiquez votre nom.', errFamille:'Choisissez une famille.', errPresence:'Choisissez oui ou non.', errNombre:'Indiquez combien de personnes viendront.', errEnvoi:'La réponse n’est pas partie. Vérifiez votre connexion et réessayez : rien de ce que vous avez écrit n’est perdu.', errConfig:'Les réponses ne sont pas encore ouvertes. Revenez bientôt.', demo:'Mode aperçu : cette réponse n’a pas été enregistrée.',
 merciOui:'Merci, à très bientôt !', merciOuiTxt:'Votre présence est bien notée. Nous avons hâte de partager ce jour avec vous.', merciNon:'Merci pour votre réponse', merciNonTxt:'Vous serez avec nous par la pensée.', modifier:'Modifier ma réponse', retour:'Revoir l’invitation', dejaTitre:'Merci', dejaNon:'Votre réponse est bien notée. Vous serez avec nous par la pensée.', personne:'personne', personnes:'personnes',
 son1:'Activer la musique', son0:'Couper la musique', sonErr:'La musique n’a pas pu se charger.',
 rabbi:'Mazal Tov ! Que ce soit une construction éternelle basée sur la Thora et les Mitsvot et que votre vie soit heureuse dans tous les domaines.', rabbiNote:'(Fac similé de la Bra’ha Du Rabbi)', altRabbi:'Écriture manuscrite du Rabbi',
 voeu:'Dans l’espoir de la venue imminente de Machia’h Tsidkenou !', fam1:'Famille Ouaki', ville1:'Suresnes, France', fam2:'Famille Chiche', ville2:'Clamart, France', fermer:'Fermer', espaceAdmin:'Espace admin', closTitre:'Les réponses sont closes', closTxt:'Merci à tous ! Pour toute question, contactez directement les familles.' },
he: { ouvTexte:'הזמנה מחכה לכם', ouvrir:'געו בחותם לפתיחה',
 heroIntro:"בשמחה רבה הננו מזמינים אתכם לחתונת", date:'י״א שבט תשפ״ז\n19 בינואר 2027', date2:'', jours:'ימים', heures:'שעות', minutes:'דקות', secondes:'שניות', voirCarte:'לצפייה בהזמנה',
 carteTitre:'בשמחה ובהתרגשות', altFr:'ההזמנה בצרפתית. הגדלה', altHe:'ההזמנה בעברית: חתונת אליהו משה וחיה מושקא, יום שלישי י״א שבט, קבלת פנים 17:00, חופה 18:00, פקטורי 58, בוביני. הגדלה',
 progTitre:'סדר האירוע', t1:'17:00', h1:'קבלת פנים', h1b:'קבלת פני החתן והכלה', t2:'18:00', h2:'חופה', h2b:'וקידושין', lieu:'אולמי פקטורי 58', agenda:'יומן', waze:'ניווט ב־Waze', calendrier:'הוספה ליומן',
 rsvpTitre:'בואו לשמוח איתנו!', prenom:'שם פרטי *', nom:'שם משפחה *', famille:'משפחה *', presence:'נתראה בחתונה? *', oui:'כן, בשמחה!', non:'לצערנו לא', nombre:'כמה תהיו? *', hommes:'גברים', femmes:'נשים', enfants:'ילדים', total:'סה״כ:', phPrenom:'שם פרטי *', phNom:'שם משפחה *', phMessage:'כמה מילים לחתן ולכלה (לא חובה)', message:'כמה מילים לחתן ולכלה (לא חובה)', envoyer:'שלחו לנו תשובה', envoi:'שולח…',
 errPrenom:'נא לכתוב שם פרטי.', errNom:'נא לכתוב שם משפחה.', errFamille:'נא לבחור משפחה.', errPresence:'נא לבחור כן או לא.', errNombre:'נא לציין כמה אנשים יגיעו.', errEnvoi:'התשובה לא נשלחה. בדקו את החיבור ונסו שוב, מה שכתבתם נשמר.', errConfig:'אישורי ההגעה עדיין לא נפתחו. נסו שוב בקרוב.', demo:'מצב תצוגה: התשובה לא נשמרה.',
 merciOui:'תודה, נתראה בשמחה!', merciOuiTxt:'הגעתכם נרשמה. אנו מצפים לשמוח יחד אתכם.', merciNon:'תודה על תשובתכם', merciNonTxt:'תהיו איתנו בלב.', modifier:'שינוי התשובה', retour:'חזרה להזמנה', dejaTitre:'תודה', dejaNon:'קיבלנו את תשובתכם. תהיו איתנו בלב.', personne:'אדם אחד', personnes:'אנשים',
 son1:'הפעלת המוזיקה', son0:'השתקת המוזיקה', sonErr:'לא ניתן היה לטעון את המוזיקה.',
 rabbi:'', rabbiNote:'(צילום כתב יד קדשו של הרבי)', altRabbi:'כתב יד קדשו של הרבי',
 voeu:'בתקווה לביאת משיח צדקנו בקרוב ממש!', fam1:'משפחת אואקי', ville1:'סורען, צרפת', fam2:'משפחת שיש', ville2:'קלמר, צרפת', fermer:'סגירה', espaceAdmin:'כניסת מנהל', closTitre:'ההרשמה נסגרה', closTxt:'תודה לכולם! לשאלות נוספות אפשר לפנות ישירות למשפחות.' }
};
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
let L = new URLSearchParams(location.search).get('lang') || store.get('langue') || (navigator.language || '').slice(0,2);
if (L === 'iw') L = 'he'; if (!T[L]) L = 'fr';
const t = k => T[L][k];

/* ---- Textes modifiés depuis l'espace admin ---- */
const BASE = JSON.parse(JSON.stringify(T)), ADR = '12 rue Gutenberg, 93000 Bobigny'; let jourJ = Date.parse('2027-01-19T17:00:00+01:00'), youtube = C.youtube, ferme = false;
function reglages(r){
  if (!r || typeof r !== 'object') return;
  for (const l of ['fr','he']) for (const k of ['heroIntro','date','date2','t1','t2','lieu','rsvpTitre','merciOuiTxt','merciNonTxt','voeu']) { const v = r[l] && r[l][k]; T[l][k] = typeof v === 'string' && v ? v : BASE[l][k]; }
  const adr = typeof r.adresse === 'string' && r.adresse || ADR, q = encodeURIComponent(adr);
  document.querySelectorAll('[data-adresse]').forEach(e => e.textContent = adr);
  document.querySelectorAll('[data-waze]').forEach(e => e.href = `https://waze.com/ul?q=${q}&navigate=yes`);
  document.querySelectorAll('[data-maps]').forEach(e => e.href = `https://www.google.com/maps/search/?api=1&query=${q}`);
  // Heure de Paris : +01:00 en hiver, +02:00 en été.
  const d = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(r.compte || '') ? r.compte : '2027-01-19T17:00', u = Date.parse(d + ':00Z');
  if (u) { const ete = new Intl.DateTimeFormat('en', { timeZone:'Europe/Paris', timeZoneName:'longOffset' }).format(u).includes('+02'); jourJ = u - (ete ? 2 : 1) * 3600e3; }
  if (r.compte || r.adresse) {
    const z = n => new Date(n).toISOString().replace(/[-:]|\.\d+/g, ''), e = x => x.replace(/[\\;,]/g, '\\$&');
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Eli et Haya//Mariage//FR','BEGIN:VEVENT','UID:mariage-eli-haya-20270119','DTSTAMP:' + z(Date.now()),'DTSTART:' + z(jourJ),'DTEND:' + z(jourJ + 7*3600e3),'SUMMARY:Mariage Eli & Haya','LOCATION:' + e(T.fr.lieu + ', ' + adr),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
    const b = URL.createObjectURL(new Blob([ics], { type:'text/calendar' })); document.querySelectorAll('[data-ics]').forEach(a => a.href = b);
  }
  youtube = r.musique === 'non' ? '' : /^[\w-]{11}$/.test(r.youtube || '') ? r.youtube : C.youtube;
  ferme = r.reponses === 'ferme';
}
try { reglages(JSON.parse(store.get('reglages') || 'null')); } catch {}
const recus = C.endpoint ? Promise.race([new Promise(f => setTimeout(f, 2500)), fetch(C.endpoint + '?r=1', { credentials:'omit', referrerPolicy:'no-referrer' }).then(r => r.json()).then(j => { if (j.ok) { store.set('reglages', JSON.stringify(j.reglages)); reglages(j.reglages); langue(L); } }).catch(() => {})]) : Promise.resolve();

/* ---- Langue ---- */
function langue(l){
  L = l; store.set('langue', l); H.lang = l; H.dir = l === 'he' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('[data-p]').forEach(e => e.placeholder = t(e.dataset.p));
  document.querySelectorAll('[data-moins],[data-plus]').forEach(e => e.setAttribute('aria-label', (e.dataset.plus ? '+ ' : '− ') + t(e.dataset.plus || e.dataset.moins)));
  document.querySelectorAll('[data-a]').forEach(e => e.setAttribute('aria-label', t(e.dataset.a)));
  document.querySelectorAll('[data-alt]').forEach(e => e.alt = t(e.dataset.alt));
  document.querySelectorAll('[data-langue]').forEach(e => e.setAttribute('aria-pressed', e.dataset.langue === l));
  document.title = l === 'fr' ? 'Eli & Haya · 19 janvier 2027' : 'אליהו משה וחיה מושקא · י״א שבט תשפ״ז';
  ['errPrenom','errNom','errFamille','errPresence','errNombre','errGen'].forEach(i => $(i).textContent = '');
  if (dernier) affiche(); $('clos').hidden = !ferme; if (ferme) { $('blocForm').hidden = true; $('deja').hidden = true; } else if (!dernier) $('blocForm').hidden = false; etatSon(); $('bulle').hidden = true;
}
document.querySelectorAll('[data-langue]').forEach(b => b.onclick = () => langue(b.dataset.langue));

/* ---- Musique : YouTube (clip invisible) ou fichier audio, voir config.js ---- */
let joue = false, voulu = false, attend = false, entre = false, veut = true, essais = 0, pret = false, lecteur = null, minuteur, fondu;
const audio = C.mp3 ? new Audio(C.mp3) : null, aSon = !!(audio || C.youtube);
function etatSon(){ const b = $('musique'), on = joue || voulu; b.classList.toggle('joue', joue); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', t(on ? 'son0' : 'son1')); }
function bulle(k){ const b = $('bulle'); b.textContent = t(k); b.hidden = false; clearTimeout(bulle.t); bulle.t = setTimeout(() => b.hidden = true, 6000); }
function lance(auto){
  if (!aSon) return; voulu = true; attend = !!auto; clearTimeout(minuteur);
  if (audio) audio.play().catch(e => { if (e.name !== 'AbortError') rate(auto); }); else if (pret) lecteur.playVideo();
  minuteur = setTimeout(() => rate(auto), auto ? 6000 : 9000); etatSon();
}
function rate(auto){ if (joue || !voulu) return; voulu = false; attend = true; if (!auto) bulle('sonErr'); etatSon(); }
function stop(){ voulu = attend = false; clearTimeout(minuteur); if (audio) audio.pause(); else if (pret) lecteur.pauseVideo(); joue = false; etatSon(); }
function change(p){
  joue = p; clearInterval(fondu);
  if (p) { voulu = attend = false; clearTimeout(minuteur); $('bulle').hidden = true; fondu = setInterval(fin, 250); }
  etatSon();
}
// L'état réel du lecteur fait foi : si un ordre s'est perdu, on le redonne.
function accorde(){
  if (document.hidden) return;
  const e = lecteur.getPlayerState();
  if (e === 1) { if (!veut) lecteur.pauseVideo(); else { if (!joue) change(true); if (lecteur.getCurrentTime() > 1) essais = Math.max(0, essais - .05); } }
  else if (joue && e === 2) { // coupure non demandée : on relance, sans insister si le navigateur refuse
    change(false);
    if (veut && essais < 4) { essais++; voulu = true; lecteur.playVideo(); clearTimeout(minuteur); minuteur = setTimeout(() => rate(true), 3500); etatSon(); }
  }
  else if (veut && voulu && !attend && (e === 2 || e === 5)) lecteur.playVideo();
}
function fin(){
  if (!C.musiqueFin) return;
  const reste = C.musiqueFin - (audio ? audio.currentTime : lecteur.getCurrentTime()), v = Math.max(0, Math.min(1, reste / 6));
  if (reste <= 0) { veut = false; stop(); clearInterval(fondu); if (audio) { audio.currentTime = C.musiqueDebut; audio.volume = 1; } else { lecteur.seekTo(C.musiqueDebut, true); lecteur.pauseVideo(); lecteur.setVolume(100); } }
  else if (audio) audio.volume = v; else lecteur.setVolume(v * 100);
}
if (aSon) {
  $('musique').hidden = false;
  $('musique').onclick = () => { veut = !(joue || voulu); essais = 0; if (veut) lance(); else stop(); };
  // Dès l'arrivée. Si le navigateur refuse le son sans geste, au tout premier geste, où qu'il soit.
  for (const ev of ['click','touchend','keydown']) document.addEventListener(ev, e => { if (veut && attend && !joue && !e.target.closest?.('#musique')) { lance(); attend = true; } }, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (joue || voulu) { stop(); attend = true; } } else if (veut && attend) { essais = 0; lance(true); }
  });
  if (audio) { audio.preload = 'auto'; audio.loop = true; audio.currentTime = C.musiqueDebut; audio.onplaying = () => change(true); audio.onpause = audio.onended = () => change(false); }
  else {
    window.onYouTubeIframeAPIReady = () => {
      lecteur = new YT.Player('lecteur', { host:'https://www.youtube-nocookie.com', videoId:youtube, width:'200', height:'200',
        playerVars:{ playsinline:1, controls:0, disablekb:1, fs:0, rel:0, start:C.musiqueDebut, origin:location.origin },
        events:{ onReady(){ pret = true; setInterval(accorde, 400); const f = lecteur.getIframe(); f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); if (voulu || attend) lance(attend); },
          onStateChange(e){ if (e.data === 1) { if (veut) change(true); else lecteur.pauseVideo(); } else if (e.data === 0) { if (joue) { lecteur.seekTo(C.musiqueDebut, true); lecteur.playVideo(); } } else if (e.data === 2) accorde(); },
          onAutoplayBlocked(){ rate(true); }, onError(){ change(false); if (entre) bulle('sonErr'); voulu = attend = false; etatSon(); } } });
    };
    // Après l'entrée des fleurs, pour que l'animation reste fluide.
    Promise.all([recus, new Promise(f => setTimeout(f, 1700))]).then(() => {
      if (!youtube) { veut = voulu = attend = false; $('musique').hidden = true; return; }
      const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; sc.async = true; document.head.append(sc);
    });
  }
}

/* ---- Ouverture ---- */
const ouv = $('ouverture'); $('contenu').inert = true;
$('ouvrir').onclick = () => {
  if (entre) return; entre = true;
  ouv.classList.add('ouvert'); B.classList.remove('ferme'); $('contenu').inert = false; ouv.inert = true; scrollTo(0, 0);
  setTimeout(() => ouv.classList.add('fini'), 1450); $('accueil').classList.add('vu'); poussiere(); observe();
};

/* ---- Compte à rebours ---- */
function compte(){
  let s = Math.floor((jourJ - Date.now()) / 1000); if (s <= 0) { $('compte').hidden = true; return; }
  const v = { j:Math.floor(s/86400), h:Math.floor(s/3600)%24, m:Math.floor(s/60)%60, s:s%60 };
  for (const k in v) document.querySelector(`[data-c=${k}]`).textContent = v[k];
}
compte(); setInterval(compte, 1000);

/* ---- Apparitions : elles rejouent à la descente comme à la remontée ---- */
function observe(){
  const o = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) e.target.classList.remove('vu');
    else if (e.intersectionRatio >= .12 || e.intersectionRect.height > innerHeight * .25) e.target.classList.add('vu');
  }), { threshold:[0,.06,.12,.2,.3] });
  document.querySelectorAll('.ap,.hero,.scene,.rsvp').forEach(e => o.observe(e));
  if (calme) return;
  const hero = $('accueil'); let prevu = false;
  addEventListener('scroll', () => { if (prevu) return; prevu = true; requestAnimationFrame(() => { prevu = false; hero.style.setProperty('--s', Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * .85))).toFixed(3)); }); }, { passive:true });
}
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---- Carte en grand : entière d'abord, puis zoom (toucher, pincer, molette) ---- */
const Z = $('zoomIn'), ZI = $('zoomImg'); let ze = 1, zx = 0, zy = 0; const doigts = new Map(); let geste = null;
function pose(doux){
  Z.classList.toggle('doux', !!doux);
  const mx = Math.max(0, (ZI.offsetWidth*ze - Z.clientWidth)/2 + (ze > 1 ? 24 : 0)), my = Math.max(0, (ZI.offsetHeight*ze - Z.clientHeight)/2 + (ze > 1 ? 24 : 0));
  zx = Math.max(-mx, Math.min(mx, zx)); zy = Math.max(-my, Math.min(my, zy));
  ZI.style.transform = `translate(${zx}px,${zy}px) scale(${ze})`; ZI.style.cursor = ze > 1 ? 'grab' : 'zoom-in';
}
function zoomA(e, x, y, doux){ const r = Z.getBoundingClientRect(), px = x-r.left-r.width/2, py = y-r.top-r.height/2, n = Math.max(1, Math.min(4, e)), k = n/ze; zx = px-(px-zx)*k; zy = py-(py-zy)*k; ze = n; if (n === 1) zx = zy = 0; pose(doux); }
document.querySelectorAll('[data-page]').forEach(p => p.onclick = () => { const i = p.querySelector('img'); ZI.src = `img/carte-${p.dataset.page}-hd.jpg`; ZI.alt = i.alt; ze = 1; zx = zy = 0; doigts.clear(); $('zoom').showModal(); pose(); });
$('fermerZoom').onclick = () => $('zoom').close();
const centre = () => { const d = [...doigts.values()]; return d.length > 1 ? { x:(d[0].x+d[1].x)/2, y:(d[0].y+d[1].y)/2, l:Math.hypot(d[0].x-d[1].x, d[0].y-d[1].y) } : { x:d[0].x, y:d[0].y, l:0 }; };
Z.onpointerdown = e => { Z.setPointerCapture(e.pointerId); doigts.set(e.pointerId, { x:e.clientX, y:e.clientY }); geste = { ...centre(), bouge:doigts.size > 1 || (geste && doigts.size > 1 && geste.bouge), cible:e.target }; };
Z.onpointermove = e => {
  if (!doigts.has(e.pointerId)) return; doigts.set(e.pointerId, { x:e.clientX, y:e.clientY }); const c = centre();
  if (!geste.bouge && Math.hypot(c.x-geste.x, c.y-geste.y) < 8) return; geste.bouge = true;
  zx += c.x-geste.x; zy += c.y-geste.y; if (c.l && geste.l) zoomA(ze*c.l/geste.l, c.x, c.y); else pose();
  Object.assign(geste, c);
};
Z.onpointerup = Z.onpointercancel = e => {
  if (!doigts.delete(e.pointerId)) return;
  if (doigts.size) { Object.assign(geste, centre()); return; }
  if (e.type === 'pointerup' && !geste.bouge) { if (geste.cible === ZI) zoomA(ze > 1 ? 1 : 2.2, e.clientX, e.clientY, true); else $('zoom').close(); }
};
Z.addEventListener('wheel', e => { e.preventDefault(); zoomA(ze*Math.exp(-e.deltaY*.0025), e.clientX, e.clientY); }, { passive:false });
addEventListener('resize', () => { if ($('zoom').open) pose(); });

/* ---- Confettis ---- */
function confettis(){
  if (calme) return;
  const c = $('confettis'), g = c.getContext('2d'), d = Math.min(devicePixelRatio, 2); c.style.display = 'block';
  const w = c.clientWidth, h = c.clientHeight; c.width = w*d; c.height = h*d; g.scale(d, d);
  const teintes = ['#6f1d36','#b04a66','#466c7a','#8fa3c4','#c9a05a','#e2c48a','#f1d9cf'];
  const P = Array.from({ length:170 }, (_, i) => { const g2 = i%2, a = (g2 ? -1 : 1)*(.25+Math.random()*.75), v = h*(.75+Math.random()*.75); return { x:g2 ? w+10 : -10, y:h*(.72+Math.random()*.2), vx:a*w*.62, vy:-v, r:Math.random()*6.3, vr:(Math.random()-.5)*9, t:5+Math.random()*7, p:Math.random()<.4, c:teintes[i%7], d:Math.random()*.35, f:3+Math.random()*4 }; });
  let t0 = 0, av = 0;
  const pas = ms => {
    t0 = t0 || ms; const t = (ms-t0)/1000, dt = Math.min(.04, av ? (ms-av)/1000 : 0); av = ms; g.clearRect(0,0,w,h);
    for (const o of P) { if (t < o.d) continue; o.vy += h*1.15*dt; o.vx *= 1-1.1*dt; if (o.vy > h*.34) o.vy = h*.34; o.x += (o.vx + Math.sin(t*o.f)*28)*dt; o.y += o.vy*dt; o.r += o.vr*dt;
      g.save(); g.translate(o.x, o.y); g.rotate(o.r); g.scale(1, Math.cos(t*o.f)); g.fillStyle = o.c; g.globalAlpha = Math.min(1, Math.max(0, 5-t));
      g.beginPath(); if (o.p) g.ellipse(0,0,o.t*.85,o.t*.5,0,0,7); else g.rect(-o.t/2,-o.t/4,o.t,o.t/2); g.fill(); g.restore(); }
    if (t < 5) requestAnimationFrame(pas); else { g.clearRect(0,0,w,h); c.style.display = 'none'; }
  };
  requestAnimationFrame(pas);
}

/* ---- Poussière d'or ---- */
function poussiere(){
  if (calme) return;
  const c = $('poussiere'), g = c.getContext('2d'); let w, h, visible = true, dernierT = 0;
  const taille = () => { const d = Math.min(devicePixelRatio, 2); w = c.clientWidth; h = c.clientHeight; c.width = w*d; c.height = h*d; g.setTransform(d,0,0,d,0,0); };
  taille(); addEventListener('resize', taille);
  const n = Math.min(54, Math.round(w/16)), P = Array.from({ length:n }, () => ({ x:Math.random(), y:Math.random(), r:.5+Math.random()*1.7, v:.006+Math.random()*.014, p:Math.random()*6.3 }));
  const dessine = ms => {
    if (!visible || document.hidden) return dernierT = 0;
    const dt = dernierT ? Math.min(.05, (ms-dernierT)/1000) : 0; dernierT = ms; g.clearRect(0,0,w,h); g.fillStyle = '#b88a3e';
    for (const o of P) { o.y -= o.v*dt; if (o.y < -.02) o.y = 1.02; g.globalAlpha = .18+.4*Math.abs(Math.sin(ms/1900+o.p)); g.beginPath(); g.arc((o.x+Math.sin(ms/5200+o.p)*.012)*w, o.y*h, o.r, 0, 7); g.fill(); }
    requestAnimationFrame(dessine);
  };
  new IntersectionObserver(([e]) => { const av = visible; visible = e.isIntersecting; if (visible && !av) requestAnimationFrame(dessine); }).observe(c);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) requestAnimationFrame(dessine); });
  requestAnimationFrame(dessine);
}

/* ---- Réponse ---- */
const F = $('form'), QUI = ['hommes','femmes','enfants']; let dernier = null, enCours = false;
const hasard = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,'0')).join('');
let id = store.get('reponseId'); if (!/^[0-9a-f]{32}$/.test(id || '')) { id = hasard(); store.set('reponseId', id); }
const nb = k => /^\d{1,2}$/.test($(k).value.trim()) ? +$(k).value : 0, total = () => QUI.reduce((a, k) => a + nb(k), 0);
function regle(k, v){ $(k).value = Math.max(0, Math.min(20, v || 0)); bornes(); }
function bornes(){ for (const k of QUI) { document.querySelector(`[data-moins=${k}]`).disabled = nb(k) <= 0; document.querySelector(`[data-plus=${k}]`).disabled = nb(k) >= 20; } $('total').textContent = total(); if (total()) $('errNombre').textContent = ''; }
for (const k of QUI) { document.querySelector(`[data-moins=${k}]`).onclick = () => regle(k, nb(k)-1); document.querySelector(`[data-plus=${k}]`).onclick = () => regle(k, nb(k)+1); $(k).oninput = bornes; $(k).onfocus = e => e.target.select(); $(k).onblur = () => regle(k, nb(k)); }
bornes();
F.addEventListener('change', e => { if (e.target.name === 'famille') $('errFamille').textContent = ''; if (e.target.name === 'presence') { $('pliNombre').classList.toggle('on', e.target.value !== 'non'); $('errPresence').textContent = ''; } });
for (const [c, e] of [['prenom','errPrenom'],['nom','errNom']]) $(c).oninput = () => { $(e).textContent = ''; $(c).removeAttribute('aria-invalid'); };
async function envoie(d){
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise(r => setTimeout(r, 1500*i + Math.random()*800));
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(C.endpoint, { method:'POST', body:JSON.stringify(d), redirect:'follow', credentials:'omit', referrerPolicy:'no-referrer', signal:ctl.signal });
      const j = await r.json(); if (j.ok === true) return true; if (j.erreur === 'invalide') return false; if (j.erreur === 'ferme') { ferme = true; langue(L); return false; }
    } catch {} finally { clearTimeout(to); }
  }
  return false;
}
F.addEventListener('submit', async e => {
  e.preventDefault(); if (enCours) return; $('errGen').textContent = '';
  const v = { prenom:$('prenom').value.trim(), nom:$('nom').value.trim(), famille:F.elements.famille.value, presence:F.elements.presence.value };
  let premier = null;
  for (const [c, e] of [['prenom','errPrenom'],['nom','errNom'],['famille','errFamille'],['presence','errPresence']]) {
    $(e).textContent = v[c] ? '' : t(e);
    if (!v[c]) { const el = $(c) || F.querySelector(`[name=${c}]`); if (el.type === 'text') el.setAttribute('aria-invalid','true'); premier = premier || el; }
  }
  if (v.presence !== 'non' && !total()) { $('errNombre').textContent = t('errNombre'); premier = premier || document.querySelector('[data-plus=hommes]'); } else $('errNombre').textContent = '';
  if (premier) { premier.focus(); return; }
  const d = { id, ...v, message:$('message').value.trim(), langue:L, site:$('site').value };
  for (const k of QUI) d[k] = v.presence === 'oui' ? nb(k) : 0;
  const local = ['localhost','127.0.0.1'].includes(location.hostname);
  if (!C.endpoint && !local) { $('errGen').textContent = t('errConfig'); return; }
  enCours = true; $('envoyer').disabled = true; $('envoyer').firstChild.textContent = t('envoi');
  const ok = C.endpoint ? await envoie(d) : true;
  enCours = false; $('envoyer').disabled = false; $('envoyer').firstChild.textContent = t('envoyer');
  if (!ok) { $('errGen').textContent = t('errEnvoi'); return; }
  dernier = { ...v, message:d.message, hommes:d.hommes, femmes:d.femmes, enfants:d.enfants };
  store.set('reponse', JSON.stringify(dernier)); affiche(); ouvreMerci(); if (v.presence === 'oui') confettis();
});
const compteur = r => { const n = QUI.reduce((a, k) => a + (+r[k] || 0), 0); return L === 'he' && n === 1 ? t('personne') : `${n} ${t(n > 1 ? 'personnes' : 'personne')}`; };
function affiche(){
  const oui = dernier.presence === 'oui';
  $('blocForm').hidden = true; $('deja').hidden = false;
  const n = QUI.reduce((a, k) => a + (+dernier[k] || 0), 0);
  $('dejaTitre').textContent = `${t('dejaTitre')}${L === 'he' ? ', ' : ' '}\u2068${dernier.prenom} ${dernier.nom}\u2069${L === 'he' ? '!' : ' !'}`;
  $('dejaTxt').textContent = !oui ? t('dejaNon') : L === 'he' ? `שמרנו לכם ${n === 1 ? 'מקום אחד' : n + ' מקומות'}. מחכים לכם בשמחה!` : `${n > 1 ? `Vous serez ${n} personnes` : 'Vous serez 1 personne'}. Nous avons hâte de vous voir !`;
  $('merciTitre').textContent = t(oui ? 'merciOui' : 'merciNon');
  $('merciTxt').textContent = C.endpoint ? t(oui ? 'merciOuiTxt' : 'merciNonTxt') : t('demo');
  $('recap').textContent = `${dernier.prenom} ${dernier.nom}` + (oui ? ` · ${compteur(dernier)}` : '');
  $('merciActions').hidden = !oui;
}
// La page de remerciement : une vraie étape (bouton retour compris), sans couper la musique.
function montreMerci(on){ $('merci').hidden = !on; $('contenu').inert = on; B.classList.toggle('remercie', on); if (on) { $('merci').scrollTop = 0; requestAnimationFrame(() => requestAnimationFrame(() => $('merci').classList.add('vu'))); $('merci').focus({ preventScroll:true }); } else $('merci').classList.remove('vu'); }
function ouvreMerci(){ history.pushState({ merci:1 }, '', '#merci'); montreMerci(true); }
addEventListener('popstate', () => { if (entre) montreMerci(location.hash === '#merci' && !!dernier); });
if (location.hash === '#merci') history.replaceState(null, '', location.pathname + location.search);
const retour = apres => { montreMerci(false); if (location.hash === '#merci') history.back(); setTimeout(apres, 60); };
$('retour').onclick = () => retour(() => scrollTo({ top:0 }));
function modifie(){ dernier = null; $('deja').hidden = true; $('blocForm').hidden = false; $('reponse').scrollIntoView(); $('prenom').focus({ preventScroll:true }); }
$('modifier').onclick = modifie; $('modifier2').onclick = () => retour(modifie);
// Déjà répondu sur ce téléphone.
try {
  const r = C.endpoint && JSON.parse(store.get('reponse'));
  if (r && (r.presence === 'oui' || r.presence === 'non')) {
    $('prenom').value = r.prenom || ''; $('nom').value = r.nom || ''; $('message').value = r.message || '';
    for (const c of ['famille','presence']) { const el = F.querySelector(`[name=${c}][value="${r[c]}"]`); if (el) el.checked = true; }
    $('pliNombre').classList.toggle('on', r.presence !== 'non'); for (const k of QUI) regle(k, +r[k]); dernier = r;
  }
} catch {}

langue(L);
if (aSon) { if (document.hidden) attend = true; else lance(true); }
// Les fleurs n'entrent qu'une fois décodées : pas d'à-coups.
Promise.race([Promise.all([...ouv.querySelectorAll('img')].map(i => i.decode().catch(() => {}))), new Promise(f => setTimeout(f, 2500))]).then(() => requestAnimationFrame(() => requestAnimationFrame(() => ouv.classList.add('la'))));
})();
